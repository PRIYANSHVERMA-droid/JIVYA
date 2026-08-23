import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { AlertCircle, ShieldAlert, ArrowRight } from "lucide-react";

export default async function DashboardRedirectPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const role = user.publicMetadata?.role as string | undefined;

  // Role-based automated redirects
  if (role === "doctor") {
    redirect("/dashboard/doctor");
  } else if (role === "admin") {
    redirect("/dashboard/admin");
  } else if (role === "patient") {
    redirect("/dashboard/patient");
  }

  // If user has no assigned role in publicMetadata, show assignment guidance
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="px-6 h-16 flex items-center justify-between border-b border-slate-200 bg-white">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={32}
            height={32}
            className="rounded-md object-contain"
          />
          <span className="font-bold text-lg text-slate-900">Jivyya &bull; Role Onboarding</span>
        </div>
        <UserButton />
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-md p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>

          <h2 className="text-xl font-bold text-slate-900">No Role Assigned Yet</h2>
          <p className="text-sm text-slate-600 mt-2">
            Logged in as <span className="font-semibold text-slate-800">{user.emailAddresses[0]?.emailAddress}</span>.
          </p>
          <p className="text-sm text-slate-600 mt-1">
            Your user profile does not yet have a <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">role</code> set in Clerk&apos;s <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">publicMetadata</code>.
          </p>

          <div className="my-6 p-4 bg-slate-50 rounded-xl border border-slate-200 text-left text-xs text-slate-700 space-y-2">
            <p className="font-semibold text-slate-900">How to assign a role:</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-600">
              <li>Open your Clerk Dashboard.</li>
              <li>Navigate to <strong>Users</strong> and click this user.</li>
              <li>Scroll to <strong>Metadata &gt; Public metadata</strong>.</li>
              <li>Set <code className="text-sky-700 font-mono">&#123;&quot;role&quot;: &quot;doctor&quot; | &quot;admin&quot; | &quot;patient&quot;&#125;</code></li>
            </ol>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="w-full py-2.5 px-4 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
