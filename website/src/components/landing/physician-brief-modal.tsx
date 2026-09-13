"use client";

import * as React from "react";
import {
  X,
  Stethoscope,
  Activity,
  AlertTriangle,
  Clock,
  ShieldCheck,
  HeartPulse,
  Pill,
  FileText,
  Volume2,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useBodyScrollLock } from "@/hooks/use-capabilities";

interface PhysicianBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  langPrompt?: string;
}

export function PhysicianBriefModal({
  isOpen,
  onClose,
  langPrompt,
}: PhysicianBriefModalProps) {
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);
  const { lock, unlock } = useBodyScrollLock();

  React.useEffect(() => {
    if (isOpen) {
      lock();
    } else {
      unlock();
    }
    return () => unlock();
  }, [isOpen, lock, unlock]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const playSimulatedAudio = () => {
    setIsPlayingAudio(true);
    if ("speechSynthesis" in window) {
      const textToSpeak = langPrompt || "Patient reports retrosternal chest pain with left arm radiation. High probability of acute coronary syndrome. Prior ECG from 2024 linked via ABDM.";
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlayingAudio(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity physician-modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#111a17] rounded-3xl border border-[#14a99d]/30 dark:border-white/[0.1] shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85dvh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#07110f] via-[#0b302c] to-[#07110f] text-white flex items-center justify-between border-b border-[#14a99d]/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#14a99d]/20 border border-[#14a99d]/40 flex items-center justify-center text-[#38c9ba] shadow-inner shrink-0">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base tracking-tight text-white">
                  Physician Case Brief &bull; 10-Sec AI Summary
                </h3>
                <Badge variant="error" className="animate-pulse text-[10px] px-2 py-0.5 bg-rose-600 text-white border-rose-500">
                  Priority: Red / Urgent
                </Badge>
              </div>
              <p className="text-violet-200 text-xs mt-0.5 font-mono">
                ABHA ID: 91-4421-9840-1284 &bull; Intake Latency: 1.84s
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case brief"
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-white min-w-[44px] min-h-[44px] flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto pb-safe space-y-5 text-xs text-slate-700 dark:text-slate-300">
          {/* Audio Narrative Playback Bar */}
          <div className="p-3.5 bg-violet-50 dark:bg-violet-950/40 rounded-2xl border border-violet-200 dark:border-violet-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={playSimulatedAudio}
                aria-label="Play audio narrative"
                className="w-11 h-11 rounded-xl bg-violet-600 hover:bg-violet-700 active:bg-violet-800 active:scale-95 text-white flex items-center justify-center transition cursor-pointer shrink-0 shadow-sm min-w-[44px] min-h-[44px]"
              >
                <Volume2 className={`w-4 h-4 ${isPlayingAudio ? "animate-pulse" : ""}`} />
              </button>
              <div>
                <p className="font-bold text-violet-950 dark:text-violet-200 text-xs">
                  {isPlayingAudio ? "Playing Vernacular Patient Speech..." : "Patient Voice Narrative (Recorded via Intake)"}
                </p>
                <p className="text-[11px] text-violet-700 dark:text-violet-300 truncate max-w-sm">
                  &ldquo;{langPrompt || "Severe retrosternal discomfort and sweating since morning..."}&rdquo;
                </p>
              </div>
            </div>
            <Badge variant="doctor" className="shrink-0">
              Confidence 99.4%
            </Badge>
          </div>

          {/* Vitals Snapshot */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 block">
              1. Live Clinical Vector &amp; Triage
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-center">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold block">Chief Complaint</span>
                <span className="font-bold text-slate-900 dark:text-white text-xs mt-0.5 block">Chest Tightness</span>
              </div>
              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-2xl text-center">
                <span className="text-[10px] text-rose-600 dark:text-rose-400 font-semibold block">Onset / Duration</span>
                <span className="font-bold text-rose-950 dark:text-rose-200 text-xs mt-0.5 block">14 Hours (Acute)</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-center">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold block">Radiation</span>
                <span className="font-bold text-slate-900 dark:text-white text-xs mt-0.5 block">Left Arm / Mandible</span>
              </div>
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-2xl text-center">
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold block">Recommended OPD</span>
                <span className="font-bold text-emerald-950 dark:text-emerald-200 text-xs mt-0.5 block">Cardiology ER</span>
              </div>
            </div>
          </div>

          {/* Clinical Differential & Red Flags */}
          <div className="p-4 bg-amber-50/70 dark:bg-amber-950/30 rounded-2xl border border-amber-200 dark:border-amber-900 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Critical Alerts &amp; Differential Considerations</span>
            </div>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 list-disc list-inside text-xs">
              <li>High clinical index of suspicion for <strong>Acute Coronary Syndrome (ACS / Unstable Angina)</strong>.</li>
              <li>Exertional dyspnea with diaphoresis (sweating) reported during speech intake.</li>
              <li>Patient history shows <strong>Hypertension (Stage 2)</strong> on Telmisartan 40mg.</li>
            </ul>
          </div>

          {/* ABDM Longitudinal EHR Records */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 block">
              2. ABDM Longitudinal Memory (Linked Records)
            </span>
            <div className="space-y-2">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Baseline 12-Lead ECG</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Max Hospital Delhi &bull; 14 Nov 2024</p>
                  </div>
                </div>
                <Badge variant="success">ABDM Verified</Badge>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Pill className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Lipid Profile &amp; HbA1c (6.4%)</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Dr. Lal PathLabs &bull; 02 Jan 2025</p>
                  </div>
                </div>
                <Badge variant="success">Auto-Synthesized</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>DPDP Act 2023 Compliant &bull; Patient Consented</span>
          </div>
          <Button variant="primary" size="sm" onClick={onClose}>
            Acknowledge &amp; Open Full Consult
          </Button>
        </div>
      </div>
    </div>
  );
}
