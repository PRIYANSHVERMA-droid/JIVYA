"use client";

import * as React from "react";
import { Shield, Key, Lock, FileCheck, CheckCircle2, Server, EyeOff } from "lucide-react";

export function SecurityDataFlow() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Column 1: Clerk Identity & RBAC */}
      <div className="p-6 sm:p-8 bg-white dark:bg-[#0b302c] rounded-2xl border border-[#dde3df] dark:border-[#1a3530] shadow-card flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 border border-brand-200/80 dark:border-transparent dark:bg-brand-500/20 dark:text-brand-300 flex items-center justify-center mb-5">
            <Key className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#14a99d] dark:text-[#91e2d5] font-bold">
            Zero-Trust Identity
          </span>
          <h3 className="text-lg font-bold text-[#0b302c] dark:text-[#f5f1e8] mt-1">Clerk RBAC &amp; JWT Claims</h3>
          <p className="text-xs text-[#53615d] dark:text-[#c1d5cf] mt-2 leading-relaxed">
            Cryptographically signed session tokens verify user roles on every request via Next.js proxy middleware before executing protected application logic.
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-[#dde3df] dark:border-[#1a3530] flex items-center gap-2 text-[11px] text-[#14a99d] dark:text-[#91e2d5] font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Tamper-proof publicMetadata</span>
        </div>
      </div>

      {/* Column 2: Clinical Data Isolation & Indian Health Standards */}
      <div className="p-6 sm:p-8 bg-white dark:bg-[#0b302c] rounded-2xl border border-[#dde3df] dark:border-[#1a3530] shadow-card flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 border border-brand-200/80 dark:border-transparent dark:bg-brand-500/20 dark:text-brand-300 flex items-center justify-center mb-5">
            <Shield className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#14a99d] dark:text-[#91e2d5] font-bold">
            Compliance &amp; Privacy
          </span>
          <h3 className="text-lg font-bold text-[#0b302c] dark:text-[#f5f1e8] mt-1">DPDP Act 2023 &amp; ABDM-Ready</h3>
          <p className="text-xs text-[#53615d] dark:text-[#c1d5cf] mt-2 leading-relaxed">
            Built with strict data principal consent, patient-controlled health records, and integration-ready architecture for Ayushman Bharat Digital Mission (ABDM/ABHA).
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-[#dde3df] dark:border-[#1a3530] flex items-center gap-2 text-[11px] text-[#14a99d] dark:text-[#91e2d5] font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>FHIR-structured clinical payload</span>
        </div>
      </div>

      {/* Column 3: Telemetry & Access Auditing */}
      <div className="p-6 sm:p-8 bg-white dark:bg-[#0b302c] rounded-2xl border border-[#dde3df] dark:border-[#1a3530] shadow-card flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 border border-brand-200/80 dark:border-transparent dark:bg-brand-500/20 dark:text-brand-300 flex items-center justify-center mb-5">
            <Lock className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#14a99d] dark:text-[#91e2d5] font-bold">
            Audit Trails
          </span>
          <h3 className="text-lg font-bold text-[#0b302c] dark:text-[#f5f1e8] mt-1">Tamper-Evident Access Logs</h3>
          <p className="text-xs text-[#53615d] dark:text-[#c1d5cf] mt-2 leading-relaxed">
            Every clinical chart review, role change, and staff invitation is recorded in a secure audit log for hospital supervisory compliance.
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-[#dde3df] dark:border-[#1a3530] flex items-center gap-2 text-[11px] text-[#14a99d] dark:text-[#91e2d5] font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Encrypted audit telemetry</span>
        </div>
      </div>
    </div>
  );
}
