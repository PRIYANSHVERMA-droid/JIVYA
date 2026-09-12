import * as React from "react";
import { Code2, Server, Smartphone, Lock, Sparkles, Layers, Cpu, Database } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function TechStackSection() {
  const stackItems = [
    {
      category: "Frontend Web",
      title: "Next.js 16 + React 19",
      description: "Built with Next.js Turbopack, App Router, server-side role proxy middleware, and Tailwind CSS.",
      icon: <Code2 className="w-5 h-5 text-brand-600 dark:text-brand-300" />,
    },
    {
      category: "Mobile Ecosystem",
      title: "Flutter Cross-Platform",
      description: "Native patient mobile application for iOS and Android with unified styling tokens and live queue telemetry.",
      icon: <Smartphone className="w-5 h-5 text-[#14a99d] dark:text-[#91e2d5]" />,
    },
    {
      category: "Zero-Trust Identity",
      title: "Clerk Enterprise RBAC",
      description: "Cryptographically verified JWT claims, publicMetadata role enforcement, and secure invitation flows.",
      icon: <Lock className="w-5 h-5 text-[#0b302c] dark:text-[#91e2d5]" />,
    },
    {
      category: "Healthcare Standards",
      title: "DPDP & ABDM Integration Ready",
      description: "Designed for patient data sovereignty, consent management, and Ayushman Bharat Digital Mission readiness.",
      icon: <Database className="w-5 h-5 text-[#14a99d] dark:text-[#91e2d5]" />,
    },
  ];

  return (
    <section className="py-20 bg-[#faf8f5] dark:bg-[#07110f] border-t border-[#dde3df] dark:border-[#1a3530] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#14a99d] dark:text-[#91e2d5]">
              Technical Architecture for Judges &amp; Engineers
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b302c] dark:text-[#f5f1e8] tracking-tight mt-2">
              Modern Full-Stack Healthcare Foundation
            </h2>
            <p className="text-sm text-[#53615d] dark:text-[#c1d5cf] mt-3">
              Engineered with modern web standards, resilient authentication, and low-latency synchronization across devices.
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" delay={100}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stackItems.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-white dark:bg-[#0b302c] rounded-3xl border border-[#dde3df] dark:border-[#1a3530] hover:shadow-card transition-all"
              >
                <div className="w-10 h-10 rounded-2xl bg-brand-50 dark:bg-brand-900/40 shadow-subtle border border-[#dde3df] dark:border-[#1a3530] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#71817c]">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-[#0b302c] dark:text-[#f5f1e8] mt-1 mb-2">{item.title}</h3>
                <p className="text-xs text-[#53615d] dark:text-[#c1d5cf] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
