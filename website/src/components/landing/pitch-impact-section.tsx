"use client";

import { Activity, ArrowUpRight, ClipboardCheck, HeartPulse, UsersRound } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const moments = [
  { day: "01", label: "Before the visit", title: "A short intake turns into a clear clinical brief.", icon: ClipboardCheck },
  { day: "02", label: "During care", title: "The right history arrives with the right clinician.", icon: UsersRound },
  { day: "03", label: "Afterwards", title: "Prescriptions and next steps stay connected.", icon: HeartPulse },
];

export function PitchImpactSection() {
  return (
    <section className="overflow-hidden bg-[#faf8f5] dark:bg-[#0b302c] py-24 sm:py-32 text-[#0b302c] dark:text-[#f5f1e8] border-t border-[#dde3df]/70 dark:border-white/10 relative transition-colors">
      <div className="absolute -left-48 top-0 h-[36rem] w-[36rem] rounded-full bg-[#14a99d]/5 dark:bg-[#07110f]/60 blur-[100px] pointer-events-none" />
      <div className="absolute -right-48 bottom-0 h-[36rem] w-[36rem] rounded-full bg-[#14a99d]/10 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal direction="up">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#14a99d] dark:text-[#91e2d5]">05 · Continuous Care Loop</p>
              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-[-0.04em] text-[#0b302c] dark:text-[#f5f1e8]">Care does not end when the visit does.</h2>
            </div>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#53615d] dark:text-[#c1d5cf]">JIVYYA keeps the clinical thread moving across the moments that make up a patient&apos;s health—not just the moment when a form is completed.</p>
          </div>
        </Reveal>

        <div className="relative mt-16 grid gap-5 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-12 hidden h-px bg-gradient-to-r from-transparent via-[#14a99d]/40 to-transparent md:block" />
          {moments.map(({ day, label, title, icon: Icon }, index) => (
            <Reveal key={label} direction="up" delay={index * 100}>
              <article className="relative z-10 rounded-2xl border border-[#dde3df] dark:border-white/10 bg-white/80 dark:bg-[#07110f]/60 p-7 backdrop-blur-md sm:p-8 shadow-[0_4px_20px_rgba(7,17,15,0.03)] dark:shadow-[0_20px_48px_rgba(7,17,15,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-[#14a99d]/40">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[.2em] text-[#14a99d] dark:text-[#91e2d5] font-semibold">{day}</span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14a99d]/10 dark:bg-white/10 text-[#14a99d] dark:text-[#91e2d5]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-10 text-[10px] font-bold uppercase tracking-[.18em] text-[#71817c]">{label}</p>
                <h3 className="mt-2 text-lg sm:text-xl font-semibold leading-snug tracking-[-.02em] text-[#0b302c] dark:text-[#f5f1e8]">{title}</h3>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal direction="up" delay={180}>
          <div className="mt-14 flex flex-col justify-between gap-6 border-t border-[#dde3df] dark:border-white/10 pt-7 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2 text-sm text-[#53615d] dark:text-[#c1d5cf]">
              <Activity className="h-4 w-4 text-[#14a99d] dark:text-[#91e2d5]" />
              Built for patients, clinicians, and care operations.
            </p>
            <a href="/hospitals" className="inline-flex items-center gap-2 text-sm font-semibold text-[#14a99d] dark:text-[#91e2d5] hover:underline transition">
              For care teams <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
