"use client";

import { Check, Fingerprint, LockKeyhole, ScanEye, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const principles = [
  { icon: Fingerprint, title: "Your data has an owner", copy: "Patient-controlled access is the default, not a setting hidden three screens deep." },
  { icon: ScanEye, title: "Nothing happens invisibly", copy: "A clear audit trail makes every access and share understandable." },
  { icon: LockKeyhole, title: "Security is part of the product", copy: "Protected records, verified identity and thoughtful permissions work together." },
];

export function TrustSection() {
  return (
    <section className="bg-[#f5f1e8] dark:bg-[#07110f] py-28 sm:py-36 border-t border-[#dde3df]/60 dark:border-white/10 transition-colors">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <Reveal direction="up">
            <div className="sticky top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#14a99d] dark:text-[#91e2d5]">01 · Trust, Made Tangible</p>
              <h2 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-[#0b302c] dark:text-[#f5f1e8] sm:text-6xl">Private by design. Clear by default.</h2>
              <p className="mt-7 max-w-md text-lg leading-8 text-[#53615d] dark:text-[#c1d5cf]">Healthcare can only feel personal when the boundaries are respected. JIVYYA makes that visible in every clinical interaction.</p>
              <div className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#14a99d]/30 bg-white/70 dark:bg-white/5 dark:border-[#91e2d5]/25 px-4 py-2 text-xs font-semibold text-[#0b302c] dark:text-[#91e2d5]"><ShieldCheck className="h-4 w-4 text-[#14a99d] dark:text-[#91e2d5]" /> ABDM-aligned care infrastructure</div>
            </div>
          </Reveal>
          <div className="divide-y divide-[#dde3df] dark:divide-[#1a3530] border-y border-[#dde3df] dark:border-[#1a3530]">
            {principles.map(({ icon: Icon, title, copy }, index) => (
              <Reveal key={title} direction="up" delay={index * 90}>
                <article className="group grid gap-5 py-9 sm:grid-cols-[56px_1fr_auto] sm:items-start">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white dark:bg-[#0b302c] border border-[#dde3df] dark:border-[#1a3530] text-[#0b302c] dark:text-[#91e2d5] transition group-hover:bg-[#0b302c] group-hover:text-[#f5f1e8] dark:group-hover:bg-[#14a99d] dark:group-hover:text-[#07110f] shadow-subtle"><Icon className="h-5 w-5" /></div>
                  <div><h3 className="text-xl font-semibold tracking-[-0.025em] text-[#0b302c] dark:text-[#f5f1e8]">{title}</h3><p className="mt-2 max-w-md text-sm leading-6 text-[#53615d] dark:text-[#c1d5cf]">{copy}</p></div>
                  <Check className="mt-1 hidden h-5 w-5 text-[#14a99d] dark:text-[#91e2d5] sm:block" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
