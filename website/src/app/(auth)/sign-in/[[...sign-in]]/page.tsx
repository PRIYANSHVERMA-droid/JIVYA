"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SignIn, useAuth } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CreditCard, UserCheck, ShieldAlert, Sparkles, Stethoscope } from "lucide-react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageSelector } from "@/components/common/language-selector";
import { useTheme } from "@/context/theme-context";
import { EkaM1Widget } from "@/components/auth/eka-m1-widget";

function SignInContent() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const methodParam = searchParams.get("method");
  const roleParam = searchParams.get("role");
  const reasonParam = searchParams.get("reason");

  // Default to ABHA unless explicitly requesting clinician/doctor login
  const isDoctorRequested = methodParam === "doctor" || roleParam === "doctor";
  const [authMethod, setAuthMethod] = useState<"clerk" | "abha">(
    isDoctorRequested ? "clerk" : "abha"
  );

  useEffect(() => {
    if (isDoctorRequested) {
      setAuthMethod("clerk");
    } else if (methodParam === "abha" || roleParam === "patient" || reasonParam === "abha_required") {
      setAuthMethod("abha");
    }
  }, [isDoctorRequested, methodParam, roleParam, reasonParam]);

  useEffect(() => {
    if (isLoaded && isSignedIn && reasonParam !== "abha_required") {
      router.replace("/dashboard");
    }
  }, [isLoaded, isSignedIn, reasonParam, router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 pt-20 sm:pt-20 bg-gradient-to-b from-bg-primary to-bg-tertiary text-text-primary relative">
      <header className="w-full flex items-center justify-between px-4 sm:px-8 py-4 absolute top-0 left-0 right-0 z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-text-secondary hover:text-text-primary transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to JIVYYA Health</span>
        </Link>
        <div className="flex items-center gap-2.5">
          <LanguageSelector variant="compact" />
          <ThemeToggle variant="compact" />
        </div>
      </header>

      <div className="mb-6 text-center">
        <Image
          src="/logo.png"
          alt="JIVYYA Logo"
          width={56}
          height={56}
          className="mx-auto mb-3 rounded-2xl object-contain shadow-card"
          priority
          sizes="56px"
        />
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
          Sign In to JIVYYA
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary mt-1">
          Access your clinical workspace or patient health portal
        </p>
      </div>

      {/* ABHA Required Alert Banner */}
      {reasonParam === "abha_required" && (
        <div className="w-full max-w-md mb-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3 shadow-sm">
          <ShieldAlert className="w-5 h-5 flex-shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div>
            <p className="font-bold text-sm">ABHA ID Verification Required</p>
            <p className="mt-1 leading-relaxed text-amber-800 dark:text-amber-300">
              All patient accounts on JIVYYA must be verified with an official Ayushman Bharat Health Account (ABHA ID). Please log in or create your ABHA account below to access your medical records.
            </p>
          </div>
        </div>
      )}

      {/* Auth Method Selector */}
      <div className="w-full max-w-md mb-4 grid grid-cols-2 p-1 rounded-2xl bg-slate-200/60 dark:bg-slate-800/60 border border-slate-300/60 dark:border-slate-700/60 text-xs font-semibold">
        <button
          type="button"
          onClick={() => setAuthMethod("abha")}
          className={`py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition ${
            authMethod === "abha"
              ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm font-bold"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Patient (ABHA)</span>
          <span className="text-[9px] bg-sky-500/10 text-sky-600 dark:text-sky-400 px-1.5 py-0.5 rounded-full uppercase font-bold">
            ABDM
          </span>
        </button>
        <button
          type="button"
          onClick={() => setAuthMethod("clerk")}
          className={`py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition ${
            authMethod === "clerk"
              ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm font-bold"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Doctor / Staff</span>
        </button>
      </div>

      <div className="w-full max-w-md space-y-3">
        {authMethod === "abha" ? (
          <div className="space-y-4">
            <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-800 dark:text-sky-300 text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <span>
                Patients only sign in or register with their ABHA ID. No password or email needed.
              </span>
            </div>

            <EkaM1Widget
              key={`eka-${resolvedTheme}`}
              clientId={process.env.NEXT_PUBLIC_EKA_CLIENT_ID || "EC_1789067028716"}
              env={process.env.NEXT_PUBLIC_EKA_ENV || "production"}
              containerId="abdm-signin-slot"
              onSuccessRedirect="/dashboard/patient"
            />

            <div className="text-center pt-2 text-xs text-text-secondary">
              Need a new patient account?{" "}
              <Link href="/sign-up" className="font-semibold text-sky-600 dark:text-sky-400 hover:underline">
                Create Account with ABHA
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs flex items-center gap-2">
              <Stethoscope className="w-4 h-4 shrink-0 text-brand-600 dark:text-brand-400" />
              <span>
                <strong>Clinicians &amp; Staff:</strong> Enter authorized hospital credentials. Patients must use the Patient (ABHA) tab.
              </span>
            </div>

            <SignIn
              fallbackRedirectUrl="/dashboard"
              signUpFallbackRedirectUrl="/dashboard"
              appearance={{
                theme: isDark ? (dark as any) : undefined,
                elements: {
                  rootBox: "w-full shadow-dropdown rounded-2xl",
                  cardBox: isDark ? "!bg-slate-900 !border-slate-800" : "!bg-white !border-slate-200",
                  card: isDark
                    ? "shadow-none border border-slate-800 rounded-2xl !bg-slate-900 text-slate-100"
                    : "shadow-none border border-slate-200 rounded-2xl !bg-white text-slate-900",
                  headerTitle: isDark ? "!text-slate-100 font-bold" : "!text-slate-900 font-bold",
                  headerSubtitle: isDark ? "!text-slate-400" : "!text-slate-600",
                  formButtonPrimary: "bg-sky-600 hover:bg-sky-700 text-sm font-semibold rounded-xl text-white",
                  formFieldInput: isDark
                    ? "rounded-xl border-slate-800 !bg-slate-950 !text-slate-100 focus:ring-sky-500 focus:border-sky-500"
                    : "rounded-xl border-slate-200 !bg-slate-50 !text-slate-900 focus:ring-sky-500 focus:border-sky-500",
                  footer: isDark
                    ? "!bg-slate-900 !border-t !border-slate-800 !text-slate-400"
                    : "!bg-white !border-t !border-slate-100 !text-slate-600",
                  footerAction: isDark ? "!bg-slate-900" : "!bg-white",
                  footerActionText: isDark ? "!text-slate-400" : "!text-slate-600",
                  footerActionLink: "text-sky-500 hover:text-sky-400 font-semibold",
                  footerPages: isDark ? "!bg-slate-900" : "!bg-white",
                  footerPagesLink: isDark ? "!text-slate-400 hover:!text-slate-200" : "!text-slate-500 hover:!text-slate-700",
                  socialButtonsBlockButton: isDark
                    ? "border-slate-800 !bg-slate-800/80 !text-slate-200 hover:!bg-slate-800"
                    : "border-slate-200 !bg-white !text-slate-700 hover:!bg-slate-50",
                  socialButtonsBlockButtonText: isDark ? "!text-slate-200 font-medium" : "!text-slate-700 font-medium",
                  dividerLine: isDark ? "!bg-slate-800" : "!bg-slate-200",
                  dividerText: isDark ? "!text-slate-500" : "!text-slate-400",
                  formFieldLabel: isDark ? "!text-slate-300" : "!text-slate-700",
                  identityPreviewText: isDark ? "!text-slate-200" : "!text-slate-800",
                  identityPreviewEditButton: "text-sky-500 hover:text-sky-400",
                },
              }}
            />
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center gap-2 text-xs text-text-muted">
        <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        <span>End-to-End Encrypted &bull; RBAC Protected &bull; ABDM Certified</span>
      </div>
    </main>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-bg-primary text-text-secondary text-sm">Loading sign in...</div>}>
      <SignInContent />
    </Suspense>
  );
}

