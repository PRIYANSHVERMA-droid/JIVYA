import * as React from "react";
import Link from "next/link";
import { Stethoscope, ShieldCheck, UserCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RoleMatrixSection() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-clinical-700">
            Tailored Experiences By User Role
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Built Specifically For Every Healthcare Stakeholder
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Card */}
          <div id="doctors" className="bg-white rounded-3xl border border-slate-200 shadow-card p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                <Stethoscope className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full font-bold">
                Doctor Workspace
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-4">For Clinicians &amp; Specialists</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Information-dense, zero-clutter workspace designed for rapid consultations, vitals inspection, and quick electronic prescriptions.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Real-time patient OPD queue with priority indicators</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Instant clinical notes &amp; ICD-10 diagnostic coding</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Integrated lab &amp; radiology report review drawer</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Link href="/dashboard/doctor" className="block">
                <Button variant="doctor" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Access Doctor Workspace
                </Button>
              </Link>
            </div>
          </div>

          {/* Admin Card */}
          <div id="enterprise" className="bg-white rounded-3xl border border-slate-200 shadow-card p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-violet-700 bg-violet-50 px-2.5 py-1 rounded-full font-bold">
                Admin Console
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-4">For Hospital Administrators</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Governance, staff on-boarding, department utilization, and comprehensive audit trails with RBAC security controls.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Staff invitation workflow with role pre-allocation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Live facility metrics and department occupancy rates</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Tamper-evident audit logging for access events</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Link href="/dashboard/admin" className="block">
                <Button variant="admin" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Access Admin Console
                </Button>
              </Link>
            </div>
          </div>

          {/* Patient Card */}
          <div id="patients" className="bg-white rounded-3xl border border-slate-200 shadow-card p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                <UserCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold">
                Patient Portal &amp; App
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-4">For Patients &amp; Families</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Streamlined mobile &amp; web patient portal for booking visits, contactless check-in, reviewing prescriptions, and downloading test reports.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Express digital check-in with live token tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Centralized lifetime medical history &amp; lab results</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Native Flutter app on Android, iOS &amp; Web</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Link href="/dashboard/patient" className="block">
                <Button variant="secondary" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Access Patient Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
