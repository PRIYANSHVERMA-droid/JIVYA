import * as React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Activity, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { ConnectedEcosystem } from "@/components/motion/connected-ecosystem";

export function HeroSection({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Animated Badge */}
        <Reveal direction="down" duration={600}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-8 shadow-subtle">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>Next-Gen Healthcare OS &bull; Hackathon Pitch Demo</span>
          </div>
        </Reveal>

        {/* Animated Headline */}
        <Reveal direction="up" delay={150} duration={800}>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Modern Healthcare. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-clinical-600 to-indigo-600">
              Connected In Real-Time.
            </span>
          </h1>
        </Reveal>

        {/* Subtitle */}
        <Reveal direction="up" delay={300} duration={800}>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            From patient check-in on the JIVYYA App to live clinician queues and hospital administration—JIVYYA unifies consultations, records, and appointments with role-based security.
          </p>
        </Reveal>

        {/* CTA Buttons */}
        <Reveal direction="up" delay={450} duration={800}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {!isSignedIn ? (
              <>
                <Link href="/get-started">
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Launch Live Demo
                  </Button>
                </Link>
                <Link href="/pitch">
                  <Button variant="outline" size="lg" className="border-slate-300 text-slate-700">
                    View Pitch Deck
                  </Button>
                </Link>
              </>
            ) : (
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <Link href="/dashboard">
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Access Role Dashboard
                  </Button>
                </Link>
                <Link href="/pitch">
                  <Button variant="outline" size="lg">
                    View Pitch Deck
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </Reveal>

        {/* Trust Badges */}
        <Reveal direction="up" delay={600} duration={800}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Clerk RBAC Protected</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-600" />
              <span>DPDP Act 2023 &amp; ABDM-Ready</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-teal-600" />
              <span>Cross-Platform Flutter &amp; Web</span>
            </div>
          </div>
        </Reveal>

        {/* Connected Interactive Healthcare Ecosystem Visualization */}
        <div className="mt-16">
          <Reveal direction="up" delay={750} duration={900}>
            <ConnectedEcosystem />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
