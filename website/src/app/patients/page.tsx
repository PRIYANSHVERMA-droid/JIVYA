import * as React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import {
  Smartphone,
  Calendar,
  Pill,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
  Shield,
  HeartPulse,
  QrCode,
} from "lucide-react";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Button } from "@/components/ui/button";

export default async function PatientsProductPage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={isSignedIn} />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-16 pb-20 bg-gradient-to-b from-emerald-50/60 dark:from-emerald-950/30 via-bg-secondary to-bg-primary border-b border-border-primary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <HeartPulse className="w-3.5 h-3.5" />
              <span>Patient Experience &amp; Mobile App</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary tracking-tight leading-[1.15]">
              Your Health Journey, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
                Connected &amp; In Your Control.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Book doctor visits, skip the waiting line with digital arrival tokens, access lifetime medical records, and follow active prescriptions on the JIVYYA App.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sign-up?redirect_url=/dashboard/patient">
                <Button variant="secondary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Create Free Patient Account
                </Button>
              </Link>
              <Link href="/sign-in?redirect_url=/dashboard/patient">
                <Button variant="outline" size="lg">
                  Sign In to Patient Portal
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-bg-secondary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Patient Benefits
              </h2>
              <p className="text-3xl font-extrabold text-text-primary tracking-tight mt-2">
                Healthcare That Puts You First
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-5">
                  <QrCode className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Express Digital Check-In</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Avoid crowded reception desks. Scan the clinic QR code upon arrival to receive your live queue token #14 and real-time wait estimation.
                </p>
              </div>

              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-5">
                  <Pill className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Digital Prescriptions</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Never lose a prescription. View exact dosages, timing (morning/night), duration, and doctor instructions directly on your phone.
                </p>
              </div>

              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-5">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Unified Medical Records</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  All past diagnoses, lab reports, and doctor recommendations safely stored in one place, accessible whenever you need them.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-emerald-900 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-extrabold tracking-tight">Start Managing Your Health Today</h2>
            <p className="text-sm text-emerald-200 mt-2 max-w-xl mx-auto">
              Create your account in seconds to schedule appointments and connect with specialists.
            </p>
            <div className="mt-6 flex justify-center">
              <Link href="/sign-up">
                <Button variant="primary" size="lg" className="bg-white text-emerald-900 hover:bg-emerald-50" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Get Started Free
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
