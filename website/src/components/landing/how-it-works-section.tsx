import * as React from "react";
import { Reveal } from "@/components/motion/reveal";
import { PatientJourneyTimeline } from "@/components/motion/patient-journey-timeline";

export function HowItWorksSection() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              End-to-End Patient Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
              How JIVYYA Powers Clinical Progression
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-3">
              Follow a patient from digital arrival to prescription dispatch and ongoing care.
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" delay={200}>
          <PatientJourneyTimeline />
        </Reveal>
      </div>
    </section>
  );
}
