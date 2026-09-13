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
import { PatientDocument } from "@/types/healthcare";
import { AssistantMessage } from "@/types/assistant";
import { assistantService } from "@/services/assistantService";
import { clinicalSummaryService } from "@/services/clinicalSummaryService";
import { INDIAN_LANGUAGES, useLanguage } from "@/context/language-context";
import { usePrefersReducedMotion, useMediaQuery } from "@/hooks/use-capabilities";
import { getStoredAppointments, saveStoredAppointment } from "@/data/mock";

interface Props {
  availableDocuments?: PatientDocument[];
  onContinueIntake?: () => void;
  className?: string;
  fullPage?: boolean;
}

const quickActions = [
  { label: "Tell me my symptoms", icon: HeartPulse },
  { label: "Explain my report", icon: FileText },
  { label: "Summarize my documents", icon: Sparkles },
  { label: "Prepare for my appointment", icon: Calendar },
  { label: "Help me ask my doctor", icon: Stethoscope },
];

const isAskableDoc = (document: PatientDocument) =>
  document.status === "ready_for_review" || document.status === "processed";

const getSpeechLocale = (language: string) =>
  language === "en" ? "en-IN" : `${language}-IN`;

export function JivyyaAssistant({
  availableDocuments = [],
  onContinueIntake,
  className = "",
  fullPage = false,
}: Props) {
  const { language, setLanguage, currentLangOption } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const [open, setOpen] = React.useState(false);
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
      });
      setConversationId(result.conversationId);
      setMessages((current) => [...current, result.message]);
      speak(result.message.content, result.message.id);
      setSelectedDocs([]);
    } catch (reason) {
      setMessages((current) => current.filter((message) => message.id !== optimistic.id));
      console.error("[JIVYYA Assistant UI request failed]", reason);
      setError("JIVYYA Intelligence is temporarily unavailable. Please try again.");
      setFailedRequest({ content: content.trim() || action || "", action });
    } finally {
      setBusy(false);
    }
  };

  const generateClinicalSummary = async () => {
    if (clinicalSummaryBusy || messages.length === 0) return;

    setClinicalSummaryBusy(true);
    setClinicalSummaryError(undefined);
    setSummaryCopied(false);

    try {
      const result = await clinicalSummaryService.generateClinicalSummary(
        messages
          .filter((message) => message.content.trim())
          .map((message) => ({ role: message.role, text: message.content.trim() }))
      );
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

          fetch("/api/data/summaries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              patientId: "pat-current",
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

      {/* Conversation region */}
      <div
        className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4"
        aria-live="polite"
      >
        {/* Welcome */}
        {messages.length === 0 && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#14a99d]/25 dark:border-[#38c9ba]/20 bg-gradient-to-br from-[#14a99d]/10 via-[#14a99d]/5 to-transparent dark:from-[#17221f] dark:to-[#111a17] p-4 text-sm text-slate-800 dark:text-[#ecf3f0] shadow-sm">
              <p className="font-semibold text-slate-900 dark:text-white">Hi, 👋</p>
              <p className="mt-1">I can help you prepare for your healthcare visit.</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-[#a0b0ab]">
                Tell me what you need help with.
              </p>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-medium text-slate-500 dark:text-[#a0b0ab]">
                Choose a topic to begin
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {quickActions.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => send(item.label, item.label)}
                    className="flex min-h-11 items-center gap-2.5 rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-white/80 dark:bg-[#17221f] px-3 py-2.5 text-left text-xs font-medium text-slate-700 dark:text-[#ecf3f0] shadow-sm transition hover:border-[#14a99d]/40 dark:hover:border-[#38c9ba]/40 hover:bg-slate-50 dark:hover:bg-[#1d2b27]"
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