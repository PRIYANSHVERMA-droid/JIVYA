import * as React from "react";
import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { ShieldCheck, RefreshCw, Clock, KeyRound, CheckCircle2, FileCode } from "lucide-react";

export const metadata = {
  title: "Consent & Data Processing Policy | JIVYYA Healthcare",
  description: "Detailed consent architecture, ABDM electronic consent manager standards, and clinical data processing guidelines.",
};

export default function ConsentDataProcessingPage() {
  return (
    <LegalPageLayout
      title="Consent & Data Processing"
      badge="ABDM Consent Manager &bull; Purpose Specification"
      description="Our transparent framework for electronic consent artifacts, time-bounded clinical data sharing, and patient-first data processing under the DPDP Act 2023."
      lastUpdated="September 2026"
      activeSlug="consent"
    >
      <div className="space-y-10 text-sm leading-relaxed">
        {/* Intro */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            1. The JIVYYA Consent Philosophy
          </h2>
          <p className="text-text-secondary">
            In healthcare, trust begins with consent. JIVYYA implements an <strong>Electronic Consent Management</strong> framework aligned with the <strong>Ayushman Bharat Digital Mission (ABDM)</strong> and <strong>Digital Personal Data Protection Act (DPDP) 2023</strong>. We believe patients must retain complete visibility and sovereign control over who accesses their health records, for what exact clinical purpose, and for what duration.
          </p>
        </section>

        {/* 4 Consent Pillars */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            2. Core Principles of Consent Collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> 1. Explicit &amp; Unambiguous
              </span>
              <p className="text-xs text-text-secondary">
                Consent is never pre-ticked, inferred, or bundled into general website terms. Before any diagnostic report or intake history is shared with a specialist, explicit approval is requested.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-teal-600 dark:text-teal-400 flex items-center gap-1.5">
                <FileCode className="w-4 h-4" /> 2. Purpose-Bound &amp; Limited
              </span>
              <p className="text-xs text-text-secondary">
                Data collected for an active cardiology consultation cannot be accessed by unrelated departments or outside entities without a separate, specific consent artifact.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> 3. Time-Bounded Expiration
              </span>
              <p className="text-xs text-text-secondary">
                Every consent artifact has a defined lifespan (e.g., 24 hours for single OPD visits, or up to 90 days for chronic episode management). Access expires automatically unless renewed.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <RefreshCw className="w-4 h-4" /> 4. Instant Revocability
              </span>
              <p className="text-xs text-text-secondary">
                You can withdraw previously granted consent at any time via the patient portal under &quot;Data Sharing Permissions&quot; with a single click. Revocation takes effect immediately across all microservices.
              </p>
            </div>
          </div>
        </section>

        {/* Consent Artifacts */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            3. Electronic Consent Artifact Lifecycle
          </h2>
          <p className="text-text-secondary">
            When you grant permission on JIVYYA, our platform generates a cryptographically verifiable <strong>Consent Artifact</strong> adhering to the ABDM FHIR standard:
          </p>
          <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto space-y-1">
            <p className="text-brand-400">// Sample JIVYYA Consent Artifact Metadata</p>
            <p>&#123;</p>
            <p className="pl-4">&quot;consentId&quot;: &quot;CNS-ABDM-2026-89421&quot;,</p>
            <p className="pl-4">&quot;patientId&quot;: &quot;PAT-88392-JIVYYA&quot;,</p>
            <p className="pl-4">&quot;careContext&quot;: &quot;CARDIOLOGY_OPD_VISIT&quot;,</p>
            <p className="pl-4">&quot;purpose&quot;: &quot;CAREMGT (Care Management &amp; Consultation)&quot;,</p>
            <p className="pl-4">&quot;hiTypes&quot;: [&quot;DiagnosticReport&quot;, &quot;Prescription&quot;, &quot;OPConsultation&quot;],</p>
            <p className="pl-4">&quot;grantedTo&quot;: &quot;DOC-4412 (Dr. Priya Sharma)&quot;,</p>
            <p className="pl-4">&quot;status&quot;: &quot;ACTIVE&quot;,</p>
            <p className="pl-4">&quot;expiresAt&quot;: &quot;2026-09-11T18:30:00Z&quot;,</p>
            <p className="pl-4">&quot;revocable&quot;: true</p>
            <p>&#125;</p>
          </div>
        </section>

        {/* Emergency Break-Glass */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            4. Emergency &quot;Break-Glass&quot; Access Protocol
          </h2>
          <p className="text-text-secondary">
            Under exceptional clinical emergencies where a patient is unconscious, non-responsive, or incapacitated and immediate clinical history is required to prevent loss of life:
          </p>
          <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
            <li>Hospital Chief Medical Officers (CMOs) or attending ER physicians may execute an audited emergency override.</li>
            <li>Every break-glass query triggers an immutable cryptographic audit log, SMS/email alerts to registered emergency contacts, and must be justified in writing within 24 hours.</li>
          </ul>
        </section>

        {/* Contact info */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            5. Managing Your Consents
          </h2>
          <p className="text-text-secondary">
            To view or modify your active consent authorizations right now, navigate to your authenticated dashboard:
          </p>
          <div className="p-4 rounded-xl bg-bg-tertiary border border-border-primary text-xs flex items-center justify-between">
            <div>
              <span className="font-bold text-text-primary">Authenticated Security &amp; Privacy Hub</span>
              <p className="text-text-muted mt-0.5">Control live doctor permissions, ABHA links, and active devices.</p>
            </div>
            <a
              href="mailto:jivya.health@gmail.com"
              className="px-3 py-1.5 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition"
            >
              Consent Inquiries
            </a>
          </div>
        </section>
      </div>
    </LegalPageLayout>
  );
}
