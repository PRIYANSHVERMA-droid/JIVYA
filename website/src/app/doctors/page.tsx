import * as React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import {
  Stethoscope,
  Activity,
  Calendar,
  Pill,
  FileText,
  CheckCircle2,
  ArrowRight,
  Shield,
  Clock,
  Sparkles,
  Users,
} from "lucide-react";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Button } from "@/components/ui/button";

export default async function DoctorsProductPage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={isSignedIn} />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-16 pb-20 bg-gradient-to-b from-blue-50/60 dark:from-blue-950/30 via-bg-secondary to-bg-primary border-b border-border-primary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Clinician &amp; Specialist Workspace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary tracking-tight leading-[1.15]">
              Built For Doctors. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                Zero Clutter. Maximum Clinical Focus.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Experience an information-dense consultation desk that integrates live OPD queueing, longitudinal medical histories, ICD-10 notes, and instant digital prescriptions.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sign-in?redirect_url=/dashboard/doctor">
                <Button variant="doctor" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Access Doctor Workspace
                </Button>
              </Link>
              <Link href="/#features">
                <Button variant="outline" size="lg">
                  View Full Platform
                </Button>
              </Link>
            </div>

            {/* Note on access */}
            <p className="text-xs text-text-muted mt-4">
              Requires an authorized clinical account. Sign in with your clinic credentials or contact your administrator.
            </p>
          </div>
        </section>

        {/* Clinical Capabilities Grid */}
        <section className="py-20 bg-bg-secondary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Core Clinical Features
              </h2>
              <p className="text-3xl font-extrabold text-text-primary tracking-tight mt-2">
                Everything You Need in One Clinical View
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Live OPD Queue Flow</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Call the next patient with one click. Queue priorities distinguish emergency triages from routine visits, syncing with room displays instantly.
                </p>
              </div>

              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5">
                  <Pill className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Digital Prescription Builder</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Pre-populated dosage, frequency, and duration schedules eliminate handwriting ambiguity and sync directly to the patient&apos;s mobile app.
                </p>
              </div>

              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Diagnostic Reports Drawer</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Review pathology, biochemistry, and radiology reports with automated abnormal range flags without leaving the active consultation screen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA section */}
        <section className="py-16 bg-blue-900 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-extrabold tracking-tight">Ready to access your clinical workspace?</h2>
            <p className="text-sm text-blue-200 mt-2 max-w-xl mx-auto">
              Sign in with your verified clinician credentials to open today&apos;s patient queue.
            </p>
            <div className="mt-6 flex justify-center">
              <Link href="/sign-in?redirect_url=/dashboard/doctor">
                <Button variant="primary" size="lg" className="bg-white text-blue-900 hover:bg-blue-50" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Sign In to Workspace
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
