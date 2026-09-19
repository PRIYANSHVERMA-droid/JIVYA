import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoClinicalSummary, MongoConversation } from "@/lib/db/models";

export const dynamic = "force-dynamic";

const DEFAULT_ASSISTANT_API_BASE_URL = "https://deserve-everything-beans-enb.trycloudflare.com";

async function getExternalAssistantHeaders() {
  const { getToken } = await auth().catch(() => ({ getToken: async () => null }));
  const token = await getToken();

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function fetchExternalSummary(conversationMessages: Array<{ role: string; content: string }>) {
  const baseUrl = process.env.JIVYYA_ASSISTANT_API_BASE_URL || DEFAULT_ASSISTANT_API_BASE_URL;
  const origin = baseUrl.replace(/\/$/, "");

  try {
    const conversation = conversationMessages.map((m) => ({
      role: m.role === "patient" ? "user" : m.role,
      content: m.content,
    }));

    const res = await fetch(`${origin}/api/clinical/analyze`, {
      method: "POST",
      headers: await getExternalAssistantHeaders(),
      body: JSON.stringify({ conversation }),
      cache: "no-store",
    });

    if (res.ok) {
      const payload = await res.json().catch(() => null);
      if (payload?.structured_summary?.doctor_facing_summary) {
        return payload.structured_summary.doctor_facing_summary;
      }
      if (payload?.structured_summary) {
        return JSON.stringify(payload.structured_summary);
      }
    }
  } catch (err) {
    console.warn("[Assistant External Summary fetch fallback]:", err);
  }

  return null;
}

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

      // Check the external assistant API using the stored conversation.
      const externalSummary = await fetchExternalSummary(
        conv?.messages?.map((message) => ({ role: message.role, content: message.content })) || []
      );
      if (externalSummary) {
        return NextResponse.json({
          success: true,
          summary: {
            conversationId,
            source: "ai_external",
            aiChatSummary: typeof externalSummary === "string" ? externalSummary : JSON.stringify(externalSummary),
          },
        });
      }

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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { conversationId, patientId, text, messages, primaryConcern } = body;
    const resolvedPatientId = patientId || "pat-current";
    const resolvedConvId = conversationId || `conv_${Date.now()}`;

    const baseUrl = process.env.JIVYYA_ASSISTANT_API_BASE_URL || DEFAULT_ASSISTANT_API_BASE_URL;
    const origin = `${baseUrl.replace(/\/$/, "")}/`;

    let generatedSummary = text || "";

    // 1. Attempt to generate via external Cloudflare AI endpoint if not provided
    if (!generatedSummary && conversationId) {
      const ext = await fetchExternalSummary(conversationId);
      if (ext) {
        generatedSummary = typeof ext === "string" ? ext : JSON.stringify(ext);
      }
    }

    if (!generatedSummary && messages && Array.isArray(messages)) {
      generatedSummary = messages.map((m: any) => `${m.role === "patient" ? "Patient" : "AI"}: ${m.content}`).join("\n");
    }

    if (!generatedSummary) {
      generatedSummary = "Clinical consultation summary automatically indexed.";
    }

    const summaryRecord: MongoClinicalSummary = {
      id: `cs-${resolvedConvId}`,
      patientId: resolvedPatientId,
      conversationId: resolvedConvId,
      source: "chatbot",
      primaryConcern: primaryConcern || "Pre-consultation Health Triage",
      aiChatSummary: generatedSummary,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    try {
      const db = await getDatabase();
      await db.collection<MongoClinicalSummary>(COLLECTIONS.CLINICAL_SUMMARIES).updateOne(
        { conversationId: resolvedConvId },
        { $set: summaryRecord },
        { upsert: true }
      );
    } catch (dbErr) {
      console.warn("[MongoDB summary upsert error]:", dbErr);
    }

    return NextResponse.json({ success: true, summary: summaryRecord }, { status: 200 });
  } catch (error: any) {
    console.error("[Assistant Summary POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
