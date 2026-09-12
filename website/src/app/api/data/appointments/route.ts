import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoAppointment } from "@/lib/db/models";
import { seedInitialDataIfEmpty } from "@/lib/db/seed";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await seedInitialDataIfEmpty();
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const doctorId = searchParams.get("doctorId");
    const status = searchParams.get("status");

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

    const appointments = rawAppointments.map(({ _id, ...rest }) => rest);
    return NextResponse.json({ success: true, appointments });
  } catch (error: any) {
    console.error("[MongoDB Appointments GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, appointments: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const db = await getDatabase();

    const newAppointment: MongoAppointment = {
      ...body,
      id: body.id || `apt-${Date.now()}`,
      status: body.status || "scheduled",
      roomNumber: body.roomNumber || "OPD Room 102",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection<MongoAppointment>(COLLECTIONS.APPOINTMENTS).insertOne(newAppointment);

    const { _id, ...cleanAppointment } = newAppointment;
    return NextResponse.json({ success: true, appointment: cleanAppointment }, { status: 201 });
  } catch (error: any) {
    console.error("[MongoDB Appointments POST Error]:", error);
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

    const db = await getDatabase();
    await db.collection(COLLECTIONS.APPOINTMENTS).updateOne(
      { id },
      { $set: { ...updates, updatedAt: new Date() } }
    );

    const updated = await db.collection(COLLECTIONS.APPOINTMENTS).findOne({ id });
    return NextResponse.json({ success: true, appointment: updated });
  } catch (error: any) {
    console.error("[MongoDB Appointments PATCH Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
