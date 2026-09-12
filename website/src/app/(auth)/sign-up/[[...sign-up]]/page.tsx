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
    <main className="min-h-screen lg:h-screen lg:max-h-screen flex flex-col items-center justify-center p-3 sm:p-4 pt-14 sm:pt-16 pb-3 bg-[#faf8f5] dark:bg-[#090e0c] text-text-primary relative overflow-y-auto lg:overflow-hidden">
      {/* 4K Medical Sanctuary Background Image */}
      <img
        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=85&w=3840&auto=format&fit=crop"
        alt="Clinical Architecture"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-35 dark:opacity-15 pointer-events-none scale-105 transform motion-safe:transition-transform duration-1000"
      />

      {/* Atmospheric Multi-Stop Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/90 via-[#faf8f5]/75 to-[#f5f1e8]/92 dark:from-[#090e0c]/95 dark:via-[#090e0c]/85 dark:to-[#090e0c]/95 z-0 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#14a99d]/10 dark:bg-[#14a99d]/8 blur-[130px] pointer-events-none rounded-full z-0" />

      <header className="w-full flex items-center justify-between px-3 sm:px-6 py-2.5 absolute top-0 left-0 right-0 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b302c]/80 dark:text-[#ecf3f0]/80 hover:text-[#14a99d] dark:hover:text-[#38c9ba] transition bg-white/70 dark:bg-[#111a17]/70 backdrop-blur-md px-3 py-1 rounded-full border border-black/[0.05] dark:border-white/[0.08] shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to JIVYYA Health</span>
        </Link>
        <div className="flex items-center gap-2 bg-white/70 dark:bg-[#111a17]/70 backdrop-blur-md p-0.5 rounded-full border border-black/[0.05] dark:border-white/[0.08] shadow-sm">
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
            <span>ABDM Verified Patient Onboarding</span>
          </div>
          <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0b302c] dark:text-[#ecf3f0]">
            Create Patient Account
          </h1>
          <p className="text-[11px] sm:text-xs text-[#53615d] dark:text-[#94a8a2] mt-0.5 max-w-xs mx-auto">
            Access your health records with official Government ABHA ID
          </p>
        </div>

        {/* Glassmorphic Auth Box */}
        <div className="w-full rounded-2xl bg-white/85 dark:bg-[#111a17]/90 backdrop-blur-xl border border-black/[0.07] dark:border-white/[0.1] p-3.5 sm:p-4 shadow-xl shadow-black/5 dark:shadow-black/40 space-y-1.5">
          {/* Eka Care M1 ABHA Widget for Patient Account Creation */}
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
            <p className="flex items-center justify-center gap-1 text-[#71817c] dark:text-[#94a8a2]/80">
              <Stethoscope className="w-3 h-3 text-[#14a99d] dark:text-[#38c9ba]" />
              <span>Doctor or Clinical Staff?</span>
              <Link href="/sign-in?method=doctor" className="font-semibold text-[#0b302c] dark:text-[#ecf3f0] hover:underline">
                Clinician Login
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-[#53615d] dark:text-[#94a8a2]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#14a99d] dark:text-[#38c9ba]" />
          <span>Government of India (ABDM) Compliant &bull; 256-Bit Encrypted</span>
        </div>
      </div>
    </main>
  );
}

