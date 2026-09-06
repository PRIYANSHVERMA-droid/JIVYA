import * as React from "react";
import {
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Zap,
  Activity,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

import { CountUp } from "@/components/ui/count-up";

export function PitchImpactSection() {
  const metrics = [
    {
      numericValue: 65,
      suffix: "%",
      displayValue: "65%",
      label: "Reduction in OPD Wait Times",
      description: "From 45+ min average physical lines to <10 min scheduled arrival with live mobile queue tokens.",
      icon: <Clock className="w-5 h-5 text-brand-600 dark:text-brand-400" />,
      color: "bg-brand-50 text-brand-700 border-brand-200",
      animate: true,
    },
    {
      numericValue: 100,
      suffix: "%",
      displayValue: "100%",
      label: "Prescription Legibility",
      description: "Structured dosage, frequency, and duration eliminating handwriting errors and dispensing misinterpretations.",
      icon: <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
      animate: true,
    },
    {
      numericValue: 10,
      prefix: "< ",
      suffix: "s",
      displayValue: "< 10s",
      label: "Contactless Check-In",
      description: "Instant QR token issuance on arrival, automatically syncing OPD room displays and doctor queue rosters.",
      icon: <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      color: "bg-blue-50 text-blue-700 border-blue-200",
      animate: true,
    },
    {
      numericValue: null,
      displayValue: "Zero",
      label: "Data Silos Across Hospital",
      description: "Patients, clinicians, and facility supervisors operate on one synchronized, role-guarded database.",
      icon: <ShieldCheck className="w-5 h-5 text-violet-600 dark:text-violet-400" />,
      color: "bg-violet-50 text-violet-700 border-violet-200",
      animate: false,
    },
  ];

  const comparisons = [
    {
      legacyTitle: "Legacy Hospital Systems",
      legacyItems: [
        "Unpredictable 45–90 min OPD waiting room congestion",
        "Handwritten paper prescriptions prone to pharmacy errors",
        "Fragmented patient records lost across multiple clinic visits",
        "Siloed desktop software with zero patient mobile connectivity",
        "Lack of real-time facility throughput and audit visibility",
      ],
      jivyyaTitle: "The JIVYYA Connected Ecosystem",
      jivyyaItems: [
        "Live mobile token countdown with arrival forecasting",
        "Digital structured Rx instantly available on patient app",
        "Longitudinal medical histories accessible during consultation",
        "Cross-platform Flutter patient app & Next.js clinical desk",
        "Real-time department occupancy analytics & RBAC security logs",
      ],
    },
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-800 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-72 bg-brand-500/5 dark:bg-brand-500/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-500/20 border border-brand-200 dark:border-brand-500/30 text-brand-700 dark:text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-subtle">
              <Sparkles className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
              <span>Measurable Healthcare Impact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Transforming Hospital Operations &amp; Patient Experience
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
              We engineered JIVYYA to eliminate the largest friction points in outpatient healthcare: long waiting lines, prescription ambiguity, and disjointed care teams.
            </p>
          </div>
        </Reveal>

        {/* 4 Core Impact Metrics */}
        <Reveal direction="up" delay={100}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-6 bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-card hover:border-slate-300 dark:hover:border-slate-600 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
                    {m.animate && typeof m.numericValue === "number" ? (
                      <CountUp end={m.numericValue} prefix={m.prefix} suffix={m.suffix} duration={1200} />
                    ) : (
                      m.displayValue
                    )}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700/80 border border-slate-200/60 dark:border-transparent flex items-center justify-center">
                    {m.icon}
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{m.label}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Legacy vs JIVYYA Comparison Card */}
        <Reveal direction="up" delay={200}>
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-card dark:shadow-2xl">
            <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-700/80 text-center bg-slate-50/60 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Why Healthcare Providers Choose JIVYYA</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                A side-by-side comparison of traditional clinic workflows versus the JIVYYA operating system.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-700/80">
              {/* Legacy Column */}
              <div className="p-6 sm:p-8 bg-rose-50/20 dark:bg-slate-900/40">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-7 h-7 rounded-lg bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                    <XCircle className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-700 dark:text-slate-300 text-sm tracking-wide uppercase">
                    Traditional Hospital Systems
                  </h4>
                </div>

                <ul className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
                  {comparisons[0].legacyItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* JIVYYA Column */}
              <div className="p-6 sm:p-8 bg-emerald-50/20 dark:bg-brand-950/20">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-emerald-700 dark:text-emerald-400 text-sm tracking-wide uppercase">
                    The JIVYYA Ecosystem
                  </h4>
                </div>

                <ul className="space-y-4 text-xs text-slate-700 dark:text-slate-200">
                  {comparisons[0].jivyyaItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
