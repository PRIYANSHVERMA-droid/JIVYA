"use client";

import * as React from "react";
import Link from "next/link";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Mail, Phone, MapPin, Clock, ShieldCheck, Send, CheckCircle2, AlertTriangle, Building2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "support",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry");
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to dispatch inquiry. Please try again.");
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
          <span className="font-semibold text-text-primary">Contact &amp; Grievance Redressal</span>
        </nav>

        {/* Hero Header */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 dark:from-slate-950 dark:to-slate-900 text-white rounded-3xl p-8 sm:p-12 mb-10 shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-brand-500/30">
              <Mail className="w-3.5 h-3.5" />
              Direct Healthcare Communication
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Get in Touch with JIVYYA
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Whether you are a hospital administrator exploring enterprise onboarding, a patient seeking support with digital OPD tokens, or a researcher reporting a privacy grievance—we are here to assist.
            </p>
          </div>
        </div>

        {/* Emergency Alert */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 flex items-center gap-3 text-xs mb-8">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span>
            <strong>Medical Emergency Notice:</strong> This contact desk does not dispatch ambulances or handle acute medical emergencies. For life-threatening emergencies, call <strong>112</strong> or <strong>108</strong> immediately.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Primary Email Card */}
            <div className="bg-bg-secondary rounded-3xl border border-border-primary p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-500/10 text-brand-600 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-text-primary">Official Support &amp; Legal Email</h3>
                  <p className="text-xs text-text-muted">Primary communication channel</p>
                </div>
              </div>
              <p className="text-xs text-text-secondary">
                For general support, clinical onboarding, privacy queries, and executive communications:
              </p>
              <a
                href="mailto:jivya.health@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 font-bold text-sm transition"
              >
                <Mail className="w-4 h-4" /> jivya.health@gmail.com
              </a>
            </div>

            {/* Grievance Redressal Card */}
            <div className="bg-bg-secondary rounded-3xl border border-border-primary p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" /> DPDP Grievance Redressal Cell
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Appointed pursuant to Section 11 of the Digital Personal Data Protection Act, 2023. Patients and users may file formal complaints regarding data privacy, consent disputes, or erasure requests.
              </p>
              <div className="text-xs space-y-1 text-text-secondary border-t border-border-primary pt-3">
                <p><strong>Designated Officer:</strong> Grievance Redressal Officer</p>
                <p><strong>Direct Desk:</strong> <a href="mailto:jivya.health@gmail.com" className="text-brand-600 underline font-semibold">jivya.health@gmail.com</a></p>
                <p><strong>Resolution SLA:</strong> Acknowledged in 24h &bull; Resolved in 7 days</p>
              </div>
            </div>

            {/* Hours & Presence */}
            <div className="bg-bg-secondary rounded-3xl border border-border-primary p-6 shadow-sm space-y-3 text-xs">
              <div className="flex items-center gap-2 font-bold text-text-primary">
                <Clock className="w-4 h-4 text-brand-600" /> Operational Hours
              </div>
              <p className="text-text-secondary">
                Clinical Support &amp; Hospital Helpdesk: <strong>Monday – Saturday, 8:00 AM – 8:00 PM IST</strong>
                <br />
                Critical Hospital OPD Server Infrastructure: <strong>24/7/365 Automated Monitoring</strong>
              </p>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-bg-secondary rounded-3xl border border-border-primary p-6 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-text-primary">Inquiry Dispatched Successfully</h3>
                <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
                  Thank you for contacting JIVYYA. A copy of your inquiry has been routed to <strong>jivya.health@gmail.com</strong>. A clinical support or hospital onboarding specialist will respond shortly.
                </p>
                <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-text-primary">Send Us a Direct Message</h2>
                <p className="text-xs text-text-secondary">
                  Fill out the form below and our team will get back to you within 24 business hours.
                </p>

                {errorMessage && (
                  <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Dr. Rajesh Kumar / Patient Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-secondary">Inquiry Category *</label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="support">Patient / Token Support</option>
                      <option value="hospital">Hospital Onboarding &amp; Admin</option>
                      <option value="doctor">Doctor Credentialing</option>
                      <option value="privacy">DPDP Privacy &amp; Data Grievance</option>
                      <option value="security">Security &amp; Vulnerability Disclosure</option>
                      <option value="other">General Inquiries</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-text-secondary">Subject *</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Brief description of your inquiry"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-primary bg-bg-tertiary text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-text-secondary">Message Details *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can our clinical or administrative team assist you?"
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
                  {isSubmitting ? "Dispatching Message..." : "Submit Inquiry"}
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
