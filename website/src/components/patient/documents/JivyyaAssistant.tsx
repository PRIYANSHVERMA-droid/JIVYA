"use client";

import * as React from "react";
import Link from "next/link";
import { animate } from "animejs";
import { AlertTriangle, Calendar, FileText, HeartPulse, Languages, Mic, Paperclip, Send, Sparkles, Volume2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MedicalDocumentUploader } from "./MedicalDocumentUploader";
import { PatientDocument } from "@/types/healthcare";
import { AssistantMessage } from "@/types/assistant";
import { assistantService } from "@/services/assistantService";
import { INDIAN_LANGUAGES, useLanguage } from "@/context/language-context";
import { usePointerCapability, usePrefersReducedMotion } from "@/hooks/use-capabilities";

interface Props { availableDocuments?: PatientDocument[]; onContinueIntake?: () => void; className?: string; fullPage?: boolean; }
const quickActions = [
  { label: "Tell me my symptoms", icon: HeartPulse }, { label: "Explain my report", icon: FileText },
  { label: "Summarize my documents", icon: Sparkles }, { label: "Prepare for my appointment", icon: Calendar },
];

export function JivyyaAssistant({ availableDocuments = [], onContinueIntake, className = "", fullPage = false }: Props) {
  const { language, setLanguage, currentLangOption } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const { isMobile } = usePointerCapability();
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<AssistantMessage[]>([]);
  const [conversationId, setConversationId] = React.useState<string>();
  const [input, setInput] = React.useState("");
  const [selectedDocs, setSelectedDocs] = React.useState<PatientDocument[]>([]);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string>();
  const [showUploader, setShowUploader] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => { endRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }); }, [messages, busy, reducedMotion]);
  React.useEffect(() => { if (open && panelRef.current && !reducedMotion) animate(panelRef.current, { opacity: [0, 1], translateX: [16, 0], duration: 220, ease: "outQuad" }); }, [open, reducedMotion]);
  React.useEffect(() => { if (fullPage || !isMobile) setOpen(true); }, [fullPage, isMobile]);

  const send = async (content = input, action?: string) => {
    if ((!content.trim() && !action) || busy) return;
    const optimistic: AssistantMessage = { id: `local-${Date.now()}`, role: "patient", content: content.trim() || action || "", createdAt: new Date().toISOString(), documents: selectedDocs };
    setMessages((current) => [...current, optimistic]); setInput(""); setBusy(true); setError(undefined);
    try {
      const result = await assistantService.sendMessage({ conversationId, content: content.trim() || action || "", documentIds: selectedDocs.map((document) => document.id), language, action });
      setConversationId(result.conversationId); setMessages((current) => [...current, result.message]); setSelectedDocs([]);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "JIVYYA Assistant is temporarily unavailable."); }
    finally { setBusy(false); }
  };

  if (!open) return <button onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-40 flex min-h-14 items-center gap-2 rounded-2xl bg-brand-600 px-4 text-sm font-bold text-white shadow-card transition hover:bg-brand-700 lg:hidden" aria-label="Open JIVYYA Assistant"><Sparkles className="h-5 w-5" />JIVYYA Assistant</button>;
  return <div ref={panelRef} className={`flex ${fullPage ? "h-[calc(100dvh-12rem)] min-h-[620px]" : "h-[min(720px,calc(100dvh-7rem))] lg:h-[calc(100dvh-9rem)]"} flex-col overflow-hidden rounded-2xl border border-border-primary bg-bg-elevated shadow-card ${className}`}>
    <header className="flex items-center justify-between gap-3 border-b border-border-primary p-4"><div className="flex min-w-0 items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><Sparkles className="h-5 w-5" /></div><div className="min-w-0"><h2 className="text-sm font-bold leading-tight">JIVYYA Assistant</h2><p className="text-xs text-text-muted">Health information and visit support</p></div></div><div className="flex shrink-0 items-center gap-1">{!fullPage && <Link href="/dashboard/patient/assistant" className="hidden rounded-lg px-2 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-50 lg:block">Open chat</Link>}<Languages className="h-4 w-4 text-text-muted" /><select value={language} onChange={(event) => setLanguage(event.target.value as typeof language)} className="w-20 bg-transparent text-xs text-text-secondary" aria-label="Assistant language">{INDIAN_LANGUAGES.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select><Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close assistant"><X className="h-5 w-5" /></Button></div></header>
    <div className="flex-1 space-y-4 overflow-y-auto p-4"><div className="rounded-xl border border-brand-100 bg-brand-50/60 p-3 text-sm text-brand-950">Hi! 👋<br />I can help you prepare for your healthcare visit.<p className="mt-1 text-xs text-brand-800">Tell me what you need help with.</p></div>{messages.length === 0 && <div className="flex min-h-44 flex-col justify-center"><p className="mb-3 text-xs font-medium text-text-secondary">Choose a topic to begin</p><div className="flex flex-wrap gap-2">{quickActions.map((item) => <Button key={item.label} variant="outline" size="sm" onClick={() => send(item.label, item.label)} leftIcon={<item.icon className="h-3.5 w-3.5" />}>{item.label}</Button>)}</div></div>}{messages.map((message) => <div key={message.id} className={`flex ${message.role === "patient" ? "justify-end" : "justify-start"}`}><div className={`max-w-[86%] rounded-xl px-3 py-2.5 text-sm ${message.role === "patient" ? "bg-brand-600 text-white" : "border border-border-primary bg-bg-secondary text-text-primary"}`}><p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>{message.documents?.map((document) => <div key={document.id} className="mt-2 flex items-center gap-2 rounded-lg border border-border-primary bg-bg-elevated p-2 text-xs text-text-secondary"><FileText className="h-4 w-4 text-brand-600" />{document.name}</div>)}{message.safetySignal && <div className="mt-3 flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950"><AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" /><div><strong>{message.safetySignal.title}</strong><p className="mt-0.5">{message.safetySignal.message}</p></div></div>}{message.actions?.length ? <div className="mt-3 flex flex-wrap gap-2">{message.actions.map((item) => <Button key={item.id} variant="outline" size="sm" onClick={() => item.id === "continue_intake" ? onContinueIntake?.() : send(item.label, item.id)}>{item.label}</Button>)}</div> : null}{message.audioUrl ? <audio className="mt-2 h-8 max-w-full" controls src={message.audioUrl}><Volume2 className="h-4 w-4" /></audio> : null}</div></div>)}{busy && <div className="inline-flex items-center gap-1 rounded-xl border border-border-primary bg-bg-secondary px-3 py-2 text-xs text-text-muted"><span className="animate-bounce">●</span><span className="animate-bounce [animation-delay:120ms]">●</span><span className="animate-bounce [animation-delay:240ms]">●</span></div>}{error && <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">{error}<p className="mt-1 text-amber-800">You can still upload documents and continue your healthcare journey.</p></div>}<div ref={endRef} /></div>
    {showUploader && <div className="border-t border-border-primary p-3"><MedicalDocumentUploader compact onUploadComplete={(documents) => { setSelectedDocs((current) => [...current, ...documents]); setShowUploader(false); }} onClose={() => setShowUploader(false)} /></div>}
    {selectedDocs.length > 0 && <div className="flex gap-2 overflow-x-auto border-t border-border-primary px-4 py-2">{selectedDocs.map((document) => <button key={document.id} onClick={() => setSelectedDocs((current) => current.filter((item) => item.id !== document.id))} className="flex shrink-0 items-center gap-1 rounded-lg border border-border-primary px-2 py-1 text-xs"><FileText className="h-3 w-3" />{document.name}<X className="h-3 w-3" /></button>)}</div>}
    <footer className="border-t border-border-primary p-3"><div className="mb-2 flex gap-2 overflow-x-auto">{availableDocuments.slice(0, 4).map((document) => <button key={document.id} onClick={() => setSelectedDocs((current) => current.some((item) => item.id === document.id) ? current.filter((item) => item.id !== document.id) : [...current, document])} className={`shrink-0 rounded-lg border px-2 py-1 text-xs ${selectedDocs.some((item) => item.id === document.id) ? "border-brand-400 bg-brand-50" : "border-border-primary"}`}>{document.name}</button>)}</div><div className="flex items-end gap-1"><Button variant="ghost" size="sm" onClick={() => setShowUploader((current) => !current)} aria-label="Attach document"><Paperclip className="h-5 w-5" /></Button><textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(); } }} rows={1} className="min-h-11 flex-1 resize-none rounded-xl border border-border-primary bg-bg-secondary px-3 py-2 text-sm" placeholder={`Message in ${currentLangOption.name}...`} disabled={busy} /><Button variant="ghost" size="sm" disabled title="Voice service requires the configured assistant backend" aria-label="Voice input unavailable"><Mic className="h-5 w-5" /></Button><Button variant="primary" size="sm" onClick={() => send()} disabled={!input.trim() || busy} aria-label="Send message"><Send className="h-5 w-5" /></Button></div><p className="mt-2 text-center text-[10px] text-text-muted">JIVYYA Assistant provides health information and support. It does not replace professional medical advice.</p></footer>
  </div>;
}
