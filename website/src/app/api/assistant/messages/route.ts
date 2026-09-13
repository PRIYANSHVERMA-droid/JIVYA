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

const DEFAULT_ASSISTANT_API_BASE_URL = "https://rounds-gone-treasury-initially.trycloudflare.com";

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

function generateContextualAssistantReply(messageText: string, context: Record<string, any>): string {
  const q = messageText.toLowerCase();
  const doctorName = context.doctorName || "your attending physician";
  const specialty = context.specialty || context.department || "Specialist";
  const room = context.roomNumber || "OPD Consultation Room";
  const fee = context.fee || "Standard OPD Fee";
  const location = context.location || "Hospital OPD Wing";
  const concern = context.primaryConcern || "health concern";
  const duration = context.duration ? `(${context.duration})` : "";
  const symptoms = context.symptomDetails ? ` "${context.symptomDetails}"` : "";
  const meds = context.medications && typeof context.medications === "string" && context.medications.trim().toLowerCase() !== "none" ? context.medications.trim() : null;
  const conditions = Array.isArray(context.chronicConditions) && context.chronicConditions.length > 0 && !context.chronicConditions.includes("None of the above") ? context.chronicConditions.join(", ") : null;

  if (q.includes("question") || q.includes("ask") || q.includes("help me ask")) {
    return `Here are 3 high-impact questions prepared for ${doctorName} regarding your ${concern}:\n1. "Given my symptoms of ${concern.toLowerCase()} ${duration}, what is the primary diagnosis or differential diagnosis?"\n2. "Are diagnostic investigations (blood panels, imaging) recommended today before starting treatment?"\n3. "What lifestyle, dietary, or medication adjustments should I follow${meds ? ` with my current medicines (${meds})` : ""}${conditions ? ` given my history of ${conditions}` : ""}?"`;
  }
  if (q.includes("prepare") || q.includes("appointment") || q.includes("visit") || q.includes("what should i bring") || q.includes("document")) {
    return `To prepare for your visit with ${doctorName} (${specialty}):\n• Location: ${location} (${room})\n• Consultation Fee: ${fee} (payable at OPD reception)\n• Documents to bring: Government ID / ABHA Health Card, past lab reports, and current medication strips${meds ? ` (${meds})` : ""}.\n• Arrival: Please arrive 10 minutes before your slot for vitals screening.`;
  }
  if (q.includes("symptom") || q.includes("summar") || q.includes("tell me my symptoms")) {
    return `Here is your recorded clinical intake summary:\n• Chief Concern: ${concern} ${duration}\n• Description:${symptoms || " Standard clinical intake"}\n${conditions ? `• Chronic History: ${conditions}\n` : ""}${meds ? `• Medications: ${meds}\n` : ""}• Attending Doctor: ${doctorName} (${specialty}, ${room}).`;
  }
  if (q.includes("fast") || q.includes("diet") || q.includes("eat") || q.includes("food")) {
    return `For standard consultations with ${specialty}, regular light meals and water are fine. However, if ${doctorName} requests fasting blood sugar or lipid panels, you may be asked to maintain an 8-10 hour fast before blood collection at the lab.`;
  }
  if (q.includes("fee") || q.includes("cost") || q.includes("pay") || q.includes("price")) {
    return `The consultation fee for ${doctorName} is **${fee}**.\n• Location: ${location} (${room})\n• Payment is accepted via UPI, Card, or Cash at the OPD counter.`;
  }
  return `Regarding "${messageText}": Your intake for "${concern}" has been attached to your ABHA profile and is ready for ${doctorName} in ${room} (${location}). Feel free to ask about visit preparation, doctor questions, or dietary instructions!`;
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    const body = await request.json();
    const { content, action, message, context = {} } = body;

    const messageText = (content || message || action || "").trim();
    const patientId = body.patientId || userId || "pat-current";
    let conversationId = body.conversationId;

    if (!messageText) {
      return NextResponse.json({ error: "Message content or action is required" }, { status: 400 });
    }

    let assistantReply: string | undefined;
    let resolvedConversationId = conversationId || `conv_${Date.now()}`;

    try {
      const externalResult = await callExternalAssistantMessage(
        conversationId,
        patientId,
        messageText
      );

      if (externalResult && !isExternalAssistantFailure(externalResult)) {
        if (externalResult.session_id) resolvedConversationId = externalResult.session_id;
        if (typeof externalResult.assistant_message === "string" && externalResult.assistant_message.trim()) {
          assistantReply = externalResult.assistant_message;
        }
      }
    } catch (extError) {
      console.warn("[External Assistant API unreachable, using contextual intelligence]:", extError);
    }

    // Context-aware fallback if external model failed or returned empty
    if (!assistantReply) {
      assistantReply = generateContextualAssistantReply(messageText, context);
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
            primaryConcern: (context.primaryConcern || messageText).slice(0, 100),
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
  } catch (error: any) {
    console.error("[MongoDB Assistant Messages POST Error]:", error);
    const safeMessage = "JIVYYA Intelligence is temporarily unavailable. Please try again.";
    return NextResponse.json(
      { error: safeMessage },
      { status: 503 }
    );
  }
}
