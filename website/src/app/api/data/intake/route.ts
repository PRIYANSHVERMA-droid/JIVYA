import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db/store";
import { COLLECTIONS, ClinicalIntakeRecord } from "@/lib/db/models";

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
    const intakes = await db
      .collection<ClinicalIntakeRecord>(COLLECTIONS.CLINICAL_INTAKES)
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ success: true, intakes });
  } catch (error: any) {
    console.error("[Clinical Intake GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, intakes: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    const body = await request.json();
    const patientId = body.patientId || userId;

    if (!patientId) {
      return NextResponse.json({ success: false, error: "Patient ID is required" }, { status: 400 });
    }

    const db = await getDatabase();

    const newIntake: ClinicalIntakeRecord = {
      ...body,
      intakeId: body.intakeId || `intake-${Date.now()}`,
      submittedAt: body.submittedAt || new Date().toISOString(),
      patientId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection<ClinicalIntakeRecord>(COLLECTIONS.CLINICAL_INTAKES).insertOne(newIntake);

    return NextResponse.json({ success: true, intake: newIntake }, { status: 201 });
  } catch (error: any) {
    console.error("[Clinical Intake POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
