import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoConversation } from "@/lib/db/models";

export const dynamic = "force-dynamic";

const DEFAULT_ASSISTANT_API_BASE_URL = "https://suggests-mortgages-visible-screen.trycloudflare.com";

async function callExternalConversationStart(patientId: string) {
  const baseUrl = process.env.JIVYYA_ASSISTANT_API_BASE_URL || DEFAULT_ASSISTANT_API_BASE_URL;

  const url = new URL("/conversation/start", `${baseUrl.replace(/\/$/, "")}/`);
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ patient_id: patientId || "demo-patient" }),
    cache: "no-store",
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.detail || payload?.error || "Assistant API unavailable");
  }

  return payload;
}

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId") || userId || "pat-current";

    const db = await getDatabase();
    const rawConversations = await db
      .collection<MongoConversation>(COLLECTIONS.CONVERSATIONS)
      .find({ patientId })
      .sort({ updatedAt: -1 })
      .toArray();

    const conversations = rawConversations.map(({ _id, ...rest }) => rest);
    return NextResponse.json(conversations);
  } catch (error: any) {
    console.error("[MongoDB Conversations GET Error]:", error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    let body: any = {};
    try {
      body = await request.json();
    } catch {
      body = {};
    }

    const patientId = body.patientId || userId || "pat-current";

    const externalResult = await callExternalConversationStart(patientId).catch((error) => {
      console.warn("[Assistant Conversations External Fallback]:", error.message);
      return null;
    });

    if (externalResult) {
      return NextResponse.json(
        {
          id: externalResult.session_id,
          patientId,
          title: body.title || "Health Consultation Chat",
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          sessionId: externalResult.session_id,
          assistantMessage: externalResult.assistant_message,
          status: externalResult.status,
        },
        { status: 201 }
      );
    }

    const conversationId = body.id || `conv_${Date.now()}`;
    const title = body.title || "Health Consultation Chat";

    const newConversation: MongoConversation = {
      id: conversationId,
      patientId,
      title,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const db = await getDatabase();
    await db.collection<MongoConversation>(COLLECTIONS.CONVERSATIONS).insertOne(newConversation);

    const { _id, ...clean } = newConversation;
    return NextResponse.json(clean, { status: 201 });
  } catch (error: any) {
    console.error("[MongoDB Conversations POST Error]:", error);
    return NextResponse.json({ error: error.message || "Failed to create conversation" }, { status: 500 });
  }
}
