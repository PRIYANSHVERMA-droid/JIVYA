import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db/store";
import {
  COLLECTIONS,
  ConversationRecord,
  ClinicalSummaryRecord,
} from "@/lib/db/models";
import { AssistantMessage, AssistantSafetySignal } from "@/types/assistant";

export const dynamic = "force-dynamic";

interface ClinicalChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ClinicalChatResponse {
  response: string;
  extracted_information?: {
    entities: Array<{
      id: string;
      text: string;
      label: string;
      start: number;
      end: number;
      assertion: string;
    }>;
    relations: Array<{
      subject: string;
      relation: string;
      object: string;
    }>;
  };
  safety?: {
    red_flag: boolean;
    reason: string | null;
    action_recommended: string | null;
  };
}

async function callExternalAssistantMessage(
  messageText: string,
  history: Array<{ role: string; content: string }> = []
): Promise<ClinicalChatResponse> {
  const baseUrl = process.env.JIVYYA_ASSISTANT_API_BASE_URL || "";
  if (!baseUrl) {
    throw new Error("Assistant API URL is not configured (missing JIVYYA_ASSISTANT_API_BASE_URL)");
  }
  const origin = baseUrl.replace(/\/$/, "");

  // Build conversation array for the model
  const conversation: ClinicalChatMessage[] = [
    ...history.slice(-10).map((m): ClinicalChatMessage => ({
      role: (m.role === "patient" ? "user" : m.role) as "user" | "assistant",
      content: String(m.content || "").trim(),
    })),
    {
      role: "user",
      content: String(messageText).trim(),
    },
  ].filter((m): m is ClinicalChatMessage => m.content.length > 0);

  const response = await fetch(`${origin}/api/clinical/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ conversation }),
    cache: "no-store",
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload) {
    throw new Error(payload?.detail || payload?.error || `Assistant model error (${response.status})`);
  }

  return payload;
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
    const { content, action, message, context = {}, mode, bookingDetails, messages: clientMessages } = body;

    const messageText = (content || message || action || "").trim();
    const patientId = body.patientId || userId;
    let conversationId = body.conversationId;

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID is required" }, { status: 400 });
    }

    if (!messageText) {
      return NextResponse.json({ error: "Message content or action is required" }, { status: 400 });
    }

    let assistantReply: string | undefined;
    let externalSafety: any = null;
    let extractedInfo: any = null;
    let resolvedConversationId = conversationId || `conv_${Date.now()}`;

    // Collect prior conversation messages to maintain multi-turn context with the model
    let priorMessages: Array<{ role: string; content: string }> = [];
    if (Array.isArray(clientMessages) && clientMessages.length > 0) {
      priorMessages = clientMessages.map((m: any) => ({
        role: m.role === "patient" ? "user" : m.role,
        content: m.content || m.text || "",
      }));
    } else if (conversationId) {
      try {
        const db = await getDatabase();
        const existing = await db
          .collection<ConversationRecord>(COLLECTIONS.CONVERSATIONS)
          .findOne({ id: conversationId });
        if (existing && Array.isArray(existing.messages)) {
          priorMessages = existing.messages.map((m) => ({
            role: m.role === "patient" ? "user" : m.role,
            content: m.content,
          }));
        }
      } catch (dbReadErr) {
        console.warn("[Database read history error]:", dbReadErr);
      }
    }

    // The external clinical model is the only source of assistant replies.
    try {
      const modelResult = await callExternalAssistantMessage(messageText, priorMessages);
      if (modelResult && typeof modelResult.response === "string" && modelResult.response.trim()) {
        assistantReply = modelResult.response.trim();
        externalSafety = modelResult.safety;
        extractedInfo = modelResult.extracted_information;
      }
    } catch (extError) {
      console.error("[External Assistant Model unreachable]:", extError);
    }

    // Never synthesize a hardcoded chat response when the model did not answer.
    if (!assistantReply) {
      return NextResponse.json(
        { error: "JIVYYA Intelligence is temporarily unavailable. Please try again." },
        { status: 503 }
      );
    }

    const createdAt = new Date();
    const userMessage: AssistantMessage = {
      id: `msg_${Date.now()}`,
      role: "patient",
      content: messageText,
      createdAt: createdAt.toISOString(),
    };

    const safetySignal =
      externalSafety?.red_flag
        ? {
            title: "Clinical Safety Warning",
            message:
              externalSafety.reason ||
              externalSafety.action_recommended ||
              "Emergency symptoms detected. Immediate medical evaluation is recommended.",
            actionLabel: "Urgent Medical Care Advised",
          }
        : detectSafetySignal(messageText);

    const assistantMessage: AssistantMessage = {
      id: `msg_${Date.now() + 1}`,
      role: "assistant",
      content: assistantReply,
      createdAt: new Date().toISOString(),
      safetySignal,
    };
    let updatedSummary = `Pre-Consultation AI Chatbot Summary:\n• ${messageText}`;

    try {
      const db = await getDatabase();
      const existingConversation = await db
        .collection<ConversationRecord>(COLLECTIONS.CONVERSATIONS)
        .findOne({ id: resolvedConversationId });
      updatedSummary = existingConversation?.summary
        ? `${existingConversation.summary}\n• ${messageText}`
        : updatedSummary;

      if (existingConversation) {
        await db.collection<ConversationRecord>(COLLECTIONS.CONVERSATIONS).updateOne(
          { id: resolvedConversationId },
          {
            $push: { messages: { $each: [userMessage, assistantMessage] } },
            $set: { summary: updatedSummary, updatedAt: new Date() },
          }
        );
      } else {
        await db.collection<ConversationRecord>(COLLECTIONS.CONVERSATIONS).insertOne({
          id: resolvedConversationId,
          patientId,
          title: messageText.slice(0, 40) || "Health Consultation Chat",
          messages: [userMessage, assistantMessage],
          summary: updatedSummary,
          createdAt,
          updatedAt: new Date(),
        });
      }

      await db.collection<ClinicalSummaryRecord>(COLLECTIONS.CLINICAL_SUMMARIES).updateOne(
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
    console.error("[Assistant Messages POST Error]:", error);
    const safeMessage = "JIVYYA Intelligence is temporarily unavailable. Please try again.";
    return NextResponse.json(
      { error: safeMessage },
      { status: 503 }
    );
  }
}
