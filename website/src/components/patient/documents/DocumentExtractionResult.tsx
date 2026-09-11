"use client";

import * as React from "react";
import { FileText, AlertCircle, CheckCircle2, Stethoscope, Calendar, ShieldCheck, Info } from "lucide-react";
import { ExtractedMedicalData } from "@/types/healthcare";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatFileSize } from "@/services/documentService";
import { StructuredMedicalRecordCard } from "./StructuredMedicalRecordCard";

interface DocumentExtractionResultProps {
  data: ExtractedMedicalData;
  documentName: string;
  documentKind: "image" | "pdf";
  documentSize: number;
  documentDate?: string;
  onClose?: () => void;
  onViewFull?: () => void;
  className?: string;
}

export function DocumentExtractionResult({
  data,
  documentName,
  documentKind,
  documentSize,
  documentDate,
  onClose,
  onViewFull,
  className = "",
}: DocumentExtractionResultProps) {
  if (data.structuredMedicalInfo) {
    return (
      <div className={`space-y-4 ${className}`}>
        <StructuredMedicalRecordCard
          data={data.structuredMedicalInfo}
          parameters={data.parameters}
          documentName={documentName}
          documentDate={documentDate}
        />
        <div className="flex items-center gap-3 pt-2">
          {onClose && (
            <Button variant="outline" size="sm" onClick={onClose} className="flex-1">
              Close
            </Button>
          )}
          {onViewFull && (
            <Button variant="primary" size="sm" onClick={onViewFull} leftIcon={<FileText className="w-4 h-4" />} className="flex-1">
              View Full Document
            </Button>
          )}
        </div>
      </div>
    );
  }
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="p-4 bg-brand-50 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800 rounded-xl">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-brand-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-brand-800 dark:text-brand-200">
                Document Processed
              </h3>
              <Badge variant="info">
                Extracted
              </Badge>
            </div>
            <p className="text-sm text-brand-700 dark:text-brand-300">
              JIVYYA has extracted information from <strong>{documentName}</strong>. Please review the details below.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-bg-secondary border border-border-primary rounded-xl">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h4 className="text-base font-semibold text-text-primary">{data.documentTitle}</h4>
              <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  <FileText className="w-3 h-3" />
                  {documentKind.toUpperCase()} • {formatFileSize(documentSize)}
                </span>
                {documentDate && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Document date: {documentDate}
                  </span>
                )}
              </div>
            </div>
            {onViewFull && (
              <Button variant="ghost" size="sm" onClick={onViewFull} leftIcon={<FileText className="w-3.5 h-3.5" />}>
                View Full Document
              </Button>
            )}
          </div>

          <p className="text-sm text-text-secondary leading-relaxed bg-bg-tertiary/50 p-3 rounded-lg border border-border-primary">
            <span className="font-medium text-text-primary">Summary: </span>
            {data.summary}
          </p>

          {data.parameters.length > 0 && (
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                Extracted Values
              </h5>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border-primary">
                      <th className="text-left p-2 font-medium text-text-secondary">Parameter</th>
                      <th className="text-right p-2 font-medium text-text-secondary">Value</th>
                      <th className="text-right p-2 font-medium text-text-secondary">Unit</th>
                      <th className="text-right p-2 font-medium text-text-secondary">Reference Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.parameters.map((param, index) => (
                      <tr key={index} className="border-b border-border-primary/50">
                        <td className="p-2 text-text-primary">{param.name}</td>
                        <td className="p-2 text-right font-mono font-medium text-text-primary">{param.value}</td>
                        <td className="p-2 text-right text-text-muted">{param.unit || "-"}</td>
                        <td className="p-2 text-right text-text-muted">{param.referenceRange || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {data.parameters.length === 0 && (
            <p className="text-sm text-text-muted text-center py-4">
              No structured data extracted from this document.
            </p>
          )}
        </div>

        <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-4 h-4 text-amber-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-amber-800 dark:text-amber-200 mb-1">
                Important Medical Safety Notice
              </p>
              <p className="text-sm text-amber-700 dark:text-amber-300 leading-relaxed">
                JIVYYA extracted this information from your document. Please review it for accuracy.
              </p>
              <p className="text-sm text-amber-700 dark:text-amber-300 leading-relaxed mt-1">
                Your doctor can review these records during your consultation.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 rounded-xl">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-900/50 flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4 text-sky-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-sky-800 dark:text-sky-200 mb-1">
                How this works
              </p>
              <ul className="text-sm text-sky-700 dark:text-sky-300 space-y-1 list-disc list-inside">
                <li>Text and data are extracted using OCR (Optical Character Recognition)</li>
                <li>Medical values are identified and structured</li>
                <li>No AI diagnosis or medical interpretation is performed</li>
                <li>All extracted information should be verified with your healthcare provider</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          {onClose && (
            <Button variant="outline" size="sm" onClick={onClose} className="flex-1">
              Close
            </Button>
          )}
          {onViewFull && (
            <Button variant="primary" size="sm" onClick={onViewFull} leftIcon={<FileText className="w-4 h-4" />} className="flex-1">
              View Full Document
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}