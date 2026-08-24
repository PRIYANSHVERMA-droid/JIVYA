import * as React from "react";
import { Shield, Key, FileCheck, Cpu, Database, EyeOff } from "lucide-react";

export function TechSecuritySection() {
  return (
    <section id="security" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-400 font-bold">
            Security &amp; Technology Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-white">
            Enterprise Security By Design
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4">
            Patient health information demands strict data isolation, zero-trust token validation, and robust role-based access control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-slate-800/80 rounded-2xl border border-slate-700">
            <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center mb-4">
              <Key className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Clerk Identity &amp; RBAC</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Cryptographically signed JWT session claims with tamper-proof publicMetadata enforce strict route guards across doctor, admin, and patient boundaries.
            </p>
          </div>

          <div className="p-6 bg-slate-800/80 rounded-2xl border border-slate-700">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Clinical Data Isolation</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Domain boundaries separate frontends from backend microservices, preventing accidental exposure of protected health records.
            </p>
          </div>

          <div className="p-6 bg-slate-800/80 rounded-2xl border border-slate-700">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Practical AI Assistance</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Focuses strictly on operational assistance: clinical note structuring, queue time forecasting, and triage categorization—keeping clinical decisions in the hands of licensed doctors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
