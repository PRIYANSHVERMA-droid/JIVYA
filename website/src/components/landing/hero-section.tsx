import Link from "next/link";
import { ArrowRight, CalendarDays, Check, FileText, FlaskConical, Pill, ShieldCheck, Sparkles, Stethoscope, Activity, Zap, TrendingUp, CheckCircle2, Lock } from "lucide-react";

export function HeroSection({ isSignedIn }: { isSignedIn: boolean }) {
  const href = isSignedIn ? "/dashboard" : "/sign-in?redirect_url=/dashboard";

  return (
    <section className="jivya-cinematic relative isolate overflow-hidden min-h-[calc(100vh-65px)] flex flex-col justify-between transition-colors">
      {/* Background Atmosphere & Ambient Lighting */}
      <div className="jivya-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="jivya-hero-glow-one absolute -right-32 top-[-10rem] h-[55rem] w-[55rem] rounded-full blur-[140px] pointer-events-none" aria-hidden="true" />
      <div className="jivya-hero-glow-two absolute bottom-[-16rem] left-[10%] h-[50rem] w-[50rem] rounded-full blur-[130px] pointer-events-none" aria-hidden="true" />

      {/* Main Hero Container */}
      <div className="relative mx-auto w-full max-w-7xl px-6 pt-12 pb-10 sm:px-10 sm:pt-16 sm:pb-12 lg:px-16 lg:pt-20 lg:pb-14 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[480px] lg:min-h-[540px]">
          
          {/* Primary Visual Field: Headline, Supporting Copy, and Action CTAs (Left / Upper-Left) */}
          <div className="relative z-30 lg:col-span-6 xl:col-span-6 flex flex-col justify-start space-y-5 sm:space-y-6 max-w-xl">
            {/* Luxury Kicker Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-teal-500/10 dark:bg-[#14a99d]/15 border border-teal-500/25 dark:border-[#14a99d]/30 shadow-[0_2px_14px_rgba(20,169,157,0.15)] backdrop-blur-md w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14a99d] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0d9488] dark:bg-[#14a99d]"></span>
              </span>
              <p className="jivya-hero-kicker text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.24em]">
                JIVYYA · UNIFIED CLINICAL OS
              </p>
              <span className="text-[10px] text-[#0d9488]/70 dark:text-[#91e2d5]/70 font-mono font-medium border-l border-teal-500/25 pl-2">
                v2.4
              </span>
            </div>

            {/* Primary Headline */}
            <h1 className="jivya-hero-title text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-black leading-[1.04] tracking-[-0.045em]">
              Your health.<br />
              <span className="bg-gradient-to-r from-[#0d9488] via-[#14a99d] to-[#042f2e] dark:from-[#91e2d5] dark:via-[#14a99d] dark:to-[#91e2d5] bg-clip-text text-transparent">
                Understood.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="jivya-hero-copy max-w-md text-sm sm:text-base leading-relaxed font-normal">
              One continuously evolving record connecting your clinical care, diagnostic data, and what comes next.
            </p>

            {/* CTA Group */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-3.5 max-w-md">
              <Link
                href={href}
                className="jivya-primary-action group inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Experience JIVYYA</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#features"
                className="jivya-secondary-action inline-flex items-center rounded-xl px-5 py-3 text-xs sm:text-sm font-medium transition-all duration-200"
              >
                Explore System
              </Link>
            </div>

            {/* Micro Feature Indicators */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-[11px] text-[#4b5e58] dark:text-[#c1d5cf]">
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0d9488] dark:text-[#91e2d5]" />
                <span>Zero-Knowledge Encrypted</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Activity className="h-3.5 w-3.5 text-[#0d9488] dark:text-[#91e2d5]" />
                <span>Instant Diagnostic Loop</span>
              </div>
            </div>
          </div>

          {/* Secondary Visual Field: The Composed Medical Information Artwork (Right / Center-Right) */}
          <div className="relative z-20 lg:col-span-6 xl:col-span-6 h-[520px] sm:h-[550px] lg:h-[590px] w-full flex items-center justify-center lg:block">
            
            {/* Health Thread Connecting Spline (Glowing SVG Path) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none hidden sm:block z-10"
              viewBox="0 0 540 580"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="threadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#14a99d" stopOpacity="0.25" />
                  <stop offset="25%" stopColor="#0d9488" stopOpacity="0.85" />
                  <stop offset="70%" stopColor="#14a99d" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity="0.35" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Spline connecting Consultation -> CBC -> Intelligence -> Prescription */}
              <path
                d="M 300 60 C 380 90, 450 140, 420 200 C 390 260, 240 280, 220 340 C 200 410, 290 450, 360 500"
                stroke="url(#threadGrad)"
                strokeWidth="2"
                strokeDasharray="4 3"
                filter="url(#glow)"
                className="jivya-thread"
              />
              {/* Node Dots along the thread */}
              <circle cx="300" cy="60" r="4.5" className="fill-[#0d9488] dark:fill-[#91e2d5] animate-pulse" />
              <circle cx="420" cy="200" r="4" className="fill-[#14a99d] dark:fill-[#91e2d5]" />
              <circle cx="220" cy="340" r="5" className="fill-[#0d9488] dark:fill-[#14a99d]" />
              <circle cx="360" cy="500" r="4.5" className="fill-[#14a99d] dark:fill-[#91e2d5]" />
            </svg>

            {/* Desktop / Tablet Layered Composition */}
            <div className="hidden sm:block relative w-full h-full">
              
              {/* LAYER 1 (Rear, z-10): CONSULTATION DOCUMENT */}
              <div className="absolute top-2 right-8 xl:right-14 z-10 scale-95 opacity-90 transition-all duration-300 hover:opacity-100 hover:scale-100">
                <article className="jivya-record w-[235px] rounded-2xl p-4 transform -rotate-2 hover:rotate-0 transition-transform">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#0d9488] dark:text-[#91e2d5]">
                      01 · CONSULTATION
                    </span>
                    <div className="h-6 w-6 rounded-lg bg-teal-500/10 dark:bg-white/10 flex items-center justify-center text-[#0d9488] dark:text-[#91e2d5]">
                      <Stethoscope className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="mt-3 border-t border-teal-900/10 dark:border-white/10 pt-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] font-mono text-[#0d9488] dark:text-[#91e2d5] font-semibold">18 MAY 2026</p>
                      <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-teal-500/10 text-[#0d9488] dark:text-[#91e2d5]">VERIFIED</span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#071f1d] dark:text-[#f5f1e8] mt-1">Dr. Kavita Mehra</h3>
                    <p className="text-[11px] text-[#4b5e58] dark:text-[#c1d5cf]">Internal Medicine · Metro Health</p>
                  </div>
                </article>
              </div>

              {/* LAYER 2 (Middle-Right, z-20): CBC DIAGNOSTIC REPORT WITH SPARKLINE GRAPH */}
              <div className="absolute top-32 right-0 xl:right-2 z-20 scale-[0.98] transition-all duration-300 hover:scale-[1.02]">
                <article className="jivya-record w-[255px] rounded-2xl p-4 transform rotate-2 hover:rotate-0 transition-transform">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#0d9488] dark:text-[#91e2d5]">
                      02 · LAB REPORT
                    </span>
                    <div className="h-6 w-6 rounded-lg bg-teal-500/10 dark:bg-white/10 flex items-center justify-center text-[#0d9488] dark:text-[#91e2d5]">
                      <FlaskConical className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="mt-3 border-t border-teal-900/10 dark:border-white/10 pt-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs sm:text-sm font-bold text-[#071f1d] dark:text-[#f5f1e8]">Complete Blood Count</h3>
                      <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[#0f766e] dark:bg-[#14a99d]/20 dark:text-[#91e2d5]">
                        NORMAL
                      </span>
                    </div>
                    
                    {/* Hemoglobin Metric + Clinical Sparkline */}
                    <div className="mt-2.5 p-2.5 rounded-xl bg-teal-500/[0.06] dark:bg-white/[0.04] border border-teal-500/15 dark:border-white/5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[#4b5e58] dark:text-[#c1d5cf] text-[11px] font-medium">Hemoglobin:</span>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-[#071f1d] dark:text-[#f5f1e8] text-xs">13.2 g/dL</span>
                          <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center">
                            <TrendingUp className="h-2.5 w-2.5" /> +0.8
                          </span>
                        </div>
                      </div>

                      {/* Mini Sparkline Chart */}
                      <svg className="w-full h-5 mt-1.5 overflow-visible" viewBox="0 0 200 20">
                        <defs>
                          <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#14a99d" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#14a99d" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path d="M 0 16 Q 40 14, 80 12 T 140 8 T 190 4 L 190 20 L 0 20 Z" fill="url(#sparkGrad)" />
                        <path d="M 0 16 Q 40 14, 80 12 T 140 8 T 190 4" fill="none" stroke="#14a99d" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="190" cy="4" r="3" fill="#0d9488" className="animate-ping opacity-75" />
                        <circle cx="190" cy="4" r="3" fill="#14a99d" />
                      </svg>
                      
                      {/* Target reference range slider */}
                      <div className="mt-1 flex items-center justify-between text-[8px] text-[#4b5e58]/80 dark:text-[#71817c]">
                        <span>Ref: 12.0</span>
                        <div className="h-1 flex-1 mx-2 rounded-full bg-teal-500/20 overflow-hidden">
                          <div className="h-full bg-[#14a99d] rounded-full w-[65%]" />
                        </div>
                        <span>15.5 g/dL</span>
                      </div>
                    </div>

                    <p className="mt-2 text-[9px] text-[#0d9488]/90 dark:text-[#71817c] font-medium">Lab verified · 22 May 2026</p>
                  </div>
                </article>
              </div>

              {/* LAYER 3 (Center Anchor, z-30): JIVYYA INTELLIGENCE (THE BRAIN) */}
              <div className="absolute top-[220px] lg:top-[230px] left-0 xl:left-2 z-30 w-[96%] max-w-[435px]">
                <div className="jivya-intelligence rounded-2xl p-4 sm:p-5">
                  {/* Intelligence Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-teal-900/10 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border border-teal-500/35 flex items-center justify-center">
                        <Sparkles className="h-3.5 w-3.5 text-[#0d9488] dark:text-[#91e2d5]" />
                      </div>
                      <span className="text-[10px] font-black tracking-[0.22em] text-[#0d9488] dark:text-[#91e2d5]">
                        JIVYYA INTELLIGENCE
                      </span>
                    </div>
                    <span className="rounded-full border border-teal-500/35 bg-teal-500/10 dark:border-[#91e2d5]/30 dark:bg-[#14a99d]/15 px-2.5 py-0.5 text-[8px] sm:text-[9px] font-extrabold tracking-wider text-[#0d9488] dark:text-[#91e2d5] shadow-sm">
                      94% CLINICAL CONFIDENCE
                    </span>
                  </div>

                  {/* Insight Statement */}
                  <div className="mt-3.5">
                    <h2 className="text-sm sm:text-base font-extrabold tracking-[-0.02em] text-[#071f1d] dark:text-[#f5f1e8] leading-snug">
                      The context behind the result.
                    </h2>
                    <p className="mt-1 text-xs text-[#4b5e58] dark:text-[#c1d5cf] leading-relaxed">
                      Hemoglobin recovery aligns with active therapy prescribed on 18 May.
                    </p>
                  </div>

                  {/* Connected Data Grid */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-xl border border-teal-500/20 bg-gradient-to-br from-white/90 to-teal-50/60 dark:border-white/10 dark:from-[#07110f]/60 dark:to-[#0b302c]/40 p-3 shadow-inner">
                    <div>
                      <p className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#0d9488] dark:text-[#71817c]">RELEVANT FINDING</p>
                      <p className="mt-0.5 text-[11px] sm:text-xs font-bold text-[#071f1d] dark:text-[#f5f1e8]">Within target range</p>
                    </div>
                    <div className="border-l border-teal-500/20 dark:border-white/10 pl-2.5">
                      <p className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#0d9488] dark:text-[#71817c]">PRIMARY SOURCE</p>
                      <p className="mt-0.5 text-[11px] sm:text-xs font-bold text-[#071f1d] dark:text-[#f5f1e8]">CBC Diagnostic Panel</p>
                    </div>
                  </div>

                  {/* Context Correlation Chips */}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <span className="text-[8px] font-bold px-2 py-0.5 rounded-md bg-teal-500/10 text-[#0d9488] dark:text-[#91e2d5] border border-teal-500/20">
                      🔗 Rx Linked: Amoxicillin
                    </span>
                    <span className="text-[8px] font-bold px-2 py-0.5 rounded-md bg-teal-500/10 text-[#0d9488] dark:text-[#91e2d5] border border-teal-500/20">
                      🩺 Consult Mapped: Dr. Mehra
                    </span>
                  </div>

                  {/* Active Relationship Footer */}
                  <div className="mt-3 flex items-center gap-2 text-[10px] sm:text-[11px] font-medium text-[#4b5e58] dark:text-[#c1d5cf]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14a99d] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0d9488] dark:bg-[#91e2d5]"></span>
                    </span>
                    <span>Continuous biometric correlation active</span>
                  </div>
                </div>
              </div>

              {/* LAYER 4 (Foreground Lower-Right, z-25): PRESCRIPTION DOCUMENT */}
              <div className="absolute bottom-2 right-4 xl:right-8 z-25 scale-100 transition-all duration-300 hover:scale-[1.03]">
                <article className="jivya-record w-[245px] rounded-2xl p-4 transform -rotate-1 hover:rotate-0 transition-transform">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#0d9488] dark:text-[#91e2d5]">
                      03 · PRESCRIPTION
                    </span>
                    <div className="h-6 w-6 rounded-lg bg-teal-500/10 dark:bg-white/10 flex items-center justify-center text-[#0d9488] dark:text-[#91e2d5]">
                      <Pill className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="mt-3 border-t border-teal-900/10 dark:border-white/10 pt-2.5">
                    <h3 className="text-xs sm:text-sm font-bold text-[#071f1d] dark:text-[#f5f1e8]">Amoxicillin · 500 mg</h3>
                    <p className="text-[11px] text-[#4b5e58] dark:text-[#c1d5cf] mt-0.5">Twice daily · 5 days remaining</p>
                    
                    {/* Dosing Capsules Indicator */}
                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-teal-500/10 text-[#0d9488] dark:text-[#91e2d5]">☀️ Morning</span>
                      <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-teal-500/10 text-[#0d9488] dark:text-[#91e2d5]">🌙 Night</span>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[9px] text-[#4b5e58] dark:text-[#71817c] border-t border-teal-900/10 dark:border-white/5 pt-2">
                      <span>Follow-up: 25 May</span>
                      <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-[#0d9488] dark:text-[#91e2d5] border border-emerald-500/25">
                        Active Rx
                      </span>
                    </div>
                  </div>
                </article>
              </div>

            </div>

            {/* Mobile Recomposed Layout (< sm screens) */}
            <div className="sm:hidden w-full flex flex-col space-y-4">
              {/* Mobile JIVYYA Intelligence Brain Panel */}
              <div className="jivya-intelligence rounded-2xl p-4">
                <div className="flex items-center justify-between pb-2 border-b border-teal-900/10 dark:border-white/10">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#0d9488] dark:text-[#91e2d5]">
                    JIVYYA INTELLIGENCE
                  </span>
                  <span className="rounded-full bg-teal-500/15 border border-teal-500/30 px-2 py-0.5 text-[8px] font-bold text-[#0d9488] dark:text-[#91e2d5]">
                    94% CONFIDENCE
                  </span>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#071f1d] dark:text-[#f5f1e8] mt-2">
                  The context behind the result.
                </h3>
                <p className="text-[11px] text-[#4b5e58] dark:text-[#c1d5cf] mt-1">
                  Hemoglobin 13.2 aligns with consultation recovery timeline.
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px] bg-teal-500/[0.05] dark:bg-[#07110f]/40 p-2 rounded-xl border border-teal-500/15 dark:border-white/5">
                  <div>
                    <span className="text-[8px] text-[#0d9488] dark:text-[#71817c] uppercase font-bold">Finding</span>
                    <p className="font-semibold text-[#071f1d] dark:text-[#f5f1e8]">Within range</p>
                  </div>
                  <div>
                    <span className="text-[8px] text-[#0d9488] dark:text-[#71817c] uppercase font-bold">Source</span>
                    <p className="font-semibold text-[#071f1d] dark:text-[#f5f1e8]">CBC Report</p>
                  </div>
                </div>
              </div>

              {/* Mobile Connected Documents Row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="jivya-record rounded-xl p-3">
                  <div className="flex items-center justify-between text-[#0d9488] dark:text-[#91e2d5]">
                    <span className="text-[8px] font-bold">CONSULTATION</span>
                    <Stethoscope className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-xs font-bold text-[#071f1d] dark:text-[#f5f1e8] mt-1.5">Dr. K. Mehra</p>
                  <p className="text-[9px] text-[#4b5e58] dark:text-[#71817c]">18 May · General</p>
                </div>

                <div className="jivya-record rounded-xl p-3">
                  <div className="flex items-center justify-between text-[#0d9488] dark:text-[#91e2d5]">
                    <span className="text-[8px] font-bold">PRESCRIPTION</span>
                    <Pill className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-xs font-bold text-[#071f1d] dark:text-[#f5f1e8] mt-1.5">Amoxicillin</p>
                  <p className="text-[9px] text-[#4b5e58] dark:text-[#71817c]">500 mg · Active</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Hero Bottom Protection & Trust Badges */}
        <div className="jivya-hero-meta relative z-30 pt-8 mt-6 border-t border-teal-900/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-medium">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#071f1d] dark:text-[#f5f1e8]">
              <ShieldCheck className="h-4 w-4 text-[#0d9488] dark:text-[#91e2d5]" />
              Private by Design
            </span>
            <span>ABDM-Ready Infrastructure</span>
            <span>Patient-Led Consent Control</span>
          </div>
          <p className="text-[11px] font-mono font-semibold text-[#0d9488]/80 dark:text-[#71817c]">
            DPDP ACT 2023 · ISO 27001 STANDARDS
          </p>
        </div>
      </div>
    </section>
  );
}
