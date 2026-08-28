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
  Volume2,
  TrendingUp,
  Cpu,
  Layers,
  ChevronRight,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { ThreeDCard } from "@/components/motion/three-d-card";
import { useLanguage } from "@/context/language-context";
import { PhysicianBriefModal } from "@/components/landing/physician-brief-modal";

export function HeroSection({ isSignedIn }: { isSignedIn: boolean }) {
  const { t, currentLangOption } = useLanguage();
  const [isBriefModalOpen, setIsBriefModalOpen] = React.useState(false);
  const [isSimulatingVoice, setIsSimulatingVoice] = React.useState(false);
  const [simStep, setSimStep] = React.useState<"idle" | "listening" | "synthesized">("idle");

  const handleVoiceDemo = () => {
    if (isSimulatingVoice) return;
    setIsSimulatingVoice(true);
    setSimStep("listening");

    // Optional Speech Synthesis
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
    <section className="relative pt-6 pb-16 sm:pt-10 sm:pb-24 lg:pt-16 lg:pb-32 overflow-hidden bg-gradient-to-b from-slate-50/80 via-white to-slate-50/50">
      {/* Subtle Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-violet-400/10 via-blue-400/10 to-indigo-400/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Narrative & CTAs */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* AI-Native Intake Pill Badge */}
            <Reveal direction="down" duration={500}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-50/90 border border-violet-200/80 text-violet-700 text-xs font-semibold tracking-wide shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                <span>{t("hero_badge")}</span>
              </div>
            </Reveal>

            {/* Headline */}
            <Reveal direction="up" delay={100} duration={600}>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black text-slate-950 tracking-tight leading-[1.08]">
                {t("hero_title_part1")} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600">
                  {t("hero_title_part2")}
                </span>
              </h1>
            </Reveal>

            {/* Subtitle */}
            <Reveal direction="up" delay={200} duration={600}>
              <h2 className="text-lg sm:text-2xl font-bold text-slate-700 tracking-tight">
                {t("hero_subtitle")}
              </h2>
            </Reveal>

            {/* Narrative Body */}
            <Reveal direction="up" delay={300} duration={600}>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl font-normal">
                {t("hero_description")}
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal direction="up" delay={400} duration={600}>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                {!isSignedIn ? (
                  <>
                    <Link href="/get-started">
                      <button
                        type="button"
                        className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <span>{t("hero_cta_primary")}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                    <Link href="/doctors">
                      <button
                        type="button"
                        className="px-5 py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-800 font-bold text-sm shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <Stethoscope className="w-4 h-4 text-violet-600" />
                        <span>{t("hero_cta_doctor")}</span>
                      </button>
                    </Link>
                  </>
                ) : (
                  <Link href="/dashboard">
                    <button
                      type="button"
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-violet-500/25 flex items-center gap-2 cursor-pointer"
                    >
                      <span>Access Role Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                )}
              </div>
            </Reveal>

            {/* Trust Badges */}
            <Reveal direction="up" delay={500} duration={600}>
              <div className="flex flex-wrap items-center gap-5 pt-4 text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{t("trust_abdm")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-violet-600" />
                  <span>{t("trust_time_saved")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>{t("trust_verified_ai")}</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 3D Interactive Clinical AI Card */}
          <div className="lg:col-span-5 relative">
            <Reveal direction="up" delay={200} duration={800}>
              <ThreeDCard maxTilt={10} glare={true} className="cursor-pointer">
                <div className="relative bg-white/95 backdrop-blur-xl rounded-[28px] p-6 sm:p-7 border border-slate-200/90 shadow-2xl shadow-violet-500/10 space-y-6">
                  {/* Top Bar inside Card */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-violet-600 animate-pulse" />
                      <span className="text-[11px] font-mono font-extrabold tracking-wider text-slate-500 uppercase">
                        {t("card_core_badge")}
                      </span>
                    </div>

                    {/* Floating Physician Brief 3D Card (Clickable to open doctor brief inspector) */}
                    <button
                      type="button"
                      onClick={() => setIsBriefModalOpen(true)}
                      style={{ transform: "translateZ(30px)" }}
                      className="group relative -mt-3 -mr-2 px-3.5 py-2.5 rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 text-white shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 hover:scale-105 transition-all text-left cursor-pointer border border-white/20"
                    >
                      <div className="text-[9px] font-bold tracking-widest text-violet-200 uppercase">
                        {t("card_physician_brief")}
                      </div>
                      <div className="text-xs font-black text-white flex items-center gap-1 mt-0.5">
                        <span>{t("card_brief_summary")}</span>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  </div>

                  {/* Vector Telemetry Rows */}
                  <div className="space-y-3 pt-1">
                    {/* Row 1: Symptom Vector */}
                    <div className="p-3.5 bg-slate-50/90 rounded-2xl border border-slate-200/70 flex items-center justify-between transition-all hover:bg-slate-100/70">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                          <Activity className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-xs text-slate-800">
                          {t("card_symptom_vector")}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-violet-100/80 text-violet-800 border border-violet-200">
                        {t("card_confidence")}
                      </span>
                    </div>

                    {/* Row 2: Longitudinal Memory */}
                    <div className="p-3.5 bg-slate-50/90 rounded-2xl border border-slate-200/70 flex items-center justify-between transition-all hover:bg-slate-100/70">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                          <Clock className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-xs text-slate-800">
                          {t("card_memory")}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100/80 text-emerald-800 border border-emerald-200">
                        {t("card_memory_status")}
                      </span>
                    </div>

                    {/* Row 3: Specialty Matching */}
                    <div className="p-3.5 bg-slate-50/90 rounded-2xl border border-slate-200/70 flex items-center justify-between transition-all hover:bg-slate-100/70">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                          <Stethoscope className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-xs text-slate-800">
                          {t("card_specialty")}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-100/80 text-purple-800 border border-purple-200">
                        {t("card_specialty_val")}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Voice Intake Demo Simulator */}
                  <div className="p-3 bg-violet-50/60 rounded-2xl border border-violet-200/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleVoiceDemo}
                          className={`w-7 h-7 rounded-xl flex items-center justify-center transition shadow-sm cursor-pointer ${
                            isSimulatingVoice
                              ? "bg-rose-600 text-white animate-pulse"
                              : "bg-violet-600 hover:bg-violet-700 text-white"
                          }`}
                        >
                          <Mic className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-[11px] font-bold text-violet-950">
                          {isSimulatingVoice
                            ? simStep === "listening"
                              ? t("demo_listening")
                              : t("demo_extracted")
                            : t("demo_voice_btn")}
                        </span>
                      </div>

                      <span className="text-[9px] font-mono text-violet-600 font-bold uppercase">
                        {currentLangOption.nativeName}
                      </span>
                    </div>

                    {/* Active Soundwave / Narrative simulation */}
                    {isSimulatingVoice && (
                      <div className="p-2 bg-white rounded-xl border border-violet-200/80 text-[10px] text-slate-600 font-mono flex items-center gap-2 animate-in fade-in">
                        <div className="flex items-center gap-0.5 text-violet-600">
                          <span className="w-1 h-3 bg-violet-600 rounded-full animate-bounce" />
                          <span className="w-1 h-4 bg-violet-600 rounded-full animate-bounce [animation-delay:0.1s]" />
                          <span className="w-1 h-2 bg-violet-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                        </div>
                        <span className="truncate">&ldquo;{t("demo_voice_prompt")}&rdquo;</span>
                      </div>
                    )}
                  </div>

                  {/* Footer Stats & Floating Pill */}
                  <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>ABDM Level-2</span>
                    </div>

                    <span className="font-mono font-bold text-violet-600">
                      {t("card_latency")}
                    </span>
                  </div>

                  {/* Bottom Floating Pill: Voice-to-Clinical Extraction */}
                  <div
                    style={{ transform: "translateZ(25px)" }}
                    className="absolute -bottom-4 left-6 px-3 py-1.5 rounded-full bg-white/95 border border-slate-200/90 shadow-md flex items-center gap-2 text-[10px] font-bold text-slate-800"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>{t("card_voice_extraction")}</span>
                  </div>
                </div>
              </ThreeDCard>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Physician Brief 10-Second Inspector Modal */}
      <PhysicianBriefModal
        isOpen={isBriefModalOpen}
        onClose={() => setIsBriefModalOpen(false)}
        langPrompt={t("demo_voice_prompt")}
      />
    </section>
  );
}

