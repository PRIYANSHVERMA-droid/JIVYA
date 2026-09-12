import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db/mongodb";
import {
  COLLECTIONS,
  MongoConversation,
  MongoPatientDocument,
  MongoClinicalSummary,
} from "@/lib/db/models";
import { AssistantMessage, AssistantAction, AssistantSafetySignal } from "@/types/assistant";
import { PatientDocument } from "@/types/healthcare";

export const dynamic = "force-dynamic";

const DEFAULT_ASSISTANT_API_BASE_URL = "https://receive-ref-parking-graph.trycloudflare.com";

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

function generateChatResponse(
  content: string,
  action?: string,
  docs: PatientDocument[] = []
): { reply: string; actions?: AssistantAction[]; summaryFragment?: string } {
  const lower = content.toLowerCase();

  if (action === "explain" || lower.includes("explain")) {
    if (docs.length > 0) {
      const doc = docs[0];
      const paramsList = doc.extractedData?.parameters?.map((p) => `${p.name}: ${p.value} ${p.unit || ""}`).join(", ");
      return {
        reply: `Here is an explanation of your **${doc.name}** (${doc.documentType || "Medical Document"}):\n\n${doc.extractedData?.summary || "The document has been verified and safely stored."}\n\n${paramsList ? `Key Clinical Findings: ${paramsList}.` : ""} Please note that all lab results should be reviewed in person with your treating physician.`,
        actions: [
          { id: "prepare_visit", label: "Prepare visit questions" },
          { id: "continue_intake", label: "Add to pre-consult intake" },
        ],
        summaryFragment: `Reviewed ${doc.name} with patient. Document findings discussed.`,
      };
    }
    return {
      reply: "Please select or upload a document (lab report, prescription, or scan) from your library that you'd like me to explain.",
      actions: [{ id: "view_document", label: "Select a document" }],
    };
  }

  if (action === "summarize" || lower.includes("summarize")) {
    return {
      reply: `Here is a clinical summary of your health profile: You have active records stored in your health locker. Your symptoms and uploaded reports have been compiled into your digital pre-consultation brief for your next doctor appointment.`,
      actions: [
        { id: "prepare_visit", label: "Questions for doctor" },
        { id: "review_history", label: "View medical history" },
      ],
      summaryFragment: "Patient requested clinical summary of existing medical documents.",
    };
  }

  if (lower.includes("chest") || lower.includes("pain") || lower.includes("cough") || lower.includes("fever") || lower.includes("headache")) {
    return {
      reply: `I have noted your reported symptoms ("${content}"). I have recorded this in your digital pre-consultation summary so your doctor can review it directly before your consultation starts. How long have you been experiencing this, and is the intensity mild, moderate, or severe?`,
      actions: [
        { id: "continue_intake", label: "Submit symptom details" },
        { id: "prepare_visit", label: "Prepare questions for doctor" },
      ],
      summaryFragment: `Patient reported: "${content}". Recorded for OPD doctor evaluation.`,
    };
  }

  return {
    reply: `I have received your message. I am your JIVYYA Health Assistant, connected directly to your clinical records. I can explain your diagnostic reports, summarize your medical history for your doctor, or record your symptoms for your pre-consultation brief.`,
    actions: [
      { id: "summarize", label: "Summarize my health record" },
      { id: "prepare_visit", label: "Prepare for upcoming visit" },
    ],
    summaryFragment: `Patient inquiry: "${content}".`,
  };
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    const body = await request.json();
    const {
      content,
      documentIds = [],
      action,
    } = body;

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
    ).catch((error) => {
      console.warn("[Assistant Messages External Fallback]:", error.message);
      return null;
    });

    if (externalResult && !isExternalAssistantFailure(externalResult)) {
      const resolvedConversationId = externalResult.session_id || conversationId || `conv_${Date.now()}`;
      const assistantReply = externalResult.assistant_message || "I’ve noted your message and am ready to help with your next step.";
      const createdAt = new Date();
      const db = await getDatabase();
      const existingConversation = await db
        .collection<MongoConversation>(COLLECTIONS.CONVERSATIONS)
        .findOne({ id: resolvedConversationId });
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
      const updatedSummary = existingConversation?.summary
        ? `${existingConversation.summary}\n• ${messageText}`
        : `Pre-Consultation AI Chatbot Summary:\n• ${messageText}`;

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

      return NextResponse.json(
        {
          conversationId: resolvedConversationId,
          message: assistantMessage,
          summary: updatedSummary,
        },
        { status: 200 }
      );
    }

    const db = await getDatabase();

    let attachedDocs: PatientDocument[] = [];
    if (Array.isArray(documentIds) && documentIds.length > 0) {
      const rawDocs = await db
        .collection<MongoPatientDocument>(COLLECTIONS.DOCUMENTS)
        .find({ id: { $in: documentIds } })
        .toArray();
      attachedDocs = rawDocs.map(({ _id, ...rest }) => rest as PatientDocument);
    }

    let conversation: MongoConversation | null = null;
    if (conversationId) {
      conversation = await db.collection<MongoConversation>(COLLECTIONS.CONVERSATIONS).findOne({ id: conversationId });
    }

    if (!conversation) {
      conversationId = conversationId || `conv_${Date.now()}`;
      conversation = {
        id: conversationId,
        patientId,
        title: messageText.slice(0, 40) || "Health Consultation Chat",
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      await db.collection<MongoConversation>(COLLECTIONS.CONVERSATIONS).insertOne(conversation);
    }

    const userMessage: AssistantMessage = {
      id: `msg_${Date.now()}`,
      role: "patient",
      content: messageText,
      createdAt: new Date().toISOString(),
      documents: attachedDocs.length > 0 ? attachedDocs : undefined,
    };

    const { reply, actions, summaryFragment } = generateChatResponse(messageText, action, attachedDocs);
    const safetySignal = detectSafetySignal(messageText);

    const assistantMessage: AssistantMessage = {
      id: `msg_${Date.now() + 1}`,
      role: "assistant",
      content: reply,
      createdAt: new Date().toISOString(),
      actions,
      safetySignal,
    };

    const updatedSummary = conversation.summary
      ? `${conversation.summary}\n• ${summaryFragment || messageText}`
      : `Pre-Consultation AI Chatbot Summary:\n• ${summaryFragment || messageText}`;

    await db.collection<MongoConversation>(COLLECTIONS.CONVERSATIONS).updateOne(
      { id: conversationId },
      {
        $push: { messages: { $each: [userMessage, assistantMessage] } },
        $set: {
          summary: updatedSummary,
          updatedAt: new Date(),
        },
      }
    );

    const summaryId = `cs-${conversationId}`;
    const clinicalSummaryRecord: MongoClinicalSummary = {
      id: summaryId,
      patientId,
      conversationId,
      source: "chatbot",
      primaryConcern: messageText.slice(0, 100),
      aiChatSummary: updatedSummary,
      createdAt: conversation.createdAt || new Date(),
      updatedAt: new Date(),
    };

    await db.collection<MongoClinicalSummary>(COLLECTIONS.CLINICAL_SUMMARIES).updateOne(
      { conversationId },
      { $set: clinicalSummaryRecord },
      { upsert: true }
    );

    return NextResponse.json(
      {
        conversationId,
        message: assistantMessage,
        summary: updatedSummary,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[MongoDB Assistant Messages POST Error]:", error);
    const errorMessage = String(error?.message || "");
    const safeMessage = /ssl|tls|socket|fetch failed|network/i.test(errorMessage)
      ? "JIVYYA Assistant is temporarily unavailable. Please try again in a moment."
      : errorMessage || "Failed to process assistant message";
    return NextResponse.json(
      { error: safeMessage },
      { status: 500 }
    );
  }
}
