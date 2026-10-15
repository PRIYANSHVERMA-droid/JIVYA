import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db/store";
import { COLLECTIONS, ClinicalSummaryRecord } from "@/lib/db/models";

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
    const summaries = await db
      .collection<ClinicalSummaryRecord>(COLLECTIONS.CLINICAL_SUMMARIES)
      .find(query)
      .sort({ updatedAt: -1 })
      .toArray();

    return NextResponse.json({ success: true, summaries });
  } catch (error: any) {
    console.error("[Clinical Summaries GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, summaries: [] }, { status: 500 });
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

    const summaryRecord: ClinicalSummaryRecord = {
      id: body.id || `sum-${Date.now()}`,
      patientId,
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
      await db.collection<ClinicalSummaryRecord>(COLLECTIONS.CLINICAL_SUMMARIES).updateOne(
        { appointmentId: body.appointmentId },
        { $set: summaryRecord },
        { upsert: true }
      );
    } else {
      await db.collection<ClinicalSummaryRecord>(COLLECTIONS.CLINICAL_SUMMARIES).insertOne(summaryRecord);
    }

    return NextResponse.json({ success: true, summary: summaryRecord }, { status: 201 });
  } catch (error: any) {
    console.error("[Clinical Summaries POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
