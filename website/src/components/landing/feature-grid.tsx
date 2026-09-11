"use client";

import * as React from "react";
import Link from "next/link";
import {
  Stethoscope,
  Clock,
  Sparkles,
  Pill,
  Activity,
  ShieldCheck,
  ArrowRight,
  HeartPulse,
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
      icon: <Stethoscope className="w-6 h-6 text-sky-600 dark:text-sky-400" />,
      iconBg: "bg-sky-50 dark:bg-sky-950/60 border-sky-100 dark:border-sky-900/60",
      badge: "SPECIALIST CARE",
      title: "Qualified Specialists",
      description:
        "Access top certified physicians and department specialists who review your medical context before you step into the room.",
      cta: "Find Doctors",
      href: "/doctors",
    },
    {
      icon: <Clock className="w-6 h-6 text-sky-600 dark:text-sky-400" />,
      iconBg: "bg-sky-50 dark:bg-sky-950/60 border-sky-100 dark:border-sky-900/60",
      badge: "ZERO WAITING",
      title: "Smart Digital Queue",
      description:
        "No waiting room crowd. Receive a live digital queue token with estimated consult time synced between your phone and clinic displays.",
      cta: "How It Works",
      href: "/patients",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      iconBg: "bg-indigo-50 dark:bg-indigo-950/60 border-indigo-100 dark:border-indigo-900/60",
      badge: "PRE-CONSULT AI",
      title: "2-Min Health Checkup",
      description:
        "Share your symptoms and vitals in everyday language from home. JIVYYA prepares a concise clinical summary for your doctor.",
      cta: "Try Checkup",
      href: "/dashboard/patient/assistant",
    },
    {
      icon: <Pill className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
      iconBg: "bg-teal-50 dark:bg-teal-950/60 border-teal-100 dark:border-teal-900/60",
      badge: "INSTANT PHARMACY",
      title: "Digital E-Prescriptions",
      description:
        "Clear, typed prescriptions with precise dosage, frequency, and duration delivered directly to your phone to eliminate errors.",
      cta: "Patient App",
      href: "/patients",
    },
    {
      icon: <Activity className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
      iconBg: "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-100 dark:border-emerald-900/60",
      badge: "EMERGENCY",
      title: "Emergency Diagnostics",
      description:
        "Rapid triage flags urgent cases immediately for expedited doctor attention and real-time bed & facility coordination.",
      cta: "Emergency Care",
      href: "/contact",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
      iconBg: "bg-purple-50 dark:bg-purple-950/60 border-purple-100 dark:border-purple-900/60",
      badge: "ABDM & DPDP",
      title: "Secure Health Records",
      description:
        "Your past consultations, lab reports, and medication histories are encrypted and accessible anywhere through your verified consent.",
      cta: "Security Details",
      href: "/security",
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
          y: 35,
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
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
    <section
      id="features"
      className="py-24 bg-slate-50/60 dark:bg-slate-950/80 border-t border-slate-200/80 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 text-sky-700 dark:text-sky-300 text-xs font-bold tracking-wider uppercase mb-4 shadow-sm">
              <HeartPulse className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>WHAT MAKES US DIFFERENT</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Compassionate Clinic Services Designed For You
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto leading-relaxed">
              We combine modern medical excellence with patient-first digital tools to make every
              doctor visit calm, respectful, and effective.
            </p>
          </div>
        </Reveal>

        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {features.map((feature, i) => (
            <div
              key={i}
              className="feature-card p-7 sm:p-8 bg-white dark:bg-slate-900/90 rounded-[28px] border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Header row: Icon on left, Badge on right */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm transition-transform duration-300 group-hover:scale-110 ${feature.iconBg}`}
                  >
                    {feature.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/60 dark:border-slate-700/60">
                    {feature.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Action link */}
              <div className="mt-6 pt-2">
                <Link
                  href={feature.href}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors group/link"
                >
                  <span>{feature.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
