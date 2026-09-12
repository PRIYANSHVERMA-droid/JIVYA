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
        <section className="pt-20 pb-24 bg-[#f5f1e8] dark:bg-[#111a18] border-b border-border-primary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 border border-brand-200 bg-brand-50 px-3 py-1.5 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-6">
              <Building2 className="w-3.5 h-3.5" />
              <span>Hospital &amp; Clinic Administration</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-text-primary tracking-[-0.065em] leading-[.94]">
              Operations with<br /><span className="text-brand-600">a complete view.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Manage clinical staff onboarding with pre-assigned RBAC roles, observe department throughput in real-time, and maintain tamper-evident audit trails.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-start gap-3">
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
          </div></div>
        </section>

        {/* Feature Highlights */}
        <section className="py-24 bg-bg-secondary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-16">
              <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600">
                Administrative Controls
              </h2>
              <p className="text-3xl font-extrabold text-text-primary tracking-tight mt-2">
                Operational Oversight for Healthcare Facilities
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-y border-border-primary">
              <div className="p-8 border-b md:border-b-0 md:border-r border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 flex items-center justify-center mb-5 border border-brand-200/50">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Staff Invitation System</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Invite doctors and administrators by email with pre-configured publicMetadata roles. Seamless onboarding with immediate dashboard permissions.
                </p>
              </div>

              <div className="p-8 border-b md:border-b-0 md:border-r border-border-primary">
                <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 flex items-center justify-center mb-5 border border-brand-200/50">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-text-primary">Department Analytics</h3>
                <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                  Track patient load distribution across Cardiology, Internal Medicine, Pulmonology, and Pediatrics with live occupancy rate percentages.
                </p>
              </div>

              <div className="p-8">
                <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 flex items-center justify-center mb-5 border border-brand-200/50">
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
        <section className="py-20 bg-[#07110f] text-[#f5f1e8] text-center border-t border-white/10">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-extrabold tracking-tight">Deploy JIVYYA at Your Healthcare Facility</h2>
            <p className="text-sm text-[#c1d5cf] mt-2 max-w-xl mx-auto">
              Our team assists in setting up departments, clinician accounts, and OPD room check-in points.
            </p>
            <div className="mt-6 flex justify-center">
              <Link href="/hospitals/onboard">
                <Button variant="primary" size="lg" className="bg-[#14a99d] text-[#07110f] hover:bg-[#91e2d5]" rightIcon={<ArrowRight className="w-4 h-4" />}>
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
