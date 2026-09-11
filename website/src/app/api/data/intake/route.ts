import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoClinicalIntake } from "@/lib/db/models";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const intakeId = searchParams.get("intakeId");

    const query: Record<string, any> = {};
    if (patientId) query.patientId = patientId;
    if (intakeId) query.intakeId = intakeId;

    const db = await getDatabase();
    const rawIntakes = await db
      .collection<MongoClinicalIntake>(COLLECTIONS.CLINICAL_INTAKES)
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    const intakes = rawIntakes.map(({ _id, ...rest }) => rest);
    return NextResponse.json({ success: true, intakes });
  } catch (error: any) {
    console.error("[MongoDB Clinical Intake GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, intakes: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const db = await getDatabase();

    const newIntake: MongoClinicalIntake = {
      ...body,
      intakeId: body.intakeId || `intake-${Date.now()}`,
      submittedAt: body.submittedAt || new Date().toISOString(),
      patientId: body.patientId || "pat-current",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection<MongoClinicalIntake>(COLLECTIONS.CLINICAL_INTAKES).insertOne(newIntake);

    const { _id, ...clean } = newIntake;
    return NextResponse.json({ success: true, intake: clean }, { status: 201 });
  } catch (error: any) {
    console.error("[MongoDB Clinical Intake POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
