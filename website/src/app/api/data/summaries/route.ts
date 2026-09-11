import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoClinicalSummary } from "@/lib/db/models";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const appointmentId = searchParams.get("appointmentId");
    const source = searchParams.get("source");

    const query: Record<string, any> = {};
    if (patientId) query.patientId = patientId;
    if (appointmentId) query.appointmentId = appointmentId;
    if (source) query.source = source;

    const db = await getDatabase();
    const raw = await db
      .collection<MongoClinicalSummary>(COLLECTIONS.CLINICAL_SUMMARIES)
      .find(query)
      .sort({ updatedAt: -1 })
      .toArray();

    const summaries = raw.map(({ _id, ...rest }) => rest);
    return NextResponse.json({ success: true, summaries });
  } catch (error: any) {
    console.error("[MongoDB Clinical Summaries GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, summaries: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const db = await getDatabase();

    const summaryRecord: MongoClinicalSummary = {
      id: body.id || `sum-${Date.now()}`,
      patientId: body.patientId || "pat-current",
      appointmentId: body.appointmentId,
      conversationId: body.conversationId,
      source: body.source || "doctor",
      primaryConcern: body.primaryConcern,
      symptoms: body.symptoms,
      aiChatSummary: body.aiChatSummary,
      doctorSummary: body.doctorSummary,
      diagnosis: body.diagnosis,
      clinicalNotes: body.clinicalNotes,
      treatmentPlan: body.treatmentPlan,
      doctorName: body.doctorName,
      doctorId: body.doctorId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (body.appointmentId) {
      await db.collection<MongoClinicalSummary>(COLLECTIONS.CLINICAL_SUMMARIES).updateOne(
        { appointmentId: body.appointmentId },
        { $set: summaryRecord },
        { upsert: true }
      );
    } else {
      await db.collection<MongoClinicalSummary>(COLLECTIONS.CLINICAL_SUMMARIES).insertOne(summaryRecord);
    }

    const { _id, ...clean } = summaryRecord as any;
    return NextResponse.json({ success: true, summary: clean }, { status: 201 });
  } catch (error: any) {
    console.error("[MongoDB Clinical Summaries POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
