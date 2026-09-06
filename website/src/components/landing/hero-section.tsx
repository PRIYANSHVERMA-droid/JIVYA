"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Sparkles,
  Stethoscope,
  Clock,
  Mic,
  ChevronRight,
  HeartPulse,
  Lock,
  Smartphone,
  ClipboardList,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { ThreeDCard } from "@/components/motion/three-d-card";
import { useLanguage } from "@/context/language-context";
import { PhysicianBriefModal } from "@/components/landing/physician-brief-modal";
import { AnimatedHeadline } from "@/components/landing/animated-headline";

export function HeroSection({ isSignedIn }: { isSignedIn: boolean }) {
  const { t, currentLangOption } = useLanguage();
  const [isBriefModalOpen, setIsBriefModalOpen] = React.useState(false);
  const [isSimulatingVoice, setIsSimulatingVoice] = React.useState(false);
  const [simStep, setSimStep] = React.useState<"idle" | "listening" | "synthesized">("idle");

  const handleVoiceDemo = () => {
    if (isSimulatingVoice) return;
    setIsSimulatingVoice(true);
    setSimStep("listening");

    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(t("demo_voice_prompt"));
      window.speechSynthesis.speak(utterance);
    }

    setTimeout(() => {
      setSimStep("synthesized");
      setTimeout(() => {
        setIsSimulatingVoice(false);
      }, 3500);
    }, 2000);
  };

  return (
    <section className="relative pt-6 pb-16 sm:pt-10 sm:pb-24 lg:pt-14 lg:pb-28 overflow-hidden bg-gradient-to-b from-slate-50/90 via-white to-slate-50/70 dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950">
      {/* Warm Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-brand-400/10 via-clinical-400/10 to-sky-400/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob-drift" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob-drift" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Human-Centered Healthcare Narrative */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Compassionate Healthcare Badge */}
            <Reveal direction="down" duration={500}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50/90 dark:bg-brand-950/60 border border-brand-200/80 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-xs font-semibold tracking-wide shadow-sm hover:scale-105 transition-transform cursor-default">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-600"></span>
                </span>
                <HeartPulse className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
                <span>Patient-First Healthcare &bull; ABDM Compliant</span>
              </div>
            </Reveal>

            {/* Warm, Human Headline */}
            <AnimatedHeadline />

            {/* Humanized Subtitle */}
            <Reveal direction="up" delay={250} duration={600}>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl font-normal">
                Share your symptoms, medical history, and medications from home in a simple 2-minute pre-consult checkup. When you meet your doctor, they already understand your story — no crowded waiting rooms, no repeating yourself, just focused medical care.
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal direction="up" delay={350} duration={600}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {!isSignedIn ? (
                  <>
                    <Link href="/get-started">
                      <button
                        type="button"
                        className="group relative px-7 py-3.5 rounded-full bg-gradient-to-r from-brand-600 via-clinical-600 to-teal-600 hover:from-brand-500 hover:to-teal-500 text-white font-extrabold text-sm shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 active:scale-[0.98] transition-all flex items-center gap-2.5 cursor-pointer overflow-hidden"
                      >
                        {/* Continuous subtle shimmer ray */}
                        <span className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:animate-[shimmer_1.5s_infinite]" />
                        <span>Start Health Checkup &amp; Book Visit</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                    <Link href="/doctors">
                      <button
                        type="button"
                        className="px-6 py-3.5 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-bold text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <Stethoscope className="w-4 h-4 text-brand-600 dark:text-brand-400 group-hover:rotate-12 transition-transform" />
                        <span>For Doctors &amp; Clinics</span>
                      </button>
                    </Link>
                  </>
                ) : (
                  <Link href="/dashboard">
                    <button
                      type="button"
                      className="px-7 py-3.5 rounded-full bg-gradient-to-r from-brand-600 to-clinical-600 text-white font-extrabold text-sm shadow-lg shadow-brand-500/25 hover:-translate-y-0.5 active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <span>Go to Healthcare Portal</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                )}
              </div>
            </Reveal>

            {/* Humanized Trust Highlights */}
            <Reveal direction="up" delay={450} duration={600}>
              <div className="flex flex-wrap items-center gap-5 pt-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1.5 p-1.5 px-2.5 rounded-xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 hover:border-clinical-400 transition-colors">
                  <ShieldCheck className="w-4 h-4 text-clinical-600 dark:text-clinical-400" />
                  <span>DPDP 2023 &amp; ABDM Verified</span>
                </div>
                <div className="flex items-center gap-1.5 p-1.5 px-2.5 rounded-xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 hover:border-brand-400 transition-colors">
                  <Clock className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                  <span>Zero Waiting Room Chaos</span>
                </div>
                <div className="flex items-center gap-1.5 p-1.5 px-2.5 rounded-xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 hover:border-indigo-400 transition-colors">
                  <Stethoscope className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Doctor Reviews History First</span>
                </div>
                <div className="flex items-center gap-1.5 p-1.5 px-2.5 rounded-xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 hover:border-teal-400 transition-colors">
                  <Smartphone className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>Live Queue Token on Mobile</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 3D Interactive Patient Case Preview */}
          <div className="lg:col-span-5 relative">
            <Reveal direction="up" delay={200} duration={800}>
              <ThreeDCard maxTilt={8} glare={true} className="cursor-pointer">
                <div className="relative bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-[28px] p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-2xl shadow-brand-500/10 dark:shadow-black/40 space-y-6">
                  {/* Top Bar inside Card */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-clinical-500 animate-pulse" />
                      <span className="text-[11px] font-mono font-extrabold tracking-wider text-slate-600 dark:text-slate-400 uppercase">
                        PRE-CONSULTATION INTAKE
                      </span>
                    </div>

                    {/* Button to inspect full 15-question brief */}
                    <button
                      type="button"
                      onClick={() => setIsBriefModalOpen(true)}
                      style={{ transform: "translateZ(30px)" }}
                      className="group relative -mt-3 -mr-2 px-3.5 py-2.5 rounded-2xl bg-gradient-to-br from-brand-600 via-clinical-600 to-teal-700 text-white shadow-lg shadow-brand-600/30 hover:shadow-brand-600/50 hover:scale-105 transition-all text-left cursor-pointer border border-white/20"
                    >
                      <div className="text-[9px] font-bold tracking-widest text-brand-100 uppercase">
                        15-POINT ASSESSMENT
                      </div>
                      <div className="text-xs font-black text-white flex items-center gap-1 mt-0.5">
                        <span>Doctor Brief</span>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  </div>

                  {/* Clean, Human Clinical Summary Rows */}
                  <div className="space-y-3 pt-1 text-xs">
                    {/* Row 1: Primary Concern */}
                    <div className="p-3.5 bg-slate-50/90 dark:bg-slate-800/80 rounded-2xl border border-slate-200/70 dark:border-slate-700 flex items-center justify-between transition-all hover:bg-slate-100/70 dark:hover:bg-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 flex items-center justify-center">
                          <Activity className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 dark:text-white block">Primary Health Concern</span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">Chest discomfort on exertion (3 days)</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        Priority Triage
                      </span>
                    </div>

                    {/* Row 2: Health History & Allergies */}
                    <div className="p-3.5 bg-slate-50/90 dark:bg-slate-800/80 rounded-2xl border border-slate-200/70 dark:border-slate-700 flex items-center justify-between transition-all hover:bg-slate-100/70 dark:hover:bg-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-clinical-100 dark:bg-clinical-950/60 text-clinical-700 dark:text-clinical-300 flex items-center justify-center">
                          <HeartPulse className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 dark:text-white block">Medical History &amp; Allergies</span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">Hypertension &bull; No Known Drug Allergies</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-clinical-100 dark:bg-clinical-950/50 text-clinical-800 dark:text-clinical-300 border border-clinical-200 dark:border-clinical-800">
                        ABDM Linked
                      </span>
                    </div>

                    {/* Row 3: Scheduled Doctor & Slot */}
                    <div className="p-3.5 bg-slate-50/90 dark:bg-slate-800/80 rounded-2xl border border-slate-200/70 dark:border-slate-700 flex items-center justify-between transition-all hover:bg-slate-100/70 dark:hover:bg-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 flex items-center justify-center">
                          <Stethoscope className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 dark:text-white block">Assigned Specialist</span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">Cardiology OPD &bull; Room 102</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-sky-100 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                        Token #04
                      </span>
                    </div>
                  </div>

                  {/* Interactive Voice Symptom Demo */}
                  <div className="p-3 bg-brand-50/60 rounded-2xl border border-brand-200/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleVoiceDemo}
                          className={`w-7 h-7 rounded-xl flex items-center justify-center transition shadow-sm cursor-pointer ${
                            isSimulatingVoice
                              ? "bg-rose-600 text-white animate-pulse"
                              : "bg-brand-600 hover:bg-brand-700 text-white"
                          }`}
                        >
                          <Mic className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-[11px] font-bold text-brand-950">
                          {isSimulatingVoice
                            ? simStep === "listening"
                              ? "Transcribing your symptoms..."
                              : "Summary prepared for doctor"
                            : "Hear Sample Pre-Consultation Narrative"}
                        </span>
                      </div>

                      <span translate="no" className="notranslate text-[9px] font-mono text-brand-600 font-bold uppercase">
                        {currentLangOption.nativeName}
                      </span>
                    </div>

                    {isSimulatingVoice && (
                      <div className="p-2 bg-white rounded-xl border border-brand-200/80 text-[10px] text-slate-600 font-mono flex items-center gap-2 animate-in fade-in">
                        <div className="flex items-center gap-0.5 text-brand-600">
                          <span className="w-1 h-3 bg-brand-600 rounded-full animate-bounce" />
                          <span className="w-1 h-4 bg-brand-600 rounded-full animate-bounce [animation-delay:0.1s]" />
                          <span className="w-1 h-2 bg-brand-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                        </div>
                        <span className="truncate">&ldquo;{t("demo_voice_prompt")}&rdquo;</span>
                      </div>
                    )}
                  </div>

                  {/* Footer Stats & Status */}
                  <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                      <ShieldCheck className="w-3.5 h-3.5 text-clinical-600" />
                      <span>Consent-Guarded &amp; Encrypted</span>
                    </div>

                    <span className="font-semibold text-brand-600">
                      Ready for Doctor Review
                    </span>
                  </div>

                  {/* Bottom Floating Pill */}
                  <div
                    style={{ transform: "translateZ(25px)" }}
                    className="absolute -bottom-4 left-6 px-3 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-700 shadow-md flex items-center gap-2 text-[10px] font-bold text-slate-800 dark:text-slate-200 backdrop-blur-md"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>Live Pre-Consult Brief Ready</span>
                  </div>
                </div>
              </ThreeDCard>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Physician Brief Modal */}
      <PhysicianBriefModal
        isOpen={isBriefModalOpen}
        onClose={() => setIsBriefModalOpen(false)}
        langPrompt={t("demo_voice_prompt")}
      />
    </section>
  );
}








