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

const DEFAULT_ASSISTANT_API_BASE_URL = "https://deserve-everything-beans-enb.trycloudflare.com";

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
  const baseUrl = process.env.JIVYYA_ASSISTANT_API_BASE_URL || DEFAULT_ASSISTANT_API_BASE_URL;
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

function generateBookingAssistantReply(messageText: string, context: Record<string, any>): string {
  const q = messageText.toLowerCase();
  const doctorName = context.doctorName || "your assigned clinician";
  const specialty = context.specialty || context.department || "General Medicine";
  const room = context.roomNumber || "OPD Consultation Room";
  const fee = context.fee || "Standard OPD Fee";
  const location = context.location || "Hospital OPD Wing";
  const distance = context.distance ? ` (${context.distance})` : "";
  const concern = context.primaryConcern || "health concern";
  const duration = context.duration ? ` (${context.duration})` : "";
  const date = context.preferredDate || context.date || "your selected date";
  const time = context.preferredTime || context.time || "your selected time";
  const meds = context.medications && typeof context.medications === "string" && context.medications.trim().toLowerCase() !== "none" ? context.medications.trim() : null;
  const conditions = Array.isArray(context.chronicConditions) && context.chronicConditions.length > 0 && !context.chronicConditions.includes("None of the above") ? context.chronicConditions.join(", ") : null;

  // Appointment-specific questions to ask
  if (q.includes("question") || q.includes("ask") || q.includes("what should i ask")) {
    let specificTests = "Routine blood panel, metabolic panel, or imaging";
    if (specialty.includes("Cardio")) specificTests = "12-lead ECG, Echocardiogram, Lipid profile, Cardiac enzymes";
    else if (specialty.includes("Neuro")) specificTests = "MRI Brain/Spine, EEG, Nerve Conduction Study";
    else if (specialty.includes("Pulmon") || specialty.includes("Chest")) specificTests = "Chest X-Ray, Spirometry (PFT), Pulse Oximetry analysis";
    else if (specialty.includes("Ortho")) specificTests = "Digital Joint X-Ray, Serum Calcium & Vitamin D3, MRI";
    else if (specialty.includes("Derma") || specialty.includes("Skin")) specificTests = "Dermoscopy, Allergy patch panel, Skin scraping";
    else if (specialty.includes("Pediatr")) specificTests = "Pediatric vitals review, CBC, CRP, Urine routine";
    else if (specialty.includes("Gastro")) specificTests = "Ultrasound Abdomen, Liver Function Tests (LFT), Endoscopy";
    else specificTests = "Complete Blood Count (CBC), Fasting Blood Glucose, Vital Sign Panel";

    return `Here are 3 clinically tailored questions to ask ${doctorName} during your upcoming appointment for ${concern}:\n\n1. "Given my ${concern.toLowerCase()}${duration}, what is your primary clinical assessment or differential diagnosis?"\n2. "Are diagnostic tests (${specificTests}) required today before initiating medication?"\n3. "What lifestyle, dietary, or activity precautions should I adopt${meds ? ` while on my current medications (${meds})` : ""}${conditions ? ` given my history of ${conditions}` : ""}?"`;
  }

  // What to bring / documents
  if (q.includes("bring") || q.includes("carry") || q.includes("document") || q.includes("report") || q.includes("paper")) {
    return `For your scheduled consultation with ${doctorName} on ${date} at ${time}:\n• Location: ${location} (${room}${distance})\n• Identification: Government ID / Ayushman Bharat ABHA Card\n• Medical History: Past prescriptions, diagnostic reports, and current medication strips${meds ? ` (noted: ${meds})` : ""}\n• Consultation Slip: Your digital token & receipt (generated upon confirming in Stage 5).`;
  }

  // Fasting and dietary preparation
  if (q.includes("fast") || q.includes("diet") || q.includes("eat") || q.includes("food") || q.includes("water") || q.includes("drink")) {
    return `For your visit with ${doctorName} (${specialty}):\n• Standard light meals and water are permissible prior to consultation.\n• If ${specialty} requests fasting blood sugar, lipid panels, or ultrasound, an 8-10 hour fast may be recommended before hospital laboratory sampling.\n• Please continue all critical prescribed medications with sips of water unless specifically directed otherwise.`;
  }

  // Fees and payment
  if (q.includes("fee") || q.includes("cost") || q.includes("pay") || q.includes("price") || q.includes("charge")) {
    return `The OPD consultation fee for ${doctorName} is **${fee}**.\n• Location: ${location} (${room})\n• Payment Methods: UPI, Debit/Credit Card, or Cash at the OPD registration counter prior to room entry.`;
  }

  // Room / Location / Slot
  if (q.includes("room") || q.includes("where") || q.includes("location") || q.includes("slot") || q.includes("time") || q.includes("date") || q.includes("when")) {
    return `Appointment booking summary:\n• Doctor: ${doctorName} (${specialty})\n• Slot: ${date} at ${time}\n• Room: ${room}\n• Facility: ${location}${distance}\n• Consultation Fee: ${fee}\n• Arrival: Please arrive 10 minutes early for vitals triage at the OPD desk.`;
  }

  // Symptoms and intake summary for this booking
  if (q.includes("symptom") || q.includes("summar") || q.includes("intake") || q.includes("reason") || q.includes("concern")) {
    return `Clinical intake recorded for this appointment:\n• Primary Concern: ${concern}${duration}\n• Clinician: ${doctorName} (${specialty}, ${room})\n• Chronic Conditions: ${conditions || "None declared"}\n• Medications: ${meds || "None"}\n• Next Step: Proceed to Stage 5 to confirm and issue your official OPD token.`;
  }

  // Strict boundary: Only talk about the appointment being booked
  return `I am your dedicated appointment booking assistant for your upcoming consultation with **${doctorName}** (${specialty}) for **${concern}**.\n\nI can assist you with:\n• Recommended questions to ask Dr. ${doctorName.split(" ").slice(-1)[0] || doctorName}\n• Documents and reports to bring to ${room}\n• Fasting and pre-consultation guidelines\n• Consultation fee (${fee}) and payment methods\n• Confirmation details for your slot on ${date} at ${time}\n\nHow can I help you prepare for this visit?`;
}

function generateRecentAppointmentReply(messageText: string, context: Record<string, any>): string {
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
  const token = context.tokenNumber ? `Token #${context.tokenNumber}` : "your assigned token";
  const slot = context.appointmentSlot ? ` (${context.appointmentSlot})` : "";

  if (q.includes("question") || q.includes("ask") || q.includes("help me ask")) {
    return `Here are 3 clinical questions prepared for your recent visit with ${doctorName} regarding ${concern}:\n1. "Given my symptoms of ${concern.toLowerCase()} ${duration}, what is the primary diagnosis or differential diagnosis?"\n2. "Are diagnostic investigations (blood panels, imaging) recommended today before starting treatment?"\n3. "What lifestyle, dietary, or medication adjustments should I follow${meds ? ` with my current medicines (${meds})` : ""}${conditions ? ` given my history of ${conditions}` : ""}?"`;
  }
  if (q.includes("prepare") || q.includes("appointment") || q.includes("visit") || q.includes("what should i bring") || q.includes("document")) {
    return `To prepare for your visit with ${doctorName} (${specialty}):\n• Slot & Token: ${token}${slot}\n• Location: ${location} (${room})\n• Consultation Fee: ${fee} (payable at OPD reception)\n• Documents to bring: Government ID / ABHA Health Card, past lab reports, and current medication strips${meds ? ` (${meds})` : ""}.\n• Arrival: Please arrive 10 minutes before your slot for vitals screening.`;
  }
  if (q.includes("symptom") || q.includes("summar") || q.includes("tell me my symptoms")) {
    return `Here is your recorded clinical intake summary:\n• Chief Concern: ${concern} ${duration}\n• Details:${symptoms || " Standard clinical intake"}\n${conditions ? `• Chronic History: ${conditions}\n` : ""}${meds ? `• Medications: ${meds}\n` : ""}• Attending Doctor: ${doctorName} (${specialty}, ${room})\n• Queue Token: ${token}.`;
  }
  if (q.includes("fast") || q.includes("diet") || q.includes("eat") || q.includes("food")) {
    return `For standard consultations with ${specialty}, regular light meals and water are fine. However, if ${doctorName} requests fasting blood sugar or lipid panels, you may be asked to maintain an 8-10 hour fast before blood collection at the lab.`;
  }
  if (q.includes("fee") || q.includes("cost") || q.includes("pay") || q.includes("price")) {
    return `The consultation fee for ${doctorName} is **${fee}**.\n• Location: ${location} (${room})\n• Payment is accepted via UPI, Card, or Cash at the OPD counter.`;
  }
  if (q.includes("token") || q.includes("queue") || q.includes("room") || q.includes("where")) {
    return `Your appointment details:\n• Doctor: ${doctorName} (${specialty})\n• Room: ${room} (${location})\n• Token: ${token}\n• Schedule: ${slot || "Scheduled today"}`;
  }

  return `Regarding your recent appointment with **${doctorName}** (${specialty}, ${room}):\n• Reason for visit: ${concern} ${duration}\n• Queue Status: ${token}\n• Fee: ${fee}\n\nYou can ask me what questions to ask the doctor, what documents to bring, fasting guidelines, or room directions!`;
}

function generateGeneralHealthReply(messageText: string, context: Record<string, any>): string {
  const q = messageText.toLowerCase();

  // Greetings & small talk
  if (q.match(/^(hi|hello|hey|namaste|greetings|good morning|good afternoon|good evening)\b/)) {
    const patientName = context.patientName && context.patientName !== "Patient" ? ` ${context.patientName}` : "";
    return `Namaste${patientName}! 👋 I am your JIVYYA AI Health Assistant.\n\nI can help you with:\n• Explaining symptoms and general medical conditions\n• Clarifying lab test results and medical terms\n• Wellness, diet, and lifestyle recommendations\n• Navigating OPD visits and ABHA health records\n\n*Note: You also have an option to ask about your recent appointment anytime! How can I assist you today?*`;
  }

  if (q.includes("who are you") || q.includes("what can you do") || q.includes("help")) {
    return `I am your personal JIVYYA Health Companion powered by clinical AI. You can converse with me normally about:\n• Any symptoms or health questions you have\n• Understanding your lab reports & prescriptions\n• Nutrition, hydration, sleep, and physical activity tips\n• Information on your recent appointment or doctor consultation\n\nFeel free to ask me anything!`;
  }

  if (q.includes("thank") || q.includes("thanks")) {
    return `You're very welcome! Stay healthy, and feel free to reach out anytime if you have more questions about your health, lab reports, or appointments.`;
  }

  // Symptom / condition exploration
  if (q.includes("headache") || q.includes("migraine")) {
    return `Headaches can stem from tension, dehydration, eye strain, lack of sleep, or sinus congestion. Migraines may also present with sensitivity to light or nausea.\n\n**Helpful home care:**\n• Rest in a quiet, dark room\n• Drink plenty of water\n• Apply a cold or warm compress to forehead or neck\n\n⚠️ *Red flag warning:* If your headache is sudden and unusually severe ("thunderclap"), accompanied by high fever, stiff neck, confusion, or weakness, please seek immediate emergency medical care.`;
  }

  if (q.includes("fever") || q.includes("temperature") || q.includes("chills")) {
    return `A fever is generally the body's natural defense against infection.\n\n**Care guidelines:**\n• Stay well-hydrated with water, electrolyte drinks, or warm broths\n• Rest and wear lightweight, breathable clothing\n• Over-the-counter paracetamol can help reduce discomfort, but always follow package instructions or clinician guidance\n\n⚠️ *Consult a doctor promptly* if fever exceeds 102°F (38.9°C), persists for more than 3 days, or is paired with breathing difficulty, chest pain, or a severe stiff neck.`;
  }

  if (q.includes("cough") || q.includes("cold") || q.includes("sore throat")) {
    return `Coughs and colds are frequently caused by viral upper respiratory infections.\n\n**Soothing steps:**\n• Warm saline gargles 2-3 times daily for sore throat\n• Honey in warm water or ginger tea (for adults and children over 1 year)\n• Steam inhalation to loosen nasal congestion\n• Rest and maintain good hydration\n\n⚠️ *Seek medical attention* if you experience shortness of breath, chest tightness, blood in phlegm, or symptoms lasting over 10-14 days.`;
  }

  if (q.includes("diabetes") || q.includes("sugar") || q.includes("glucose")) {
    return `Managing blood sugar involves a holistic balance of nutrition, physical activity, medication adherence, and regular monitoring:\n• **Nutrition:** Focus on high-fiber foods (whole grains, vegetables, lentils) and minimize refined carbohydrates and sugary beverages.\n• **Physical Activity:** Aim for at least 150 minutes of moderate aerobic exercise (like brisk walking) each week.\n• **Routine Screening:** Fasting blood sugar, postprandial glucose, and HbA1c tests every 3-6 months.\n\nAlways consult your endocrinologist or general physician for personalized target ranges.`;
  }

  if (q.includes("blood pressure") || q.includes("hypertension") || q.includes("bp")) {
    return `Blood pressure is a key vital sign. A normal reading for most adults is under 120/80 mmHg.\n\n**Heart-healthy habits:**\n• Reduce dietary sodium (salt) intake\n• Consume potassium-rich foods like leafy greens, bananas, and lentils\n• Engage in daily light-to-moderate exercise\n• Practice stress-reduction techniques and ensure 7-8 hours of quality sleep\n• Take prescribed antihypertensive medications consistently as advised by your doctor.`;
  }

  if (q.includes("diet") || q.includes("food") || q.includes("nutrition") || q.includes("eat")) {
    return `A balanced, nutritious diet supports immune function, energy levels, and long-term health:\n• **Plate balance:** Half your plate with colorful vegetables and salads, one-quarter lean protein (pulses, paneer, eggs, fish), and one-quarter complex whole grains.\n• **Hydration:** Aim for 2 to 2.5 liters of water daily, adjusted for climate and physical activity.\n• **Moderation:** Limit ultra-processed snacks, high sodium, and refined sugar.\n\nIf you have specific conditions like diabetes or kidney concerns, dietary advice should be tailored with your physician.`;
  }

  if (q.includes("sleep") || q.includes("insomnia") || q.includes("tired") || q.includes("fatigue")) {
    return `Quality sleep is vital for cellular repair and mental clarity. For healthy sleep hygiene:\n• Maintain a consistent sleep schedule, even on weekends\n• Limit screen time and blue light exposure 1 hour before bed\n• Avoid heavy meals and caffeine late in the evening\n• Keep your sleeping space dark, quiet, and cool\n\nIf persistent daytime fatigue continues despite adequate sleep, consider a routine health checkup (including Hemoglobin, Thyroid TSH, and Vitamin D/B12).`;
  }

  if (q.includes("report") || q.includes("lab") || q.includes("test") || q.includes("cbc")) {
    return `I can help explain laboratory reports and clinical terms! You can attach documents or ask about specific values (like Hemoglobin, WBC, Platelets, Lipid Profile, or Creatinine).\n\n*Reminder: AI explanations are for educational clarity; diagnostic interpretation should always be confirmed by your doctor.*`;
  }

  // General conversational health response
  return `I understand you're asking about "${messageText}". As your JIVYYA health assistant, I'm here to support your wellness, explain medical concepts, or help you understand symptoms.\n\nFeel free to provide more context, or if you'd like to discuss your recent doctor appointment or visit preparation, simply let me know or click "Recent Appointment"!`;
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    const body = await request.json();
    const { content, action, message, context = {}, mode, bookingDetails, messages: clientMessages } = body;

    const messageText = (content || message || action || "").trim();
    const patientId = body.patientId || userId || "pat-current";
    let conversationId = body.conversationId;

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
          .collection<MongoConversation>(COLLECTIONS.CONVERSATIONS)
          .findOne({ id: conversationId });
        if (existing && Array.isArray(existing.messages)) {
          priorMessages = existing.messages.map((m) => ({
            role: m.role === "patient" ? "user" : m.role,
            content: m.content,
          }));
        }
      } catch (dbReadErr) {
        console.warn("[MongoDB read history error]:", dbReadErr);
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
