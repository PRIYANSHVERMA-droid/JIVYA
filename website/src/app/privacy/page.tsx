import * as React from "react";
import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { Shield, Lock, FileText, CheckCircle2, AlertCircle, Mail, UserCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | JIVYYA Healthcare",
  description: "Comprehensive healthcare privacy policy compliant with the Digital Personal Data Protection (DPDP) Act 2023 and ABDM standards.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      badge="DPDP Act 2023 &bull; Healthcare Privacy"
      description="How JIVYYA collects, processes, encrypts, and safeguards your health and personal data across our clinical web portal, patient mobile application, and ABDM health locker integration."
      lastUpdated="September 2026"
      activeSlug="privacy"
    >
      <div className="space-y-10 text-sm leading-relaxed">
        {/* Intro */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            1. Overview &amp; Data Fiduciary Identity
          </h2>
          <p className="text-text-secondary">
            JIVYYA Healthcare (&quot;JIVYYA&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates as a clinical healthcare management platform, electronic queueing engine, and teleconsultation ecosystem for patients, licensed medical practitioners, and hospitals. Under the <strong>Digital Personal Data Protection (DPDP) Act, 2023 (India)</strong>, JIVYYA functions as a <strong>Data Fiduciary</strong> with respect to patient registration and account credentials, and as a <strong>Data Processor</strong> on behalf of participating healthcare providers and hospital institutions.
          </p>
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-900 dark:text-emerald-200 flex items-start gap-3">
            <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-xs">
              <strong>Core Healthcare Commitment:</strong> We never sell, monetize, or broker your personal health data. Your medical history, prescriptions, and intake responses are accessible strictly to authorized clinical teams on a need-to-know, consent-verified basis.
            </p>
          </div>
        </section>

        {/* Categories of Data */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            2. Categories of Data We Collect
          </h2>
          <p className="text-text-secondary">
            We collect and process personal and digital health data solely to deliver clinical queue management, doctor consultations, electronic prescriptions, and health record synchronization:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4" /> Identity &amp; Demographics
              </span>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li>Full legal name, phone number, and verified email address</li>
                <li>Date of birth, age, biological sex, and emergency contacts</li>
                <li>Ayushman Bharat Health Account (ABHA) Address &amp; 14-digit ABHA Number</li>
                <li>Clerk user identifier and cryptographically signed session tokens</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> Clinical &amp; Health Information
              </span>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li>Pre-consultation clinical intake assessments (chief complaints, duration, severity)</li>
                <li>Vital signs (blood pressure, heart rate, temperature, SpO2, BMI)</li>
                <li>Electronic Prescriptions (medication, dosage, frequency, course duration)</li>
                <li>Diagnostic lab orders, pathology results, and clinical consultation notes</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Lawful Grounds */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            3. Lawful Grounds for Processing (DPDP Act 2023)
          </h2>
          <p className="text-text-secondary">
            In accordance with Section 6 of the DPDP Act 2023, JIVYYA processes your personal and health data only on the following legitimate grounds:
          </p>
          <ul className="space-y-2 text-xs text-text-secondary list-disc list-inside">
            <li><strong>Explicit, Informed Consent:</strong> You provide granular, revocable consent before initiating clinical intake assessments, sharing health history with a doctor, or linking your ABHA ID.</li>
            <li><strong>Healthcare Service Delivery:</strong> Processing necessary for issuing valid medical tokens, displaying live OPD queue positions, and fulfilling appointments.</li>
            <li><strong>Medical Emergency &amp; Life Safety:</strong> In acute life-threatening situations where you cannot grant immediate consent, licensed emergency clinicians may invoke audited &quot;Break-Glass&quot; emergency protocols as permitted by Indian law.</li>
            <li><strong>Statutory &amp; Regulatory Compliance:</strong> Retaining clinical records as required under the National Medical Commission (NMC) Regulations and Indian Medical Council (Professional Conduct, Etiquette and Ethics) Regulations.</li>
          </ul>
        </section>

        {/* Data Protection & Encryption */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            4. Data Security, Cryptography &amp; Access Controls
          </h2>
          <p className="text-text-secondary">
            We implement defense-in-depth security measures to protect Protected Health Information (PHI):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-bg-tertiary border border-border-primary text-xs">
              <span className="font-bold text-text-primary block mb-1">AES-256 Encryption</span>
              <p className="text-text-muted">All database stores, clinical records, and uploaded lab attachments are encrypted at rest with hardware-backed key rotation.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-bg-tertiary border border-border-primary text-xs">
              <span className="font-bold text-text-primary block mb-1">TLS 1.3 in Transit</span>
              <p className="text-text-muted">Every API payload, web socket telemetry update, and mobile sync uses strictly enforced TLS 1.3 with Perfect Forward Secrecy.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-bg-tertiary border border-border-primary text-xs">
              <span className="font-bold text-text-primary block mb-1">Zero-Trust Clerk RBAC</span>
              <p className="text-text-muted">Role-based claims ensure clinicians only access patients under their direct active care or queue assignment.</p>
            </div>
          </div>
        </section>

        {/* Patient Rights */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            5. Your Rights as a Data Principal
          </h2>
          <p className="text-text-secondary">
            As a Data Principal under Indian law, you hold autonomous control over your personal data:
          </p>
          <div className="space-y-2.5 text-xs text-text-secondary">
            <div className="p-3 rounded-xl bg-bg-tertiary border border-border-primary">
              <strong className="text-text-primary">Right to Access &amp; Summary:</strong> You can view all active prescriptions, appointments, diagnostic reports, and medical consultations directly in your JIVYYA dashboard.
            </div>
            <div className="p-3 rounded-xl bg-bg-tertiary border border-border-primary">
              <strong className="text-text-primary">Right to Correction &amp; Updation:</strong> You may update profile attributes, emergency contact information, and medical preferences at any time.
            </div>
            <div className="p-3 rounded-xl bg-bg-tertiary border border-border-primary">
              <strong className="text-text-primary">Right to Withdraw Consent:</strong> You can revoke doctor or clinic sharing permissions instantly in the &quot;Inside JIVYYA &gt; Data Sharing Permissions&quot; tab.
            </div>
            <div className="p-3 rounded-xl bg-bg-tertiary border border-border-primary">
              <strong className="text-text-primary">Right to Erasure (Subject to Legal Retention):</strong> You may request account deletion. Personal identifiers and credentials will be purged, while clinical consultation logs will be archived strictly for the mandatory statutory retention period under medical council rules.
            </div>
          </div>
        </section>

        {/* Data Protection Officer */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            6. Grievance Redressal &amp; Data Protection Officer (DPO)
          </h2>
          <p className="text-text-secondary">
            In compliance with Rule 11 of the DPDP rules and IT (Intermediary Guidelines) Rules, JIVYYA has appointed a designated Grievance Officer and Data Protection Lead:
          </p>
          <div className="p-5 rounded-2xl bg-bg-tertiary border border-border-primary text-xs space-y-2">
            <p className="font-bold text-sm text-text-primary">JIVYYA Grievance &amp; Privacy Redressal Cell</p>
            <p className="text-text-secondary"><strong>Attention:</strong> Data Protection Officer (DPO)</p>
            <p className="text-text-secondary"><strong>Email:</strong> <a href="mailto:jivya.health@gmail.com" className="text-brand-600 dark:text-brand-400 underline font-semibold">jivya.health@gmail.com</a></p>
            <p className="text-text-secondary"><strong>Response SLA:</strong> Inquiries and grievance complaints are acknowledged within 24 hours and resolved within 7 business days.</p>
            <p className="text-text-secondary"><strong>Location:</strong> Healthcare Technology Operations, India</p>
          </div>
        </section>
      </div>
    </LegalPageLayout>
  );
}
