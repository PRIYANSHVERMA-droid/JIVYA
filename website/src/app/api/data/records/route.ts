import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/store";
import { COLLECTIONS, MedicalRecordRecord } from "@/lib/db/models";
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
    const records = await db
      .collection<MedicalRecordRecord>(COLLECTIONS.MEDICAL_RECORDS)
      .find(query)
      .sort({ date: -1 })
      .toArray();

    return NextResponse.json({ success: true, records });
  } catch (error: any) {
    console.error("[Medical Records GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, records: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const db = await getDatabase();

    const newRecord: MedicalRecordRecord = {
      ...body,
      id: body.id || `rec-${Date.now()}`,
      date: body.date || new Date().toISOString().split("T")[0],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection<MedicalRecordRecord>(COLLECTIONS.MEDICAL_RECORDS).insertOne(newRecord);

    return NextResponse.json({ success: true, record: newRecord }, { status: 201 });
  } catch (error: any) {
    console.error("[Medical Records POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
