"use client";

import * as React from "react";
import {
  ClipboardList,
  AlertTriangle,
  CheckCircle2,
  Stethoscope,
  Clock,
  HeartPulse,
  Pill,
  ShieldAlert,
  Calendar,
  X,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClinicalIntakeData } from "@/types/healthcare";

interface IntakeBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  intake?: ClinicalIntakeData;
  patientName: string;
}

export function IntakeBriefModal({
  isOpen,
  onClose,
  intake,
  patientName,
}: IntakeBriefModalProps) {
  if (!isOpen || !intake) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center font-bold text-white">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base tracking-tight">
                  Clinical Intake Assessment Brief
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-brand-300 border border-slate-700">
                  {intake.intakeId}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Patient: <strong className="text-white">{patientName}</strong> &bull; Department:{" "}
                <strong className="text-brand-300">{intake.targetSpecialty}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          {/* Triage & Severity Status Bar */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-slate-700">Triage Priority:</span>
              <Badge
                variant={
                  intake.triageCategory === "urgent"
                    ? "error"
                    : intake.triageCategory === "priority"
                    ? "warning"
                    : "success"
                }
              >
                {intake.triageCategory.toUpperCase()}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">Pain / Severity Rating:</span>
              <span className="font-black text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                {intake.severityRating} / 10
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">Mode:</span>
              <span className="font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200">
                {intake.consultationMode === "in_person" ? "Hospital OPD" : "Video Teleconsult"}
              </span>
            </div>
          </div>

          {/* Section 1: Chief Complaint & Narrative */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] text-brand-700">
              1. Chief Complaint &amp; Narrative
            </h4>
            <div className="p-3.5 bg-brand-50/50 rounded-xl border border-brand-100 space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-brand-950 text-sm font-extrabold">
                  {intake.primaryConcern}
                </strong>
                <span className="text-slate-500 font-medium text-[11px]">
                  Duration: {intake.duration}
                </span>
              </div>
              <p className="text-slate-700 italic leading-relaxed">&ldquo;{intake.symptomDetails}&rdquo;</p>
              <div className="pt-1 text-[11px] text-slate-500 flex gap-4">
                <span>Progression: <strong className="text-slate-800">{intake.progression}</strong></span>
                <span>Triggers: <strong className="text-slate-800">{intake.triggers}</strong></span>
              </div>
            </div>
          </div>

          {/* Section 2: Medical History & Chronic Conditions */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] text-indigo-700">
              2. Medical History &amp; Chronic Conditions
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {intake.chronicConditions.map((cond, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-900 border border-indigo-200 font-semibold"
                >
                  {cond}
                </span>
              ))}
            </div>
          </div>

          {/* Section 3: Medications & Allergies */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-slate-600 block">Current Daily Medications</span>
              <p className="font-semibold text-slate-900">{intake.currentMedications}</p>
            </div>
            <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 space-y-1">
              <span className="font-bold text-rose-800 block">Known Allergies</span>
              <p className="font-semibold text-rose-950">{intake.knownAllergies}</p>
            </div>
          </div>

          {/* Section 4: Surgeries & Lifestyle */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 space-y-1">
            <span className="font-bold text-slate-600 block">Prior Surgeries / Hospitalizations</span>
            <p className="font-medium text-slate-900">{intake.priorSurgeries}</p>
            <div className="pt-2 flex gap-4 text-[11px] text-slate-500 border-t border-slate-200/60 mt-2">
              <span>Smoking: <strong className="text-slate-800">{intake.lifestyle.smoking ? "Yes" : "No"}</strong></span>
              <span>Alcohol: <strong className="text-slate-800">{intake.lifestyle.alcohol ? "Yes" : "No"}</strong></span>
              <span>Activity: <strong className="text-slate-800">{intake.lifestyle.sedentary ? "Sedentary" : "Active"}</strong></span>
            </div>
          </div>

          {/* Section 5: Emergency Red Flags */}
          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] text-rose-700 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              Emergency Red Flag Checklist
            </h4>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                {intake.redFlags.map((flag, idx) => (
                  <li
                    key={idx}
                    className={
                      flag !== "None of these emergency symptoms"
                        ? "text-rose-700 font-bold"
                        : "text-slate-600"
                    }
                  >
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            Recorded at {new Date(intake.submittedAt).toLocaleDateString()} &bull; JIVYYA Clinical Intake
          </span>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close Brief
          </Button>
        </div>
      </div>
    </div>
  );
}