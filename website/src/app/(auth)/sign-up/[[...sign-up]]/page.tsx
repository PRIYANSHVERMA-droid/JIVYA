"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CreditCard, Sparkles, Building2, Stethoscope } from "lucide-react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageSelector } from "@/components/common/language-selector";
import { useTheme } from "@/context/theme-context";
import { EkaM1Widget } from "@/components/auth/eka-m1-widget";

export default function SignUpPage() {
  const { resolvedTheme } = useTheme();
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.replace("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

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
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>ABDM Verified Patient Onboarding</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
          Create Patient Account
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-sm mx-auto">
          Patients create and access their account exclusively using their official Government ABHA ID
        </p>
      </div>

      <div className="w-full max-w-md space-y-4">
        <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-800 dark:text-sky-300 text-xs flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-bold">ABHA-Only Patient Access:</span> In accordance with the National Health Authority (NHA), patient accounts on JIVYYA do not require email or passwords. Simply verify with Aadhaar or Mobile to generate or link your ABHA address.
          </div>
        </div>

        {/* Eka Care M1 ABHA Widget for Patient Account Creation */}
        <EkaM1Widget
          key={`eka-${resolvedTheme}`}
          clientId={process.env.NEXT_PUBLIC_EKA_CLIENT_ID || "EC_1789067028716"}
          env={process.env.NEXT_PUBLIC_EKA_ENV || "production"}
          containerId="abdm-signup-slot"
          onSuccessRedirect="/dashboard/patient"
        />

        {/* Alternate Portals */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-center text-xs text-text-secondary">
          <p>
            Already have an ABHA ID or account?{" "}
            <Link href="/sign-in?method=abha" className="font-semibold text-sky-600 dark:text-sky-400 hover:underline">
              Sign In with ABHA
            </Link>
          </p>
          <p className="flex items-center justify-center gap-1.5 text-text-muted">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Doctor or Clinical Staff?</span>
            <Link href="/sign-in?method=doctor" className="font-semibold text-slate-700 dark:text-slate-300 hover:underline">
              Clinician Login
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-2 text-xs text-text-muted">
        <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        <span>Government of India (ABDM) Compliant &bull; 256-Bit Encrypted</span>
      </div>
    </main>
  );
}

