"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SignUp, useAuth } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CreditCard, Sparkles, Building2, Stethoscope, UserCheck } from "lucide-react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageSelector } from "@/components/common/language-selector";
import { useTheme } from "@/context/theme-context";
import { EkaM1Widget } from "@/components/auth/eka-m1-widget";

function SignUpContent() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const methodParam = searchParams.get("method");
  const roleParam = searchParams.get("role");
  const redirectUrlParam = searchParams.get("redirect_url") || "";

  const isDoctorRequested =
    methodParam === "doctor" ||
    roleParam === "doctor" ||
    redirectUrlParam.includes("/dashboard/doctor") ||
    redirectUrlParam.includes("doctor");

  const [authMethod, setAuthMethod] = useState<"clerk" | "abha">(
    isDoctorRequested ? "clerk" : "abha"
  );

  useEffect(() => {
    if (isDoctorRequested) {
      setAuthMethod("clerk");
    } else if (methodParam === "abha" || roleParam === "patient") {
      setAuthMethod("abha");
    }
  }, [isDoctorRequested, methodParam, roleParam]);

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      const destination = redirectUrlParam || (isDoctorRequested ? "/dashboard/doctor" : "/dashboard");
      router.replace(destination);
    }
  }, [isLoaded, isSignedIn, redirectUrlParam, isDoctorRequested, router]);

  return (
    <main className="min-h-screen lg:h-screen lg:max-h-screen flex flex-col items-center justify-center p-3 sm:p-4 pt-14 sm:pt-16 pb-3 bg-[#faf8f5] dark:bg-[#090e0c] text-text-primary relative overflow-y-auto lg:overflow-hidden">
      {/* High-Definition 4K Modern Medical Sanctuary Background Image */}
      {/* High-Definition 4K Modern Medical Sanctuary Background Image */}
      <img
        src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=90&w=3840&auto=format&fit=crop"
        alt="Modern Medical Sanctuary"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-75 dark:opacity-55 pointer-events-none scale-100 transition-opacity duration-700"
        src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=90&w=3840&auto=format&fit=crop"
        alt="Modern Medical Sanctuary"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-75 dark:opacity-55 pointer-events-none scale-100 transition-opacity duration-700"
      />

      {/* Crystal-Clear Atmospheric Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/55 via-[#faf8f5]/30 to-[#faf8f5]/70 dark:from-[#090e0c]/65 dark:via-[#090e0c]/45 dark:to-[#090e0c]/75 z-0 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-[#14a99d]/15 dark:bg-[#14a99d]/12 blur-[120px] pointer-events-none rounded-full z-0" />
      {/* Crystal-Clear Atmospheric Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/55 via-[#faf8f5]/30 to-[#faf8f5]/70 dark:from-[#090e0c]/65 dark:via-[#090e0c]/45 dark:to-[#090e0c]/75 z-0 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-[#14a99d]/15 dark:bg-[#14a99d]/12 blur-[120px] pointer-events-none rounded-full z-0" />

      <header className="w-full flex items-center justify-between px-3 sm:px-6 py-2.5 absolute top-0 left-0 right-0 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b302c] dark:text-[#ecf3f0] hover:text-[#14a99d] dark:hover:text-[#38c9ba] transition bg-white/85 dark:bg-[#111a17]/85 backdrop-blur-xl px-3 py-1.5 rounded-full border border-black/10 dark:border-white/15 shadow-md"
          href={isDoctorRequested ? "/doctors" : "/"}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b302c] dark:text-[#ecf3f0] hover:text-[#14a99d] dark:hover:text-[#38c9ba] transition bg-white/85 dark:bg-[#111a17]/85 backdrop-blur-xl px-3 py-1.5 rounded-full border border-black/10 dark:border-white/15 shadow-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isDoctorRequested ? "Back to Doctor Desk" : "Back to JIVYYA Health"}</span>
        </Link>
        <div className="flex items-center gap-2 bg-white/85 dark:bg-[#111a17]/85 backdrop-blur-xl p-1 rounded-full border border-black/10 dark:border-white/15 shadow-md">
        <div className="flex items-center gap-2 bg-white/85 dark:bg-[#111a17]/85 backdrop-blur-xl p-1 rounded-full border border-black/10 dark:border-white/15 shadow-md">
          <LanguageSelector variant="compact" />
          <ThemeToggle variant="compact" />
        </div>
      </header>

      <div className="relative z-10 w-full max-w-[420px] flex flex-col items-center">
        <div className="mb-2.5 sm:mb-3 text-center">
          <div className="relative inline-block">
            <Image
              src="/logo.png"
              alt="JIVYYA Logo"
              width={42}
              height={42}
              className="mx-auto mb-1 rounded-xl object-contain shadow-sm bg-white/95 dark:bg-[#111a17] p-1 border border-black/[0.06] dark:border-white/[0.1]"
              priority
              sizes="42px"
            />
          </div>
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#14a99d]/10 border border-[#14a99d]/25 text-[#14a99d] dark:text-[#38c9ba] text-[10px] font-semibold mb-1 backdrop-blur-sm">
            <ShieldCheck className="w-3 h-3" />
            <span>{isDoctorRequested ? "ABDM Healthcare Professionals Registry" : "ABDM Verified Patient Onboarding"}</span>
          </div>
          <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0b302c] dark:text-[#ecf3f0]">
            {isDoctorRequested ? "Register Clinical Account" : "Create Patient Account"}
          </h1>
          <p className="text-[11px] sm:text-xs text-[#53615d] dark:text-[#94a8a2] mt-0.5 max-w-xs mx-auto">
            {isDoctorRequested
              ? "Set up your verified doctor identity to access consultation desk"
              : "Access your health records with official Government ABHA ID"}
          </p>
        </div>

        {/* Glassmorphic Auth Box */}
        <div className="w-full rounded-2xl bg-white/85 dark:bg-[#111a17]/90 backdrop-blur-xl border border-black/[0.07] dark:border-white/[0.1] p-3.5 sm:p-4 shadow-xl shadow-black/5 dark:shadow-black/40 space-y-1.5">
          {/* Auth Method Selector */}
          <div className="w-full mb-3 grid grid-cols-2 p-0.5 rounded-xl bg-[#f0ede6]/80 dark:bg-[#17221f] border border-black/[0.05] dark:border-white/[0.08] text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setAuthMethod("abha")}
              className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition ${
                authMethod === "abha"
                  ? "bg-white dark:bg-[#202e2a] text-[#14a99d] dark:text-[#38c9ba] shadow-sm font-bold"
                  : "text-[#53615d] dark:text-[#94a8a2] hover:text-[#0b302c] dark:hover:text-[#ecf3f0]"
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Patient (ABHA)</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthMethod("clerk")}
              className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition ${
                authMethod === "clerk"
                  ? "bg-white dark:bg-[#202e2a] text-[#0b302c] dark:text-[#ecf3f0] shadow-sm font-bold"
                  : "text-[#53615d] dark:text-[#94a8a2] hover:text-[#0b302c] dark:hover:text-[#ecf3f0]"
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Doctor / Staff</span>
            </button>
          </div>

          {authMethod === "abha" ? (
            <div className="space-y-1">
              <div className="w-full flex justify-center transform origin-top scale-[0.82] sm:scale-[0.85] -mb-14 overflow-visible">
                <EkaM1Widget
                  key={`eka-${resolvedTheme}`}
                  clientId={process.env.NEXT_PUBLIC_EKA_CLIENT_ID || "EC_1789067028716"}
                  env={process.env.NEXT_PUBLIC_EKA_ENV || "production"}
                  containerId="abdm-signup-slot"
                  onSuccessRedirect="/dashboard/patient"
                />
              </div>

              {/* Alternate Portals */}
              <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08] space-y-1 text-center text-[11px] text-[#53615d] dark:text-[#94a8a2] relative z-20">
                <p>
                  Already have an ABHA ID or account?{" "}
                  <Link href="/sign-in?method=abha" className="font-semibold text-[#14a99d] dark:text-[#38c9ba] hover:underline">
                    Sign In with ABHA
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="p-1.5 rounded-lg bg-black/[0.03] dark:bg-[#17221f] border border-black/[0.06] dark:border-white/[0.08] text-[#53615d] dark:text-[#94a8a2] text-[10px] flex items-center gap-1.5">
                <Stethoscope className="w-3 h-3 shrink-0 text-[#14a99d] dark:text-[#38c9ba]" />
                <span className="leading-tight">
                  <strong className="text-[#0b302c] dark:text-[#ecf3f0]">Doctor Registration:</strong> Register your official clinical profile.
                </span>
              </div>

              <div className="w-full flex justify-center transform origin-top scale-[0.88] sm:scale-[0.9] -mb-6">
                <SignUp
                  fallbackRedirectUrl={redirectUrlParam || "/dashboard/doctor"}
                  signInFallbackRedirectUrl={redirectUrlParam || "/dashboard/doctor"}
                  signInUrl={`/sign-in?role=doctor&method=doctor&redirect_url=${encodeURIComponent(redirectUrlParam || "/dashboard/doctor")}`}
                  appearance={{
                    theme: isDark ? (dark as any) : undefined,
                    elements: {
                      rootBox: "w-full shadow-none rounded-xl",
                      cardBox: isDark ? "!bg-transparent !border-none !shadow-none" : "!bg-transparent !border-none !shadow-none",
                      card: isDark
                        ? "shadow-none border border-white/[0.08] rounded-xl !bg-[#17221f] text-slate-100 !p-3"
                        : "shadow-none border border-black/[0.08] rounded-xl !bg-white text-slate-900 !p-3",
                      headerTitle: isDark ? "!text-slate-100 font-bold !text-base" : "!text-slate-900 font-bold !text-base",
                      headerSubtitle: isDark ? "!text-slate-400 !text-xs" : "!text-slate-600 !text-xs",
                      formButtonPrimary: "bg-[#14a99d] hover:bg-[#0e857b] text-xs font-semibold rounded-lg text-white shadow-sm py-2",
                      formFieldInput: isDark
                        ? "rounded-lg border-white/[0.08] !bg-[#111a17] !text-slate-100 focus:ring-[#14a99d] focus:border-[#14a99d] text-xs py-1.5"
                        : "rounded-lg border-slate-200 !bg-slate-50 !text-slate-900 focus:ring-[#14a99d] focus:border-[#14a99d] text-xs py-1.5",
                      footer: isDark
                        ? "!bg-transparent !border-t !border-white/[0.08] !text-slate-400 !py-2"
                        : "!bg-transparent !border-t !border-slate-100 !text-slate-600 !py-2",
                      footerAction: isDark ? "!bg-transparent" : "!bg-transparent",
                      footerActionText: isDark ? "!text-slate-400 !text-xs" : "!text-slate-600 !text-xs",
                      footerActionLink: "text-[#14a99d] dark:text-[#38c9ba] hover:underline font-semibold !text-xs",
                    },
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-[#53615d] dark:text-[#94a8a2]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#14a99d] dark:text-[#38c9ba]" />
          <span>Government of India (ABDM) Compliant &bull; 256-Bit Encrypted</span>
        </div>
      </div>
    </main>
  );
}

export default function SignUpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-bg-primary text-text-secondary text-sm">Loading sign up...</div>}>
      <SignUpContent />
    </Suspense>
  );
}


