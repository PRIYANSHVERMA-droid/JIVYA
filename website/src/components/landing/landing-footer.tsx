import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-200">
          {/* Col 1 */}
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
            <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md w-fit">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>RBAC &amp; JWT Verified</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Portals
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/dashboard/doctor" className="hover:text-brand-600 transition">
                  Doctor Clinical Workspace
                </Link>
              </li>
              <li>
                <Link href="/dashboard/admin" className="hover:text-brand-600 transition">
                  Hospital Admin Console
                </Link>
              </li>
              <li>
                <Link href="/dashboard/patient" className="hover:text-brand-600 transition">
                  Patient Care Portal
                </Link>
              </li>
              <li>
                <Link href="/dashboard/admin/invite" className="hover:text-brand-600 transition">
                  Staff Invitations
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="#features" className="hover:text-brand-600 transition">
                  Real-time Queueing
                </Link>
              </li>
              <li>
                <Link href="#security" className="hover:text-brand-600 transition">
                  Security &amp; Encryption
                </Link>
              </li>
              <li>
                <Link href="#enterprise" className="hover:text-brand-600 transition">
                  Enterprise Hospital Setup
                </Link>
              </li>
              <li>
                <Link href="/unauthorized" className="hover:text-brand-600 transition">
                  Access Control Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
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
          <p>Desktop-First Clinical Workspace • Mobile-First Patient Care</p>
        </div>
      </div>
    </footer>
  );
}
