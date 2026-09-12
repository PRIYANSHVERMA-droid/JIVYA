"use client";

import * as React from "react";
import { FileText } from "lucide-react";
import { getStoredPatientDocuments } from "@/data/mock";
import { PatientDocument } from "@/types/healthcare";
import { JivyyaAssistant } from "@/components/patient/documents/JivyyaAssistant";

export function AssistantView() {
  const [documents, setDocuments] = React.useState<PatientDocument[]>([]);
  React.useEffect(() => setDocuments(getStoredPatientDocuments()), []);

  return <div className="mx-auto max-w-5xl space-y-5">
    <div className="jivya-intelligence-heading flex items-start gap-4 p-6">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-brand-300 bg-brand-50 text-brand-600"><FileText className="h-5 w-5" /></div>
      <div><p className="text-[10px] font-bold tracking-[.18em] text-brand-600">JIVYYA INTELLIGENCE</p><h1 className="mt-1 text-xl font-bold text-text-primary">Your record, in context.</h1><p className="mt-1 text-sm text-text-secondary">Ask about your records, prepare for a visit, or record information for your clinical intake.</p></div>
    </div>
    <JivyyaAssistant fullPage availableDocuments={documents} />
  </div>;
}
