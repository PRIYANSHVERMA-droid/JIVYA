import Link from "next/link";
import Image from "next/image";
import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { Stethoscope, ShieldCheck, UserCheck, ArrowRight, Sparkles } from "lucide-react";

export default async function HomePage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header */}
      <header className="px-6 lg:px-12 h-16 flex items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={38}
            height={38}
            className="rounded-lg object-contain"
            priority
          />
          <span className="font-bold text-xl tracking-tight text-slate-900">JIVYYA</span>
          <span className="text-xs uppercase px-2 py-0.5 bg-sky-100 text-sky-800 rounded font-medium">Healthcare</span>
        </div>

        <nav className="flex items-center gap-4">
          {!isSignedIn ? (
            <>
              <Link
                href="/sign-in"
                className="text-sm font-medium text-slate-700 hover:text-slate-900 transition"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="text-sm font-medium bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition shadow-sm"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/dashboard"
                className="text-sm font-medium bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition shadow-sm flex items-center gap-1.5"
              >
                Go to Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
              <UserButton />
            </>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5" /> Unified Health Ecosystem
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Next-Generation Healthcare <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-600">
            For Doctors, Admins & Patients
          </span>
        </h1>

        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Integrated monorepo architecture powering clinical doctor dashboards, administrative controls, and patient mobile and web applications with unified Clerk authentication.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {!isSignedIn ? (
            <>
              <Link
                href="/sign-in"
                className="px-6 py-3 bg-sky-600 text-white font-semibold rounded-xl hover:bg-sky-700 transition shadow-md flex items-center gap-2"
              >
                Sign In to Portal <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/sign-up"
                className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 transition shadow-sm"
              >
                Create Account
              </Link>
            </>
          ) : (
            <Link
              href="/dashboard"
              className="px-8 py-3.5 bg-sky-600 text-white font-semibold rounded-xl hover:bg-sky-700 transition shadow-md flex items-center gap-2 text-base"
            >
              Access Your Role Dashboard <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>

        {/* Role Matrix Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left w-full">
          {/* Doctor Card */}
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
              <Stethoscope className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Doctor Portal</h3>
            <p className="text-sm text-slate-600 mt-2">
              Clinical consultations, prescription management, patient EHR records and diagnostics.
            </p>
            <div className="mt-4 text-xs font-mono text-blue-600 bg-blue-50 px-2.5 py-1 rounded inline-block">
              Route: /dashboard/doctor
            </div>
          </div>

          {/* Admin Card */}
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Admin Console</h3>
            <p className="text-sm text-slate-600 mt-2">
              Facility management, staff permissions, compliance auditing, and analytics.
            </p>
            <div className="mt-4 text-xs font-mono text-violet-600 bg-violet-50 px-2.5 py-1 rounded inline-block">
              Route: /dashboard/admin
            </div>
          </div>

          {/* Patient Card */}
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Patient Portal &amp; App</h3>
            <p className="text-sm text-slate-600 mt-2">
              Patient mobile app, appointment booking, digital check-in, and web patient portal.
            </p>
            <div className="mt-4 text-xs font-mono text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              Route: /dashboard/patient
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200 text-center text-xs text-slate-500 bg-white">
        Jivyya Healthcare Platform &bull; Monorepo Project Scaffold
      </footer>
    </div>
  );
}
