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
      language = "en",
      action,
    } = body;

    const patientId = body.patientId || userId || "pat-current";
    let conversationId = body.conversationId;

    if (!content && !action) {
      return NextResponse.json({ error: "Message content or action is required" }, { status: 400 });
    }

    const db = await getDatabase();

    // 1. Fetch referenced documents if any
    let attachedDocs: PatientDocument[] = [];
    if (Array.isArray(documentIds) && documentIds.length > 0) {
      const rawDocs = await db
        .collection<MongoPatientDocument>(COLLECTIONS.DOCUMENTS)
        .find({ id: { $in: documentIds } })
        .toArray();
      attachedDocs = rawDocs.map(({ _id, ...rest }) => rest as PatientDocument);
    }

    // 2. Locate or initialize conversation in MongoDB
    let conversation: MongoConversation | null = null;
    if (conversationId) {
      conversation = await db
        .collection<MongoConversation>(COLLECTIONS.CONVERSATIONS)
        .findOne({ id: conversationId });
    }

    if (!conversation) {
      conversationId = conversationId || `conv_${Date.now()}`;
      conversation = {
        id: conversationId,
        patientId,
        title: content.slice(0, 40) || "Health Consultation Chat",
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      await db.collection<MongoConversation>(COLLECTIONS.CONVERSATIONS).insertOne(conversation);
    }

    // 3. Construct Patient Message
    const userMessage: AssistantMessage = {
      id: `msg_${Date.now()}`,
      role: "patient",
      content: content || action || "",
      createdAt: new Date().toISOString(),
      documents: attachedDocs.length > 0 ? attachedDocs : undefined,
    };

    // 4. Generate Assistant Response & Safety Signal
    const { reply, actions, summaryFragment } = generateChatResponse(content || action || "", action, attachedDocs);
    const safetySignal = detectSafetySignal(content || "");

    const assistantMessage: AssistantMessage = {
      id: `msg_${Date.now() + 1}`,
      role: "assistant",
      content: reply,
      createdAt: new Date().toISOString(),
      actions,
      safetySignal,
    };

    // 5. Update Chatbot Clinical Summary
    const updatedSummary = conversation.summary
      ? `${conversation.summary}\n• ${summaryFragment || content}`
      : `Pre-Consultation AI Chatbot Summary:\n• ${summaryFragment || content}`;

    // 6. Save updated conversation into MongoDB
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

    // 7. Store / Upsert the Chatbot Clinical Summary into MongoDB clinical_summaries collection
    const summaryId = `cs-${conversationId}`;
    const clinicalSummaryRecord: MongoClinicalSummary = {
      id: summaryId,
      patientId,
      conversationId,
      source: "chatbot",
      primaryConcern: content.slice(0, 100),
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
    return NextResponse.json(
      { error: error.message || "Failed to process assistant message" },
      { status: 500 }
    );
  }
}
