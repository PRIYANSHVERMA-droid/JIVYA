import Link from "next/link";
import Image from "next/image";
import { SignOutButton } from "@clerk/nextjs";
import { ThemedUserButton } from "@/components/common/themed-user-button";
import { ShieldAlert, ArrowLeft, LogOut, Home, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/theme-toggle";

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
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      {/* Header */}
      <header className="px-6 h-16 flex items-center justify-between border-b border-border-primary bg-bg-secondary">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={32}
            height={32}
            className="rounded-md object-contain"
          sizes="32px" />
          <span className="font-extrabold text-lg text-text-primary tracking-tight">
            JIVYYA &bull; Access Control
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle variant="compact" />
          <ThemedUserButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full bg-bg-secondary rounded-3xl border border-border-primary shadow-modal p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
            <ShieldAlert className="w-7 h-7" />
          </div>

          <span className="inline-block px-3 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 border border-amber-500/20">
            Role Authorization Required
          </span>

          <h1 className="text-2xl font-extrabold text-text-primary tracking-tight">
            Elevated Access Required
          </h1>

          <p className="text-xs text-text-secondary mt-2 leading-relaxed">
            The section you attempted to access requires verified <strong>{requiredRole.toUpperCase()}</strong> permissions.
          </p>

          {/* Role Status Matrix */}
          <div className="my-5 p-3.5 bg-bg-tertiary border border-border-primary rounded-2xl text-left text-xs space-y-2">
            <div className="flex justify-between items-center py-1 border-b border-border-primary">
              <span className="text-text-muted font-medium">Required Role:</span>
              <span className="font-mono font-bold uppercase px-2 py-0.5 rounded text-[11px] bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                {requiredRole}
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-text-muted font-medium">Your Verified Role:</span>
              <span className="font-mono font-bold uppercase px-2 py-0.5 rounded text-[11px] bg-bg-primary text-text-primary border border-border-primary">
                {currentRole}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-text-muted mb-6 leading-relaxed">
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
                className="flex-1 py-2 px-3 bg-bg-secondary text-text-secondary border border-border-primary rounded-xl text-xs font-semibold hover:bg-bg-tertiary hover:text-text-primary transition flex items-center justify-center gap-1.5 shadow-subtle cursor-pointer"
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
