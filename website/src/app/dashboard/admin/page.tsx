import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, ShieldAlert, Server, Settings, Users, Key, CheckCircle2, UserPlus } from "lucide-react";

export default async function AdminDashboardPage() {
  const user = await currentUser();
  const role = (user?.publicMetadata?.role as string) || "admin";
  const userEmail = user?.emailAddresses[0]?.emailAddress || "admin@jivyya.com";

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
              <span className="font-bold text-lg text-slate-900">Jivyya Admin Console</span>
              <span className="text-xs uppercase px-2 py-0.5 bg-violet-100 text-violet-700 rounded-full font-semibold">
                Admin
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
        <div className="p-8 bg-gradient-to-r from-violet-700 to-purple-800 rounded-2xl text-white shadow-lg mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/30 border border-violet-400/30 text-violet-100 text-xs font-semibold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-3.5 h-3.5" /> Authentication Verified
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Administration Hub</h1>
            <p className="text-violet-100 mt-1">
              Logged in as <strong className="underline decoration-violet-300 font-mono">{role}</strong> role. System administration and RBAC governance.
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
              <Users className="w-5 h-5 text-violet-600" />
              <span>Registered Accounts</span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">142</p>
            <p className="text-xs text-slate-500 mt-1">Doctors, Staff & Patients</p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-slate-900 font-semibold mb-2">
              <Server className="w-5 h-5 text-violet-600" />
              <span>Connected App Devices</span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">6</p>
            <p className="text-xs text-slate-500 mt-1">Mobile & web clients online and healthy</p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-slate-900 font-semibold mb-2">
              <Key className="w-5 h-5 text-violet-600" />
              <span>Role Permissions</span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">RBAC Active</p>
            <p className="text-xs text-slate-500 mt-1">Clerk publicMetadata integration</p>
          </div>
        </div>

        {/* Admin Quick Actions */}
        <div className="mt-8 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">User Role Management & Invitations</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Invite new clinical staff (Doctors) or system administrators with pre-assigned permissions.
            </p>
          </div>
          <Link
            href="/dashboard/admin/invite"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 active:bg-violet-800 text-white font-medium text-sm transition-all shadow-sm shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            <span>Invite Team Member</span>
          </Link>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-6 bg-violet-50 border border-violet-200 rounded-2xl text-violet-900 text-sm">
          <h3 className="font-semibold text-violet-950">Scaffold Verification Note</h3>
          <p className="mt-1 text-violet-800">
            This admin dashboard is guarded by Clerk middleware located at <code className="bg-violet-100 px-1.5 py-0.5 rounded font-mono text-xs text-violet-900">src/middleware.ts</code>. Only users with <code className="bg-violet-100 px-1.5 py-0.5 rounded font-mono text-xs text-violet-900">publicMetadata.role === &quot;admin&quot;</code> can access this page.
          </p>
        </div>
      </main>
    </div>
  );
}
