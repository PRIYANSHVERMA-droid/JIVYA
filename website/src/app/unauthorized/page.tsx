import Link from "next/link";
import Image from "next/image";
import { UserButton, SignOutButton } from "@clerk/nextjs";
import { ShieldAlert, ArrowLeft, LogOut, Home } from "lucide-react";

interface UnauthorizedPageProps {
  searchParams?: Promise<{
    requiredRole?: string;
    currentRole?: string;
  }>;
}

export default async function UnauthorizedPage({ searchParams }: UnauthorizedPageProps) {
  const params = await searchParams;
  const requiredRole = params?.requiredRole || "authorized";
  const currentRole = params?.currentRole || "unassigned";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="px-6 h-16 flex items-center justify-between border-b border-slate-200 bg-white">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={32}
            height={32}
            className="rounded-md object-contain"
          />
          <span className="font-bold text-lg text-slate-900">Jivyya &bull; Access Control</span>
        </div>
        <UserButton />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-red-200 shadow-lg p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-5 shadow-inner">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <span className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            403 &bull; Access Forbidden
          </span>

          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Unauthorized Role Access
          </h1>

          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            You do not have the required permissions to view this section of the Jivyya Healthcare Portal.
          </p>

          {/* Role Status Matrix */}
          <div className="my-6 p-4 bg-slate-50 border border-slate-200 rounded-xl text-left text-sm space-y-2">
            <div className="flex justify-between items-center py-1 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Required Role:</span>
              <span className="font-mono font-bold uppercase px-2 py-0.5 rounded text-xs bg-red-50 text-red-700 border border-red-200">
                {requiredRole}
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-500 font-medium">Your Current Role:</span>
              <span className="font-mono font-bold uppercase px-2 py-0.5 rounded text-xs bg-amber-50 text-amber-800 border border-amber-200">
                {currentRole}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 mb-6">
            If you need access to this role, please contact your clinic administrator to update your Clerk <code className="bg-slate-100 px-1 py-0.5 rounded font-mono">publicMetadata.role</code>.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="flex-1 py-2.5 px-4 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition flex items-center justify-center gap-2 shadow-sm"
            >
              <Home className="w-4 h-4" /> Go to Home
            </Link>
            <SignOutButton redirectUrl="/sign-in">
              <button
                type="button"
                className="flex-1 py-2.5 px-4 bg-white text-slate-700 border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 transition flex items-center justify-center gap-2 shadow-sm"
              >
                <LogOut className="w-4 h-4" /> Switch Account
              </button>
            </SignOutButton>
          </div>
        </div>
      </main>
    </div>
  );
}
