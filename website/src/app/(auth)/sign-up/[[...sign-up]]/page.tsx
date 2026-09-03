import { SignUp } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/common/theme-toggle";

export default function SignUpPage() {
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
        />
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
          Create Patient Account
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary mt-1">
          Join the JIVYYA network for appointments &amp; live queue tracking
        </p>
      </div>

      <div className="w-full max-w-md">
        <SignUp
          appearance={{
            elements: {
              rootBox: "w-full shadow-dropdown rounded-2xl",
              card: "shadow-none border border-border-primary rounded-2xl bg-bg-secondary text-text-primary",
              headerTitle: "text-text-primary font-bold",
              headerSubtitle: "text-text-secondary",
              formButtonPrimary: "bg-sky-600 hover:bg-sky-700 text-sm font-semibold rounded-xl text-white",
              formFieldInput: "rounded-xl border-border-primary bg-bg-tertiary text-text-primary focus:ring-sky-500 focus:border-sky-500",
              footerActionLink: "text-sky-600 hover:text-sky-500 font-semibold",
              socialButtonsBlockButton: "border-border-primary text-text-primary hover:bg-bg-tertiary",
              dividerLine: "bg-border-primary",
              dividerText: "text-text-muted",
              formFieldLabel: "text-text-secondary",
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
