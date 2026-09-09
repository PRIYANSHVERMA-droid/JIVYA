"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { getStoredPatientDocuments } from "@/data/mock";
import { PatientDocument } from "@/types/healthcare";
import { JivyyaAssistant } from "@/components/patient/documents/JivyyaAssistant";

export function AssistantView() {
  const [documents, setDocuments] = React.useState<PatientDocument[]>([]);
  React.useEffect(() => setDocuments(getStoredPatientDocuments()), []);

  return <div className="mx-auto max-w-5xl space-y-5">
    <div className="flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/50 p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white"><Sparkles className="h-5 w-5" /></div>
      <div><h1 className="text-xl font-bold text-text-primary">Talk to JIVYYA</h1><p className="mt-1 text-sm text-text-secondary">Ask about your records, prepare for a visit, or record information for your clinical intake.</p></div>
    </div>
    <JivyyaAssistant fullPage availableDocuments={documents} />
  </div>;
}
