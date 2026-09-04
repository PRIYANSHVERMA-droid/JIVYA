import * as React from "react";
import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { Shield, KeyRound, Server, Eye, Bug, CheckCircle2, Lock } from "lucide-react";

export const metadata = {
  title: "Security Policy | JIVYYA Healthcare",
  description: "Enterprise healthcare security architecture, zero-trust RBAC with Clerk, cryptographic standards, and vulnerability reporting.",
};

export default function SecurityPolicyPage() {
  return (
    <LegalPageLayout
      title="Security Policy &amp; Architecture"
      badge="Zero-Trust Healthcare Architecture &bull; Clerk RBAC"
      description="How JIVYYA safeguards critical medical infrastructure, electronic health records, and clinical teleconsultations using zero-trust cryptographic defense."
      lastUpdated="September 2026"
      activeSlug="security"
    >
      <div className="space-y-10 text-sm leading-relaxed">
        {/* Intro */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            1. Zero-Trust Security Philosophy
          </h2>
          <p className="text-text-secondary">
            In modern clinical environments, perimeter defenses alone are insufficient. JIVYYA is built from the ground up on a <strong>Zero-Trust Architecture</strong>: every access request—whether from a doctor in a clinic, a hospital administrator, or a patient accessing their phone—must be explicitly authenticated, cryptographically authorized, and inspected against role-based access control (RBAC) claims.
          </p>
        </section>

        {/* Security Matrix */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            2. Core Security Pillars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4" /> Cryptographic Identity &amp; Auth
              </span>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li>Unified authentication powered by <strong>Clerk Auth</strong> across web and Flutter apps</li>
                <li>Asymmetric EdDSA/RS256 JWT tokens with short time-to-live (TTL) limits</li>
                <li>Custom metadata session claims enabling instant role verification without database hops</li>
                <li>Mandatory Multi-Factor Authentication (MFA/2FA) support via TOTP and SMS</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Lock className="w-4 h-4" /> Data Encryption at Rest &amp; Transit
              </span>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li><strong>At Rest:</strong> AES-256 encryption across all storage volumes, databases, and attachments</li>
                <li><strong>In Transit:</strong> Strict TLS 1.3 encryption with HTTP Strict Transport Security (HSTS)</li>
                <li>Cryptographic hashes (SHA-256) for audit trails and clinical prescription verification</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                <Server className="w-4 h-4" /> Hospital Multi-Tenant Isolation
              </span>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li>Strict logical tenant segmentation prevents cross-hospital data leakage</li>
                <li>Role boundaries strictly separate Super Admins, Hospital Admins, Doctors, and Patients</li>
                <li>Doctors cannot view patients outside their consultation desk or department queue</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <Eye className="w-4 h-4" /> Continuous Audit &amp; Telemetry
              </span>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li>Real-time audit logging of all sensitive health record reads, updates, and token actions</li>
                <li>Svix cryptographic signature verification on all incoming webhooks</li>
                <li>Automated DDoS protection, rate limiting, and Web Application Firewall (WAF) filtering</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Vulnerability Disclosure */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            3. Vulnerability Disclosure Program (VDP)
          </h2>
          <p className="text-text-secondary">
            We value ethical security researchers and the global cybersecurity community. If you discover a potential security flaw, vulnerability, or exposure in JIVYYA infrastructure:
          </p>
          <div className="p-5 rounded-2xl bg-bg-tertiary border border-border-primary text-xs space-y-3">
            <div className="flex items-center gap-2 font-bold text-text-primary">
              <Bug className="w-4 h-4 text-rose-500" />
              <span>How to Submit a Security Report</span>
            </div>
            <p className="text-text-secondary">
              Please email your findings directly to our security response team:
              <br />
              <a href="mailto:jivya.health@gmail.com" className="text-brand-600 dark:text-brand-400 font-bold underline">
                jivya.health@gmail.com
              </a>
            </p>
            <div className="text-text-secondary space-y-1">
              <p><strong>Please include:</strong></p>
              <ul className="list-disc list-inside pl-1 space-y-0.5">
                <li>Type of issue (e.g., IDOR, XSS, CSRF, authentication bypass, data exposure)</li>
                <li>Detailed steps to reproduce or proof-of-concept (PoC) code/screenshots</li>
                <li>Affected endpoint, component, or URL</li>
              </ul>
            </div>
            <p className="text-[11px] text-text-muted">
              <strong>Safe Harbor Guarantee:</strong> We pledge not to pursue legal action against researchers who report vulnerabilities in good faith, avoid patient data destruction, and adhere to responsible disclosure timelines.
            </p>
          </div>
        </section>
      </div>
    </LegalPageLayout>
  );
}
