import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="bg-bg-secondary dark:bg-slate-950 border-t border-border-primary pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-border-primary">
          {/* Brand Col */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="JIVYYA Logo"
                width={32}
                height={32}
                className="rounded-lg object-contain"
              />
              <span className="font-extrabold text-lg tracking-tight text-text-primary">
                JIVYYA
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-3 leading-relaxed">
              Unified Healthcare Operating System for Doctors, Administrators, and Patients.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-md w-fit border border-emerald-200 dark:border-emerald-800/60">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Clerk RBAC &bull; DPDP-Ready</span>
            </div>
          </div>

          {/* Portals */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-3">
              Portals
            </h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li>
                <Link href="/doctors" className="hover:text-brand-600 transition">
                  For Doctors &amp; Clinicians
                </Link>
              </li>
              <li>
                <Link href="/patients" className="hover:text-brand-600 transition">
                  For Patients &amp; JIVYYA App
                </Link>
              </li>
              <li>
                <Link href="/hospitals" className="hover:text-brand-600 transition">
                  Hospital Admin Console
                </Link>
              </li>
              <li>
                <Link href="/get-started" className="hover:text-brand-600 transition">
                  Onboarding Choice
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li>
                <Link href="/#features" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Real-time Queueing
                </Link>
              </li>
              <li>
                <Link href="/#security" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Security &amp; Privacy
                </Link>
              </li>
              <li>
                <Link href="/hospitals" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Hospital Setup
                </Link>
              </li>
              <li>
                <Link href="/unauthorized" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Access Control Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Authentication */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-3">
              Authentication
            </h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li>
                <Link href="/sign-in" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/sign-up" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Register Patient Account
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
                  Role Router
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-text-muted gap-4">
          <p>© 2026 JIVYYA Healthcare Ecosystem. All rights reserved.</p>
          <p>Desktop-First Clinical Workspace &bull; Mobile-First JIVYYA App</p>
        </div>
      </div>
    </footer>
  );
}
