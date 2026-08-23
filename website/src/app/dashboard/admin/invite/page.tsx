'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { UserPlus, ArrowLeft, Mail, Shield, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function AdminInvitePage() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'doctor' | 'admin'>('doctor');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('/api/admin/invite-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send invitation.');
      }

      setStatus({
        type: 'success',
        message: data.message || `Invitation successfully sent to ${email} with role "${role}".`,
      });
      setEmail('');
    } catch (err: any) {
      setStatus({
        type: 'error',
        message: err.message || 'An unexpected error occurred while sending the invitation.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navbar */}
      <header className="px-6 lg:px-12 h-16 flex items-center justify-between border-b border-slate-200 bg-white">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/admin"
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors inline-flex items-center gap-1.5 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Console</span>
          </Link>
        </div>
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={28}
            height={28}
            className="rounded-md object-contain"
          />
          <span className="font-bold text-base text-slate-900">Jivyya Admin Console</span>
          <span className="text-xs uppercase px-2 py-0.5 bg-violet-100 text-violet-700 rounded-full font-semibold">
            Admin
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl w-full mx-auto p-6 lg:p-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Header Banner */}
          <div className="p-6 sm:p-8 bg-gradient-to-r from-violet-700 to-purple-800 text-white">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
              <UserPlus className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Invite Team Member</h1>
            <p className="text-violet-100 text-sm mt-1">
              Send an invitation email to a doctor or administrator with a pre-configured role.
            </p>
          </div>

          {/* Form Section */}
          <div className="p-6 sm:p-8">
            {status && (
              <div
                className={`p-4 rounded-xl text-sm mb-6 flex items-start gap-3 border ${
                  status.type === 'success'
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                    : 'bg-rose-50 text-rose-900 border-rose-200'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-medium">
                    {status.type === 'success' ? 'Invitation Sent' : 'Invitation Failed'}
                  </p>
                  <p className="text-xs mt-0.5 opacity-90">{status.message}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@hospital.org"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-sm transition-all"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1.5">
                  An invitation link will be sent to this email address via Clerk.
                </p>
              </div>

              <div>
                <label
                  htmlFor="role"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Assigned Role
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Shield className="w-4 h-4" />
                  </div>
                  <select
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as 'doctor' | 'admin')}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-sm transition-all cursor-pointer"
                  >
                    <option value="doctor">Doctor (Clinical Portal Access)</option>
                    <option value="admin">Admin (System Console Access)</option>
                  </select>
                </div>
                <p className="text-xs text-slate-500 mt-1.5">
                  The recipient will immediately receive this role upon signup without defaulting to &quot;patient&quot;.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 active:bg-violet-800 disabled:opacity-60 text-white font-medium text-sm transition-all shadow-sm flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Invitation...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>Send Invitation</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Informational Card */}
        <div className="mt-6 p-5 bg-slate-100 rounded-2xl text-xs text-slate-600 space-y-1.5 border border-slate-200">
          <p className="font-semibold text-slate-800">Security & RBAC Enforcement:</p>
          <p>
            • Only authenticated administrators can access this page or call the invitation endpoint.
          </p>
          <p>
            • The recipient will accept the invite and land directly in their corresponding dashboard.
          </p>
        </div>
      </main>
    </div>
  );
}
