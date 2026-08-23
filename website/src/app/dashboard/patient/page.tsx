import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import { UserCheck, HeartPulse, FileText, CalendarCheck, CheckCircle2 } from "lucide-react";

export default async function PatientDashboardPage() {
  const user = await currentUser();
  const role = (user?.publicMetadata?.role as string) || "patient";
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@example.com";
  const displayName = user?.firstName ? `${user.firstName} ${user.lastName || ""}` : userEmail;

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
              <span className="font-bold text-lg text-slate-900">Jivyya Patient Portal</span>
              <span className="text-xs uppercase px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full font-semibold">
                Patient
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
        <div className="p-8 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl text-white shadow-lg mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/30 border border-emerald-400/30 text-emerald-100 text-xs font-semibold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-3.5 h-3.5" /> Patient Identity Verified
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome, {displayName}</h1>
            <p className="text-emerald-100 mt-1">
              Logged in as <strong className="underline decoration-emerald-300 font-mono">{role}</strong>. View your medical visits, appointments, and check-in history.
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
              <CalendarCheck className="w-5 h-5 text-emerald-600" />
              <span>Upcoming Appointments</span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">1</p>
            <p className="text-xs text-slate-500 mt-1">Dr. Sharma &bull; Today at 3:00 PM</p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-slate-900 font-semibold mb-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              <span>Medical Records</span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">4</p>
            <p className="text-xs text-slate-500 mt-1">Prescriptions and lab results</p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-slate-900 font-semibold mb-2">
              <HeartPulse className="w-5 h-5 text-emerald-600" />
              <span>Kiosk Self Check-In</span>
            </div>
            <p className="text-3xl font-extrabold text-emerald-600 mt-3">Available</p>
            <p className="text-xs text-slate-500 mt-1">Use the tablet kiosk at clinic lobby</p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 text-sm">
          <h3 className="font-semibold text-emerald-950">Scaffold Verification Note</h3>
          <p className="mt-1 text-emerald-800">
            This patient dashboard is guarded by Clerk middleware located at <code className="bg-emerald-100 px-1.5 py-0.5 rounded font-mono text-xs text-emerald-900">src/middleware.ts</code>. Only users with <code className="bg-emerald-100 px-1.5 py-0.5 rounded font-mono text-xs text-emerald-900">publicMetadata.role === &quot;patient&quot;</code> can access this page.
          </p>
        </div>
      </main>
    </div>
  );
}
