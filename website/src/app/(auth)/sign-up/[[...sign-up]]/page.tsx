"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SignUp, useAuth } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { useTheme } from "@/context/theme-context";

export default function SignUpPage() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.replace("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-bg-primary to-bg-tertiary text-text-primary">
      <div className="w-full max-w-md mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary hover:text-text-primary transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to JIVYYA Health</span>
        </Link>
        <ThemeToggle variant="compact" />
      </div>

      <div className="mb-6 text-center">
        <Image
          src="/logo.png"
          alt="JIVYYA Logo"
          width={56}
          height={56}
          className="mx-auto mb-3 rounded-2xl object-contain shadow-card"
          priority
        sizes="56px" />
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
          Create Patient Account
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary mt-1">
          Join the JIVYYA network for appointments &amp; live queue tracking
        </p>
      </div>

      <div className="w-full max-w-md">
        <SignUp
          fallbackRedirectUrl="/dashboard"
          signInFallbackRedirectUrl="/dashboard"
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

      <div className="mt-8 flex items-center gap-2 text-xs text-text-muted">
        <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        <span>Doctors &amp; Admins: Access via Invitation Email</span>
      </div>
    </main>
  );
}
