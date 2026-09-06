"use client";

import * as React from "react";
import {
  Stethoscope,
  Users,
  Building2,
  CalendarCheck,
  ClipboardList,
  ShieldCheck,
  Smartphone,
  Activity,
  Lock,
  Pill,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/use-capabilities";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function FeatureGrid() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const features = [
    {
      icon: <Activity className="w-6 h-6 text-brand-600" />,
      title: "Real-Time Digital Queueing",
      description:
        "Patients receive digital tokens via the JIVYYA App upon arrival. OPD room screens and doctor dashboards sync wait times automatically.",
    },
    {
      icon: <Stethoscope className="w-6 h-6 text-blue-600" />,
      title: "Clinical Consultation Workspace",
      description:
        "Fast, information-dense workspace for clinicians to review vitals, document ICD-10 notes, and generate electronic prescriptions.",
    },
    {
      icon: <Smartphone className="w-6 h-6 text-emerald-600" />,
      title: "JIVYYA Patient Mobile App",
      description:
        "Native Flutter mobile app empowering patients to schedule visits, track live token queues, download Rx PDFs, and view test results.",
    },
    {
      icon: <Building2 className="w-6 h-6 text-violet-600" />,
      title: "Hospital & Facility Administration",
      description:
        "Invite doctors and department heads with pre-assigned RBAC permissions. Monitor facility throughput, clinic metrics, and security audit trails.",
    },
    {
      icon: <Pill className="w-6 h-6 text-teal-600" />,
      title: "Standardized Digital Rx",
      description:
        "Structured dosage, frequency, and duration schemas prevent medication ambiguity and provide instant access on the patient app.",
    },
    {
      icon: <Lock className="w-6 h-6 text-rose-600" />,
      title: "Granular Role Security",
      description:
        "Protected by Clerk JWT metadata and strict Next.js proxy middleware guards, ensuring patient privacy and clinician isolation.",
    },
  ];

  React.useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".feature-card");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 40,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="features" className="py-20 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Engineered For Modern Clinical Operations
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
              One Unified Architecture Across Every Healthcare Touchpoint
            </p>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-4">
              Eliminate fragmented software. JIVYYA integrates the waiting room, doctor consultation desk, and hospital administrative command center into a single connected ecosystem.
            </p>
          </div>
        </Reveal>

        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="feature-card p-8 bg-slate-50/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-800/80 active:scale-[0.98] active:shadow-card rounded-3xl border border-slate-200 dark:border-slate-800 shadow-subtle hover:shadow-dropdown transition-all duration-300 transform hover:-translate-y-2 hover:border-brand-300 dark:hover:border-brand-700 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-subtle border border-slate-200 dark:border-slate-700/80 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

