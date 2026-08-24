import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import { Stethoscope, Activity, Users, Calendar, Clock, CheckCircle2 } from "lucide-react";

export default async function DoctorDashboardPage() {
  const user = await currentUser();
  const role = (user?.publicMetadata?.role as string) || "doctor";
  const userEmail = user?.emailAddresses[0]?.emailAddress || "doctor@jivyya.com";
  const displayName = user?.firstName ? `Dr. ${user.firstName} ${user.lastName || ""}` : userEmail;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navbar */}
      <header className="px-6 lg:px-12 h-16 flex items-center justify-between border-b border-slate-200 bg-white">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={36}
            height={36}
            className="rounded-lg object-contain"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-slate-900">Jivyya Clinical Portal</span>
              <span className="text-xs uppercase px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-semibold">
                Doctor
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 hidden sm:inline">
            Logged in as <strong className="text-slate-800">{userEmail}</strong>
          </span>
          <UserButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 lg:p-10">
        {/* Welcome Banner */}
        <div className="p-8 bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl text-white shadow-lg mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/30 border border-blue-400/30 text-blue-100 text-xs font-semibold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-3.5 h-3.5" /> Authentication Verified
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome, {displayName}</h1>
            <p className="text-blue-100 mt-1">
              Logged in as <strong className="underline decoration-blue-300 font-mono">{role}</strong> role. Route access authorized via Clerk Middleware.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-xs font-mono">
            <div>User ID: {user?.id}</div>
            <div className="mt-1">Role: {role}</div>
          </div>
        </div>

        {/* Scaffold Placeholder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-slate-900 font-semibold mb-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span>Today&apos;s Patients</span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">12</p>
            <p className="text-xs text-slate-500 mt-1">4 waiting in clinic queue</p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-slate-900 font-semibold mb-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span>Appointments</span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">8</p>
            <p className="text-xs text-slate-500 mt-1">Next: 14:30 PM (OPD Room 3)</p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-slate-900 font-semibold mb-2">
              <Activity className="w-5 h-5 text-blue-600" />
              <span>Pending Reviews</span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">3</p>
            <p className="text-xs text-slate-500 mt-1">Lab reports & triage notes</p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-2xl text-blue-900 text-sm">
          <h3 className="font-semibold text-blue-950">Scaffold Verification Note</h3>
          <p className="mt-1 text-blue-800">
            This doctor dashboard is guarded by Clerk middleware located at <code className="bg-blue-100 px-1.5 py-0.5 rounded font-mono text-xs text-blue-900">src/middleware.ts</code>. Only users with <code className="bg-blue-100 px-1.5 py-0.5 rounded font-mono text-xs text-blue-900">publicMetadata.role === &quot;doctor&quot;</code> can access this page.
          </p>
        </div>
      </main>
    </div>
  );
}
