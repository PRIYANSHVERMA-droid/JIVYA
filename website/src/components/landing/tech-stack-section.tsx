import * as React from "react";
import { Code2, Server, Smartphone, Lock, Sparkles, Layers, Cpu, Database } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function TechStackSection() {
  const stackItems = [
    {
      category: "Frontend Web",
      title: "Next.js 16 + React 19",
      description: "Built with Next.js Turbopack, App Router, server-side role proxy middleware, and Tailwind CSS.",
      icon: <Code2 className="w-5 h-5 text-brand-600" />,
    },
    {
      category: "Mobile Ecosystem",
      title: "Flutter Cross-Platform",
      description: "Native patient mobile application for iOS and Android with unified styling tokens and live queue telemetry.",
      icon: <Smartphone className="w-5 h-5 text-emerald-600" />,
    },
    {
      category: "Zero-Trust Identity",
      title: "Clerk Enterprise RBAC",
      description: "Cryptographically verified JWT claims, publicMetadata role enforcement, and secure invitation flows.",
      icon: <Lock className="w-5 h-5 text-violet-600" />,
    },
    {
      category: "Healthcare Standards",
      title: "DPDP & ABDM Integration Ready",
      description: "Designed for patient data sovereignty, consent management, and Ayushman Bharat Digital Mission readiness.",
      icon: <Database className="w-5 h-5 text-teal-600" />,
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Technical Architecture for Judges &amp; Engineers
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Modern Full-Stack Healthcare Foundation
            </h2>
            <p className="text-sm text-slate-600 mt-3">
              Engineered with modern web standards, resilient authentication, and low-latency synchronization across devices.
            </p>
          </div>
        </Reveal>

        <Reveal staggerChildren staggerDelay={100}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stackItems.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-slate-50 rounded-3xl border border-slate-200 hover:bg-white hover:shadow-card transition-all"
              >
                <div className="w-10 h-10 rounded-2xl bg-white shadow-subtle border border-slate-200 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-1 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
