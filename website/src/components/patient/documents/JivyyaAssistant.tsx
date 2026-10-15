"use client";

import * as React from "react";
import Link from "next/link";
import { animate } from "animejs";
import {
  AlertTriangle,
  Calendar,
  Check,
  Copy,
  FileText,
  HeartPulse,
  Languages,
  Mic,
  Paperclip,
  Send,
  Sparkles,
  Square,
  X,
  Stethoscope,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MedicalDocumentUploader } from "./MedicalDocumentUploader";
import { PatientDocument, Appointment } from "@/types/healthcare";
import { AssistantMessage } from "@/types/assistant";
import { assistantService } from "@/services/assistantService";
import { clinicalSummaryService } from "@/services/clinicalSummaryService";
import { INDIAN_LANGUAGES, useLanguage } from "@/context/language-context";
import { usePrefersReducedMotion, useMediaQuery } from "@/hooks/use-capabilities";
import { getStoredAppointments, saveStoredAppointment } from "@/data/mock";
import { useUser } from "@clerk/nextjs";

interface Props {
  availableDocuments?: PatientDocument[];
  onContinueIntake?: () => void;
  className?: string;
  fullPage?: boolean;
  patientName?: string;
  patientId?: string;
  activeAppointment?: Appointment | null;
}

function generateAssistantFallbackReply(
  query: string,
  context: {
    patientName: string;
    doctorName: string;
    doctorSpecialty: string;
    doctorFee: string;
    doctorLocation: string;
    doctorRoom: string;
    doctorDegree: string;
    primaryConcern: string;
    duration: string;
    symptomDetails: string;
    severityRating: number;
    chronicConditions: string[];
    medications: string;
    allergies: string;
    tokenNumber: number;
    appointmentSlot: string | null;
  },
  chatMode: "general" | "recent_appointment" = "general"
): string {
  const q = query.toLowerCase();
  const meds = context.medications && context.medications.toLowerCase() !== "none" ? context.medications : null;
  const conditions = context.chronicConditions.length > 0 && !context.chronicConditions.includes("None of the above") ? context.chronicConditions.join(", ") : null;

  const isAppointmentQuery =
    chatMode === "recent_appointment" ||
    q.includes("appointment") ||
    q.includes("visit") ||
    q.includes("doctor") ||
    q.includes("token") ||
    q.includes("dr.") ||
    q.includes("rajesh") ||
    q.includes("room 102");

  if (isAppointmentQuery) {
    if (q.includes("question") || q.includes("ask") || q.includes("help me ask")) {
      let specificTests = "ECG, routine blood work, or imaging";
      if (context.doctorSpecialty.includes("Cardio")) specificTests = "12-lead ECG, Echocardiogram, Lipid profile, Cardiac enzymes";
      else if (context.doctorSpecialty.includes("Neuro")) specificTests = "MRI Brain / Spine, EEG, Nerve Conduction Study";
      else if (context.doctorSpecialty.includes("Pulmon") || context.doctorSpecialty.includes("Chest")) specificTests = "Chest X-Ray, Spirometry (PFT), Pulse Oximetry analysis";
      else if (context.doctorSpecialty.includes("Ortho")) specificTests = "Digital X-Ray of the joint, Serum Calcium & Vitamin D3, MRI";
      else if (context.doctorSpecialty.includes("Derma") || context.doctorSpecialty.includes("Skin")) specificTests = "Dermoscopy, Allergy patch panel, Skin biopsy";
      else if (context.doctorSpecialty.includes("Pediatr")) specificTests = "Pediatric vitals review, CBC, CRP, Urine routine";
      else if (context.doctorSpecialty.includes("Gastro")) specificTests = "Ultrasound Abdomen, LFT, Serum Amylase, Endoscopy review";
      else specificTests = "Complete Blood Count, Fasting Blood Sugar, Renal/Liver panel";

      return `Here are 3 high-impact clinical questions prepared for ${context.doctorName} regarding your ${context.primaryConcern}:\n1. "Given my ${context.primaryConcern.toLowerCase()} (${context.duration}), what is the most likely diagnosis or differential diagnosis?"\n2. "Are diagnostic tests (${specificTests}) indicated today before starting therapy?"\n3. "What lifestyle, diet, or medication precautions should I follow${meds ? ` with my current medications (${meds})` : ""}${conditions ? ` given my history of ${conditions}` : ""}?"`;
    }
    if (q.includes("prepare") || q.includes("appointment") || q.includes("visit") || q.includes("bring") || q.includes("document")) {
      return `To prepare for your visit with ${context.doctorName} (${context.doctorSpecialty}):\n• Location: ${context.doctorLocation} (${context.doctorRoom})\n• Consultation Fee: ${context.doctorFee} (payable at OPD reception)\n• Documents to bring: Government ID / ABHA Health Card, past test reports/imaging, and daily medication strips${meds ? ` (${meds})` : ""}.\n• Arrival: Please report 10 minutes before your slot with Token #${context.tokenNumber}.`;
    }
    if (q.includes("symptom") || q.includes("summar") || q.includes("tell me my symptoms")) {
      return `Here are your recorded clinical intake details:\n• Chief Concern: ${context.primaryConcern} (Duration: ${context.duration}, Severity: ${context.severityRating}/10)\n• Description: "${context.symptomDetails || 'Standard clinical intake'}"\n• Chronic History: ${conditions || "None declared"}\n• Daily Medications: ${meds || "None"}\n• Known Allergies: ${context.allergies || "None"}\n• Attending Clinician: ${context.doctorName} (${context.doctorSpecialty}, ${context.doctorRoom}).`;
    }
    if (q.includes("fast") || q.includes("diet") || q.includes("eat") || q.includes("food")) {
      return `For standard consultations with ${context.doctorSpecialty}, regular light meals and water are fine. However, if ${context.doctorName} requests fasting blood sugar or lipid panels, you may be asked to maintain an 8-10 hour fast before blood collection at the hospital laboratory.`;
    }
    if (q.includes("fee") || q.includes("cost") || q.includes("pay") || q.includes("price")) {
      return `The consultation fee for ${context.doctorName} is **${context.doctorFee}**.\n• Location: ${context.doctorLocation} (${context.doctorRoom})\n• Degree & Credentials: ${context.doctorDegree}\n• Payment can be made at the OPD counter via Cash, Card, or UPI.`;
    }
    return `Regarding your recent appointment with **${context.doctorName}** (${context.doctorRoom}, ${context.doctorSpecialty}):\n• Recorded Concern: ${context.primaryConcern} (${context.duration})\n• Queue Token: #${context.tokenNumber}\n• OPD Fee: ${context.doctorFee}\n\nYou can ask about doctor questions, visit preparation, documents to carry, or dietary precautions!`;
  }

  // General conversational health queries
  if (q.match(/^(hi|hello|hey|namaste|greetings|good morning|good afternoon|good evening)\b/)) {
    return `Namaste ${context.patientName || "there"}! 👋 I am your JIVYYA AI Health Companion.\n\nI can assist you with:\n• Explaining symptoms, conditions, and medical terms\n• Wellness, diet, sleep, and lifestyle recommendations\n• Understanding your lab reports & prescriptions\n• Navigating your upcoming doctor consultations\n\nHow can I help you today?`;
  }

  if (q.includes("who are you") || q.includes("what can you do") || q.includes("help")) {
    return `I am your personal JIVYYA Clinical AI Assistant. You can chat with me normally about symptoms, wellness tips, lab tests, and medical guidance. If you'd like to check details for your recent visit with ${context.doctorName}, you can also select "Recent Appointment" at the top!`;
  }

  if (q.includes("headache") || q.includes("migraine")) {
    return `Headaches can be caused by tension, eye strain, dehydration, stress, or lack of sleep.\n\n• **Immediate Relief:** Rest in a calm, dimly lit room, stay well hydrated, and apply a gentle cool compress.\n• ⚠️ **When to seek urgent care:** If your headache is sudden, explosive, or accompanied by neck stiffness, high fever, or numbness.`;
  }

  if (q.includes("fever") || q.includes("temperature")) {
    return `A fever is your body's immune reaction to fighting an infection.\n\n• Stay well hydrated with water, ORS, or warm soups.\n• Rest and keep your surroundings comfortably cool.\n• ⚠️ **Consult a doctor** if fever remains above 102°F, lasts longer than 3 days, or is accompanied by difficulty breathing or a stiff neck.`;
  }

  if (q.includes("blood pressure") || q.includes("hypertension") || q.includes("bp")) {
    return `Healthy blood pressure management includes:\n• Reducing excess dietary sodium (table salt, papads, pickles, processed foods)\n• Eating potassium-rich fruits and vegetables\n• Regular 30-minute daily walking or light exercise\n• Stress reduction and maintaining regular sleep patterns\n• Consistent medication adherence as prescribed by your doctor.`;
  }

  if (q.includes("diet") || q.includes("nutrition") || q.includes("food")) {
    return `A balanced, wholesome diet is built on:\n• Ample vegetables and fiber-rich greens\n• Healthy proteins (lentils, paneer, eggs, pulses)\n• Complex carbohydrates (millets, oats, brown rice) in moderate portions\n• Drinking 2 to 2.5 liters of clean water daily\n• Limiting deep-fried snacks and refined sugar.`;
  }

  if (q.includes("report") || q.includes("lab") || q.includes("test")) {
    return `You can upload medical documents or lab reports using the paperclip icon below. I can help summarize clinical parameters like Hemoglobin, WBC count, Blood Glucose, or Lipid panels!`;
  }

  return `I understand your query: "${query}". As your JIVYYA health assistant, I'm here to support your daily wellness and explain medical questions.\n\nFeel free to ask more details, or switch to "Recent Appointment" if you need specific guidance for your consultation with ${context.doctorName}!`;
}

const isAskableDoc = (document: PatientDocument) =>
  document.status === "ready_for_review" || document.status === "processed";

const getSpeechLocale = (language: string) =>
  language === "en" ? "en-IN" : `${language}-IN`;

export function JivyyaAssistant({
  availableDocuments = [],
  onContinueIntake,
  className = "",
  fullPage = false,
  patientName: propPatientName,
  patientId: propPatientId,
  activeAppointment: propActiveAppointment,
}: Props) {
  const { user } = useUser();
  const { language, setLanguage, currentLangOption } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const [open, setOpen] = React.useState(false);
  const [chatMode, setChatMode] = React.useState<"general" | "recent_appointment">("general");
  const [messages, setMessages] = React.useState<AssistantMessage[]>([]);
  const [conversationId, setConversationId] = React.useState<string>();
  const [input, setInput] = React.useState("");
  const [selectedDocs, setSelectedDocs] = React.useState<PatientDocument[]>([]);
  const [busy, setBusy] = React.useState(false);
  const [clinicalSummary, setClinicalSummary] = React.useState<string>();
  const [clinicalSummaryBusy, setClinicalSummaryBusy] = React.useState(false);
  const [clinicalSummaryError, setClinicalSummaryError] = React.useState<string>();
  const [summaryCopied, setSummaryCopied] = React.useState(false);
  const [recording, setRecording] = React.useState(false);
  const [transcribing, setTranscribing] = React.useState(false);
  const [error, setError] = React.useState<string>();
  const [failedRequest, setFailedRequest] = React.useState<{ content: string; action?: string }>();
  const [showUploader, setShowUploader] = React.useState(false);
  const [speakingMessageId, setSpeakingMessageId] = React.useState<string>();

  // Active appointment and patient consultation context
  const [activeAppointment, setActiveAppointment] = React.useState<Appointment | null>(
    propActiveAppointment || null
  );

  const refreshActiveContext = React.useCallback(() => {
    if (propActiveAppointment) {
      setActiveAppointment(propActiveAppointment);
      return;
    }
    const apts = getStoredAppointments();
    const active = apts.find((a) => a.status !== "cancelled") || (apts.length > 0 ? apts[0] : null);
    setActiveAppointment(active);
  }, [propActiveAppointment]);

  React.useEffect(() => {
    refreshActiveContext();
    const handleStorageChange = () => refreshActiveContext();
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("jivyya_appointment_booked", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("jivyya_appointment_booked", handleStorageChange);
    };
  }, [refreshActiveContext]);

  const assignedDoc = activeAppointment?.intakeBrief?.assignedDoctor;
  const doctorName = assignedDoc?.name || activeAppointment?.doctorName || "Dr. Rajesh Sharma, MD";
  const doctorSpecialty = assignedDoc?.specialty || activeAppointment?.department || "General Medicine";
  const doctorFee = assignedDoc?.fee || activeAppointment?.doctorFee || "₹600 OPD Fee";
  const doctorLocation = assignedDoc?.location || activeAppointment?.doctorLocation || "Metro Central Hospital, OPD Block A, Floor 1";
  const doctorRoom = activeAppointment?.roomNumber || (assignedDoc?.location?.includes("Room") ? assignedDoc.location : "OPD Room 102");
  const doctorDistance = assignedDoc?.distance || activeAppointment?.doctorDistance || "1.2 km away";
  const doctorDegree = assignedDoc?.degree || activeAppointment?.doctorDegree || "MBBS, MD";
  const primaryConcern = activeAppointment?.intakeBrief?.primaryConcern || activeAppointment?.reason || "General Health Concern";
  const duration = activeAppointment?.intakeBrief?.duration || "1 to 3 days";
  const symptomDetails = activeAppointment?.intakeBrief?.symptomDetails || "";
  const severityRating = activeAppointment?.intakeBrief?.severityRating || 5;
  const chronicConditions = activeAppointment?.intakeBrief?.chronicConditions || [];
  const medications = activeAppointment?.intakeBrief?.currentMedications || "None";
  const allergies = activeAppointment?.intakeBrief?.knownAllergies || "None";
  const tokenNumber = activeAppointment?.tokenNumber || 18;
  const appointmentSlot = activeAppointment ? `${activeAppointment.date} at ${activeAppointment.time}` : null;
  const effectivePatientName = propPatientName || activeAppointment?.patientName || "Patient";

  const patientContext = React.useMemo(() => ({
    patientName: effectivePatientName,
    doctorName,
    doctorSpecialty,
    doctorFee,
    doctorLocation,
    doctorRoom,
    doctorDistance,
    doctorDegree,
    primaryConcern,
    duration,
    symptomDetails,
    severityRating,
    chronicConditions,
    medications,
    allergies,
    tokenNumber,
    appointmentSlot,
  }), [
    effectivePatientName,
    doctorName,
    doctorSpecialty,
    doctorFee,
    doctorLocation,
    doctorRoom,
    doctorDistance,
    doctorDegree,
    primaryConcern,
    duration,
    symptomDetails,
    severityRating,
    chronicConditions,
    medications,
    allergies,
    tokenNumber,
    appointmentSlot,
  ]);

  const panelRef = React.useRef<HTMLDivElement>(null);
  const launcherRef = React.useRef<HTMLButtonElement>(null);
  const endRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const mediaRecorderRef = React.useRef<MediaRecorder | null>(null);
  const speechRecognitionRef = React.useRef<any>(null);
  const audioChunksRef = React.useRef<Blob[]>([]);

  const isFullScreen = !isDesktop && !fullPage;

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }, [messages, busy, reducedMotion]);

  React.useEffect(() => {
    if (open && panelRef.current && !reducedMotion) {
      const params = {
        opacity: [0, 1],
        ...(isFullScreen ? { translateY: [12, 0] } : { translateX: [16, 0] }),
        duration: 220,
        ease: "outQuad",
      } as Parameters<typeof animate>[1];
      animate(panelRef.current, params);
    }
    if (!open) launcherRef.current?.focus();
  }, [open, reducedMotion, isFullScreen]);

  React.useEffect(() => {
    if (fullPage || isDesktop) setOpen(true);
  }, [fullPage, isDesktop]);

  React.useEffect(() => {
    if (!open || !isFullScreen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open, isFullScreen]);

  React.useEffect(
    () => () => {
      mediaRecorderRef.current?.stop();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    },
    []
  );

  const speak = React.useCallback(
    (text: string, messageId?: string) => {
      if (!("speechSynthesis" in window) || !text.trim()) return;

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = getSpeechLocale(language);
      utterance.rate = 0.9;
      utterance.onstart = () => {
        if (messageId) setSpeakingMessageId(messageId);
      };
      utterance.onend = () => {
        if (messageId) setSpeakingMessageId(undefined);
      };
      utterance.onerror = () => {
        if (messageId) setSpeakingMessageId(undefined);
      };
      window.speechSynthesis.speak(utterance);
    },
    [language]
  );

  const send = async (content = input, action?: string) => {
    if ((!content.trim() && !action) || busy) return;
    const optimistic: AssistantMessage = {
      id: `local-${Date.now()}`,
      role: "patient",
      content: content.trim() || action || "",
      createdAt: new Date().toISOString(),
      documents: selectedDocs,
    };
    setMessages((current) => [...current, optimistic]);
    setInput("");
    setBusy(true);
    setError(undefined);
    setFailedRequest(undefined);
    try {
      const result = await assistantService.sendMessage({
        conversationId,
        content: content.trim() || action || "",
        documentIds: selectedDocs.map((document) => document.id),
        language,
        action,
        mode: chatMode,
        messages: messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        context: {
          ...patientContext,
          mode: chatMode,
        },
      });
      setConversationId(result.conversationId);
      setMessages((current) => [...current, result.message]);
      speak(result.message.content, result.message.id);
      setSelectedDocs([]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "JIVYYA Intelligence is temporarily unavailable. Please try again.");
      setFailedRequest({ content: content.trim() || action || "", action });
    } finally {
      setBusy(false);
    }
  };

  const generateClinicalSummary = async () => {
    if (clinicalSummaryBusy) return;

    setClinicalSummaryBusy(true);
    setClinicalSummaryError(undefined);
    setSummaryCopied(false);

    try {
      const summaryContext = [
        {
          role: "patient",
          text: `[Patient Clinical Intake Context]: Patient: ${effectivePatientName}, Chief Complaint: ${primaryConcern} (${duration}, Severity: ${severityRating}/10). Symptoms: "${symptomDetails || 'Standard intake'}". Chronic Conditions: ${chronicConditions.join(", ") || "None"}. Active Medications: ${medications}. Allergies: ${allergies}. Assigned Doctor: ${doctorName} (${doctorSpecialty}, ${doctorRoom}).`,
        },
        ...messages
          .filter((message) => message.content.trim())
          .map((message) => ({ role: message.role, text: message.content.trim() })),
      ];

      const result = await clinicalSummaryService.generateClinicalSummary(summaryContext);
      setClinicalSummary(result.summary);

      if (typeof window !== "undefined" && result.summary) {
        try {
          localStorage.setItem("jivyya_latest_ai_summary", result.summary);
          const apts = getStoredAppointments();
          if (apts.length > 0) {
            const activeApt = apts.find((a) => a.status !== "cancelled") || apts[0];
            const updated = {
              ...activeApt,
              clinicalSummary: result.summary,
              intakeBrief: activeApt.intakeBrief
                ? { ...activeApt.intakeBrief, clinicalSummary: result.summary }
                : undefined,
            };
            saveStoredAppointment(updated);
            fetch("/api/data/appointments", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(updated),
            }).catch(() => {});
          }

          const resolvedPatientId = propPatientId || user?.id || activeAppointment?.patientId || "";
          fetch("/api/data/summaries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              patientId: resolvedPatientId,
              source: "chatbot",
              aiChatSummary: result.summary,
              clinicalNotes: result.summary,
              doctorSummary: result.summary,
            }),
          }).catch(() => {});

          window.dispatchEvent(
            new CustomEvent("jivyya_clinical_summary_updated", { detail: result.summary })
          );
        } catch (storageErr) {
          console.warn("[JIVYYA] Failed to sync clinical summary to doctor desk:", storageErr);
        }
      }
    } catch (reason) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[JIVYYA Clinical Summary request failed]", reason);
      }
      setClinicalSummaryError("Clinical summary service is currently unavailable. Please try again.");
    } finally {
      setClinicalSummaryBusy(false);
    }
  };

  const copyClinicalSummary = async () => {
    if (!clinicalSummary) return;

    try {
      await navigator.clipboard.writeText(clinicalSummary);
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 1800);
    } catch (reason) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[JIVYYA Clinical Summary copy failed]", reason);
      }
    }
  };

  const toggleRecording = async () => {
    if (recording) {
      speechRecognitionRef.current?.stop();
      mediaRecorderRef.current?.stop();
      return;
    }

    const SpeechRecognition = (window as Window & {
      webkitSpeechRecognition?: new () => any;
    }).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      speechRecognitionRef.current = recognition;
      recognition.lang = currentLangOption.code === "en" ? "en-IN" : currentLangOption.code;
      recognition.interimResults = false;
      recognition.continuous = false;
      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results as ArrayLike<{ 0: { transcript: string } }>)
          .map((result: any) => result[0].transcript)
          .join(" ")
          .trim();
        if (transcript) setInput((current) => (current ? `${current} ${transcript}` : transcript));
      };
      recognition.onerror = (event: any) => {
        setError(event.error === "not-allowed" ? "Microphone permission is required." : "Voice input could not be understood.");
      };
      recognition.onend = () => {
        speechRecognitionRef.current = null;
        setRecording(false);
        inputRef.current?.focus();
      };
      recognition.start();
      setError(undefined);
      setRecording(true);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("Voice input is not supported by this browser.");
      return;
    }

    try {
      setError(undefined);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        mediaRecorderRef.current = null;
        setRecording(false);
        setTranscribing(true);

        try {
          const audioBlob = new Blob(audioChunksRef.current, { type: recorder.mimeType || "audio/webm" });
          const formData = new FormData();
          formData.append("file", audioBlob, "voice-message.webm");
          const response = await fetch("/api/speech/transcribe", { method: "POST", body: formData });
          const payload = await response.json().catch(() => null);
          if (!response.ok) throw new Error(payload?.error || "Speech transcription failed.");
          if (!payload?.text?.trim()) throw new Error("No speech was detected. Please try again.");
          setInput((current) => (current ? `${current} ${payload.text.trim()}` : payload.text.trim()));
          inputRef.current?.focus();
        } catch (reason) {
          setError(reason instanceof Error ? reason.message : "Speech transcription failed.");
        } finally {
          setTranscribing(false);
        }
      };
      recorder.start();
      setRecording(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Microphone permission is required.");
    }
  };

  const toggleDocument = (document: PatientDocument) => {
    setSelectedDocs((current) =>
      current.some((item) => item.id === document.id)
        ? current.filter((item) => item.id !== document.id)
        : [...current, document]
    );
  };

  const readyAttachments = selectedDocs.filter(isAskableDoc);

  if (!open) {
    return (
      <button
        ref={launcherRef}
        onClick={() => setOpen(true)}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex min-h-12 items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-dropdown transition hover:bg-brand-700 lg:hidden"
        aria-label="Open JIVYYA Assistant"
      >
        <Sparkles className="h-5 w-5" />
        JIVYYA Assistant
      </button>
    );
  }

  return (
    <div
      ref={panelRef}
      role={isFullScreen ? "dialog" : undefined}
      aria-modal={isFullScreen ? true : undefined}
      aria-label="JIVYYA Assistant"
      className={`flex flex-col overflow-hidden border border-black/[0.08] dark:border-white/[0.1] bg-white/90 dark:bg-[#111a17]/95 backdrop-blur-xl shadow-2xl ${
        fullPage
          ? "h-[calc(100dvh-12rem)] min-h-[560px] rounded-[28px]"
          : isFullScreen
          ? "fixed inset-0 z-50 h-[100dvh] min-h-0 rounded-none"
          : "h-full min-h-[420px] rounded-[26px]"
      } ${className}`}
    >
      {/* Header */}
      <header className="shrink-0 border-b border-black/[0.06] dark:border-white/[0.08] bg-slate-50/80 dark:bg-[#0d1512]/90 backdrop-blur-md px-4 pb-3 pt-3 pt-safe sm:pt-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#14a99d] to-[#0d786f] text-white shadow-md shadow-[#14a99d]/20 ring-1 ring-[#38c9ba]/30">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-sm font-bold tracking-[0.08em] text-slate-900 dark:text-[#ecf3f0] uppercase">
                  JIVYYA Assistant
                </h2>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {!fullPage && (
              <Link
                href="/dashboard/patient/assistant"
                className="hidden rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-[#c5d4cf] hover:bg-slate-200/50 dark:hover:bg-white/10 transition lg:block"
              >
                Open chat
              </Link>
            )}
            {isFullScreen && (
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 dark:text-[#a0b0ab] transition hover:bg-slate-200/50 dark:hover:bg-white/10 hover:text-slate-800 dark:hover:text-white"
                aria-label="Close assistant"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500 dark:text-[#71817c]">
            Health information &amp; visit support
          </p>
          <label className="flex w-fit shrink-0 items-center gap-1.5 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-white/80 dark:bg-[#17221f] px-2 py-1 text-xs text-slate-700 dark:text-[#ecf3f0] shadow-sm backdrop-blur-sm">
            <Languages className="h-3.5 w-3.5 shrink-0 text-[#14a99d] dark:text-[#38c9ba]" />
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as typeof language)}
              className="max-w-[9rem] bg-transparent text-xs outline-none text-slate-800 dark:text-[#ecf3f0]"
              aria-label="Assistant language"
            >
              {INDIAN_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code} className="bg-white dark:bg-[#17221f] text-slate-900 dark:text-[#ecf3f0]">
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-2 flex justify-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={generateClinicalSummary}
            disabled={clinicalSummaryBusy || messages.length === 0}
            className="border-[#14a99d]/30 bg-white/80 text-[#0f766e] hover:bg-[#14a99d]/10 dark:bg-[#17221f] dark:text-[#38c9ba]"
          >
            <Sparkles className={`mr-1.5 h-3.5 w-3.5 ${clinicalSummaryBusy ? "animate-pulse" : ""}`} />
            {clinicalSummaryBusy ? "Generating clinical summary..." : "Generate Clinical Summary"}
          </Button>
        </div>
      </header>

      {/* Mode Selector Tab Bar */}
      <div className="shrink-0 flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.08] bg-slate-100/60 dark:bg-[#0d1613]/70 px-4 py-1.5 text-xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setChatMode("general")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-xl font-medium transition cursor-pointer ${
              chatMode === "general"
                ? "bg-white dark:bg-[#1a2924] text-slate-900 dark:text-white shadow-sm border border-black/[0.06] dark:border-white/10 font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#14a99d] dark:text-[#38c9ba]" />
            <span>General Health Chat</span>
          </button>

          {activeAppointment && (
            <button
              type="button"
              onClick={() => setChatMode("recent_appointment")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl font-medium transition cursor-pointer ${
                chatMode === "recent_appointment"
                  ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/25 font-semibold"
                  : "text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/10"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Recent Appointment</span>
              <span className="text-[10px] opacity-80 font-mono">#{tokenNumber}</span>
            </button>
          )}
        </div>

        {chatMode === "recent_appointment" && (
          <button
            type="button"
            onClick={() => setChatMode("general")}
            className="text-[10px] text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline cursor-pointer"
          >
            Back to General
          </button>
        )}
      </div>

      {/* Option banner to discuss recent appointment in General Mode */}
      {chatMode === "general" && activeAppointment && (
        <div className="mx-4 mt-2 p-2.5 rounded-2xl bg-gradient-to-r from-emerald-50/90 via-teal-50/50 to-transparent dark:from-[#132922] dark:to-transparent border border-emerald-500/20 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-1.5 rounded-xl bg-emerald-600 text-white shrink-0">
              <Stethoscope className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 truncate">
                Upcoming Visit: <span className="font-bold text-slate-900 dark:text-white">{doctorName}</span> ({doctorSpecialty}) &bull; Token #{tokenNumber}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                Need questions to ask, what to bring, or fasting advice?
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setChatMode("recent_appointment")}
            className="shrink-0 px-2.5 py-1 rounded-xl bg-white dark:bg-[#111a17] text-[11px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-[#19332a] transition cursor-pointer shadow-xs"
          >
            Discuss Visit &rarr;
          </button>
        </div>
      )}

      {/* Active Visit Context Banner in Recent Appointment Mode */}
      {chatMode === "recent_appointment" && activeAppointment && (
        <div className="mx-4 mt-2 p-2.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-950/40 dark:to-transparent border border-emerald-500/20 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-1.5 rounded-xl bg-emerald-600 text-white shrink-0">
              <Stethoscope className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-slate-900 dark:text-white truncate text-[11px]">
                {doctorName} &bull; {doctorSpecialty}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {primaryConcern} &bull; Token #{tokenNumber} &bull; {doctorRoom}
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-white dark:bg-[#111a17] px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800 shrink-0">
            Recent Visit Mode
          </span>
        </div>
      )}

      {/* Conversation region */}
      <div
        className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4"
        aria-live="polite"
      >
        {/* Welcome */}
        {messages.length === 0 && (
          <div className="space-y-4">
            {chatMode === "general" ? (
              /* General Health Assistant Welcome */
              <div className="rounded-2xl border border-[#14a99d]/25 dark:border-[#38c9ba]/20 bg-gradient-to-br from-[#14a99d]/10 via-[#14a99d]/5 to-transparent dark:from-[#17221f] dark:to-[#111a17] p-4 text-sm text-slate-800 dark:text-[#ecf3f0] shadow-sm space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    Namaste {effectivePatientName}! 👋
                  </p>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#14a99d]/15 text-[#0f766e] dark:text-[#38c9ba] font-mono">
                    AI Health Companion
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  I&apos;m your personal JIVYYA clinical and health assistant. You can converse normally with me about any health questions, symptoms, dietary advice, or understanding medical reports.
                </p>

                {activeAppointment && (
                  <div className="p-2.5 rounded-xl bg-white/80 dark:bg-[#111a17] border border-emerald-200/60 dark:border-emerald-800/40 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-emerald-700 dark:text-emerald-400">Scheduled Consultation</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200 text-[11px]">
                        {doctorName} &bull; Token #{tokenNumber}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setChatMode("recent_appointment")}
                      className="px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100 cursor-pointer"
                    >
                      Ask about appointment &rarr;
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Recent Appointment Assistant Welcome */
              <div className="rounded-2xl border border-emerald-500/25 dark:border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent dark:from-[#17221f] dark:to-[#111a17] p-4 text-sm text-slate-800 dark:text-[#ecf3f0] shadow-sm space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    Recent Appointment: {doctorName}
                  </p>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 font-bold">
                    Token #{tokenNumber}
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  I have your clinical intake on file for <strong>{doctorName}</strong> ({doctorSpecialty}). Ask me what questions to ask the doctor, visit preparation, documents to carry, or symptom review.
                </p>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-emerald-500/20 text-[11px]">
                  <div className="p-2 rounded-xl bg-white/80 dark:bg-[#111a17] border border-emerald-100 dark:border-white/5">
                    <span className="block text-[9px] uppercase font-bold text-slate-400">Chief Concern</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">
                      {primaryConcern} ({duration})
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/80 dark:bg-[#111a17] border border-emerald-100 dark:border-white/5">
                    <span className="block text-[9px] uppercase font-bold text-slate-400">Location &amp; Fee</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">
                      {doctorRoom} &bull; {doctorFee}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div>
              <p className="mb-2.5 text-xs font-medium text-slate-500 dark:text-[#a0b0ab]">
                {chatMode === "general" ? "Suggested health topics" : "Recent appointment questions"}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(chatMode === "general"
                  ? [
                      {
                        label: "Common causes of headaches",
                        icon: HeartPulse,
                        action: "What are common reasons for mild headaches and when should I see a doctor?",
                      },
                      {
                        label: "Tips for healthy blood pressure",
                        icon: Sparkles,
                        action: "What daily lifestyle habits help maintain healthy blood pressure?",
                      },
                      {
                        label: "Healthy diet & nutrition advice",
                        icon: Sparkles,
                        action: "What is a balanced, healthy daily diet?",
                      },
                      {
                        label: "Explain my medical reports",
                        icon: FileText,
                        action: "Explain my report",
                      },
                      ...(activeAppointment
                        ? [
                            {
                              label: `Questions for ${doctorName.split(",")[0]}`,
                              icon: Stethoscope,
                              action: `Help me ask ${doctorName.split(",")[0]}`,
                              onSelect: () => setChatMode("recent_appointment"),
                            },
                            {
                              label: "Prepare for upcoming visit",
                              icon: Calendar,
                              action: "Prepare for my appointment",
                              onSelect: () => setChatMode("recent_appointment"),
                            },
                          ]
                        : []),
                    ]
                  : [
                      {
                        label: `Questions for ${doctorName.split(",")[0]}`,
                        icon: Stethoscope,
                        action: `Help me ask ${doctorName.split(",")[0]}`,
                      },
                      {
                        label: "Prepare for my visit",
                        icon: Calendar,
                        action: "Prepare for my appointment",
                      },
                      {
                        label: "Review my symptoms & intake",
                        icon: HeartPulse,
                        action: "Tell me my symptoms",
                      },
                      {
                        label: "Do I need to fast?",
                        icon: Sparkles,
                        action: "Do I need to fast before visit?",
                      },
                      {
                        label: "What documents should I bring?",
                        icon: FileText,
                        action: "What documents or reports should I bring?",
                      },
                    ]
                ).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if ("onSelect" in item && typeof item.onSelect === "function") {
                        item.onSelect();
                      }
                      send(item.action, item.action);
                    }}
                    className="flex min-h-11 items-center gap-2.5 rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-white/80 dark:bg-[#17221f] px-3 py-2.5 text-left text-xs font-medium text-slate-700 dark:text-[#ecf3f0] shadow-sm transition hover:border-[#14a99d]/40 dark:hover:border-[#38c9ba]/40 hover:bg-slate-50 dark:hover:bg-[#1d2b27] cursor-pointer"
                  >
                    <item.icon className="h-4 w-4 shrink-0 text-[#14a99d] dark:text-[#38c9ba]" />
                    <span className="leading-snug">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "patient" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-sm shadow-sm ${
                message.role === "patient"
                  ? "bg-gradient-to-r from-[#14a99d] to-[#0f8b81] text-white shadow-md shadow-[#14a99d]/15"
                  : "border border-black/[0.06] dark:border-white/[0.08] bg-slate-100/90 dark:bg-[#17221f] text-slate-900 dark:text-[#ecf3f0]"
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>

              {message.role === "assistant" && (
                <button
                  type="button"
                  onClick={() => speak(message.content, message.id)}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-white/60 dark:bg-[#111a17] px-2 py-1 text-[11px] font-medium text-slate-700 dark:text-[#a0b0ab] transition hover:bg-slate-200/60 dark:hover:bg-[#202e2a]"
                  aria-label={`Read assistant message aloud`}
                  title="Read aloud"
                >
                  <Volume2 className={`h-3.5 w-3.5 ${speakingMessageId === message.id ? "text-[#14a99d] dark:text-[#38c9ba]" : ""}`} />
                  {speakingMessageId === message.id ? "Speaking..." : "Read aloud"}
                </button>
              )}

              {message.documents?.map((document) => (
                <div
                  key={document.id}
                  className="mt-2 flex items-center gap-2 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-white/60 dark:bg-[#111a17] p-2 text-xs text-slate-700 dark:text-[#c5d4cf]"
                >
                  <FileText className="h-4 w-4 shrink-0 text-[#14a99d] dark:text-[#38c9ba]" />
                  {document.name}
                </div>
              ))}

              {message.safetySignal && (
                <div className="mt-3 flex gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                  <div>
                    <strong>{message.safetySignal.title}</strong>
                    <p className="mt-0.5">{message.safetySignal.message}</p>
                  </div>
                </div>
              )}

              {message.actions?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {message.actions.map((item) => (
                    <Button
                      key={item.id}
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        item.id === "continue_intake"
                          ? onContinueIntake?.()
                          : send(item.label, item.id)
                      }
                      className="border-black/[0.08] dark:border-white/[0.1] bg-white/80 dark:bg-[#17221f] text-slate-800 dark:text-[#ecf3f0] hover:bg-slate-100 dark:hover:bg-[#202e2a]"
                    >
                      {item.label}
                    </Button>
                  ))}
                </div>
              ) : null}

              {message.audioUrl ? (
                <audio className="mt-2 h-8 max-w-full" controls src={message.audioUrl} />
              ) : null}
            </div>
          </div>
        ))}

        {(clinicalSummary || clinicalSummaryError) && (
          <section className="rounded-2xl border border-[#14a99d]/25 bg-[#14a99d]/5 p-4 text-sm text-slate-800 dark:border-[#38c9ba]/20 dark:bg-[#17221f] dark:text-[#ecf3f0]" aria-live="polite">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-slate-900 dark:text-white">Clinical Summary</h3>
              {clinicalSummary && (
                <button
                  type="button"
                  onClick={copyClinicalSummary}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white/70 px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-white dark:border-white/[0.1] dark:bg-[#111a17] dark:text-[#c5d4cf] dark:hover:bg-[#202e2a]"
                  aria-label="Copy clinical summary"
                >
                  {summaryCopied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {summaryCopied ? "Copied" : "Copy"}
                </button>
              )}
            </div>
            {clinicalSummary ? (
              <p className="mt-2 whitespace-pre-wrap leading-relaxed">{clinicalSummary}</p>
            ) : (
              <p className="mt-2 text-amber-900 dark:text-amber-200">{clinicalSummaryError}</p>
            )}
          </section>
        )}

        {/* Typing indicator */}
        {busy && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1.5 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-slate-100 dark:bg-[#17221f] px-3.5 py-3">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#14a99d]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#14a99d] [animation-delay:120ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#14a99d] [animation-delay:240ms]" />
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
            {error}
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="text-amber-700 dark:text-amber-300">Your message was not lost.</p>
              {failedRequest && (
                <button
                  type="button"
                  onClick={() => send(failedRequest.content, failedRequest.action)}
                  className="rounded-lg border border-amber-500/30 bg-white dark:bg-[#17221f] px-2.5 py-1.5 font-semibold text-amber-900 dark:text-amber-200 transition hover:bg-amber-100 dark:hover:bg-amber-900/40"
                >
                  Try again
                </button>
              )}
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Inline compact uploader */}
      {showUploader && (
        <div className="shrink-0 border-t border-black/[0.06] dark:border-white/[0.08] p-3">
          <MedicalDocumentUploader
            compact
            onUploadComplete={(documents) => {
              setSelectedDocs((current) => [...current, ...documents]);
              setShowUploader(false);
            }}
            onClose={() => setShowUploader(false)}
          />
        </div>
      )}

      {/* Attachment chips / contextual actions */}
      <div className="shrink-0 border-t border-black/[0.06] dark:border-white/[0.08] bg-slate-50/80 dark:bg-[#0d1512]/90 px-3 pb-1 pt-2 backdrop-blur-sm">
        {selectedDocs.length > 0 ? (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5">
            {selectedDocs.length <= 2 ? (
              selectedDocs.map((document) => (
                <button
                  key={document.id}
                  type="button"
                  onClick={() => setSelectedDocs((current) => current.filter((item) => item.id !== document.id))}
                  className="flex shrink-0 items-center gap-1 rounded-lg border border-black/[0.08] dark:border-white/[0.1] bg-white/80 dark:bg-[#17221f] px-2 py-1 text-xs text-slate-700 dark:text-[#ecf3f0]"
                  aria-label={`Remove ${document.name}`}
                >
                  <FileText className="h-3 w-3 text-[#14a99d] dark:text-[#38c9ba]" />
                  <span className="max-w-[10rem] truncate">{document.name}</span>
                  <X className="h-3 w-3" />
                </button>
              ))
            ) : (
              <button
                type="button"
                onClick={() => setSelectedDocs([])}
                className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[#14a99d]/30 bg-[#14a99d]/10 px-2 py-1 text-xs font-medium text-[#14a99d] dark:text-[#38c9ba]"
                aria-label="Clear attached documents"
              >
                <FileText className="h-3 w-3" />
                {selectedDocs.length} documents selected
                <X className="h-3 w-3" />
              </button>
            )}

            {readyAttachments.length > 0 && !busy && (
              <button
                type="button"
                onClick={() =>
                  send(
                    readyAttachments.length === 1
                      ? "Explain this report"
                      : "Ask JIVYYA about these documents",
                    readyAttachments.length === 1 ? "explain" : "summarize"
                  )
                }
                className="shrink-0 rounded-lg border border-[#14a99d]/30 bg-white dark:bg-[#17221f] px-2 py-1 text-xs font-semibold text-[#14a99d] dark:text-[#38c9ba] transition hover:bg-[#14a99d]/10"
              >
                {readyAttachments.length === 1
                  ? "Explain this report"
                  : "Ask JIVYYA about these documents"}
              </button>
            )}
          </div>
        ) : (
          !showUploader &&
          availableDocuments.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5">
              <span className="shrink-0 text-[11px] text-slate-500 dark:text-[#71817c]">Add context:</span>
              {availableDocuments.slice(0, 4).map((document) => (
                <button
                  key={document.id}
                  type="button"
                  onClick={() => toggleDocument(document)}
                  className={`shrink-0 rounded-lg border px-2 py-1 text-xs transition ${
                    selectedDocs.some((item) => item.id === document.id)
                      ? "border-[#14a99d] bg-[#14a99d]/10 text-[#14a99d] dark:text-[#38c9ba]"
                      : "border-black/[0.08] dark:border-white/[0.1] bg-white/80 dark:bg-[#17221f] text-slate-700 dark:text-[#c5d4cf] hover:border-[#14a99d]/40"
                  }`}
                >
                  {document.name}
                </button>
              ))}
            </div>
          )
        )}
      </div>

      {/* Composer */}
      <footer className="shrink-0 border-t border-black/[0.06] dark:border-white/[0.08] bg-slate-50/90 dark:bg-[#0d1512]/95 backdrop-blur-md px-3 pb-safe pt-2">
        <div className="flex items-end gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            className="min-h-11 min-w-11 shrink-0 text-slate-600 dark:text-[#a0b0ab] hover:bg-slate-200/50 dark:hover:bg-white/10"
            onClick={() => setShowUploader((current) => !current)}
            aria-label="Attach document"
            title="Attach a document"
          >
            <Paperclip className="h-5 w-5" />
          </Button>

          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                send();
              }
            }}
            rows={1}
            className="min-h-11 flex-1 resize-none rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#17221f] px-3 py-2.5 text-sm text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c] focus:border-[#14a99d] focus:outline-none focus:ring-2 focus:ring-[#14a99d]/30"
            placeholder={`Message in ${currentLangOption.name}...`}
            disabled={busy}
          />

          <Button
            variant="ghost"
            size="icon"
            className="min-h-11 min-w-11 shrink-0 text-slate-600 dark:text-[#a0b0ab] hover:bg-slate-200/50 dark:hover:bg-white/10"
            onClick={toggleRecording}
            disabled={busy || transcribing}
            title={recording ? "Stop recording" : transcribing ? "Transcribing voice message" : "Record a voice message"}
            aria-label={recording ? "Stop recording" : "Record a voice message"}
          >
            {recording ? <Square className="h-4 w-4 fill-current text-red-500" /> : <Mic className="h-5 w-5" />}
          </Button>

          <Button
            variant="primary"
            size="icon"
            className="min-h-11 min-w-11 shrink-0 bg-[#14a99d] hover:bg-[#0f8b81] text-white shadow-md shadow-[#14a99d]/20"
            onClick={() => send()}
            disabled={!input.trim() || busy}
            aria-label="Send message"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>

        <p className="mt-1.5 pb-2 text-center text-[10px] leading-relaxed text-slate-500 dark:text-[#71817c]">
          JIVYYA Assistant provides health information and support. It does not replace
          professional medical advice.
        </p>
      </footer>
    </div>
  );
}