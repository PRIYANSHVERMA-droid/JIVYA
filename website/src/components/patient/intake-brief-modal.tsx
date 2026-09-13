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
  GraduationCap,
  MapPin,
  Building2,
  Banknote,
  Sparkles,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClinicalIntakeData } from "@/types/healthcare";
import { useBodyScrollLock } from "@/hooks/use-capabilities";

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
  const { lock, unlock } = useBodyScrollLock();

  React.useEffect(() => {
    if (isOpen) {
      lock();
    } else {
      unlock();
    }
    return () => unlock();
  }, [isOpen, lock, unlock]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !intake) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[85dvh] flex flex-col">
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
                  ABDM Verified
                </span>
              </div>
              <p className="text-slate-300 text-xs mt-0.5">{patientName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 max-h-[85dvh] overflow-y-auto pb-safe space-y-5 text-sm text-slate-700">
          {/* Chief Complaint & Duration */}
          <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <Stethoscope className="w-5 h-5 text-sky-600 shrink-0" />
              <span className="font-bold text-sky-900">Chief Complaint</span>
            </div>
            <p className="font-medium text-slate-900">{intake.primaryConcern}</p>
            <p className="text-xs text-sky-800 mt-1">Duration: {intake.duration}</p>
          </div>

          {/* AI Clinical Summary Synthesized by Chatbot */}
          {(intake.clinicalSummary || (typeof window !== "undefined" && localStorage.getItem("jivyya_latest_ai_summary"))) && (
            <div className="p-4 bg-gradient-to-br from-emerald-50/90 via-teal-50/40 to-white dark:from-[#152e27] dark:via-[#132822] dark:to-[#17221f] border-2 border-emerald-400/80 dark:border-emerald-700/60 rounded-2xl space-y-2.5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-md bg-emerald-600 text-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950 dark:text-emerald-200 text-xs">
                      AI Clinical Summary (From Chatbot Consultation)
                    </h4>
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-400">
                      Synthesized clinical brief for OPD attending clinician
                    </span>
                  </div>
                </div>
                <Badge variant="success" className="text-[10px] px-2 py-0.5">
                  AI Synthesized
                </Badge>
              </div>
              <div className="p-3 bg-white/90 dark:bg-[#182723] rounded-xl border border-emerald-100 dark:border-white/5 text-slate-800 dark:text-slate-200 text-xs leading-relaxed whitespace-pre-wrap">
                {intake.clinicalSummary || (typeof window !== "undefined" && localStorage.getItem("jivyya_latest_ai_summary"))}
              </div>
            </div>
          )}

          {/* Assigned Clinician Details: Fee, Location, Distance, Degree */}
          {intake.assignedDoctor && (
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-sm">
                        {intake.assignedDoctor.name}
                      </h4>
                      <Badge variant="success" className="text-[10px] px-2 py-0.5">
                        {intake.assignedDoctor.choiceMode === "ai_suggested"
                          ? "AI Matched"
                          : "Patient Selected"}
                      </Badge>
                    </div>
                    <p className="text-xs text-emerald-800 font-medium">
                      {intake.assignedDoctor.specialty} • {intake.assignedDoctor.department}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-900 bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200">
                  {intake.assignedDoctor.fee}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="flex items-start gap-2 p-2 rounded-xl bg-white/80 border border-emerald-100">
                  <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-slate-400">
                      Degree / Qualification
                    </span>
                    <span className="font-semibold text-slate-800">
                      {intake.assignedDoctor.degree}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-2 rounded-xl bg-white/80 border border-emerald-100">
                  <Banknote className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-slate-400">
                      Consultation Fee
                    </span>
                    <span className="font-bold text-emerald-700">
                      {intake.assignedDoctor.fee}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-2 rounded-xl bg-white/80 border border-emerald-100">
                  <Building2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-slate-400">
                      Hospital Location
                    </span>
                    <span className="font-semibold text-slate-800">
                      {intake.assignedDoctor.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-2 rounded-xl bg-white/80 border border-emerald-100">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-slate-400">
                      Distance
                    </span>
                    <span className="font-semibold text-emerald-700">
                      {intake.assignedDoctor.distance}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Severity Rating */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span className="font-bold text-amber-900">Severity Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-amber-900">{intake.severityRating}/10</span>
              <span className="text-xs text-amber-700 font-medium px-2 py-0.5 rounded-full bg-amber-100 border border-amber-200">
                {intake.severityRating >= 7 ? "High - Urgent" : intake.severityRating >= 4 ? "Moderate" : "Low"}
              </span>
            </div>
          </div>

          {/* Symptoms Details */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HeartPulse className="w-5 h-5 text-rose-600 shrink-0" />
              <span className="font-bold text-rose-900">Symptom Details</span>
            </div>
            <p className="p-3 bg-rose-50/50 border border-rose-100 rounded-xl text-slate-800 text-sm">
              {intake.symptomDetails || intake.primaryConcern}
            </p>
          </div>

          {/* Medical History & Allergies */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <ShieldAlert className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold text-emerald-900 text-xs">Chronic Conditions</span>
              </div>
              <p className="text-xs text-emerald-800">
                {intake.chronicConditions && intake.chronicConditions.length > 0
                  ? intake.chronicConditions.join(", ")
                  : "None reported"}
              </p>
            </div>
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span className="font-bold text-rose-900 text-xs">Known Allergies</span>
              </div>
              <p className="text-xs text-rose-800">
                {intake.knownAllergies || "None known"}
              </p>
            </div>
          </div>

          {/* Medications */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Pill className="w-5 h-5 text-indigo-600 shrink-0" />
              <span className="font-bold text-indigo-900">Current Medications</span>
            </div>
            <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-xl text-xs text-indigo-950">
              {intake.currentMedications || "None reported"}
            </div>
          </div>

          {/* Lifestyle */}
          <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-purple-600 shrink-0" />
              <span className="font-bold text-purple-900">Lifestyle Risk Indicators</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="text-purple-700">Smoking:</span>
                <span className="font-medium text-purple-900 ml-1">{intake.lifestyle?.smoking ? "Yes" : "No"}</span>
              </div>
              <div>
                <span className="text-purple-700">Alcohol:</span>
                <span className="font-medium text-purple-900 ml-1">{intake.lifestyle?.alcohol ? "Yes" : "No"}</span>
              </div>
              <div>
                <span className="text-purple-700">Sedentary:</span>
                <span className="font-medium text-purple-900 ml-1">{intake.lifestyle?.sedentary ? "Yes" : "No"}</span>
              </div>
            </div>
          </div>

          {/* Consent & Timestamps */}
          <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>DPDP Act 2023 Consent: <span className="font-bold text-emerald-700">Granted</span></span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Submitted: <span className="font-mono text-slate-700">{intake.submittedAt ? new Date(intake.submittedAt).toLocaleString() : "N/A"}</span></span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Assessment ID: <span className="font-mono text-slate-700">{intake.intakeId}</span></span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldAlert className="w-3.5 h-3.5 text-emerald-600" />
            <span>Encrypted & ABDM Linked</span>
          </div>
          <Button variant="primary" size="sm" onClick={onClose} className="min-w-[44px] min-h-[44px]">
            Acknowledge & Close
          </Button>
        </div>
      </div>
    </div>
  );
}
