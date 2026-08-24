import * as React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Activity, CheckCircle2, Clock, Users, Sparkles, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-8 shadow-subtle">
          <Sparkles className="w-3.5 h-3.5 text-brand-600" />
          <span>Unified Clinical &amp; Patient Care Operating System</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Modern Healthcare <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-clinical-600 to-indigo-600">
            Connected In Real-Time.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          From digital patient check-in on mobile to live doctor clinical queues and hospital administration—JIVYYA unifies consultations, records, and appointments with role-based security.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {!isSignedIn ? (
            <>
              <Link href="/sign-up">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Start Hospital Setup
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button variant="outline" size="lg">
                  Clinician Portal Sign In
                </Button>
              </Link>
            </>
          ) : (
            <Link href="/dashboard">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Go to Role Dashboard
              </Button>
            </Link>
          )}
        </div>

        {/* Trust Badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Clerk RBAC Protected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-brand-600" />
            <span>FHIR &amp; ICD-10 Compliant Structure</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-teal-600" />
            <span>Cross-Platform Flutter &amp; Web</span>
          </div>
        </div>

        {/* Realistic Interactive UI Preview Mockup */}
        <div className="mt-16 relative max-w-5xl mx-auto">
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-2 sm:p-4 shadow-modal backdrop-blur-xl">
            <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-6 sm:p-8 text-left overflow-hidden">
              {/* Header inside mockup */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-400 ml-2">
                    jivyya.health/dashboard/doctor • Live OPD Queue Session
                  </span>
                </div>
                <span className="text-xs px-2.5 py-1 bg-emerald-500/20 text-emerald-400 rounded-full font-mono font-semibold">
                  LIVE SYNC ACTIVE
                </span>
              </div>

              {/* Mockup content grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Active Patient Card */}
                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-mono">TOKEN #14 • OPD 302</span>
                    <span className="text-[10px] bg-brand-500/20 text-brand-300 font-bold px-2 py-0.5 rounded">
                      IN CONSULTATION
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-base">Aarav Sharma (34M)</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Stage 1 Hypertension Review • BP 128/84 mmHg
                  </p>
                  <div className="mt-3 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                    <span>Dr. Ananya Roy</span>
                    <span className="text-emerald-400 font-semibold">ECG Normal</span>
                  </div>
                </div>

                {/* Queue status */}
                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-mono">NEXT IN QUEUE</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded">
                      EST WAIT 10 MIN
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-base">Pooja Verma (29F)</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Routine Medication Checkup • Token #15
                  </p>
                  <div className="mt-3 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                    <span>Checked in via Mobile App</span>
                    <span className="text-sky-400 font-semibold">Triaged</span>
                  </div>
                </div>

                {/* Hospital Throughput */}
                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400 font-mono">TODAY THROUGHPUT</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                      94% ON SCHEDULE
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-extrabold text-white">48 Consultations</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Avg clinic wait: 14 mins across 12 OPD rooms</p>
                  <div className="mt-3 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                    <span>Admin Audit Log</span>
                    <span className="text-emerald-400 font-semibold">0 Delays</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
