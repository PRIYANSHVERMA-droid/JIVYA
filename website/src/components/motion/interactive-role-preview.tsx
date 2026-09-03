"use client";

import * as React from "react";
import Link from "next/link";
import {
  Stethoscope,
  ShieldCheck,
  UserCheck,
  ArrowRight,
  CheckCircle2,
  Clock,
  Pill,
  Users,
  Activity,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function InteractiveRolePreview() {
  const [selectedRole, setSelectedRole] = React.useState<"doctor" | "admin" | "patient">("doctor");

  return (
    <div className="w-full">
      {/* Role Selection Tabs */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-subtle">
          <button
            onClick={() => setSelectedRole("doctor")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              selectedRole === "doctor"
                ? "bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-card"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Stethoscope className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>For Doctors</span>
          </button>
          <button
            onClick={() => setSelectedRole("patient")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              selectedRole === "patient"
                ? "bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-card"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>For Patients</span>
          </button>
          <button
            onClick={() => setSelectedRole("admin")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              selectedRole === "admin"
                ? "bg-white dark:bg-slate-700 text-violet-700 dark:text-violet-300 shadow-card"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <span>Hospital Admin</span>
          </button>
        </div>
      </div>

      {/* Role Card & Interactive Preview Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left Column: Product Information & Value Prop */}
        <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">
          <div>
            {selectedRole === "doctor" && (
              <>
                <span className="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 px-3 py-1 rounded-full font-bold">
                  Doctor Clinical Workspace
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
                  High-Density Workspace For Rapid Consultations
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  Designed with practicing clinicians to minimize screen time and maximize patient care. Access vitals, ICD-10 diagnostic coding, and structured prescriptions in one view.
                </p>
                <ul className="mt-6 space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Real-time OPD queue manager with token priorities</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>ICD-10 clinical notes &amp; fast electronic Rx dispatch</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Diagnostic lab &amp; pathology values inspection</span>
                  </li>
                </ul>
              </>
            )}

            {selectedRole === "patient" && (
              <>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 rounded-full font-bold">
                  Patient Health Experience
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
                  Effortless Appointments &amp; Digital Health Records
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  Empowering patients with live queue tokens, contactless arrival check-in, prescription schedules, and lifetime health record access on the JIVYYA App.
                </p>
                <ul className="mt-6 space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Live token tracking &amp; estimated waiting countdown</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Structured prescription reminders and dosage instructions</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Centralized diagnostic reports &amp; visit histories</span>
                  </li>
                </ul>
              </>
            )}

            {selectedRole === "admin" && (
              <>
                <span className="text-xs font-mono uppercase tracking-wider text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/50 px-3 py-1 rounded-full font-bold">
                  Hospital Admin Command
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
                  Facility Governance &amp; Staff Permissions
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                  Hospital administrators manage clinician onboarding, department allocations, live facility throughput, and tamper-evident RBAC security audit trails.
                </p>
                <ul className="mt-6 space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                    <span>Staff invitation workflow with role pre-allocation</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                    <span>Live department occupancy rates and throughput statistics</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                    <span>Security audit logs for identity &amp; access events</span>
                  </li>
                </ul>
              </>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            {selectedRole === "doctor" && (
              <Link href="/doctors" className="block">
                <Button variant="doctor" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore Doctor Workspace →
                </Button>
              </Link>
            )}
            {selectedRole === "patient" && (
              <Link href="/patients" className="block">
                <Button variant="secondary" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore JIVYYA App →
                </Button>
              </Link>
            )}
            {selectedRole === "admin" && (
              <Link href="/hospitals" className="block">
                <Button variant="admin" size="md" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore Hospital Console →
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Right Column: Miniature Interactive UI Preview */}
        <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950/80 p-6 sm:p-8 flex items-center justify-center">
          {selectedRole === "doctor" && (
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Active Consultation</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Cardiology Specialist &bull; OPD Room 302</p>
                </div>
                <span className="text-xs font-mono font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded">
                  Token #14
                </span>
              </div>

              <div className="p-3 bg-blue-50/60 dark:bg-blue-950/30 rounded-xl border border-blue-100 dark:border-blue-900/40">
                <p className="font-bold text-slate-900 dark:text-white text-xs">Patient #1042 (34M)</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">Stage 1 Essential Hypertension (ICD-10 I10)</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">BP:</span>
                  <strong className="text-slate-900 dark:text-white ml-1">128/84 mmHg</strong>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Pulse:</span>
                  <strong className="text-slate-900 dark:text-white ml-1">74 bpm</strong>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px] space-y-1">
                <span className="font-bold text-slate-700 dark:text-slate-200">Prescription (Rx):</span>
                <p className="text-slate-600 dark:text-slate-300">&bull; Telmisartan 40mg (Once daily morning)</p>
                <p className="text-slate-600 dark:text-slate-300">&bull; Atorvastatin 10mg (Once daily night)</p>
              </div>
            </div>
          )}

          {selectedRole === "patient" && (
            <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card p-5 space-y-4">
              <div className="p-4 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-xl text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">LIVE QUEUE TOKEN</span>
                <h4 className="text-3xl font-extrabold font-mono mt-1">#14</h4>
                <p className="text-xs text-emerald-100 mt-1">OPD Room 302 &bull; Cardiology Wing</p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Daily Medications:</span>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Pill className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-semibold text-slate-900 dark:text-white">Telmisartan 40mg</span>
                  </div>
                  <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-bold px-2 py-0.5 rounded">
                    Morning
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>Recent Lab Report:</span>
                <strong className="text-emerald-700 dark:text-emerald-400 font-semibold">ECG Normal</strong>
              </div>
            </div>
          )}

          {selectedRole === "admin" && (
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Facility Throughput</h4>
                <span className="text-xs font-bold bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 px-2 py-0.5 rounded">
                  94% On Schedule
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Today Visits</span>
                  <p className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">48 Consultations</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Avg Wait Time</span>
                  <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400 mt-1">11 minutes</p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                <span className="font-bold text-slate-700 dark:text-slate-200">Audit Log Stream:</span>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">&bull; Internal Medicine Physician invited to General OPD</p>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">&bull; Clerk RBAC token verified for 6 clinical terminals</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
