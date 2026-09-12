"use client";

import * as React from "react";
import { AlertTriangle, Brain, FileText, FlaskConical, Pill } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function MedicalIntelligenceSection() {
  return (
    <section id="intelligence" className="relative overflow-hidden bg-[#faf8f5] dark:bg-[#07110f] py-24 sm:py-32 text-[#0b302c] dark:text-[#f5f1e8] border-t border-[#dde3df]/70 dark:border-white/10 transition-colors">
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#14a99d]/8 dark:bg-[#14a99d]/12 blur-[120px] pointer-events-none" />
      <div className="absolute -left-32 bottom-20 h-96 w-96 rounded-full bg-[#14a99d]/5 dark:bg-[#0b302c]/50 blur-[100px] pointer-events-none" />
      
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 sm:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:px-16">
        <Reveal direction="up">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#14a99d] animate-pulse" />
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#14a99d] dark:text-[#91e2d5]">03 · JIVYYA Medical Intelligence</p>
            </div>
            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.04em] text-[#0b302c] dark:text-[#f5f1e8]">
              Less hunting.
              <br />
              <span className="text-[#14a99d] dark:text-[#91e2d5]">More understanding.</span>
            </h2>
            <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#53615d] dark:text-[#c1d5cf]">
              JIVYYA reads the shape of a patient&apos;s story without hiding the source. Every insight stays connected to the document, clinical value, and date that created it.
            </p>
            <div className="mt-8 inline-flex items-center gap-2 border border-[#14a99d]/30 bg-[#14a99d]/10 dark:bg-white/[0.06] px-4 py-2 text-xs font-semibold text-[#14a99d] dark:text-[#f5f1e8] backdrop-blur rounded-full">
              <FileText className="h-3.5 w-3.5 text-[#14a99d] dark:text-[#91e2d5]" />
              Source-linked by default
            </div>
          </div>
        </Reveal>

        <Reveal direction="up" delay={180}>
          <div className="relative rounded-[2rem] border border-[#dde3df] dark:border-[#14a99d]/30 bg-white/80 dark:bg-[#0b302c]/85 p-5 shadow-[0_20px_50px_rgba(7,17,15,0.06)] dark:shadow-[0_30px_90px_rgba(7,17,15,0.7)] backdrop-blur-xl sm:p-8">
            <div className="absolute left-1/2 top-20 h-[calc(100%-10rem)] w-px -translate-x-1/2 bg-gradient-to-b from-[#14a99d]/40 to-transparent pointer-events-none hidden sm:block" />
            <div className="relative grid gap-6 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#dde3df] dark:border-white/10 bg-[#faf8f5] dark:bg-[#07110f]/80 p-4">
                  <div className="flex items-center gap-2.5 text-xs text-[#53615d] dark:text-[#c1d5cf] font-semibold"><FileText className="h-4 w-4 text-[#14a99d] dark:text-[#91e2d5]" /> LAB REPORT · CBC</div>
                  <div className="mt-4 flex items-end justify-between"><span className="text-2xl font-bold text-[#0b302c] dark:text-[#f5f1e8]">13.2</span><span className="text-xs text-[#14a99d] dark:text-[#91e2d5] font-semibold px-2 py-0.5 rounded bg-[#14a99d]/10 dark:bg-[#14a99d]/20">Within range</span></div>
                  <div className="mt-3 h-1.5 rounded-full bg-[#dde3df] dark:bg-[#17201d]"><div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#14a99d] to-[#91e2d5]" /></div>
                </div>
                <div className="rounded-2xl border border-[#dde3df] dark:border-white/10 bg-[#faf8f5] dark:bg-[#07110f]/80 p-4">
                  <div className="flex items-center gap-2.5 text-xs text-[#53615d] dark:text-[#c1d5cf] font-semibold"><Pill className="h-4 w-4 text-[#14a99d] dark:text-[#91e2d5]" /> MEDICATION</div>
                  <p className="mt-3 text-sm font-semibold text-[#0b302c] dark:text-[#f5f1e8]">Amoxicillin · 500 mg</p>
                  <p className="mt-1 text-xs text-[#71817c]">5 days · prescription 18 May</p>
                </div>
              </div>

              <div className="relative z-10 flex h-20 w-20 items-center justify-center justify-self-center rounded-3xl border border-[#14a99d]/30 dark:border-[#91e2d5]/50 bg-[#faf8f5] dark:bg-[#07110f] text-[#14a99d] dark:text-[#91e2d5] shadow-[0_0_30px_rgba(20,169,157,0.2)]">
                <Brain className="h-9 w-9 text-[#14a99d] dark:text-[#91e2d5]" />
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-[#14a99d]/30 bg-[#eef7f5] dark:bg-[#07110f]/90 p-4">
                  <div className="flex items-center gap-2.5 text-xs text-[#14a99d] dark:text-[#91e2d5] font-semibold"><FileText className="h-4 w-4" /> JIVYYA INSIGHT</div>
                  <p className="mt-3 text-sm font-medium leading-5 text-[#0b302c] dark:text-[#f5f1e8]">Results correlate with recent consultation and recovery timeline.</p>
                  <p className="mt-2 text-xs text-[#71817c]">Source: CBC Panel · 22 May 2026</p>
                </div>
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.08] p-4">
                  <div className="flex items-center gap-2.5 text-xs text-amber-700 dark:text-amber-200 font-semibold"><AlertTriangle className="h-4 w-4" /> CARE SIGNAL</div>
                  <p className="mt-3 text-sm font-semibold text-[#0b302c] dark:text-[#f5f1e8]">Follow-up due in 7 days</p>
                  <p className="mt-1 text-xs text-amber-700/80 dark:text-amber-200/70">Based on prescription schedule</p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-center gap-3 text-[10px] uppercase font-semibold tracking-[0.2em] text-[#71817c]">
              <FlaskConical className="h-3.5 w-3.5 text-[#14a99d] dark:text-[#91e2d5]" /> report <span className="text-[#14a99d]">→</span> context <span className="text-[#14a99d]">→</span> next best action
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
