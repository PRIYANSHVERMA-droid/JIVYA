import Link from "next/link";
import Image from "next/image";
import { UserButton, SignOutButton } from "@clerk/nextjs";
import { ShieldAlert, ArrowLeft, LogOut, Home, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UnauthorizedPageProps {
  searchParams?: Promise<{
    requiredRole?: string;
    currentRole?: string;
  }>;
}

export default async function UnauthorizedPage({ searchParams }: UnauthorizedPageProps) {
  const params = await searchParams;
  const requiredRole = params?.requiredRole || "authorized";
  const currentRole = params?.currentRole || "patient";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="px-6 h-16 flex items-center justify-between border-b border-slate-200 bg-white">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={32}
            height={32}
            className="rounded-md object-contain"
          />
          <span className="font-extrabold text-lg text-slate-900 tracking-tight">
            JIVYYA &bull; Access Control
          </span>
        </Link>
        <UserButton />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-modal p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 border border-amber-200">
            <ShieldAlert className="w-7 h-7" />
          </div>

          <span className="inline-block px-3 py-0.5 bg-amber-50 text-amber-800 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 border border-amber-200">
            Role Authorization Required
          </span>

          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Elevated Access Required
          </h1>

          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            The section you attempted to access requires verified <strong>{requiredRole.toUpperCase()}</strong> permissions.
          </p>

          {/* Role Status Matrix */}
          <div className="my-5 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-left text-xs space-y-2">
            <div className="flex justify-between items-center py-1 border-b border-slate-200/80">
              <span className="text-slate-500 font-medium">Required Role:</span>
              <span className="font-mono font-bold uppercase px-2 py-0.5 rounded text-[11px] bg-rose-50 text-rose-700 border border-rose-200">
                {requiredRole}
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-500 font-medium">Your Verified Role:</span>
              <span className="font-mono font-bold uppercase px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-800">
                {currentRole}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 mb-6 leading-relaxed">
            Doctor and Hospital Administrator permissions are granted through official invitation links dispatched by your hospital supervisory team.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link href="/dashboard" className="flex-1">
              <Button variant="primary" size="sm" className="w-full" leftIcon={<Home className="w-4 h-4" />}>
                Go to My Dashboard
              </Button>
            </Link>
            <SignOutButton redirectUrl="/sign-in">
              <button
                type="button"
                className="flex-1 py-2 px-3 bg-white text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 transition flex items-center justify-center gap-1.5 shadow-subtle"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Switch Account</span>
              </button>
            </SignOutButton>
          </div>
        </div>
      </main>
    </div>
  );
}
