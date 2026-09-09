"use client";

import * as React from "react";
import { Brain, HelpCircle } from "lucide-react";
import { DOCUMENT_TYPE_LABELS, DocumentType } from "@/types/healthcare";

interface DocumentTypeSelectorProps {
  selectedType?: DocumentType;
  onChange: (type: DocumentType | "") => void;
  disabled?: boolean;
  className?: string;
}

const typeOptions: { value: DocumentType; label: string }[] = [
  { value: "prescription", label: "Prescription" },
  { value: "lab_report", label: "Lab Report" },
  { value: "diagnostic_report", label: "Diagnostic Report" },
  { value: "discharge_summary", label: "Discharge Summary" },
  { value: "medical_certificate", label: "Medical Certificate" },
  { value: "other", label: "Other" },
];

export function DocumentTypeSelector({
  selectedType,
  onChange,
  disabled = false,
  className = "",
}: DocumentTypeSelectorProps) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-text-secondary mb-1.5">
        Document Type (optional)
      </label>
      <div className="relative">
        <select
          value={selectedType || ""}
          onChange={(e) => onChange(e.target.value as DocumentType | "")}
          disabled={disabled}
          className="w-full px-4 py-3 pr-10 bg-bg-secondary border border-border-primary rounded-xl text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500 appearance-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          aria-label="Select document type"
        >
          <option value="">
            <Brain className="w-4 h-4 inline mr-1" /> Let JIVYYA identify it
          </option>
          {typeOptions.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <HelpCircle className="w-4 h-4 text-text-muted" />
        </div>
      </div>
      <p className="text-[11px] text-text-muted mt-1.5">
        This helps JIVYYA organize your document. You can change it later.
      </p>
    </div>
  );
}