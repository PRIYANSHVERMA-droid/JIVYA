import * as React from "react";
import { LegalPageLayout } from "@/components/layout/legal-page-layout";
import { Eye, Globe, Sparkles, Volume2, Smartphone, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Accessibility Statement | JIVYYA Healthcare",
  description: "Our commitment to inclusive healthcare technology conforming to WCAG 2.1 AA and supporting 12 official Indian languages.",
};

export default function AccessibilityStatementPage() {
  return (
    <LegalPageLayout
      title="Accessibility Statement"
      badge="WCAG 2.1 AA Conforming &bull; Vernacular Healthcare"
      description="JIVYYA is committed to digital healthcare equity, ensuring that patients and clinicians of all abilities and linguistic backgrounds can access care effortlessly."
      lastUpdated="September 2026"
      activeSlug="accessibility"
    >
      <div className="space-y-10 text-sm leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            1. Our Accessibility Commitment
          </h2>
          <p className="text-text-secondary">
            Healthcare is a fundamental human right. At JIVYYA, we design every interface—from our high-speed emergency doctor consultation desk to the patient OPD token pass—to be universally usable by individuals with visual, auditory, motor, or cognitive disabilities, as well as elderly citizens and rural patients.
          </p>
        </section>

        {/* Section 2: Conformance */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            2. Standards &amp; Conformance Level
          </h2>
          <p className="text-text-secondary">
            We target and actively benchmark against the <strong>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</strong> standards published by the World Wide Web Consortium (W3C), as well as the <strong>Guidelines for Indian Government Websites (GIGW)</strong> accessibility criteria.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
                <Eye className="w-4 h-4" /> Visual Accessibility
              </span>
              <p className="text-xs text-text-secondary">
                High contrast ratios (exceeding 4.5:1 for normal text), dark mode toggles, legible typography scale, and non-reliance on color alone for critical status alerts.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4" /> Screen Reader Ready
              </span>
              <p className="text-xs text-text-secondary">
                Full semantic HTML5 landmarks, explicit ARIA role labeling, descriptive alt texts for medical imagery, and live announcements for dynamic queue token advances.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary space-y-2">
              <span className="font-bold text-xs uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5">
                <Globe className="w-4 h-4" /> Indian Vernacular
              </span>
              <p className="text-xs text-text-secondary">
                Native language selector supporting 12 major Indian languages (Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, English).
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Touch & Keyboard */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            3. Keyboard Navigation &amp; Mobile Usability
          </h2>
          <ul className="text-xs text-text-secondary space-y-2 list-disc list-inside">
            <li><strong>Full Keyboard Navigability:</strong> All interactive elements, appointment modals, clinical intake steps, and tables can be reached and activated using Tab, Shift+Tab, Enter, and Escape.</li>
            <li><strong>Generous Touch Targets:</strong> Touch zones on the patient mobile app and responsive web portal meet or exceed the 48x48 pixel guideline to assist users with tremors or motor limitations.</li>
            <li><strong>Dynamic Text Scaling:</strong> The UI responds gracefully when system fonts are enlarged up to 200% without clipping or loss of clinical information.</li>
          </ul>
        </section>

        {/* Section 4: Feedback */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-text-primary border-b border-border-primary pb-2">
            4. Accessibility Assistance &amp; Feedback
          </h2>
          <p className="text-text-secondary">
            If you encounter an accessibility barrier or require healthcare documents in an alternative accessible format (large print, audio, or simplified script), please reach out to us:
          </p>
          <div className="p-4 rounded-xl bg-bg-tertiary border border-border-primary text-xs space-y-1">
            <p className="font-bold text-text-primary">JIVYYA Accessibility Liaison Officer</p>
            <p className="text-text-secondary">
              Email: <a href="mailto:jivya.health@gmail.com" className="text-brand-600 dark:text-brand-400 underline font-semibold">jivya.health@gmail.com</a>
            </p>
            <p className="text-[11px] text-text-muted">We will acknowledge accessibility requests within 2 business days and propose accommodations promptly.</p>
          </div>
        </section>
      </div>
    </LegalPageLayout>
  );
}
