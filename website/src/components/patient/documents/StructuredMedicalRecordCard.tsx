"use client";

import * as React from "react";
import {
  FileText,
  CheckCircle2,
  User,
  Stethoscope,
  Pill,
  ListChecks,
  AlertCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Activity,
  Calendar,
} from "lucide-react";
import { StructuredMedicalInfo, ExtractedMedicalParameter } from "@/types/healthcare";
import { Badge } from "@/components/ui/badge";

interface StructuredMedicalRecordCardProps {
  data: StructuredMedicalInfo;
  parameters?: ExtractedMedicalParameter[];
  documentName?: string;
  documentDate?: string;
  isSimulated?: boolean;
  className?: string;
}

export function StructuredMedicalRecordCard({
  data,
  parameters = [],
  documentName,
  documentDate,
  isSimulated = false,
  className = "",
}: StructuredMedicalRecordCardProps) {
  const [showRawText, setShowRawText] = React.useState(false);

  const patient = data.patient || {};
  const medications = data.medications || [];
  const instructions = data.instructions || [];

  const hasPatient = Boolean(patient.name || patient.patientId || patient.age || patient.gender);
  const hasClinicalContent = Boolean(
    hasPatient ||
    data.doctor ||
    data.diagnosis ||
    medications.length > 0 ||
    parameters.length > 0 ||
    data.rawText?.trim()
  );

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Top Status Header Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50/50 to-white dark:from-emerald-950/40 dark:via-bg-secondary dark:to-bg-secondary border border-emerald-200 dark:border-emerald-800/60 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Medical Document
                </h3>
                {isSimulated ? (
                  <Badge variant="warning" className="text-[10px] uppercase font-bold tracking-wider">
                    Demo Mode
                  </Badge>
                ) : (
                  <Badge variant="success" className="text-[10px] uppercase font-bold tracking-wider">
                    AI Structurer
                  </Badge>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {documentName || "Medical Record"} {documentDate ? `• ${documentDate}` : ""}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-900/50 border border-emerald-300 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold self-start sm:self-center">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Document processed</span>
          </div>
        </div>
      </div>

      {!hasClinicalContent ? (
        <div className="bg-white dark:bg-bg-secondary border border-slate-200 dark:border-border-primary rounded-2xl p-6 shadow-card text-center space-y-2">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Document Archived Successfully
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            This file has been securely encrypted and stored in your health locker. No clinical prescription or diagnostic test values were detected in this image.
          </p>
        </div>
      ) : (
        /* Main Clinical Card */
        <div className="bg-white dark:bg-bg-secondary border border-slate-200 dark:border-border-primary rounded-2xl p-6 shadow-card space-y-6">
          {data.rawText && !hasPatient && !data.doctor && !data.diagnosis && medications.length === 0 && parameters.length === 0 && (
            <div>
              <div className="flex items-center gap-2 pb-2.5 border-b border-slate-200 dark:border-border-primary">
                <FileText className="w-4 h-4 text-emerald-600" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Extracted Text
                </h4>
              </div>
              <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-bg-tertiary dark:text-slate-300">
                {data.rawText}
              </pre>
            </div>
          )}

          {/* Section: Patient Information */}
          {hasPatient && (
            <div>
              <div className="flex items-center gap-2 pb-2.5 border-b border-slate-200 dark:border-border-primary">
                <User className="w-4 h-4 text-emerald-600" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Patient Information
                </h4>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3.5">
            <div className="bg-slate-50 dark:bg-bg-tertiary/60 p-3 rounded-xl border border-slate-100 dark:border-border-primary/50">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                Name
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                {patient.name || "—"}
              </span>
            </div>

            <div className="bg-slate-50 dark:bg-bg-tertiary/60 p-3 rounded-xl border border-slate-100 dark:border-border-primary/50">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                Patient ID
              </span>
              <span className="text-sm font-mono font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 block">
                {patient.patientId || "—"}
              </span>
            </div>

            <div className="bg-slate-50 dark:bg-bg-tertiary/60 p-3 rounded-xl border border-slate-100 dark:border-border-primary/50">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                Age
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                {patient.age || "—"}
              </span>
            </div>

            <div className="bg-slate-50 dark:bg-bg-tertiary/60 p-3 rounded-xl border border-slate-100 dark:border-border-primary/50">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                Gender
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                {patient.gender || "—"}
              </span>
            </div>
          </div>
        </div>
      )}

        {/* Section: Doctor */}
        {data.doctor && (
          <div>
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-border-primary">
              <Stethoscope className="w-4 h-4 text-emerald-600" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Doctor
              </h4>
            </div>
            <div className="pt-3">
              <p className="text-base font-extrabold text-slate-900 dark:text-white">
                {data.doctor}
              </p>
            </div>
          </div>
        )}

        {/* Section: Diagnosis */}
        {data.diagnosis && (
          <div>
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-border-primary">
              <Activity className="w-4 h-4 text-emerald-600" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Diagnosis
              </h4>
            </div>
            <div className="pt-3">
              <div className="p-3.5 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 rounded-xl">
                <p className="text-sm font-bold text-emerald-950 dark:text-emerald-200 leading-relaxed">
                  {data.diagnosis}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Section: Medications Table */}
        {medications.length > 0 && (
          <div>
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-border-primary">
              <div className="flex items-center gap-2">
                <Pill className="w-4 h-4 text-emerald-600" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Medications
                </h4>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                {medications.length} prescribed
              </span>
            </div>

            <div className="pt-3 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-border-primary text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                    <th className="pb-2.5 font-semibold">Medicine</th>
                    <th className="pb-2.5 font-semibold text-center sm:text-left">Dose</th>
                    <th className="pb-2.5 font-semibold text-center sm:text-left">Frequency</th>
                    <th className="pb-2.5 font-semibold text-right sm:text-left">Duration / Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-border-primary/50">
                  {medications.map((med, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-bg-tertiary/40 transition-colors">
                      <td className="py-3 pr-3 font-bold text-slate-900 dark:text-white">
                        {med.medicine}
                      </td>
                      <td className="py-3 px-2 font-mono text-emerald-700 dark:text-emerald-400 font-semibold text-center sm:text-left">
                        {med.dose || "—"}
                      </td>
                      <td className="py-3 px-2 text-center sm:text-left">
                        <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-bg-tertiary text-slate-800 dark:text-slate-200 font-bold text-[11px]">
                          {med.frequency || "—"}
                        </span>
                      </td>
                      <td className="py-3 pl-2 text-slate-500 dark:text-slate-400 text-right sm:text-left">
                        {med.duration ? `${med.duration}` : ""}{" "}
                        {med.instructions ? `(${med.instructions})` : med.duration ? "" : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Section: Lab Parameters Table (if applicable) */}
        {parameters && parameters.length > 0 && (
          <div>
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-border-primary">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Investigation &amp; Lab Values
                </h4>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                {parameters.length} parameters
              </span>
            </div>

            <div className="pt-3 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-border-primary text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                    <th className="pb-2.5 font-semibold">Test Parameter</th>
                    <th className="pb-2.5 font-semibold text-right">Result</th>
                    <th className="pb-2.5 font-semibold text-right">Unit</th>
                    <th className="pb-2.5 font-semibold text-right">Reference Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-border-primary/50">
                  {parameters.map((param, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-bg-tertiary/40">
                      <td className="py-2.5 pr-2 font-medium text-slate-900 dark:text-white">
                        {param.name}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono font-bold text-slate-900 dark:text-white">
                        {param.value}
                      </td>
                      <td className="py-2.5 px-2 text-right text-slate-400 font-mono">
                        {param.unit || "—"}
                      </td>
                      <td className="py-2.5 pl-2 text-right text-slate-500">
                        {param.referenceRange || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Section: Instructions */}
        {instructions.length > 0 && (
          <div>
            <div className="flex items-center gap-2 pb-2.5 border-b border-slate-200 dark:border-border-primary">
              <ListChecks className="w-4 h-4 text-emerald-600" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Instructions
              </h4>
            </div>

            <div className="pt-3.5 space-y-2">
              {instructions.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Collapsible Raw Text (Audit/Debugging) */}
        {data.rawText && (
          <div className="pt-2 border-t border-slate-100 dark:border-border-primary/40">
            <button
              onClick={() => setShowRawText(!showRawText)}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-semibold"
            >
              {showRawText ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              <span>{showRawText ? "Hide Raw OCR Output" : "View Raw OCR Output"}</span>
            </button>
            {showRawText && (
              <pre className="mt-2.5 p-3 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono whitespace-pre-wrap overflow-x-auto max-h-48">
                {data.rawText}
              </pre>
            )}
          </div>
        )}
      </div>
    )}

      {/* Safety Notice */}
      <div className="p-3.5 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/50 rounded-xl flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="font-semibold">Clinical Note:</strong> Medical details extracted via PaddleOCR and Structured AI. Always verify dosage with the original physical prescription or your attending physician.
        </p>
      </div>
    </div>
  );
}
