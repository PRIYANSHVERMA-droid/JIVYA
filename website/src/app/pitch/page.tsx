import * as React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import {
  Sparkles,
  TrendingUp,
  Clock,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Target,
  Rocket,
  Award,
} from "lucide-react";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Button } from "@/components/ui/button";

export default async function PitchPage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <LandingNav isSignedIn={isSignedIn} />

      <main className="flex-1">
        {/* Pitch Hero */}
        <section className="pt-16 pb-20 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white border-b border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Award className="w-4 h-4 text-brand-400" />
              <span>Hackathon Product Pitch &bull; JIVYYA Healthcare OS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              Fixing Outpatient Healthcare. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-teal-300 to-indigo-400">
                Connected, Real-Time &amp; Zero-Wait.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              JIVYYA solves the 3 most critical bottlenecks in outpatient hospitals: long physical waiting lines, unreadable handwriting errors in prescriptions, and fragmented patient medical records.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/get-started">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Launch Interactive Demo
                </Button>
              </Link>
              <Link href="/#features">
                <Button variant="outline" size="lg" className="border-slate-700 text-white hover:bg-slate-800">
                  Explore Architecture
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* 3 Pillars of Solution */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600">The 3-Pillar Solution</span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                A Unified Operating System For All 3 Stakeholders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Pillar 1 */}
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-base mb-6">
                  01
                </div>
                <h3 className="text-lg font-bold text-slate-900">For Patients</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Arrival QR check-in delivers digital token #14 with live queue countdown on the JIVYYA App, completely removing waiting room chaos.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Live wait time forecasting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Instant digital prescription delivery</span>
                  </li>
                </ul>
              </div>

              {/* Pillar 2 */}
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-base mb-6">
                  02
                </div>
                <h3 className="text-lg font-bold text-slate-900">For Clinicians</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Information-dense consultation desk with pre-populated ICD-10 clinical notes, vitals monitoring, and 2-click digital prescription generation.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Zero paperwork &amp; 3x consultation speed</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Standardized dosage &amp; lab integration</span>
                  </li>
                </ul>
              </div>

              {/* Pillar 3 */}
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200">
                <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center font-bold text-base mb-6">
                  03
                </div>
                <h3 className="text-lg font-bold text-slate-900">For Hospital Admins</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Real-time occupancy analytics, clinician staff invitation workflows with pre-assigned RBAC roles, and tamper-evident audit trails.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Department throughput optimization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Clerk Zero-Trust role isolation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Business & Growth Model */}
        <section className="py-16 bg-slate-100 border-t border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-8 sm:p-12">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-brand-600" />
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Business Model &amp; Market Opportunity
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                Over 250,000 polyclinics, nursing homes, and multi-specialty hospitals in India struggle with unorganized OPD queues and fragmented record keeping. JIVYYA adopts a low-friction SaaS subscription model:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="font-bold text-slate-900 text-sm">Tier 1 &bull; Clinics</span>
                  <p className="text-slate-500 mt-1">Per-consultation terminal SaaS model for individual practitioner clinics.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="font-bold text-slate-900 text-sm">Tier 2 &bull; Hospitals</span>
                  <p className="text-slate-500 mt-1">Facility license with unlimited doctor seats, triage queues, and staff governance.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="font-bold text-slate-900 text-sm">Tier 3 &bull; Enterprise</span>
                  <p className="text-slate-500 mt-1">Hospital chain management with cross-facility analytics and ABDM locker integration.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
