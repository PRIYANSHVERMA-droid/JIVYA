import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/store";
import { COLLECTIONS, PrescriptionRecord } from "@/lib/db/models";
import { seedInitialDataIfEmpty } from "@/lib/db/seed";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await seedInitialDataIfEmpty();
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const doctorId = searchParams.get("doctorId");

    const query: Record<string, any> = {};
    if (patientId) query.patientId = patientId;
    if (doctorId) query.doctorId = doctorId;

    const db = await getDatabase();
    const prescriptions = await db
      .collection<PrescriptionRecord>(COLLECTIONS.PRESCRIPTIONS)
      .find(query)
      .sort({ date: -1 })
      .toArray();

    return NextResponse.json({ success: true, prescriptions });
  } catch (error: any) {
    console.error("[Prescriptions GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, prescriptions: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const db = await getDatabase();

    const newPrescription: PrescriptionRecord = {
      ...body,
      id: body.id || `RX-${Math.floor(1000 + Math.random() * 9000)}`,
      date: body.date || new Date().toISOString().split("T")[0],
      status: body.status || "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection<PrescriptionRecord>(COLLECTIONS.PRESCRIPTIONS).insertOne(newPrescription);

    return NextResponse.json({ success: true, prescription: newPrescription }, { status: 201 });
  } catch (error: any) {
    console.error("[Prescriptions POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
