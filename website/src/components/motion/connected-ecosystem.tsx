"use client";

import * as React from "react";
import { animate } from "animejs";
import {
  Smartphone,
  Stethoscope,
  Building2,
  Activity,
  CheckCircle2,
  Shield,
  Clock,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export function ConnectedEcosystem() {
  const [activeNode, setActiveNode] = React.useState<"patient" | "hub" | "doctor" | "hospital">("patient");

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    try {
      animate(".ecosystem-pulse", {
        strokeDashoffset: [100, 0],
        ease: "inOutSine",
        duration: 2400,
        loop: true,
      });
    } catch (_) {
      // Graceful fallback
    }
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden p-6 sm:p-10 text-white">
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Header bar */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5 mb-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              LIVE CLINICAL ECOSYSTEM
            </span>
          </div>
          <span className="text-xs text-slate-500">|</span>
          <span className="text-xs text-slate-400 font-mono">Central Hospital Node #01</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveNode("patient")}
            className={`px-3 py-1 text-xs rounded-lg font-semibold transition ${
              activeNode === "patient" ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            Patient
          </button>
          <button
            onClick={() => setActiveNode("hub")}
            className={`px-3 py-1 text-xs rounded-lg font-semibold transition ${
              activeNode === "hub" ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            JIVYYA Core
          </button>
          <button
            onClick={() => setActiveNode("doctor")}
            className={`px-3 py-1 text-xs rounded-lg font-semibold transition ${
              activeNode === "doctor" ? "bg-blue-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            Doctor
          </button>
          <button
            onClick={() => setActiveNode("hospital")}
            className={`px-3 py-1 text-xs rounded-lg font-semibold transition ${
              activeNode === "hospital" ? "bg-violet-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            Hospital
          </button>
        </div>
      </div>

      {/* Interactive Node Flow Diagram */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 items-center">
        {/* Node 1: Patient */}
        <div
          onClick={() => setActiveNode("patient")}
          className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
            activeNode === "patient"
              ? "bg-emerald-950/50 border-emerald-500/80 shadow-lg shadow-emerald-900/20"
              : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
              PATIENT APP
            </span>
          </div>
          <h4 className="font-bold text-white text-sm">Digital Check-In</h4>
          <p className="text-xs text-slate-400 mt-1">Patient ID #1042 &bull; Token #14</p>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Wait: ~10 min</span>
            <span className="text-emerald-400 font-semibold">Live Queue</span>
          </div>
        </div>

        {/* Node 2: Central JIVYYA Intelligence */}
        <div
          onClick={() => setActiveNode("hub")}
          className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
            activeNode === "hub"
              ? "bg-sky-950/50 border-sky-500/80 shadow-lg shadow-sky-900/20"
              : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">
              JIVYYA OS
            </span>
          </div>
          <h4 className="font-bold text-white text-sm">Smart Triage &amp; Queue</h4>
          <p className="text-xs text-slate-400 mt-1">Real-time load balancing</p>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>RBAC Protected</span>
            <span className="text-sky-400 font-semibold">Zero Latency</span>
          </div>
        </div>

        {/* Node 3: Doctor */}
        <div
          onClick={() => setActiveNode("doctor")}
          className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
            activeNode === "doctor"
              ? "bg-blue-950/50 border-blue-500/80 shadow-lg shadow-blue-900/20"
              : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">
              CLINICIAN
            </span>
          </div>
          <h4 className="font-bold text-white text-sm">Attending Physician</h4>
          <p className="text-xs text-slate-400 mt-1">Cardiology &bull; OPD Room 302</p>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>BP 128/84</span>
            <span className="text-blue-400 font-semibold">Rx Ready</span>
          </div>
        </div>

        {/* Node 4: Hospital Admin */}
        <div
          onClick={() => setActiveNode("hospital")}
          className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
            activeNode === "hospital"
              ? "bg-violet-950/50 border-violet-500/80 shadow-lg shadow-violet-900/20"
              : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-400 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-bold">
              ADMIN HUB
            </span>
          </div>
          <h4 className="font-bold text-white text-sm">Hospital Operations</h4>
          <p className="text-xs text-slate-400 mt-1">48 Visits &bull; 94% on time</p>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>12 OPD Rooms</span>
            <span className="text-violet-400 font-semibold">Audit Active</span>
          </div>
        </div>
      </div>

      {/* Dynamic Detail Panel based on active node */}
      <div className="relative z-10 mt-6 p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-brand-400 shrink-0" />
          <span>
            {activeNode === "patient" && (
              <strong>Patient Touchpoint: Digital Check-in generates token #14 with live wait tracking on the JIVYYA App.</strong>
            )}
            {activeNode === "hub" && (
              <strong>JIVYYA Routing Core: Enforces Clerk RBAC and synchronizes queue state across clinical stations.</strong>
            )}
            {activeNode === "doctor" && (
              <strong>Doctor Desk: Clinician accesses EHR history, documents ICD-10 notes, and signs electronic prescriptions.</strong>
            )}
            {activeNode === "hospital" && (
              <strong>Hospital Command: Facility supervisors monitor department throughput and RBAC access logs in real time.</strong>
            )}
          </span>
        </div>
        <div className="flex items-center gap-1 text-slate-400 font-mono text-[11px] shrink-0">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>End-to-End Synchronized</span>
        </div>
      </div>
    </div>
  );
}
