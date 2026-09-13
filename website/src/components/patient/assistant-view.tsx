"use client";

import * as React from "react";
import { FileText } from "lucide-react";
import { getStoredPatientDocuments } from "@/data/mock";
import { PatientDocument } from "@/types/healthcare";
import { JivyyaAssistant } from "@/components/patient/documents/JivyyaAssistant";

export function AssistantView() {
  const [documents, setDocuments] = React.useState<PatientDocument[]>([]);
  React.useEffect(() => setDocuments(getStoredPatientDocuments()), []);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="jivya-intelligence-heading flex items-start gap-4 rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/70 dark:bg-[#111a17]/80 backdrop-blur-xl p-6 shadow-sm">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#14a99d]/30 bg-[#14a99d]/10 dark:bg-[#17221f] text-[#14a99d] dark:text-[#38c9ba]">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-[.18em] text-[#14a99d] dark:text-[#38c9ba] uppercase">
            JIVYYA INTELLIGENCE
          </p>
          <h1 className="mt-1 text-xl font-bold text-slate-900 dark:text-[#ecf3f0]">
            Your record, in context.
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-[#a0b0ab]">
            Ask about your records, prepare for a visit, or record information for your clinical intake.
          </p>
        </div>
      </div>
      <JivyyaAssistant fullPage availableDocuments={documents} />
    </div>
  );
}
