"use client";

import { ArrowRight, CheckCircle2, FileText, FlaskConical, Pill, Sparkles, Stethoscope } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const journey = [
  {
    step: "01",
    date: "18 MAY 2026",
    type: "CONSULTATION",
    title: "A clinical conversation begins",
    copy: "Symptoms, context and intent arrive before the appointment, creating the foundational node.",
    icon: Stethoscope,
    meta: {
      primary: "Dr. Kavita Mehra",
      secondary: "Internal Medicine · Intake",
      status: "Verified Care",
      statusColor: "text-[#14a99d] dark:text-[#91e2d5] bg-[#14a99d]/10 dark:bg-[#14a99d]/20",
    },
  },
  {
    step: "02",
    date: "22 MAY 2026",
    type: "LAB REPORT",
    title: "Results become part of the record",
    copy: "A report is not a dead-end document. Structured lab values integrate automatically into the patient story.",
    icon: FlaskConical,
    meta: {
      primary: "Complete Blood Count",
      secondary: "Hemoglobin 13.2 g/dL",
      status: "Normal Range",
      statusColor: "text-[#14a99d] dark:text-[#91e2d5] bg-[#14a99d]/10 dark:bg-[#14a99d]/20",
    },
  },
  {
    step: "03",
    date: "24 MAY 2026",
    type: "JIVYYA CONTEXT",
    title: "The relationship becomes visible",
    copy: "Clinical intelligence correlates lab recovery with initial intake, providing unified physician context.",
    icon: Sparkles,
    meta: {
      primary: "94% Clinical Confidence",
      secondary: "Linked to May 18 & May 22",
      status: "AI Synthesized",
      statusColor: "text-[#0b302c] dark:text-[#91e2d5] bg-[#91e2d5]/30 dark:bg-[#91e2d5]/15",
    },
  },
  {
    step: "04",
    date: "25 MAY 2026",
    type: "PRESCRIPTION",
    title: "The next step stays clear",
    copy: "Treatment, duration and follow-up stay permanently attached to the clinical evidence that created them.",
    icon: Pill,
    meta: {
      primary: "Amoxicillin · 500 mg",
      secondary: "Twice daily · 5 days remaining",
      status: "Active Therapy",
      statusColor: "text-[#14a99d] dark:text-[#91e2d5] bg-[#14a99d]/10 dark:bg-[#14a99d]/20",
    },
  },
];

export function EcosystemSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#faf8f5] dark:bg-[#07110f] py-24 sm:py-32 border-t border-[#dde3df]/70 dark:border-white/10 transition-colors">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#14a99d]/5 dark:bg-[#14a99d]/10 blur-[130px] pointer-events-none rounded-full" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#14a99d] animate-pulse" />
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#14a99d] dark:text-[#91e2d5]">
                  02 · The Health Thread
                </p>
              </div>
              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.04em] text-[#0b302c] dark:text-[#f5f1e8]">
                The details<br />should travel.
              </h2>
            </div>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#53615d] dark:text-[#c1d5cf]">
              Care is a continuous sequence, not a collection of disconnected encounters. The JIVYYA Health Thread preserves the clinical relationship between every piece of it.
            </p>
          </div>
        </Reveal>

        {/* Premium Interactive Timeline Chart */}
        <div className="relative mt-16 sm:mt-20">
          
          {/* Continuous Health Thread Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[46px] left-[6%] right-[6%] h-[2px] bg-gradient-to-r from-[#14a99d]/20 via-[#14a99d]/50 to-[#91e2d5]/30 z-0 pointer-events-none" />

          {/* Cards Grid */}
          <div className="grid gap-6 sm:gap-6 lg:grid-cols-4 relative z-10">
            {journey.map(({ step, date, type, title, copy, icon: Icon, meta }, index) => (
              <Reveal key={type} direction="up" delay={index * 90}>
                <article className="group relative flex flex-col justify-between rounded-2xl border border-[#dde3df] dark:border-white/10 bg-white/80 dark:bg-[#0b302c]/65 p-6 backdrop-blur-md shadow-[0_4px_20px_rgba(7,17,15,0.03)] dark:shadow-[0_8px_30px_rgba(7,17,15,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-[#14a99d]/40 dark:hover:border-[#91e2d5]/40 hover:shadow-[0_16px_36px_rgba(20,169,157,0.12)]">
                  
                  {/* Top Row: Icon Node & Step Counter */}
                  <div>
                    <div className="flex items-center justify-between">
                      {/* Interactive Pulse Node */}
                      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#14a99d]/30 bg-[#faf8f5] dark:bg-[#07110f] text-[#14a99d] dark:text-[#91e2d5] shadow-[0_4px_12px_rgba(20,169,157,0.15)] group-hover:scale-105 transition-transform duration-300">
                        <Icon className="h-4.5 w-4.5" />
                        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14a99d] opacity-40" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#14a99d]" />
                        </span>
                      </div>

                      {/* Step Number */}
                      <span className="font-mono text-xs font-semibold text-[#71817c]/70 dark:text-[#71817c]">
                        {step}
                      </span>
                    </div>

                    {/* Metadata Header */}
                    <div className="mt-5 flex items-center justify-between text-[10px] font-bold">
                      <span className="font-mono tracking-wider text-[#71817c]">{date}</span>
                      <span className="tracking-[0.16em] text-[#14a99d] dark:text-[#91e2d5]">{type}</span>
                    </div>

                    {/* Title & Copy */}
                    <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.02em] text-[#0b302c] dark:text-[#f5f1e8] group-hover:text-[#14a99d] dark:group-hover:text-[#91e2d5] transition-colors">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#53615d] dark:text-[#c1d5cf]">
                      {copy}
                    </p>
                  </div>

                  {/* Tactile Mini Data Artifact Token */}
                  <div className="mt-6 rounded-xl border border-[#dde3df]/80 dark:border-white/5 bg-[#faf8f5]/90 dark:bg-[#07110f]/60 p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-[#0b302c] dark:text-[#f5f1e8] truncate">
                        {meta.primary}
                      </p>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${meta.statusColor}`}>
                        {meta.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#71817c] dark:text-[#c1d5cf]/70 truncate">
                      {meta.secondary}
                    </p>
                  </div>

                  {/* Mobile Flow Arrow */}
                  {index < journey.length - 1 && (
                    <div className="lg:hidden flex justify-center pt-4 text-[#14a99d] dark:text-[#91e2d5]/60">
                      <ArrowRight className="h-4 w-4 rotate-90" />
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          {/* Continuity & Provenance Footer Banner */}
          <div className="mt-10 rounded-xl border border-[#dde3df]/80 dark:border-white/10 bg-white/60 dark:bg-[#0b302c]/40 px-5 py-3.5 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3 text-xs text-[#53615d] dark:text-[#c1d5cf]">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#14a99d] dark:text-[#91e2d5]" />
              <span className="font-medium text-[#0b302c] dark:text-[#f5f1e8]">
                Continuous Clinical Provenance
              </span>
              <span className="hidden sm:inline text-[#71817c]">· Every node links timestamps, provider identities, and lab verification.</span>
            </div>
            <span className="text-[11px] font-mono text-[#71817c]">
              FHIR R4 &amp; ABDM PROTOCOL COMPLIANT
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
