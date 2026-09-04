import * as React from "react";
import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { Cookie, ShieldCheck, CheckCircle2, Lock, XCircle } from "lucide-react";

export const metadata = {
  title: "Cookie Policy | JIVYYA Healthcare",
  description: "Minimalist, tracker-free cookie policy explaining our strictly necessary authentication and preference cookies.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      badge="Minimal Footprint &bull; Zero Ad Trackers"
      description="JIVYYA respects your privacy. We use only strictly essential cookies required for clinical authentication and interface preferences—never third-party advertising trackers."
      lastUpdated="September 2026"
      activeSlug="cookies"
    >
      <div className="space-y-10 text-sm leading-relaxed">
        {/* Intro */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            1. What Are Cookies &amp; Our Minimalist Approach
          </h2>
          <p className="text-text-secondary">
            Cookies and local storage are small text fragments stored on your device when you visit a website. Unlike advertising-driven platforms, <strong>JIVYYA does not participate in behavioral ad retargeting, commercial ad networks, or data resale</strong>. Every cookie or local storage key used on our platform serves a strictly operational or clinical security function.
          </p>
        </section>

        {/* Categories of Cookies */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            2. Cookies and Storage Keys in Use
          </h2>

          <div className="space-y-4">
            {/* Strictly Necessary */}
            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Strictly Necessary (Authentication &amp; Security)
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                  Required
                </span>
              </div>
              <p className="text-xs text-text-secondary">
                Essential for authenticating your role, defending against Cross-Site Request Forgery (CSRF), and verifying your doctor or patient permissions via Clerk:
              </p>
              <div className="text-xs font-mono bg-bg-primary p-3 rounded-xl border border-border-primary space-y-1 text-text-secondary">
                <p><strong>__session</strong> &bull; Secure JWT session token managed by Clerk for active login</p>
                <p><strong>__client_uat</strong> &bull; Unix timestamp of client last update to prevent replay attacks</p>
              </div>
            </div>

            {/* Functional */}
            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                  <Cookie className="w-4 h-4" /> Functional Preferences (Local Storage)
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-600">
                  User Convenience
                </span>
              </div>
              <p className="text-xs text-text-secondary">
                Stored in browser local storage to remember your display and language settings between visits:
              </p>
              <div className="text-xs font-mono bg-bg-primary p-3 rounded-xl border border-border-primary space-y-1 text-text-secondary">
                <p><strong>jivyya_theme</strong> &bull; Saves your &apos;light&apos;, &apos;dark&apos;, or &apos;system&apos; color theme preference</p>
                <p><strong>jivyya_language</strong> &bull; Remembers your selected Indian language (e.g., Hindi, Tamil, English)</p>
              </div>
            </div>

            {/* Third-Party Ad Cookies */}
            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2 opacity-80">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> Third-Party Advertising &amp; Marketing Cookies
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600">
                  None Used
                </span>
              </div>
              <p className="text-xs text-text-secondary">
                JIVYYA operates completely free of third-party advertising tracking scripts (e.g., Facebook Pixel, Google AdSense, commercial analytics brokers).
              </p>
            </div>
          </div>
        </section>

        {/* Browser controls */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            3. How to Manage Cookies in Your Browser
          </h2>
          <p className="text-text-secondary">
            You can configure your browser to block all cookies or notify you when a cookie is placed. However, because our cookies are strictly required for security verification, blocking them will prevent sign-in to the clinical portal.
          </p>
          <div className="p-4 rounded-xl bg-bg-tertiary border border-border-primary text-xs">
            <span className="font-semibold text-text-primary">Questions regarding cookies:</span>
            <p className="text-text-secondary mt-1">
              Contact our Privacy and Web Operations team at: <a href="mailto:jivya.health@gmail.com" className="text-brand-600 dark:text-brand-400 font-semibold underline">jivya.health@gmail.com</a>
            </p>
          </div>
        </section>
      </div>
    </LegalPageLayout>
  );
}
