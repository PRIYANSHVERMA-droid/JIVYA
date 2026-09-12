import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Mail } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="bg-[#0b302c] text-[#f5f1e8] pt-20 pb-10 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-14 border-b border-white/10">
          {/* Brand Col */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="JIVYYA Logo"
                width={32}
                height={32}
                className="rounded-lg object-contain"
              sizes="32px" />
              <span className="font-extrabold text-lg tracking-tight text-white">
                JIVYYA
              </span>
            </div>
            <p className="text-xs text-[#c1d5cf] leading-relaxed">
              Unified Healthcare Operating System for Doctors, Administrators, and Patients.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-[#91e2d5] bg-white/5 px-2.5 py-1 rounded-md w-fit border border-white/15">
              <ShieldCheck className="w-3.5 h-3.5 text-[#91e2d5]" />
              <span>DPDP-Ready &bull; ABDM Level-2</span>
            </div>
            <div className="pt-1">
              <a
                href="mailto:jivya.health@gmail.com"
                className="text-xs text-[#91e2d5] hover:text-white hover:underline flex items-center gap-1.5 font-medium"
              >
                <Mail className="w-3.5 h-3.5" />
                jivya.health@gmail.com
              </a>
            </div>
          </div>

          {/* Portals */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-3">
              Portals
            </h4>
            <ul className="space-y-2 text-xs text-[#c1d5cf]">
              <li>
                <Link href="/doctors" className="hover:text-[#91e2d5] transition">
                  For Doctors &amp; Clinicians
                </Link>
              </li>
              <li>
                <Link href="/patients" className="hover:text-[#91e2d5] transition">
                  For Patients &amp; Mobile App
                </Link>
              </li>
              <li>
                <Link href="/hospitals" className="hover:text-[#91e2d5] transition">
                  Hospital Admin Console
                </Link>
              </li>
              <li>
                <Link href="/get-started" className="hover:text-[#91e2d5] transition">
                  Onboarding Choice
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#91e2d5] transition">
                  Dashboard Role Router
                </Link>
              </li>
            </ul>
          </div>

          {/* Security & Privacy */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-3">
              Security &amp; Privacy
            </h4>
            <ul className="space-y-2 text-xs text-[#c1d5cf]">
              <li>
                <Link href="/privacy" className="hover:text-[#91e2d5] transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/consent" className="hover:text-[#91e2d5] transition">
                  Consent &amp; Data Processing
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-[#91e2d5] transition">
                  Security Policy &amp; Architecture
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-[#91e2d5] transition">
                  Cookie &amp; Storage Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-3">
              Legal &amp; Trust
            </h4>
            <ul className="space-y-2 text-xs text-[#c1d5cf]">
              <li>
                <Link href="/terms" className="hover:text-[#91e2d5] transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#91e2d5] transition">
                  Medical &amp; Emergency Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="hover:text-[#91e2d5] transition">
                  Accessibility Statement
                </Link>
              </li>
              <li>
                <Link href="/unauthorized" className="hover:text-[#91e2d5] transition">
                  Access Control Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f5f1e8] mb-3">
              Support &amp; Help
            </h4>
            <ul className="space-y-2 text-xs text-[#c1d5cf]">
              <li>
                <Link href="/help" className="hover:text-[#91e2d5] transition">
                  Help Center &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-[#91e2d5] transition">
                  Support Desk &amp; Tickets
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#91e2d5] transition">
                  Contact Us &amp; Grievance
                </Link>
              </li>
              <li>
                <Link href="/sign-in?redirect_url=/dashboard" className="hover:text-[#91e2d5] transition">
                  Account Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-text-muted gap-4">
          <p>© 2026 JIVYYA Healthcare Ecosystem. All rights reserved.</p>
          <p>DPDP Act 2023 Compliant &bull; ABDM M1/M2/M3 &bull; Support: jivya.health@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
