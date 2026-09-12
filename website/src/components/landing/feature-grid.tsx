"use client";

import Link from "next/link";
import { ArrowUpRight, Building2, Stethoscope, UserRound } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const worlds = [
  { id: "01", label: "Patient", title: "A personal health record that remembers.", text: "Appointments, documents, prescriptions and reports become one readable care journey.", href: "/patients", icon: UserRound, shade: "bg-white dark:bg-[#0b302c] border border-[#dde3df] dark:border-white/10 text-[#0b302c] dark:text-[#f5f1e8]" },
  { id: "02", label: "Clinician", title: "A clinical picture before the conversation starts.", text: "Queue, context, history and care actions are organized around the patient in front of you.", href: "/doctors", icon: Stethoscope, shade: "bg-[#eef4f1] dark:bg-[#112a26] border border-[#cfdad5] dark:border-white/10 text-[#0b302c] dark:text-[#f5f1e8]" },
  { id: "03", label: "Hospital", title: "Operations with the context to move clearly.", text: "Patient flow, staff and facility signals work together without losing the human thread.", href: "/hospitals", icon: Building2, shade: "bg-[#e2ede8] dark:bg-[#081816] border border-[#bed3cc] dark:border-[#14a99d]/30 text-[#0b302c] dark:text-[#f5f1e8]" },
];

export function FeatureGrid() {
  return (
    <section id="features" className="bg-[#f5f1e8] dark:bg-[#07110f] py-28 sm:py-36 border-t border-[#dde3df]/60 dark:border-white/10 transition-colors">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-6 border-b border-[#dde3df] dark:border-[#1a3530] pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#14a99d] dark:text-[#91e2d5]">04 · The Product in Context</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.055em] text-[#0b302c] dark:text-[#f5f1e8] sm:text-6xl">One system.<br />Different points of view.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#53615d] dark:text-[#c1d5cf]">The experience adapts to the clinical work in front of you, but the Health Thread remains unbroken.</p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {worlds.map(({ id, label, title, text, href, icon: Icon, shade }, index) => (
            <Reveal key={id} direction="up" delay={index * 90}>
              <Link href={href} className={`group flex min-h-[390px] flex-col p-8 rounded-2xl transition duration-300 hover:-translate-y-1 shadow-card ${shade}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[.16em] opacity-65">{id}</span>
                  <div className="h-9 w-9 rounded-xl flex items-center justify-center bg-black/5 dark:bg-white/10">
                    <Icon className="h-4 w-4 opacity-80" />
                  </div>
                </div>
                <div className="mt-auto">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#14a99d] dark:text-[#91e2d5]">{label}</p>
                  <h3 className="mt-3 max-w-sm text-2xl sm:text-3xl font-semibold leading-[1.05] tracking-[-0.04em]">{title}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 opacity-80">{text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#14a99d] dark:text-[#91e2d5]">
                    Explore {label} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
