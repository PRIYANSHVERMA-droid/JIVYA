"use client";

import * as React from "react";
import { Shield, Key, Lock, FileCheck, CheckCircle2, Server, EyeOff } from "lucide-react";

export function SecurityDataFlow() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Column 1: Clerk Identity & RBAC */}
      <div className="p-6 sm:p-8 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-card flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 border border-brand-200/80 dark:border-transparent dark:bg-brand-500/20 dark:text-brand-400 flex items-center justify-center mb-5">
            <Key className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold">
            Zero-Trust Identity
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">Clerk RBAC &amp; JWT Claims</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Cryptographically signed session tokens verify user roles on every request via Next.js proxy middleware before executing protected application logic.
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Tamper-proof publicMetadata</span>
        </div>
      </div>

      {/* Column 2: Clinical Data Isolation & Indian Health Standards */}
      <div className="p-6 sm:p-8 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-card flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/80 dark:border-transparent dark:bg-emerald-500/20 dark:text-emerald-400 flex items-center justify-center mb-5">
            <Shield className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">
            Compliance &amp; Privacy
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">DPDP Act 2023 &amp; ABDM-Ready</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Built with strict data principal consent, patient-controlled health records, and integration-ready architecture for Ayushman Bharat Digital Mission (ABDM/ABHA).
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>FHIR-structured clinical payload</span>
        </div>
      </div>

      {/* Column 3: Telemetry & Access Auditing */}
      <div className="p-6 sm:p-8 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-card flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 border border-violet-200/80 dark:border-transparent dark:bg-violet-500/20 dark:text-violet-400 flex items-center justify-center mb-5">
            <Lock className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-violet-600 dark:text-violet-400 font-bold">
            Audit Trails
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">Tamper-Evident Access Logs</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Every clinical chart review, role change, and staff invitation is recorded in a secure audit log for hospital supervisory compliance.
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Encrypted audit telemetry</span>
        </div>
      </div>
    </div>
  );
}
