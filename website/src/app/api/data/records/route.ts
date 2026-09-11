import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoMedicalRecord } from "@/lib/db/models";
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
    const rawRecords = await db
      .collection<MongoMedicalRecord>(COLLECTIONS.MEDICAL_RECORDS)
      .find(query)
      .sort({ date: -1 })
      .toArray();

    const records = rawRecords.map(({ _id, ...rest }) => rest);
    return NextResponse.json({ success: true, records });
  } catch (error: any) {
    console.error("[MongoDB Medical Records GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, records: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const db = await getDatabase();

    const newRecord: MongoMedicalRecord = {
      ...body,
      id: body.id || `rec-${Date.now()}`,
      date: body.date || new Date().toISOString().split("T")[0],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection<MongoMedicalRecord>(COLLECTIONS.MEDICAL_RECORDS).insertOne(newRecord);

    const { _id, ...clean } = newRecord;
    return NextResponse.json({ success: true, record: clean }, { status: 201 });
  } catch (error: any) {
    console.error("[MongoDB Medical Records POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
