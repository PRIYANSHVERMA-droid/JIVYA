import * as React from "react";
import { Reveal } from "@/components/motion/reveal";
import { SecurityDataFlow } from "@/components/motion/security-data-flow";

export function TechSecuritySection() {
  return (
    <section id="security" className="py-20 bg-[#f5f1e8] dark:bg-[#07110f] text-[#0b302c] dark:text-[#f5f1e8] border-t border-[#dde3df] dark:border-[#1a3530] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#14a99d] dark:text-[#91e2d5] font-bold">
              Security &amp; Privacy Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-[#0b302c] dark:text-[#f5f1e8]">
              Enterprise Data Protection &amp; RBAC Control
            </h2>
            <p className="text-sm sm:text-base text-[#53615d] dark:text-[#c1d5cf] mt-4">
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
