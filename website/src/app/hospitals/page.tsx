import * as React from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import {
  Building2,
  Users,
  Shield,
  Activity,
  CheckCircle2,
  ArrowRight,
  Server,
  Lock,
} from "lucide-react";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Button } from "@/components/ui/button";

export default async function HospitalsProductPage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={isSignedIn} />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-16 pb-20 bg-gradient-to-b from-purple-50/60 dark:from-purple-950/30 via-bg-secondary to-bg-primary border-b border-border-primary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/50 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Building2 className="w-3.5 h-3.5" />
              <span>Hospital &amp; Clinic Administration</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary tracking-tight leading-[1.15]">
              Enterprise Governance. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-700 to-purple-800 dark:from-violet-400 dark:to-purple-400">
                Complete Clinical Facility Control.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Manage clinical staff onboarding with pre-assigned RBAC roles, observe department throughput in real-time, and maintain tamper-evident audit trails.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/hospitals/onboard">
                <Button variant="admin" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Set Up Your Hospital
                </Button>
              </Link>
              <Link href="/sign-in?redirect_url=/dashboard/admin">
                <Button variant="outline" size="lg">
                  Hospital Admin Sign In
                </Button>
              </Link>
            </div>

            <p className="text-xs text-text-muted mt-4">
              Admin privileges are assigned through verified hospital invitation workflows.
            </p>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-20 bg-bg-secondary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                Administrative Controls
              </h2>
              <p className="text-3xl font-extrabold text-text-primary tracking-tight mt-2">
                Operational Oversight for Healthcare Facilities
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-400 flex items-center justify-center mb-5">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Staff Invitation System</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Invite doctors and administrators by email with pre-configured publicMetadata roles. Seamless onboarding with immediate dashboard permissions.
                </p>
              </div>

              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-400 flex items-center justify-center mb-5">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Department Analytics</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Track patient load distribution across Cardiology, Internal Medicine, Pulmonology, and Pediatrics with live occupancy rate percentages.
                </p>
              </div>

              <div className="p-8 bg-bg-tertiary/60 rounded-2xl border border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-400 flex items-center justify-center mb-5">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Audit &amp; Security Logs</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Every patient record view, role modification, and invitation action is logged with actor details and timestamps for compliance auditing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-purple-950 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-extrabold tracking-tight">Deploy JIVYYA at Your Healthcare Facility</h2>
            <p className="text-sm text-purple-200 mt-2 max-w-xl mx-auto">
              Our team assists in setting up departments, clinician accounts, and OPD room check-in points.
            </p>
            <div className="mt-6 flex justify-center">
              <Link href="/hospitals/onboard">
                <Button variant="admin" size="lg" className="bg-white text-purple-950 hover:bg-purple-50" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Start Hospital Onboarding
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
