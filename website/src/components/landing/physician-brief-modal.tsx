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
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-violet-200/80 shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-violet-900 via-indigo-900 to-purple-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-violet-600/40 border border-violet-400/40 flex items-center justify-center text-violet-200 shadow-inner">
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
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5 text-xs text-slate-700">
          {/* Audio Narrative Playback Bar */}
          <div className="p-3.5 bg-violet-50 rounded-2xl border border-violet-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={playSimulatedAudio}
                className="w-8 h-8 rounded-xl bg-violet-600 hover:bg-violet-700 text-white flex items-center justify-center transition cursor-pointer shrink-0 shadow-sm"
              >
                <Volume2 className={`w-4 h-4 ${isPlayingAudio ? "animate-pulse" : ""}`} />
              </button>
              <div>
                <p className="font-bold text-violet-950 text-xs">
                  {isPlayingAudio ? "Playing Vernacular Patient Speech..." : "Patient Voice Narrative (Recorded via Intake)"}
                </p>
                <p className="text-[11px] text-violet-700 truncate max-w-sm">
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
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">
              1. Live Clinical Vector &amp; Triage
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center">
                <span className="text-[10px] text-slate-400 font-semibold block">Chief Complaint</span>
                <span className="font-bold text-slate-900 text-xs mt-0.5 block">Chest Tightness</span>
              </div>
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-center">
                <span className="text-[10px] text-rose-600 font-semibold block">Onset / Duration</span>
                <span className="font-bold text-rose-950 text-xs mt-0.5 block">14 Hours (Acute)</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center">
                <span className="text-[10px] text-slate-400 font-semibold block">Radiation</span>
                <span className="font-bold text-slate-900 text-xs mt-0.5 block">Left Arm / Mandible</span>
              </div>
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-center">
                <span className="text-[10px] text-emerald-600 font-semibold block">Recommended OPD</span>
                <span className="font-bold text-emerald-950 text-xs mt-0.5 block">Cardiology ER</span>
              </div>
            </div>
          </div>

          {/* Clinical Differential & Red Flags */}
          <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Critical Alerts &amp; Differential Considerations</span>
            </div>
            <ul className="space-y-1 text-slate-700 list-disc list-inside text-xs">
              <li>High clinical index of suspicion for <strong>Acute Coronary Syndrome (ACS / Unstable Angina)</strong>.</li>
              <li>Exertional dyspnea with diaphoresis (sweating) reported during speech intake.</li>
              <li>Patient history shows <strong>Hypertension (Stage 2)</strong> on Telmisartan 40mg.</li>
            </ul>
          </div>

          {/* ABDM Longitudinal EHR Records */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">
              2. ABDM Longitudinal Memory (Linked Records)
            </span>
            <div className="space-y-2">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-violet-600 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900">Baseline 12-Lead ECG</p>
                    <p className="text-[11px] text-slate-500">Max Hospital Delhi &bull; 14 Nov 2024</p>
                  </div>
                </div>
                <Badge variant="success">ABDM Verified</Badge>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Pill className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900">Lipid Profile &amp; HbA1c (6.4%)</p>
                    <p className="text-[11px] text-slate-500">Dr. Lal PathLabs &bull; 02 Jan 2025</p>
                  </div>
                </div>
                <Badge variant="success">Auto-Synthesized</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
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
