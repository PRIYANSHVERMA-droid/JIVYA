import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db/mongodb";
import {
  COLLECTIONS,
  MongoConversation,
  MongoClinicalSummary,
} from "@/lib/db/models";
import { AssistantMessage, AssistantSafetySignal } from "@/types/assistant";

export const dynamic = "force-dynamic";

const DEFAULT_ASSISTANT_API_BASE_URL = "https://solve-congressional-static-pressure.trycloudflare.com";

async function getExternalAssistantHeaders() {
  const { getToken } = await auth().catch(() => ({ getToken: async () => null }));
  const token = await getToken();

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function callExternalAssistantMessage(sessionId: string | undefined, patientId: string, message: string) {
  const baseUrl = process.env.JIVYYA_ASSISTANT_API_BASE_URL || DEFAULT_ASSISTANT_API_BASE_URL;
  const origin = `${baseUrl.replace(/\/$/, "")}/`;
  let activeSessionId = sessionId;

  if (!activeSessionId) {
    const startResponse = await fetch(new URL("/conversation/start", origin), {
      method: "POST",
      headers: await getExternalAssistantHeaders(),
      body: JSON.stringify({ patient_id: patientId || "demo-patient" }),
      cache: "no-store",
    });
    const startPayload = await startResponse.json().catch(() => null);
    if (!startResponse.ok || !startPayload?.session_id) {
      throw new Error(startPayload?.detail || startPayload?.error || "Assistant conversation could not be started");
    }
    activeSessionId = startPayload.session_id;
  }

  if (!activeSessionId) {
    throw new Error("Assistant conversation could not be started");
  }

  const response = await fetch(
    new URL(`/conversation/${encodeURIComponent(activeSessionId)}/message`, origin),
    {
      method: "POST",
      headers: await getExternalAssistantHeaders(),
      body: JSON.stringify({ message }),
      cache: "no-store",
    }
  );
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.detail || payload?.error || "Assistant API unavailable");
  }

  return { ...payload, session_id: payload?.session_id || activeSessionId };
}

function isExternalAssistantFailure(payload: any) {
  const text = [
    payload?.error,
    payload?.detail,
    payload?.message,
    payload?.assistant_message,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return (
    text.includes("bad auth") ||
    text.includes("authentication failed") ||
    text.includes("unauthorized") ||
    text.includes("temporarily unavailable")
  );
}

function detectSafetySignal(text: string): AssistantSafetySignal | undefined {
  const lower = text.toLowerCase();
  const emergencyKeywords = [
    "chest pain",
    "heart attack",
    "can't breathe",
    "cannot breathe",
    "shortness of breath",
    "severe bleeding",
    "unconscious",
    "stroke",
    "sudden numbness",
    "slurred speech",
  ];

  if (emergencyKeywords.some((kw) => lower.includes(kw))) {
    return {
      title: "Urgent Medical Attention Recommended",
      message:
        "The symptoms you described may require immediate emergency medical care. Please visit the nearest Emergency Room or call your local emergency service (112 / 108).",
      actionLabel: "Find Nearest Emergency OPD",
    };
  }
  return undefined;
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    const body = await request.json();
    const { content, action } = body;

    const messageText = (content || action || "").trim();
    const patientId = body.patientId || userId || "pat-current";
    let conversationId = body.conversationId;

    if (!messageText) {
      return NextResponse.json({ error: "Message content or action is required" }, { status: 400 });
    }

    const externalResult = await callExternalAssistantMessage(
      conversationId,
      patientId,
      messageText
    );

    if (externalResult && !isExternalAssistantFailure(externalResult)) {
      const resolvedConversationId = externalResult.session_id || conversationId || `conv_${Date.now()}`;
      const assistantReply = externalResult.assistant_message;
      if (typeof assistantReply !== "string" || !assistantReply.trim()) {
        throw new Error("Assistant returned an invalid response");
      }
      const createdAt = new Date();
      const userMessage: AssistantMessage = {
        id: `msg_${Date.now()}`,
        role: "patient",
        content: messageText,
        createdAt: createdAt.toISOString(),
      };
      const assistantMessage: AssistantMessage = {
        id: `msg_${Date.now() + 1}`,
        role: "assistant",
        content: assistantReply,
        createdAt: new Date().toISOString(),
        safetySignal: detectSafetySignal(messageText),
      };
      let updatedSummary = `Pre-Consultation AI Chatbot Summary:\n• ${messageText}`;

      try {
        const db = await getDatabase();
        const existingConversation = await db
          .collection<MongoConversation>(COLLECTIONS.CONVERSATIONS)
          .findOne({ id: resolvedConversationId });
        updatedSummary = existingConversation?.summary
          ? `${existingConversation.summary}\n• ${messageText}`
          : updatedSummary;

        if (existingConversation) {
          await db.collection<MongoConversation>(COLLECTIONS.CONVERSATIONS).updateOne(
            { id: resolvedConversationId },
            {
              $push: { messages: { $each: [userMessage, assistantMessage] } },
              $set: { summary: updatedSummary, updatedAt: new Date() },
            }
          );
        } else {
          await db.collection<MongoConversation>(COLLECTIONS.CONVERSATIONS).insertOne({
            id: resolvedConversationId,
            patientId,
            title: messageText.slice(0, 40) || "Health Consultation Chat",
            messages: [userMessage, assistantMessage],
            summary: updatedSummary,
            createdAt,
            updatedAt: new Date(),
          });
        }

        await db.collection<MongoClinicalSummary>(COLLECTIONS.CLINICAL_SUMMARIES).updateOne(
          { conversationId: resolvedConversationId },
          {
            $set: {
              id: `cs-${resolvedConversationId}`,
              patientId,
              conversationId: resolvedConversationId,
              source: "chatbot",
              primaryConcern: messageText.slice(0, 100),
              aiChatSummary: updatedSummary,
              updatedAt: new Date(),
            },
            $setOnInsert: { createdAt },
          },
          { upsert: true }
        );
      } catch (persistenceError) {
        console.error("[JIVYYA Assistant persistence failed]", persistenceError);
      }

      return NextResponse.json(
        {
          conversationId: resolvedConversationId,
          message: assistantMessage,
          summary: updatedSummary,
        },
        { status: 200 }
      );
    }

    throw new Error("Assistant returned an unavailable response");
  } catch (error: any) {
    console.error("[MongoDB Assistant Messages POST Error]:", error);
    const safeMessage = "JIVYYA Intelligence is temporarily unavailable. Please try again.";
    return NextResponse.json(
      { error: safeMessage },
      { status: 503 }
    );
  }
}
