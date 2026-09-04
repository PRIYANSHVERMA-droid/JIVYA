import * as React from "react";
import { Reveal } from "@/components/motion/reveal";
import { SecurityDataFlow } from "@/components/motion/security-data-flow";

export function TechSecuritySection() {
  return (
    <section id="security" className="py-20 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold">
              Security &amp; Privacy Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-slate-900 dark:text-white">
              Enterprise Data Protection &amp; RBAC Control
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4">
              Protected health information demands strict data isolation, zero-trust token validation, and DPDP Act 2023 consent compliance.
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" delay={200}>
          <SecurityDataFlow />
        </Reveal>
      </div>
    </section>
  );
}
