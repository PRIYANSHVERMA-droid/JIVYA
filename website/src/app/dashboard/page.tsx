import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { AlertCircle, ArrowRight, Mail } from "lucide-react";

export default async function DashboardRedirectPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const role = user.publicMetadata?.role as string | undefined;

  if (role === "doctor") {
    redirect("/dashboard/doctor");
  }

  if (role === "admin") {
    redirect("/dashboard/admin");
  }

  if (role === "patient") {
    redirect("/dashboard/patient");
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="px-6 h-16 flex items-center justify-between border-b border-slate-200 bg-white">
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="JIVYA Logo"
            width={32}
            height={32}
            className="rounded-md object-contain"
          />
          <span className="font-bold text-lg text-slate-900">JIVYA</span>
        </div>
        <UserButton />
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-md p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>

          <h2 className="text-xl font-bold text-slate-900">Account Setup Pending</h2>
          <p className="text-sm text-slate-600 mt-2">
            Your JIVYA account is authenticated, but no application role has been assigned yet.
          </p>

          <div className="my-6 p-4 bg-slate-50 rounded-xl border border-slate-200 text-left text-sm text-slate-700 space-y-3">
            <p className="font-semibold text-slate-900">How JIVYA assigns roles</p>
            <div className="flex gap-3">
              <span className="mt-0.5 text-emerald-600">●</span>
              <p><strong>Patients:</strong> normal self-registration is automatically assigned the patient role.</p>
            </div>
            <div className="flex gap-3">
              <span className="mt-0.5 text-blue-600">●</span>
              <p><strong>Doctors and admins:</strong> must be invited by an authorized JIVYA administrator. Their role is assigned automatically when they accept the invitation.</p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="w-full py-2.5 px-4 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition inline-flex items-center justify-center gap-2"
            >
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5 mt-2">
              <Mail className="w-3.5 h-3.5" />
              If you were invited as staff, use the invitation email you received.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
