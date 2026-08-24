import { SignUp } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function SignUpPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="w-full max-w-md mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to JIVYYA Health</span>
        </Link>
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
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Create Patient Account
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Join the JIVYYA network for appointments &amp; live queue tracking
        </p>
      </div>

      <div className="w-full max-w-md">
        <SignUp
          appearance={{
            elements: {
              rootBox: "w-full shadow-dropdown rounded-2xl",
              card: "shadow-none border border-slate-200 rounded-2xl bg-white",
              headerTitle: "text-slate-900 font-bold",
              headerSubtitle: "text-slate-500",
              formButtonPrimary: "bg-sky-600 hover:bg-sky-700 text-sm font-semibold rounded-xl",
              formFieldInput: "rounded-xl border-slate-300 focus:ring-sky-500 focus:border-sky-500",
              footerActionLink: "text-sky-600 hover:text-sky-700 font-semibold",
            },
          }}
        />
      </div>

      <div className="mt-8 flex items-center gap-2 text-xs text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Doctors &amp; Admins: Access via Invitation Email</span>
      </div>
    </main>
  );
}
