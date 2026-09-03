"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UserPlus, ArrowLeft, Mail, Shield, CheckCircle2, AlertCircle, Loader2, Building2 } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";

export const dynamic = "force-dynamic";

export default function AdminInvitePage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"doctor" | "admin">("doctor");
  const [department, setDepartment] = useState("Cardiology");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/admin/invite-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role, department }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send invitation.");
      }

      setStatus({
        type: "success",
        message: data.message || `Invitation successfully dispatched to ${email} with role "${role}".`,
      });
      setEmail("");
    } catch (err: any) {
      setStatus({
        type: "error",
        message: err.message || "An unexpected error occurred while sending the invitation.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell role="admin" userEmail="admin@jivyya.com">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard/admin"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Staff Directory</span>
          </Link>
        </div>

        <Card>
          <div className="p-6 sm:p-8 bg-gradient-to-r from-violet-800 to-purple-900 text-white rounded-t-2xl">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">Invite Clinical Team Member</h1>
            <p className="text-violet-100 text-xs sm:text-sm mt-1">
              Dispatch an official Clerk invitation email with a pre-configured role in publicMetadata.
            </p>
          </div>

          <CardContent className="p-6 sm:p-8 space-y-6">
            {status && (
              <div
                className={`p-4 rounded-xl text-sm flex items-start gap-3 border ${
                  status.type === "success"
                    ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                    : "bg-rose-50 text-rose-900 border-rose-200"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-bold">{status.type === "success" ? "Invitation Dispatched" : "Action Failed"}</p>
                  <p className="text-xs mt-0.5 opacity-90">{status.message}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <FormField label="Email Address" id="invite-email" required>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="invite-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@hospital.org"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              </FormField>

              <FormField label="Assigned Role" id="invite-role" required>
                <div className="relative">
                  <Shield className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    id="invite-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as "doctor" | "admin")}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white cursor-pointer"
                  >
                    <option value="doctor">Doctor (Clinical Workspace Access)</option>
                    <option value="admin">Admin (System Console Access)</option>
                  </select>
                </div>
              </FormField>

              <FormField label="Department Assignment" id="invite-dept">
                <div className="relative">
                  <Building2 className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    id="invite-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white cursor-pointer"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Internal Medicine">Internal Medicine</option>
                    <option value="Pulmonology">Pulmonology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Operations &amp; Admin">Operations &amp; Admin</option>
                  </select>
                </div>
              </FormField>

              <div className="pt-2">
                <Button variant="admin" size="lg" className="w-full" type="submit" isLoading={loading} leftIcon={<UserPlus className="w-4 h-4" />}>
                  Dispatch Invitation Email
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
