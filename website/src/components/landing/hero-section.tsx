import Link from "next/link";
import { ArrowRight, CalendarDays, Check, FileText, FlaskConical, Pill, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";

export function HeroSection({ isSignedIn }: { isSignedIn: boolean }) {
  const href = isSignedIn ? "/dashboard" : "/sign-in?redirect_url=/dashboard";

  return (
    <section className="jivya-cinematic relative isolate overflow-hidden bg-[#07110f] text-[#f5f1e8] min-h-[calc(100vh-65px)] flex flex-col justify-between">
      {/* Background Atmosphere & Ambient Lighting */}
      <div className="jivya-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="jivya-hero-glow-one absolute -right-32 top-[-12rem] h-[48rem] w-[48rem] rounded-full blur-[140px] pointer-events-none" aria-hidden="true" />
      <div className="jivya-hero-glow-two absolute bottom-[-18rem] left-[15%] h-[44rem] w-[44rem] rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

      {/* Main Hero Container */}
      <div className="relative mx-auto w-full max-w-7xl px-6 pt-12 pb-10 sm:px-10 sm:pt-16 sm:pb-12 lg:px-16 lg:pt-20 lg:pb-14 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[480px] lg:min-h-[540px]">
          
          {/* Primary Visual Field: Headline, Supporting Copy, and Action CTAs (Left / Upper-Left) */}
          <div className="relative z-30 lg:col-span-6 xl:col-span-6 flex flex-col justify-start space-y-5 sm:space-y-6 max-w-xl">
            {/* Kicker */}
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#14a99d] animate-pulse" />
              <p className="jivya-hero-kicker text-[11px] font-bold uppercase tracking-[0.24em] text-[#91e2d5]">
                JIVYYA · The Connected Health Record
              </p>
            </div>

            {/* Primary Headline - Refined & Proportional */}
            <h1 className="jivya-hero-title text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold leading-[1.04] tracking-[-0.04em] text-[#f5f1e8]">
              Your health.<br />
              <span className="text-[#91e2d5] font-semibold">Understood.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="jivya-hero-copy max-w-md text-sm sm:text-base leading-relaxed text-[#c1d5cf]">
              One continuously evolving record connecting your clinical care, diagnostic data, and what comes next.
            </p>

            {/* CTA Group: Tightly attached to left content with clear breathing room from Intelligence Panel */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-3.5 max-w-md">
              <Link
                href={href}
                className="jivya-primary-action group inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                Experience JIVYYA
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#features"
                className="jivya-secondary-action inline-flex items-center rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 hover:bg-white/10"
              >
                Explore System
              </Link>
            </div>
          </div>

          {/* Secondary Visual Field: The Composed Medical Information Artwork (Right / Center-Right) */}
          <div className="relative z-20 lg:col-span-6 xl:col-span-6 h-[500px] sm:h-[540px] lg:h-[580px] w-full flex items-center justify-center lg:block">
            
            {/* Health Thread Connecting Spline (Delicate SVG Path) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none hidden sm:block z-10"
              viewBox="0 0 540 580"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="threadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#14a99d" stopOpacity="0.1" />
                  <stop offset="35%" stopColor="#91e2d5" stopOpacity="0.65" />
                  <stop offset="70%" stopColor="#14a99d" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#91e2d5" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              {/* Spline connecting Consultation -> CBC -> Intelligence -> Prescription */}
              <path
                d="M 300 60 C 380 90, 450 140, 420 200 C 390 260, 240 280, 220 340 C 200 410, 290 450, 360 500"
                stroke="url(#threadGrad)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                className="jivya-thread"
              />
              {/* Subtle Node Dots along the thread */}
              <circle cx="300" cy="60" r="3.5" fill="#91e2d5" className="animate-pulse" />
              <circle cx="420" cy="200" r="3" fill="#91e2d5" />
              <circle cx="220" cy="340" r="4" fill="#14a99d" />
              <circle cx="360" cy="500" r="3.5" fill="#91e2d5" />
            </svg>

            {/* Desktop / Tablet Layered Composition */}
            <div className="hidden sm:block relative w-full h-full">
              
              {/* LAYER 1 (Rear, z-10): CONSULTATION DOCUMENT */}
              {/* Positioned upper-right with balanced top offset */}
              <div className="absolute top-4 right-10 xl:right-16 z-10 scale-95 opacity-90 transition-all duration-300 hover:opacity-100 hover:scale-100">
                <article className="jivya-record w-[230px] rounded-xl p-3.5 shadow-[0_16px_40px_rgba(7,17,15,0.4)] border border-white/10 bg-[#0b302c]/70 backdrop-blur-md transform -rotate-2 hover:rotate-0 transition-transform">
                  <div className="flex items-center justify-between text-[#91e2d5]">
                    <span className="text-[9px] font-bold tracking-[0.2em]">01 · CONSULTATION</span>
                    <Stethoscope className="h-3.5 w-3.5" />
                  </div>
                  <div className="mt-4 border-t border-white/10 pt-2">
                    <p className="text-[9px] font-mono text-[#71817c]">18 MAY 2026</p>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#f5f1e8] mt-0.5">Dr. Kavita Mehra</h3>
                    <p className="text-[11px] text-[#c1d5cf] mt-0.5">Internal Medicine · Follow-up</p>
                  </div>
                </article>
              </div>

              {/* LAYER 2 (Middle-Right, z-20): CBC DIAGNOSTIC REPORT */}
              {/* Positioned right of the second line without overlapping the words */}
              <div className="absolute top-36 right-0 xl:right-2 z-20 scale-[0.98] transition-all duration-300 hover:scale-[1.02]">
                <article className="jivya-record w-[240px] rounded-xl p-3.5 shadow-[0_20px_48px_rgba(7,17,15,0.5)] border border-[#14a99d]/25 bg-[#0b302c]/85 backdrop-blur-lg transform rotate-2 hover:rotate-0 transition-transform">
                  <div className="flex items-center justify-between text-[#91e2d5]">
                    <span className="text-[9px] font-bold tracking-[0.2em]">02 · LAB REPORT</span>
                    <FlaskConical className="h-3.5 w-3.5 text-[#91e2d5]" />
                  </div>
                  <div className="mt-4 border-t border-white/10 pt-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs sm:text-sm font-semibold text-[#f5f1e8]">Complete Blood Count</h3>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#14a99d]/20 text-[#91e2d5]">NORMAL</span>
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between text-xs">
                      <span className="text-[#c1d5cf] text-[11px]">Hemoglobin:</span>
                      <span className="font-mono font-bold text-[#f5f1e8] text-xs">13.2 g/dL</span>
                    </div>
                    <p className="mt-1 text-[9px] text-[#71817c]">Lab verified · 22 May 2026</p>
                  </div>
                </article>
              </div>

              {/* LAYER 3 (Center Anchor, z-30): JIVYYA INTELLIGENCE (THE BRAIN) */}
              {/* The dominant, high-presence visual centerpiece sitting balanced below the headline */}
              <div className="absolute top-[230px] lg:top-[240px] left-0 xl:left-4 z-30 w-[95%] max-w-[420px]">
                <div className="jivya-intelligence rounded-2xl p-4 sm:p-5 shadow-[0_28px_75px_rgba(7,17,15,0.7)] border border-[#91e2d5]/35 bg-[#0b302c]/95 backdrop-blur-xl">
                  {/* Intelligence Header */}
                  <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="h-5 w-5 rounded-md bg-[#14a99d]/20 border border-[#14a99d]/40 flex items-center justify-center">
                        <Sparkles className="h-3 w-3 text-[#91e2d5]" />
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.22em] text-[#91e2d5]">
                        JIVYYA INTELLIGENCE
                      </span>
                    </div>
                    <span className="rounded-full border border-[#91e2d5]/30 bg-[#14a99d]/15 px-2 py-0.5 text-[8px] sm:text-[9px] font-bold tracking-wider text-[#91e2d5]">
                      94% CLINICAL CONFIDENCE
                    </span>
                  </div>

                  {/* Insight Statement */}
                  <div className="mt-3">
                    <h2 className="text-sm sm:text-base font-semibold tracking-[-0.02em] text-[#f5f1e8] leading-snug">
                      The context behind the result.
                    </h2>
                    <p className="mt-1 text-xs text-[#c1d5cf] leading-relaxed">
                      Hemoglobin recovery aligns with active therapy prescribed on 18 May.
                    </p>
                  </div>

                  {/* Connected Data Grid */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-lg border border-white/10 bg-[#07110f]/40 p-2.5">
                    <div>
                      <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.16em] text-[#71817c]">RELEVANT FINDING</p>
                      <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#f5f1e8]">Within target range</p>
                    </div>
                    <div className="border-l border-white/10 pl-2.5">
                      <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.16em] text-[#71817c]">PRIMARY SOURCE</p>
                      <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#f5f1e8]">CBC Diagnostic Panel</p>
                    </div>
                  </div>

                  {/* Active Relationship Footer */}
                  <div className="mt-3 flex items-center gap-1.5 text-[10px] sm:text-[11px] text-[#c1d5cf]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#91e2d5] animate-pulse" />
                    <span>Synchronized with Consultation, CBC &amp; Prescription</span>
                  </div>
                </div>
              </div>

              {/* LAYER 4 (Foreground Lower-Right, z-25): PRESCRIPTION DOCUMENT */}
              {/* Positioned in the lower-right visual field with sharp contrast and subtle -1.5deg angle */}
              <div className="absolute bottom-4 right-4 xl:right-8 z-25 scale-100 transition-all duration-300 hover:scale-[1.03]">
                <article className="jivya-record w-[235px] rounded-xl p-3.5 shadow-[0_24px_55px_rgba(7,17,15,0.6)] border border-white/15 bg-[#0b302c]/90 backdrop-blur-lg transform -rotate-1 hover:rotate-0 transition-transform">
                  <div className="flex items-center justify-between text-[#91e2d5]">
                    <span className="text-[9px] font-bold tracking-[0.2em]">03 · PRESCRIPTION</span>
                    <Pill className="h-3.5 w-3.5 text-[#91e2d5]" />
                  </div>
                  <div className="mt-3.5 border-t border-white/10 pt-2">
                    <h3 className="text-xs sm:text-sm font-semibold text-[#f5f1e8]">Amoxicillin · 500 mg</h3>
                    <p className="text-[11px] text-[#c1d5cf] mt-0.5">Twice daily · 5 days remaining</p>
                    <div className="mt-2 flex items-center justify-between text-[9px] text-[#71817c] border-t border-white/5 pt-1.5">
                      <span>Follow-up: 25 May</span>
                      <span className="text-[#91e2d5] font-semibold">Active Rx</span>
                    </div>
                  </div>
                </article>
              </div>

            </div>

            {/* Mobile Recomposed Layout (< sm screens) */}
            <div className="sm:hidden w-full flex flex-col space-y-4">
              {/* Mobile JIVYYA Intelligence Brain Panel */}
              <div className="jivya-intelligence rounded-xl p-4 border border-[#91e2d5]/35 bg-[#0b302c]/95">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#91e2d5]">
                    JIVYYA INTELLIGENCE
                  </span>
                  <span className="rounded bg-[#14a99d]/20 px-2 py-0.5 text-[8px] font-bold text-[#91e2d5]">
                    94% CONFIDENCE
                  </span>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-[#f5f1e8] mt-2">
                  The context behind the result.
                </h3>
                <p className="text-[11px] text-[#c1d5cf] mt-1">
                  Hemoglobin 13.2 aligns with consultation recovery timeline.
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px] bg-[#07110f]/40 p-2 rounded-lg border border-white/5">
                  <div>
                    <span className="text-[8px] text-[#71817c] uppercase">Finding</span>
                    <p className="font-medium text-[#f5f1e8]">Within range</p>
                  </div>
                  <div>
                    <span className="text-[8px] text-[#71817c] uppercase">Source</span>
                    <p className="font-medium text-[#f5f1e8]">CBC Report</p>
                  </div>
                </div>
              </div>

              {/* Mobile Connected Documents Row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="jivya-record rounded-lg p-3 bg-[#0b302c]/80 border border-white/10">
                  <div className="flex items-center justify-between text-[#91e2d5]">
                    <span className="text-[8px] font-bold">CONSULTATION</span>
                    <Stethoscope className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-xs font-semibold text-[#f5f1e8] mt-1.5">Dr. K. Mehra</p>
                  <p className="text-[9px] text-[#71817c]">18 May · General</p>
                </div>

                <div className="jivya-record rounded-lg p-3 bg-[#0b302c]/80 border border-white/10">
                  <div className="flex items-center justify-between text-[#91e2d5]">
                    <span className="text-[8px] font-bold">PRESCRIPTION</span>
                    <Pill className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-xs font-semibold text-[#f5f1e8] mt-1.5">Amoxicillin</p>
                  <p className="text-[9px] text-[#71817c]">500 mg · Active</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Hero Bottom Protection & Trust Badges */}
        <div className="jivya-hero-meta relative z-30 pt-8 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#c1d5cf]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#f5f1e8]">
              <ShieldCheck className="h-4 w-4 text-[#91e2d5]" />
              Private by Design
            </span>
            <span>ABDM-Ready Infrastructure</span>
            <span>Patient-Led Consent Control</span>
          </div>
          <p className="text-[11px] text-[#71817c] font-mono">
            DPDP ACT 2023 · ISO 27001 STANDARDS
          </p>
        </div>
      </div>
    </section>
  );
}
