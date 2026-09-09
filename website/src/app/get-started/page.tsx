import * as React from "react";
import Link from "next/link";
import {
  UserCheck,
  Stethoscope,
  Building2,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Button } from "@/components/ui/button";

export default function GetStartedPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={false} />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            Welcome to JIVYYA
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight mt-2">
            How Will You Use JIVYYA?
          </h1>
          <p className="text-sm text-text-secondary mt-3 max-w-lg mx-auto">
            Choose your onboarding path to access appointments, clinical tools, or hospital operations.
          </p>
        </div>

        {/* 3 Choice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Choice 1: Patient */}
          <div className="bg-bg-secondary rounded-3xl border border-border-primary shadow-card p-8 flex flex-col justify-between hover:shadow-dropdown transition-all group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">I&apos;m a Patient</h3>
              <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                Create a free patient account to book appointments, track live queue tokens, and view medical records.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-border-primary">
              <Link href="/sign-up?redirect_url=/dashboard/patient" className="block">
                <Button variant="secondary" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Register as Patient
                </Button>
              </Link>
            </div>
          </div>

          {/* Choice 2: Doctor */}
          <div className="bg-bg-secondary rounded-3xl border border-border-primary shadow-card p-8 flex flex-col justify-between hover:shadow-dropdown transition-all group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">I&apos;m a Doctor / Clinician</h3>
              <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                Sign in with your authorized hospital credentials or explore the clinical consultation workspace.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-border-primary">
              <Link href="/sign-in?redirect_url=/dashboard/doctor" className="block">
                <Button variant="doctor" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Clinician Sign In
                </Button>
              </Link>
            </div>
          </div>

          {/* Choice 3: Hospital Admin */}
          <div className="bg-bg-secondary rounded-3xl border border-border-primary shadow-card p-8 flex flex-col justify-between hover:shadow-dropdown transition-all group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">I&apos;m a Hospital / Clinic</h3>
              <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                Start hospital facility onboarding, manage doctor invitations, or sign in to your administrator console.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-border-primary">
              <Link href="/hospitals/onboard" className="block">
                <Button variant="admin" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Set Up Hospital
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Security Note */}
        <div className="mt-12 p-4 bg-bg-tertiary/70 rounded-2xl border border-border-primary text-center text-xs text-text-muted flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>All accounts are authenticated through JIVYYA&apos;s unified Clerk identity system. Authorization is governed by verified server-side roles.</span>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
