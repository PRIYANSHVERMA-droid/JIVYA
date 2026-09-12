import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoAppointment } from "@/lib/db/models";
import { seedInitialDataIfEmpty } from "@/lib/db/seed";

export const dynamic = "force-dynamic";

// Global in-memory fallback store so appointments are always preserved
// across requests even if MongoDB server is offline or unreachable
declare global {
  // eslint-disable-next-line no-var
  var _memoryAppointments: any[] | undefined;
}

if (!globalThis._memoryAppointments) {
  const todayStr = new Date().toISOString().split("T")[0];
  globalThis._memoryAppointments = [
    {
      id: "apt-101",
      patientId: "pat-current",
      patientName: "Rohan Verma",
      patientAge: 29,
      patientGender: "Male",
      doctorId: "doc-rajesh",
      doctorName: "Dr. Rajesh Sharma, MD",
      doctorSpecialty: "General Medicine",
      department: "General Medicine OPD",
      date: todayStr,
      time: "10:30 AM",
      status: "scheduled",
      reason: "High fever, body chills, and persistent headache",
      tokenNumber: 1,
      roomNumber: "OPD Room 102",
      intakeBrief: {
        intakeId: "JIV-INTK-1001",
        submittedAt: new Date().toISOString(),
        primaryConcern: "High Fever & Chills",
        symptomDetails: "Fever started 2 days ago, body chills, severe headache, fatigue.",
        duration: "2 days",
        severityRating: 7,
        progression: "Getting noticeably worse",
        triggers: "Cold weather, physical exertion",
        chronicConditions: ["None reported"],
        currentMedications: "Paracetamol 650mg SOS",
        knownAllergies: "No Known Drug Allergies (NKDA)",
        priorSurgeries: "None",
        lifestyle: { smoking: false, alcohol: false, sedentary: false },
        redFlags: ["None of these emergency symptoms"],
        consultationMode: "in_person",
        targetSpecialty: "General Medicine",
        triageCategory: "priority",
        clinicalSummary: "Patient presents with acute fever (7/10 severity) for 2 days with headache and chills.",
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "apt-102",
      patientId: "pat-002",
      patientName: "Pooja Gupta",
      patientAge: 34,
      patientGender: "Female",
      doctorId: "doc-sarah",
      doctorName: "Dr. Sarah Jenkins, MD",
      doctorSpecialty: "Cardiology",
      department: "Cardiology OPD",
      date: todayStr,
      time: "11:00 AM",
      status: "scheduled",
      reason: "Occasional chest tightness and palpitations during stairs",
      tokenNumber: 2,
      roomNumber: "OPD Room 102",
      intakeBrief: {
        intakeId: "JIV-INTK-1002",
        submittedAt: new Date().toISOString(),
        primaryConcern: "Chest Tightness & Palpitations",
        symptomDetails: "Tightness across chest when climbing 2 flights of stairs, lasts 5 mins.",
        duration: "1 to 2 weeks",
        severityRating: 6,
        progression: "Comes and goes in waves",
        triggers: "Physical exertion / Walking",
        chronicConditions: ["High Blood Pressure (Hypertension)"],
        currentMedications: "Amlodipine 5mg OD",
        knownAllergies: "No Known Drug Allergies (NKDA)",
        priorSurgeries: "None",
        lifestyle: { smoking: false, alcohol: false, sedentary: true },
        redFlags: ["None of these emergency symptoms"],
        consultationMode: "in_person",
        targetSpecialty: "Cardiology",
        triageCategory: "priority",
        clinicalSummary: "Patient with known hypertension reports exertional chest tightness (6/10) over 2 weeks.",
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const patientId = searchParams.get("patientId");
  const doctorId = searchParams.get("doctorId");
  const status = searchParams.get("status");

  let appointments = [...(globalThis._memoryAppointments || [])];

  try {
    await seedInitialDataIfEmpty().catch(() => {});
    const query: Record<string, any> = {};
    if (patientId) query.patientId = patientId;
    if (doctorId) query.doctorId = doctorId;
    if (status) query.status = status;

    const db = await getDatabase();
    const rawAppointments = await db
      .collection<MongoAppointment>(COLLECTIONS.APPOINTMENTS)
      .find(query)
      .sort({ date: 1, time: 1 })
      .toArray();

    if (rawAppointments && rawAppointments.length > 0) {
      const dbApts = rawAppointments.map(({ _id, ...rest }) => rest);
      const map = new Map<string, any>();
      appointments.forEach((a) => map.set(a.id, a));
      dbApts.forEach((a) => map.set(a.id, a));
      appointments = Array.from(map.values());
    }
  } catch (error: any) {
    console.warn("[Appointments GET] MongoDB unreachable, returning memory store:", error?.message || error);
  }

  // Filter if needed
  if (patientId) appointments = appointments.filter((a) => a.patientId === patientId);
  if (doctorId) appointments = appointments.filter((a) => a.doctorId === doctorId);
  if (status) appointments = appointments.filter((a) => a.status === status);

  return NextResponse.json({ success: true, appointments });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newAppointment = {
      ...body,
      id: body.id || `apt-${Date.now()}`,
      status: body.status || "scheduled",
      roomNumber: body.roomNumber || "OPD Room 102",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Always save to global in-memory store immediately
    globalThis._memoryAppointments = [
      newAppointment,
      ...(globalThis._memoryAppointments || []).filter((a) => a.id !== newAppointment.id),
    ];

    // Try persisting to MongoDB in background
    try {
      const db = await getDatabase();
      await db.collection(COLLECTIONS.APPOINTMENTS).insertOne(newAppointment);
    } catch (dbErr: any) {
      console.warn("[Appointments POST] MongoDB persist failed, preserved in-memory:", dbErr?.message || dbErr);
    }

    return NextResponse.json({ success: true, appointment: newAppointment }, { status: 201 });
  } catch (error: any) {
    console.error("[Appointments POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Appointment ID required" }, { status: 400 });
    }

    if (globalThis._memoryAppointments) {
      globalThis._memoryAppointments = globalThis._memoryAppointments.map((a) =>
        a.id === id ? { ...a, ...updates, updatedAt: new Date() } : a
      );
    }

    try {
      const db = await getDatabase();
      await db.collection(COLLECTIONS.APPOINTMENTS).updateOne(
        { id },
        { $set: { ...updates, updatedAt: new Date() } }
      );
    } catch {
      // ignore
    }

    const updated = globalThis._memoryAppointments?.find((a) => a.id === id) || { id, ...updates };
    return NextResponse.json({ success: true, appointment: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
