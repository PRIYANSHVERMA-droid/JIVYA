"use client";

import * as React from "react";
import Link from "next/link";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import {
  HelpCircle,
  Search,
  ChevronRight,
  BookOpen,
  Stethoscope,
  HeartPulse,
  Building2,
  ShieldCheck,
  QrCode,
  Pill,
  Calendar,
  Mail,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface HelpArticle {
  id: string;
  role: "all" | "patient" | "doctor" | "admin";
  category: string;
  title: string;
  summary: string;
  content: string[];
}

const ARTICLES: HelpArticle[] = [
  {
    id: "digital-opd-tokens",
    role: "patient",
    category: "Appointments & Queue",
    title: "How do Digital OPD Tokens and Arrival Passes work?",
    summary: "Understand your digital token number, room assignment, and estimated consultation time.",
    content: [
      "When you book an appointment on JIVYYA, our intelligent queue engine generates a sequential Digital OPD Token (e.g., #PAT-104) tied directly to your selected physician and consultation room.",
      "You can open your Digital Token Arrival Pass at any time from your Patient Care Dashboard. This displays an encrypted QR code.",
      "Upon arriving at the hospital or clinic, scanning the pass at the OPD reception or kiosk automatically checks you in and updates the doctor's live queue counter."
    ],
  },
  {
    id: "link-abha-id",
    role: "patient",
    category: "ABDM & Identity",
    title: "How do I link my Ayushman Bharat Health Account (ABHA)?",
    summary: "Connect your 14-digit ABHA ID and sync nationwide health locker records.",
    content: [
      "JIVYYA is integrated with the Ayushman Bharat Digital Mission (ABDM).",
      "To link your ABHA, navigate to 'Inside JIVYYA > Security & Privacy > ABHA Connection'.",
      "Enter your 14-digit ABHA Number or ABHA Address (e.g., yourname@abdm) and verify the OTP sent to your Aadhaar-linked mobile number.",
      "Once verified, clinical consultation notes and discharge summaries from other ABDM-compliant hospitals will seamlessly sync to your JIVYYA timeline."
    ],
  },
  {
    id: "doctor-digital-prescriptions",
    role: "doctor",
    category: "Clinical Consultation",
    title: "How do doctors generate tamper-proof electronic prescriptions?",
    summary: "Issuing clinical prescriptions with drug dosage schedules and QR verification.",
    content: [
      "Inside the Doctor Consultation Desk, clinicians can select an active patient from their queue and navigate to the 'Prescription (Rx)' drawer.",
      "Enter medication name, strength, dosage form (tablet, syrup, injection), frequency (1-0-1), duration, and specific food instructions.",
      "Signing the prescription affixes your verified Medical Registration Number, hospital license stamp, and a cryptographic QR verification code compliant with the NMC Telemedicine Practice Guidelines."
    ],
  },
  {
    id: "data-sharing-permissions",
    role: "patient",
    category: "Privacy & Consent",
    title: "How do I control which doctors can see my medical records?",
    summary: "Granting, restricting, and instantly revoking health record access.",
    content: [
      "Under 'Inside JIVYYA > Security & Privacy > Data Sharing Permissions', you will see an active roster of every doctor and clinic that currently holds access to your records.",
      "You can configure permission granularity: granting full medical history, or restricting access strictly to active prescriptions or recent lab reports.",
      "Clicking 'Revoke Access' immediately terminates the clinician's token-based access across the entire system."
    ],
  },
  {
    id: "hospital-staff-onboarding",
    role: "admin",
    category: "Hospital Admin",
    title: "How do hospital administrators invite and credential new doctors?",
    summary: "Secure role provisioning via the Admin Console and Clerk invitation engine.",
    content: [
      "Hospital administrators can log into the Admin Console at /dashboard/admin and navigate to 'Staff & Doctors > Invite Doctor'.",
      "Enter the physician's official email address, full name, department (e.g., Cardiology, Pediatrics), and State Medical Council registration number.",
      "JIVYYA automatically sends an encrypted Clerk invitation. Upon accepting, the physician is assigned the authenticated 'doctor' RBAC role without manual database configuration."
    ],
  },
  {
    id: "active-sessions-security",
    role: "all",
    category: "Account Security",
    title: "How do I monitor active devices and log out remotely?",
    summary: "Reviewing active browser sessions and revoking unauthorized devices.",
    content: [
      "In the 'Inside JIVYYA > Security & Privacy > Active Sessions' panel, you can inspect every device and browser currently signed into your account.",
      "Details include device type, operating system, IP approximate city, and last active timestamp.",
      "If you notice an unfamiliar device or forgot to log out of a shared hospital terminal, click 'Revoke Session' to immediately invalidate that device's JWT token."
    ],
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedRole, setSelectedRole] = React.useState<"all" | "patient" | "doctor" | "admin">("all");
  const [expandedArticle, setExpandedArticle] = React.useState<string | null>("digital-opd-tokens");

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesRole = selectedRole === "all" || article.role === selectedRole || article.role === "all";
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={false} />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-text-secondary mb-6">
          <Link href="/" className="hover:text-brand-600 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
          <span className="font-semibold text-text-primary">Help Center &amp; Guides</span>
        </nav>

        {/* Hero with Search */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 dark:from-slate-950 dark:to-slate-900 text-white rounded-3xl p-8 sm:p-12 mb-10 shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold uppercase tracking-wider border border-brand-500/30">
              <HelpCircle className="w-3.5 h-3.5" />
              Knowledge Base &amp; Tutorials
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              How can we assist your healthcare journey?
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Explore step-by-step guides for patients, clinicians, and hospital administrators.
            </p>

            {/* Search Input Bar */}
            <div className="relative mt-6 max-w-xl mx-auto">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles (e.g., ABHA, OPD tokens, prescriptions, consent)..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 text-xs sm:text-sm border border-slate-200 dark:border-slate-700 shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        </div>

        {/* Role Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {[
            { id: "all", label: "All Guides", icon: <BookOpen className="w-3.5 h-3.5" /> },
            { id: "patient", label: "For Patients", icon: <HeartPulse className="w-3.5 h-3.5" /> },
            { id: "doctor", label: "For Clinicians & Doctors", icon: <Stethoscope className="w-3.5 h-3.5" /> },
            { id: "admin", label: "For Hospital Admins", icon: <Building2 className="w-3.5 h-3.5" /> },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedRole(filter.id as any)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedRole === filter.id
                  ? "bg-brand-600 text-white shadow-sm"
                  : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary border border-border-primary"
              }`}
            >
              {filter.icon}
              <span>{filter.label}</span>
            </button>
          ))}
        </div>

        {/* Articles List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {filteredArticles.length === 0 ? (
            <div className="p-12 text-center bg-bg-secondary rounded-3xl border border-border-primary text-text-muted space-y-3">
              <Search className="w-8 h-8 mx-auto text-text-muted" />
              <p className="text-sm font-semibold">No articles found matching &quot;{searchQuery}&quot;</p>
              <p className="text-xs">Try searching for other terms or contact our support desk.</p>
            </div>
          ) : (
            filteredArticles.map((article) => {
              const isExpanded = expandedArticle === article.id;
              return (
                <div
                  key={article.id}
                  className="bg-bg-secondary rounded-2xl border border-border-primary overflow-hidden shadow-sm transition hover:border-brand-500/40"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedArticle(isExpanded ? null : article.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400">
                          {article.category}
                        </span>
                        <span className="text-[10px] font-semibold text-text-muted capitalize">
                          Target: {article.role}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-text-primary">
                        {article.title}
                      </h3>
                      <p className="text-xs text-text-secondary">
                        {article.summary}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-text-muted shrink-0 transition-transform duration-200 mt-1 ${
                        isExpanded ? "rotate-180 text-brand-600" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-2 border-t border-border-primary bg-bg-tertiary/40 space-y-3 text-xs text-text-secondary leading-relaxed">
                      {article.content.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Escalation Footer Card */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-bg-secondary border border-border-primary max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-bold text-sm text-text-primary">Still have questions or need assistance?</h4>
            <p className="text-xs text-text-secondary">
              Our clinical and technical specialists respond within 24 business hours.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/support">
              <Button variant="outline" size="sm">
                Open Support Ticket
              </Button>
            </Link>
            <a href="mailto:jivya.health@gmail.com">
              <Button variant="primary" size="sm" leftIcon={<Mail className="w-3.5 h-3.5" />}>
                Email jivya.health@gmail.com
              </Button>
            </a>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
