import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoClinicalSummary, MongoConversation } from "@/lib/db/models";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get("conversationId");
    const patientId = searchParams.get("patientId");

    const db = await getDatabase();

    if (conversationId) {
      const summary = await db
        .collection<MongoClinicalSummary>(COLLECTIONS.CLINICAL_SUMMARIES)
        .findOne({ conversationId });
      if (summary) {
        const { _id, ...clean } = summary;
        return NextResponse.json({ success: true, summary: clean });
      }

      // Check conversation directly
      const conv = await db
        .collection<MongoConversation>(COLLECTIONS.CONVERSATIONS)
        .findOne({ id: conversationId });
      if (conv?.summary) {
        return NextResponse.json({ success: true, summary: { aiChatSummary: conv.summary } });
      }
    }

    if (patientId) {
      const summaries = await db
        .collection<MongoClinicalSummary>(COLLECTIONS.CLINICAL_SUMMARIES)
        .find({ patientId })
        .sort({ updatedAt: -1 })
        .toArray();
      return NextResponse.json({ success: true, summaries: summaries.map(({ _id, ...rest }) => rest) });
    }

    return NextResponse.json({ success: false, error: "conversationId or patientId required" }, { status: 400 });
  } catch (error: any) {
    console.error("[MongoDB Assistant Summary GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
