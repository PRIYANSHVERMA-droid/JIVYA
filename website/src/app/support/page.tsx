"use client";

import * as React from "react";
import Link from "next/link";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import {
  LifeBuoy,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  Mail,
  ShieldCheck,
  Activity,
  PhoneCall,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SupportDeskPage() {
  const [ticketForm, setTicketForm] = React.useState({
    name: "",
    email: "",
    role: "patient",
    category: "token_queue",
    urgency: "medium",
    subject: "",
    description: "",
  });

  const [ticketNumber, setTicketNumber] = React.useState<string | null>(null);
  const [emailSent, setEmailSent] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleTicketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/support/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticketForm),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit support ticket");
      }

      setTicketNumber(data.ticketNumber);
      setEmailSent(Boolean(data.emailSent));
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to submit ticket. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <span className="font-semibold text-text-primary">Support Desk &amp; Incident Triage</span>
        </nav>

        {/* Hero Header */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 dark:from-slate-950 dark:to-slate-900 text-white rounded-3xl p-8 sm:p-12 mb-10 shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-brand-500/30">
              <LifeBuoy className="w-3.5 h-3.5" />
              Technical &amp; Operational Support
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              JIVYYA Care &amp; Hospital Support Desk
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Submit an operational or clinical issue ticket. Our specialized technical team triages queueing anomalies, prescription sync challenges, and hospital onboarding queries.
            </p>
          </div>
        </div>

        {/* System Status Banner */}
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-900 dark:text-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 text-xs">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div>
              <span className="font-bold text-sm text-text-primary">All JIVYYA Health Cloud Services Operational</span>
              <p className="text-text-secondary text-[11px] mt-0.5">
                Real-Time Queue Engine: 100% &bull; Clerk Auth Gateway: 100% &bull; ABDM Sync Gateway: 99.98%
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
            <Activity className="w-3.5 h-3.5" />
            <span>Avg Response: &lt; 2 Hours</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Support Channels */}
          <div className="lg:col-span-5 space-y-4">
            {/* Direct Email */}
            <div className="bg-bg-secondary rounded-3xl border border-border-primary p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-500/10 text-brand-600 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-text-primary">Direct Support Inbox</h3>
                  <p className="text-xs text-text-muted">Dedicated support contact</p>
                </div>
              </div>
              <p className="text-xs text-text-secondary">
                Prefer email? Forward error logs, screenshots, or appointment token details directly to:
              </p>
              <a
                href="mailto:jivya.health@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 font-bold text-sm transition"
              >
                <Mail className="w-4 h-4" /> jivya.health@gmail.com
              </a>
            </div>

            {/* Emergency Hospital Hotline */}
            <div className="bg-bg-secondary rounded-3xl border border-border-primary p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                <PhoneCall className="w-4 h-4" /> Urgent OPD System Outage
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                For participating hospitals experiencing critical reception desk or live queue kiosk interruptions during active OPD consultation hours, mark tickets as <strong>High Urgency</strong> or dispatch an email with subject prefix <code>[CRITICAL-OPD]</code>.
              </p>
            </div>

            {/* Knowledge Base Shortcut */}
            <div className="bg-bg-secondary rounded-3xl border border-border-primary p-6 shadow-sm space-y-3 text-xs">
              <span className="font-bold text-text-primary block">Looking for Common Solutions?</span>
              <p className="text-text-secondary">
                Most token questions and ABHA connection queries are documented in our interactive guides.
              </p>
              <Link
                href="/help"
                className="inline-flex items-center gap-1.5 text-brand-600 dark:text-brand-400 font-bold hover:underline"
              >
                <span>Visit JIVYYA Help Center</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Ticket Creation Form */}
          <div className="lg:col-span-7 bg-bg-secondary rounded-3xl border border-border-primary p-6 sm:p-10 shadow-sm">
            {ticketNumber ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                    Support Incident Created
                  </span>
                  <h3 className="text-2xl font-extrabold text-text-primary">
                    Ticket #{ticketNumber}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
                  Your ticket has been logged and dispatched directly to the JIVYYA clinical operations desk at <strong>jivya.health@gmail.com</strong>.
                  {emailSent && (
                    <span className="block mt-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      &bull; Direct email notification dispatched successfully!
                    </span>
                  )}
                  We will contact you at <strong>{ticketForm.email}</strong> shortly.
                </p>
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`mailto:jivya.health@gmail.com?subject=${encodeURIComponent(
                      `[${ticketNumber}] [${ticketForm.urgency.toUpperCase()}] ${ticketForm.subject}`
                    )}&body=${encodeURIComponent(
                      `Ticket Reference: ${ticketNumber}\nFrom: ${ticketForm.name} (${ticketForm.email})\nRole: ${ticketForm.role}\nCategory: ${ticketForm.category}\nUrgency: ${ticketForm.urgency}\n\nDescription:\n${ticketForm.description}`
                    )}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 font-bold text-xs transition"
                  >
                    <Mail className="w-4 h-4" /> Open in Email App
                  </a>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setTicketNumber(null);
                      setTicketForm({
                        name: "",
                        email: "",
                        role: "patient",
                        category: "token_queue",
                        urgency: "medium",
                        subject: "",
                        description: "",
                      });
                    }}
                  >
                    Log Another Incident
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleTicketSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-text-primary">Create a Support Ticket</h2>
                <p className="text-xs text-text-secondary">
                  Please provide detailed information so our clinical and technical teams can resolve your issue quickly.
                </p>

                {errorMessage && (
                  <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={ticketForm.name}
                      onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Contact Email *</label>
                    <input
                      type="email"
                      required
                      value={ticketForm.email}
                      onChange={(e) => setTicketForm({ ...ticketForm, email: e.target.value })}
                      placeholder="you@hospital.com or you@patient.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Your Role *</label>
                    <select
                      value={ticketForm.role}
                      onChange={(e) => setTicketForm({ ...ticketForm, role: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="patient">Patient</option>
                      <option value="doctor">Doctor / Clinician</option>
                      <option value="admin">Hospital Administrator</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Incident Category *</label>
                    <select
                      value={ticketForm.category}
                      onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="token_queue">OPD Token / Queue Sync</option>
                      <option value="prescription">Prescription (Rx) / Lab Report</option>
                      <option value="abha">ABHA ID / ABDM Connection</option>
                      <option value="auth">Sign-In / Password / Session</option>
                      <option value="doctor_invite">Doctor Credential / Invitation</option>
                      <option value="bug">Application Bug / UI Glitch</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Urgency Level *</label>
                    <select
                      value={ticketForm.urgency}
                      onChange={(e) => setTicketForm({ ...ticketForm, urgency: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="low">Low (General Query)</option>
                      <option value="medium">Medium (Standard Issue)</option>
                      <option value="high">High (Active Clinic Delay)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-text-secondary">Issue Subject *</label>
                  <input
                    type="text"
                    required
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                    placeholder="E.g., Token #PAT-104 not advancing on waiting room display"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-text-secondary">Detailed Incident Description *</label>
                  <textarea
                    rows={4}
                    required
                    value={ticketForm.description}
                    onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                    placeholder="Describe what occurred, any error message seen, and relevant Token # or MRN #..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full"
                  disabled={isSubmitting}
                  leftIcon={
                    isSubmitting ? (
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )
                  }
                >
                  {isSubmitting ? "Dispatching Ticket & Email..." : "Submit Support Ticket"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
