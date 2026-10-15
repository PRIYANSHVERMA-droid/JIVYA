import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/store";
import { COLLECTIONS, AppointmentRecord } from "@/lib/db/models";
import { seedInitialDataIfEmpty } from "@/lib/db/seed";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const doctorId = searchParams.get("doctorId");
    const status = searchParams.get("status");

    await seedInitialDataIfEmpty();
    const query: Record<string, any> = {};
    if (patientId) query.patientId = patientId;
    if (doctorId) query.doctorId = doctorId;
    if (status) query.status = status;

    const db = await getDatabase();
    const appointments = await db
      .collection<AppointmentRecord>(COLLECTIONS.APPOINTMENTS)
      .find(query)
      .sort({ date: 1, time: 1 })
      .toArray();

    return NextResponse.json({ success: true, appointments });
  } catch (error: unknown) {
    console.error("[Appointments GET Error]:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to retrieve appointments",
      },
      { status: 500 }
    );
  }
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

    const db = await getDatabase();
    await db.collection(COLLECTIONS.APPOINTMENTS).insertOne(newAppointment);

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

    const db = await getDatabase();
    const updatedAt = new Date();
    const result = await db.collection(COLLECTIONS.APPOINTMENTS).updateOne(
      { id },
      { $set: { ...updates, updatedAt } }
    );
    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Appointment not found" }, { status: 404 });
    }

    const updated = await db.collection<AppointmentRecord>(COLLECTIONS.APPOINTMENTS).findOne({ id });
    return NextResponse.json({ success: true, appointment: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
