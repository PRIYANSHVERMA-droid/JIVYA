"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function FinalCTASection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#faf8f5] dark:bg-[#07110f] px-6 py-24 text-[#0b302c] dark:text-[#f5f1e8] sm:px-10 sm:py-32 lg:px-16 border-t border-[#dde3df]/70 dark:border-white/10 transition-colors">
      <div className="absolute -right-48 top-[-18rem] h-[42rem] w-[42rem] rounded-full bg-[#14a99d]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-25rem] left-0 h-[38rem] w-[38rem] rounded-full bg-[#14a99d]/5 dark:bg-[#0b302c]/70 blur-[100px] pointer-events-none" />
      <Reveal direction="up">
        <div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#14a99d] animate-pulse" />
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#14a99d] dark:text-[#91e2d5]">06 · JIVYYA Continuous Care</p>
          </div>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <h2 className="max-w-4xl text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-[#0b302c] dark:text-[#f5f1e8]">
              Your health<br />should not live<br /><span className="text-[#14a99d] dark:text-[#91e2d5] font-semibold">in pieces.</span>
            </h2>
            <div className="max-w-sm border-l border-[#14a99d]/30 dark:border-[#91e2d5]/45 pl-6">
              <p className="text-base sm:text-lg leading-relaxed text-[#53615d] dark:text-[#c1d5cf]">One connected record. One clearer journey. Built around the moments that matter.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/sign-up"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#14a99d] px-6 py-3 text-sm font-semibold text-[#07110f] transition-all duration-200 hover:bg-[#91e2d5] hover:scale-[1.02] shadow-sm"
                >
                  Begin with JIVYYA
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/hospitals"
                  className="inline-flex items-center justify-center rounded-lg border border-[#0b302c]/20 dark:border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-[#0b302c] dark:text-[#f5f1e8] transition-all duration-200 hover:bg-[#0b302c]/5 dark:hover:bg-white/10 hover:border-[#14a99d]/40"
                >
                  For a Care Organization
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#dde3df] dark:border-white/10 pt-6 text-xs text-[#53615d] dark:text-[#c1d5cf]">
            <span className="inline-flex items-center gap-2 font-semibold text-[#0b302c] dark:text-[#f5f1e8]">
              <ShieldCheck className="h-4 w-4 text-[#14a99d] dark:text-[#91e2d5]" /> Private by Design
            </span>
            <span>Patient-Led Consent Control</span>
            <span>ABDM-Ready Infrastructure</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
