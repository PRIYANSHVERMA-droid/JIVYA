import * as React from "react";
import Link from "next/link";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { auth } from "@clerk/nextjs/server";
import { Shield, ChevronRight, Mail, Clock, CheckCircle2 } from "lucide-react";

interface LegalPageLayoutProps {
  title: string;
  badge: string;
  description: string;
  lastUpdated?: string;
  children: React.ReactNode;
  activeSlug: string;
}

const LEGAL_NAV_ITEMS = [
  { label: "Privacy Policy", href: "/privacy", slug: "privacy" },
  { label: "Terms of Service", href: "/terms", slug: "terms" },
  { label: "Consent & Data Processing", href: "/consent", slug: "consent" },
  { label: "Security Policy", href: "/security", slug: "security" },
  { label: "Accessibility Statement", href: "/accessibility", slug: "accessibility" },
  { label: "Medical Disclaimer", href: "/disclaimer", slug: "disclaimer" },
  { label: "Cookie Policy", href: "/cookies", slug: "cookies" },
  { label: "Contact Us", href: "/contact", slug: "contact" },
  { label: "Help Center", href: "/help", slug: "help" },
  { label: "Support Desk", href: "/support", slug: "support" },
];

export async function LegalPageLayout({
  title,
  badge,
  description,
  lastUpdated = "September 2026",
  children,
  activeSlug,
}: LegalPageLayoutProps) {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={isSignedIn} />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-text-secondary mb-6">
          <Link href="/" className="hover:text-brand-600 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
          <span className="text-text-muted">Legal &amp; Trust</span>
          <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
          <span className="font-semibold text-text-primary">{title}</span>
        </nav>

        {/* Hero Header */}
        <div className="bg-[#f5f1e8] dark:bg-[#0b302c] text-[#0b302c] dark:text-[#f5f1e8] rounded-3xl p-8 sm:p-12 mb-10 shadow-sm dark:shadow-xl border border-[#dde3df] dark:border-white/10 relative overflow-hidden transition-colors">
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-[#14a99d]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14a99d]/15 text-[#14a99d] dark:text-[#91e2d5] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#14a99d]/30">
              <Shield className="w-3.5 h-3.5" />
              {badge}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-[#53615d] dark:text-[#c1d5cf] leading-relaxed">
              {description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-[#71817c] dark:text-[#91aaa2] pt-4 border-t border-[#dde3df] dark:border-white/10">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#14a99d] dark:text-[#91e2d5]" />
                <span>Effective &amp; Last Updated: {lastUpdated}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>DPDP Act 2023 &bull; ABDM Compliant</span>
              </div>
              <a
                href="mailto:jivya.health@gmail.com"
                className="flex items-center gap-1.5 hover:text-[#14a99d] dark:hover:text-white transition underline"
              >
                <Mail className="w-3.5 h-3.5 text-[#14a99d] dark:text-[#91e2d5]" />
                <span>jivya.health@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Content with Sticky Left Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
            <div className="bg-bg-secondary rounded-2xl border border-border-primary p-4 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted px-2 block mb-3">
                Legal &amp; Trust Directory
              </span>
              <div className="space-y-1">
                {LEGAL_NAV_ITEMS.map((item) => {
                  const isActive = activeSlug === item.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition ${
                        isActive
                          ? "bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold border-l-4 border-brand-600"
                          : "text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Support Card */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl border border-border-primary p-4 text-xs space-y-2">
              <span className="font-bold text-text-primary block">Need Clarification?</span>
              <p className="text-text-secondary text-[11px] leading-relaxed">
                Contact our Data Protection &amp; Legal Grievance team:
              </p>
              <a
                href="mailto:jivya.health@gmail.com"
                className="inline-flex items-center gap-1.5 text-brand-600 dark:text-brand-400 font-semibold hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                jivya.health@gmail.com
              </a>
            </div>
          </aside>

          {/* Right Main Policy Content */}
          <article className="lg:col-span-9 bg-bg-secondary rounded-3xl border border-border-primary p-6 sm:p-10 shadow-sm text-text-primary">
            {children}
          </article>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
