import * as React from "react";
import { ArrowRight, Smartphone, Stethoscope, CheckCircle2 } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "Mobile Check-In",
      description: "Patient arrives at the facility and performs a digital check-in via mobile or kiosk, generating an automated token.",
      icon: <Smartphone className="w-5 h-5 text-brand-600" />,
    },
    {
      step: "02",
      title: "Smart Queueing & Triage",
      description: "Nursing staff records vitals. The patient is added to the doctor's live queue with estimated wait time tracking.",
      icon: <CheckCircle2 className="w-5 h-5 text-clinical-700" />,
    },
    {
      step: "03",
      title: "Clinical Consultation",
      description: "The clinician conducts the consultation, reviews past records, assigns ICD-10 diagnoses, and submits structured prescriptions.",
      icon: <Stethoscope className="w-5 h-5 text-blue-600" />,
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
            Streamlined Clinical Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            How JIVYYA Powers The Patient Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="p-8 bg-slate-50 rounded-2xl border border-slate-200 relative group hover:bg-white hover:shadow-card transition"
            >
              <span className="text-3xl font-extrabold text-slate-300 group-hover:text-brand-600 transition font-mono">
                {item.step}
              </span>
              <div className="w-10 h-10 rounded-xl bg-white shadow-subtle border border-slate-200 flex items-center justify-center my-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
