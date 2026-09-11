import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoPrescription } from "@/lib/db/models";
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
    const rawPrescriptions = await db
      .collection<MongoPrescription>(COLLECTIONS.PRESCRIPTIONS)
      .find(query)
      .sort({ date: -1 })
      .toArray();

    const prescriptions = rawPrescriptions.map(({ _id, ...rest }) => rest);
    return NextResponse.json({ success: true, prescriptions });
  } catch (error: any) {
    console.error("[MongoDB Prescriptions GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, prescriptions: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const db = await getDatabase();

    const newPrescription: MongoPrescription = {
      ...body,
      id: body.id || `RX-${Math.floor(1000 + Math.random() * 9000)}`,
      date: body.date || new Date().toISOString().split("T")[0],
      status: body.status || "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection<MongoPrescription>(COLLECTIONS.PRESCRIPTIONS).insertOne(newPrescription);

    const { _id, ...clean } = newPrescription;
    return NextResponse.json({ success: true, prescription: clean }, { status: 201 });
  } catch (error: any) {
    console.error("[MongoDB Prescriptions POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
