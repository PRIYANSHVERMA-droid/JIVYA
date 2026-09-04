import * as React from "react";
import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { Stethoscope, AlertTriangle, Building2, CheckCircle2, ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Terms of Service | JIVYYA Healthcare",
  description: "Terms and conditions governing the use of JIVYYA clinical management platform, patient portal, and doctor workspace.",
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      badge="Clinical Agreement &bull; Multi-Role Terms"
      description="Binding contractual terms governing patient access, physician practice protocols, hospital administrative operations, and digital consultation services on JIVYYA."
      lastUpdated="September 2026"
      activeSlug="terms"
    >
      <div className="space-y-10 text-sm leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            1. Acceptance of Terms &amp; Scope of Service
          </h2>
          <p className="text-text-secondary">
            By registering, accessing, or utilizing the JIVYYA web application, patient mobile application, or API interfaces (collectively, the &quot;Platform&quot;), you acknowledge that you have read, understood, and agreed to be bound by these Terms of Service.
          </p>
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <strong>CRITICAL EMERGENCY NOTICE:</strong>
              <p>
                JIVYYA is not an emergency medical response or ambulance dispatch facility. If you or someone you are caring for is experiencing an acute, life-threatening emergency (e.g., severe chest pain, severe trauma, shortness of breath, loss of consciousness), <strong>call 112 or 108 immediately</strong> or proceed directly to the nearest hospital emergency room.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Role Responsibilities */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            2. User Roles &amp; Specific Obligations
          </h2>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <h3 className="font-bold text-sm text-brand-600 dark:text-brand-400 flex items-center gap-2">
                <Stethoscope className="w-4 h-4" /> A. For Doctors &amp; Registered Medical Practitioners (RMPs)
              </h3>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li>You warrant that you hold a valid, unencumbered medical registration license issued by the State Medical Council or National Medical Commission (NMC).</li>
                <li>All teleconsultations and electronic prescriptions must strictly adhere to the <strong>NMC Telemedicine Practice Guidelines</strong>.</li>
                <li>You retain sole clinical responsibility for patient diagnosis, treatment plans, drug contraindication reviews, and referrals. JIVYYA does not practice medicine.</li>
                <li>You agree to keep consultation desk credentials confidential and never share role tokens or session keys.</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <h3 className="font-bold text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> B. For Patients &amp; Authorized Caregivers
              </h3>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li>You agree to provide truthful, accurate, and complete information during pre-consultation health intake questionnaires.</li>
                <li>Digital OPD tokens grant queue priority based on clinical arrival, appointment slot, and physician triage urgency. Token times are estimates and subject to clinical emergency overrides.</li>
                <li>Prescriptions issued on JIVYYA are personal to the named patient and may not be transferred or misused.</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <h3 className="font-bold text-sm text-violet-600 dark:text-violet-400 flex items-center gap-2">
                <Building2 className="w-4 h-4" /> C. For Hospitals &amp; Facility Administrators
              </h3>
              <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
                <li>Participating hospitals are responsible for vetting doctor credentials before provisioning staff accounts through the Admin Console.</li>
                <li>Hospital tenants must maintain institutional compliance with Clinical Establishments Act and local healthcare regulations.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Digital Prescriptions */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            3. Electronic Prescriptions &amp; Pharmacy Integration
          </h2>
          <p className="text-text-secondary">
            Digital prescriptions generated through JIVYYA feature the prescribing physician&apos;s verified registration number, patient MRN, timestamped dosage instructions, and cryptographic QR verification.
          </p>
          <ul className="text-xs text-text-secondary space-y-1.5 list-disc list-inside">
            <li>Schedule X drugs and restricted habit-forming substances may not be prescribed via teleconsultation, in adherence to statutory drug regulations.</li>
            <li>Patients may download verified PDF copies of their prescriptions or transmit them directly to licensed pharmacies of their choice.</li>
          </ul>
        </section>

        {/* Section 4: Cancellation & Refunds */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            4. Appointment Scheduling, Tokens &amp; Cancellations
          </h2>
          <p className="text-text-secondary">
            Patients may cancel scheduled OPD appointments through the JIVYYA patient portal up to 2 hours prior to the scheduled slot without penalty. Any cancellation releases the token back to the hospital queue to assist other seeking patients.
          </p>
        </section>

        {/* Section 5: Termination & Inquiries */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            5. Dispute Resolution &amp; Governing Law
          </h2>
          <p className="text-text-secondary">
            These Terms are governed by and construed under the laws of India. Any legal dispute or claim arising from Platform operations will be subject to the exclusive jurisdiction of the competent courts in New Delhi, India.
          </p>
          <div className="p-4 rounded-xl bg-bg-tertiary border border-border-primary text-xs">
            <p className="font-semibold text-text-primary">Questions regarding these terms?</p>
            <p className="text-text-secondary mt-1">
              Contact our Legal Counsel team at: <a href="mailto:jivya.health@gmail.com" className="text-brand-600 dark:text-brand-400 underline font-semibold">jivya.health@gmail.com</a>
            </p>
          </div>
        </section>
      </div>
    </LegalPageLayout>
  );
}
