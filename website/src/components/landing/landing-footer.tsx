import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-200">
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
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                JIVYYA
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
              Unified Healthcare Operating System for Doctors, Administrators, and Patients.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md w-fit border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Clerk RBAC &bull; DPDP-Ready</span>
            </div>
          </div>

          {/* Portals */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Portals
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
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
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/#features" className="hover:text-brand-600 transition">
                  Real-time Queueing
                </Link>
              </li>
              <li>
                <Link href="/#security" className="hover:text-brand-600 transition">
                  Security &amp; Privacy
                </Link>
              </li>
              <li>
                <Link href="/hospitals" className="hover:text-brand-600 transition">
                  Hospital Setup
                </Link>
              </li>
              <li>
                <Link href="/unauthorized" className="hover:text-brand-600 transition">
                  Access Control Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Authentication */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Authentication
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/sign-in" className="hover:text-brand-600 transition">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/sign-up" className="hover:text-brand-600 transition">
                  Register Patient Account
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-brand-600 transition">
                  Role Router
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 JIVYYA Healthcare Ecosystem. All rights reserved.</p>
          <p>Desktop-First Clinical Workspace &bull; Mobile-First JIVYYA App</p>
        </div>
      </div>
    </footer>
  );
}
