"use client";

import * as React from "react";
import { Smartphone, Activity, Stethoscope, Pill, CheckCircle2, ArrowRight } from "lucide-react";

export function PatientJourneyTimeline() {
  const [activeStep, setActiveStep] = React.useState(0);

  const steps = [
    {
      num: "01",
      title: "Pre-Consult Intake & Check-In",
      subtitle: "15-Point health assessment & contactless arrival",
      description: "Patient completes a 2-minute clinical intake covering symptoms, medications, and allergies, receiving an OPD arrival pass with their live token.",
      icon: <Smartphone className="w-5 h-5 text-emerald-600" />,
      badge: "Step 01 • Patient Portal",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      num: "02",
      title: "Smart Triage & Live Queue",
      subtitle: "Vitals recorded and wait times forecasted",
      description: "Nursing staff records blood pressure, pulse, and SpO2. The patient is added to the doctor's live queue with automated wait time estimation.",
      icon: <Activity className="w-5 h-5 text-teal-600" />,
      badge: "Step 02 • Triage Station",
      badgeColor: "bg-teal-50 text-teal-700 border-teal-200",
    },
    {
      num: "03",
      title: "Physician Consultation",
      subtitle: "ICD-10 clinical notes and diagnostics",
      description: "The clinician reviews longitudinal EHR history, documents clinical assessments, and constructs structured electronic prescriptions.",
      icon: <Stethoscope className="w-5 h-5 text-blue-600" />,
      badge: "Step 03 • Doctor Desk",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      num: "04",
      title: "Immediate Digital Rx & Follow-Up",
      subtitle: "Prescriptions & lab reports synced",
      description: "Prescriptions, medication dosage schedules, and diagnostic lab orders appear in real-time on the patient's mobile app for ongoing care.",
      icon: <Pill className="w-5 h-5 text-indigo-600" />,
      badge: "Step 04 • Continuous Care",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Step Indicators Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {steps.map((step, idx) => (
          <button
            key={idx}
            onClick={() => setActiveStep(idx)}
            className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
              activeStep === idx
                ? "bg-white dark:bg-slate-800 border-brand-500 dark:border-brand-400 shadow-card ring-2 ring-brand-100 dark:ring-brand-900/40"
                : "bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-mono font-extrabold ${activeStep === idx ? "text-brand-600 dark:text-brand-400" : "text-slate-400 dark:text-slate-500"}`}>
                {step.num}
              </span>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeStep === idx ? "bg-brand-50 dark:bg-brand-950/50" : "bg-white dark:bg-slate-800"}`}>
                {step.icon}
              </div>
            </div>
            <p className={`text-xs font-bold truncate ${activeStep === idx ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`}>
              {step.title}
            </p>
          </button>
        ))}
      </div>

      {/* Active Step Detailed Card */}
      <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${steps[activeStep].badgeColor} w-fit`}>
            {steps[activeStep].badge}
          </span>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 dark:text-slate-500">
            <span>Step {activeStep + 1} of 4</span>
            <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-600 rounded-full transition-all duration-300"
                style={{ width: `${((activeStep + 1) / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {steps[activeStep].title}
        </h3>
        <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mt-1">
          {steps[activeStep].subtitle}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed max-w-3xl">
          {steps[activeStep].description}
        </p>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            disabled={activeStep === 0}
            onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
          >
            &larr; Previous Stage
          </button>
          <button
            disabled={activeStep === steps.length - 1}
            onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
            className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 disabled:opacity-30 disabled:cursor-not-allowed transition flex items-center gap-1 cursor-pointer"
          >
            <span>Next Stage</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
