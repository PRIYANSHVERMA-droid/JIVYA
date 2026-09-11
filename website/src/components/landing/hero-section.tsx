"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  ClipboardList,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { useLanguage } from "@/context/language-context";
import { PhysicianBriefModal } from "@/components/landing/physician-brief-modal";

export function HeroSection({ isSignedIn }: { isSignedIn: boolean }) {
  const { t } = useLanguage();
  const [isBriefModalOpen, setIsBriefModalOpen] = React.useState(false);

  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#070c18] text-slate-900 dark:text-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 transition-colors">
      {/* Subtle Dot Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50 dark:opacity-40 -z-10 [background-image:radial-gradient(rgba(15,23,42,0.08)_1px,transparent_1px)] dark:[background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)]"
        style={{
          backgroundSize: "24px 24px",
        }}
      />

      {/* Ambient Radial Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[450px] bg-sky-400/15 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[400px] bg-teal-400/15 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
        {/* Top Header Section */}
        <div className="max-w-4xl space-y-6">
          {/* Top Verified Badge */}
          <Reveal direction="down" duration={500}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-200 dark:border-sky-500/30 bg-sky-50/90 dark:bg-[#0c192e]/80 text-sky-800 dark:text-[#7dd3fc] text-xs font-semibold shadow-sm backdrop-blur-md">
              <HeartPulse className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>Compassionate Medical Care &bull; ABDM Level-2 Verified</span>
            </div>
          </Reveal>

          {/* Main Headline */}
          <Reveal direction="up" delay={150} duration={600}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              We Care For <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-sky-600 to-blue-600 dark:from-[#5eead4] dark:via-[#67e8f9] dark:to-[#7dd3fc]">
                Your Health &amp; Well-Being
              </span>
            </h1>
          </Reveal>

          {/* Subtitle */}
          <Reveal direction="up" delay={250} duration={600}>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-normal">
              Experience seamless outpatient care with zero waiting room chaos. Complete
              a simple 2-minute pre-consult checkup from home so your doctor is fully
              prepared the moment you walk in.
            </p>
          </Reveal>

          {/* Action Buttons */}
          <Reveal direction="up" delay={350} duration={600}>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link href={isSignedIn ? "/dashboard" : "/sign-in?redirect_url=/dashboard"}>
                <button
                  type="button"
                  className="px-6 py-3.5 rounded-full bg-[#0091ff] hover:bg-[#0080e6] text-white font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <span>Make An Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>

              <button
                type="button"
                onClick={() => setIsBriefModalOpen(true)}
                className="px-6 py-3.5 rounded-full bg-white hover:bg-slate-100/90 border border-slate-200/90 text-slate-800 dark:bg-[#1b253b]/90 dark:hover:bg-[#25324e] dark:border-slate-700/80 dark:text-white font-semibold text-sm sm:text-base flex items-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-sm"
              >
                <ClipboardList className="w-4 h-4 text-slate-500 dark:text-slate-300" />
                <span>Explore 2-Min Pre-Consult</span>
              </button>
            </div>
          </Reveal>

          {/* Trust Highlights Checklist */}
          <Reveal direction="up" delay={450} duration={600}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Verified Specialists</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Zero Queue Waiting</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Instant Digital Rx</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>100% Data Privacy (DPDP)</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4 Feature Cards Grid */}
        <Reveal direction="up" delay={550} duration={700}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-4">
            {/* Card 1: For Doctors */}
            <div className="bg-[#2563eb] rounded-[28px] p-6 text-white flex flex-col justify-between shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white mb-6">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold tracking-tight text-white">For Doctors</h2>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/20 text-white uppercase tracking-wider shrink-0">
                    CLINICAL DESK
                  </span>
                </div>
                <p className="text-white/85 text-xs sm:text-[13px] leading-relaxed mt-3 font-normal">
                  High-density clinical workspace with real-time OPD queue triage, ICD-10 notes, and structured digital Rx dispatch.
                </p>
              </div>

              <div className="pt-6">
                <Link href="/doctors" className="block w-full">
                  <button
                    type="button"
                    className="w-full bg-white font-bold text-xs py-3 px-4 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer group-hover:shadow-md"
                    style={{ color: "#0f172a" }}
                  >
                    <Stethoscope className="w-3.5 h-3.5 text-blue-600" />
                    <span>Explore Doctor Desk &rarr;</span>
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 2: For Patients */}
            <div className="bg-[#059669] rounded-[28px] p-6 text-white flex flex-col justify-between shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white mb-6">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold tracking-tight text-white">For Patients</h2>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/20 text-white uppercase tracking-wider shrink-0">
                    MOBILE APP
                  </span>
                </div>
                <p className="text-white/85 text-xs sm:text-[13px] leading-relaxed mt-3 font-normal">
                  Live mobile queue token countdown, contactless check-in, prescription schedules, and lifetime health record access.
                </p>
              </div>

              <div className="pt-6">
                <Link href="/patients" className="block w-full">
                  <button
                    type="button"
                    className="w-full bg-white font-bold text-xs py-3 px-4 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer group-hover:shadow-md"
                    style={{ color: "#0f172a" }}
                  >
                    <HeartPulse className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Explore Patient App &rarr;</span>
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 3: Hospital Admin */}
            <div className="bg-[#7c3aed] rounded-[28px] p-6 text-white flex flex-col justify-between shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white mb-6">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold tracking-tight text-white">Hospital Admin</h2>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/20 text-white uppercase tracking-wider shrink-0">
                    GOVERNANCE
                  </span>
                </div>
                <p className="text-white/85 text-xs sm:text-[13px] leading-relaxed mt-3 font-normal">
                  Facility governance, staff onboarding, live department throughput, bed tracking, and RBAC security audit logs.
                </p>
              </div>

              <div className="pt-6">
                <Link href="/hospitals" className="block w-full">
                  <button
                    type="button"
                    className="w-full bg-white font-bold text-xs py-3 px-4 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer group-hover:shadow-md"
                    style={{ color: "#0f172a" }}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                    <span>Explore Admin Console &rarr;</span>
                  </button>
                </Link>
              </div>
            </div>

            {/* Card 4: 2-Min Pre-Consult */}
            <div className="bg-[#4338ca] rounded-[28px] p-6 text-white flex flex-col justify-between shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white mb-6">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold tracking-tight text-white">2-Min Pre-Consult</h2>
                  <div className="bg-white/20 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider leading-tight text-center shrink-0">
                    AI<br />SUMMARY
                  </div>
                </div>
                <p className="text-white/85 text-xs sm:text-[13px] leading-relaxed mt-3 font-normal">
                  Share your symptoms and vitals in everyday language before arrival so your clinician is briefed the moment you step in.
                </p>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => setIsBriefModalOpen(true)}
                  className="w-full bg-white font-bold text-xs py-3 px-4 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer group-hover:shadow-md"
                  style={{ color: "#0f172a" }}
                >
                  <ClipboardList className="w-3.5 h-3.5 text-indigo-700" />
                  <span>Start 2-Min Checkup &rarr;</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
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
