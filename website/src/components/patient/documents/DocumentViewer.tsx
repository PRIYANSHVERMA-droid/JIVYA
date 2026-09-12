"use client";

import * as React from "react";
import { FileText, Image, Download, ChevronLeft, Trash2, Edit2, Calendar, Clock, Eye, AlertCircle, CheckCircle2, Loader2, XCircle, ScanLine, Brain, ShieldCheck, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PatientDocument, DocumentProcessingStatus, ExtractedMedicalData, DOCUMENT_STATUS_LABELS } from "@/types/healthcare";
import { formatFileSize } from "@/services/documentService";
import { EmptyState } from "@/components/ui/empty-state";
import { StructuredMedicalRecordCard } from "./StructuredMedicalRecordCard";

const getStatusBadgeVariant = (status: DocumentProcessingStatus) => {
  switch (status) {
    case "uploading": return "info";
    case "processing": return "warning";
    case "ready_for_review": return "info";
    case "processed": return "success";
    case "needs_review": return "warning";
    case "failed": return "error";
    default: return "default";
  }
};

const getStatusIcon = (status: DocumentProcessingStatus) => {
  switch (status) {
    case "uploading": return <Loader2 className="w-3.5 h-3.5 animate-spin" />;
    case "processing": return <ScanLine className="w-3.5 h-3.5" />;
    case "ready_for_review": return <Brain className="w-3.5 h-3.5" />;
    case "processed": return <CheckCircle2 className="w-3.5 h-3.5" />;
    case "needs_review": return <AlertCircle className="w-3.5 h-3.5" />;
    case "failed": return <XCircle className="w-3.5 h-3.5" />;
    default: return <FileText className="w-3.5 h-3.5" />;
  }
};

interface DocumentViewerProps {
  document: PatientDocument | null;
  onBack: () => void;
  onDownload?: () => void;
  onRename?: () => void;
  onDelete?: () => void;
  onReprocess?: () => void;
  className?: string;
}

export function DocumentViewer({
  document,
  onBack,
  onDownload,
  onRename,
  onDelete,
  onReprocess,
  className = "",
}: DocumentViewerProps) {
  if (!document) {
    return (
      <div className={className}>
        <div className="p-12 text-center">
          <EmptyState
            icon={FileText}
            title="Document not found"
            description="This document may have been deleted or moved."
            actionLabel="Back to Library"
            onAction={onBack}
          />
        </div>
      </div>
    );
  }

  const isImage = document.kind === "image";
  const isPdf = document.kind === "pdf";

  return (
    <div className={className}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" size="sm" onClick={onBack} leftIcon={<ChevronLeft className="w-4 h-4" />}>
          Back to Library
        </Button>
        <div className="flex items-center gap-2">
          {onDownload && (
            <Button variant="outline" size="sm" onClick={onDownload} leftIcon={<Download className="w-4 h-4" />}>
              Download
            </Button>
          )}
          {onRename && (
            <Button variant="outline" size="sm" onClick={onRename} leftIcon={<Edit2 className="w-4 h-4" />}>
              Rename
            </Button>
          )}
          {onDelete && (
            <Button variant="outline" size="sm" onClick={onDelete} leftIcon={<Trash2 className="w-4 h-4" />} className="text-rose-600 hover:bg-rose-50 border-rose-200">
              Delete
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Preview Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Document Preview */}
          <div className="bg-bg-secondary border border-border-primary rounded-2xl overflow-hidden">
            <div className="aspect-video bg-bg-tertiary flex items-center justify-center relative">
              {isImage && document.storageUrl && (
                <img
                  src={document.storageUrl}
                  alt={`Preview of ${document.name}`}
                  className="max-w-full max-h-[600px] object-contain"
                />
              )}
              {isPdf && (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <FileText className="w-24 h-24 text-text-muted mb-4" />
                  <p className="text-lg font-medium text-text-primary">{document.name}</p>
                  <p className="text-sm text-text-muted mt-1">PDF Document • {formatFileSize(document.sizeBytes)} • {document.pageCount || "?"} pages</p>
                  <div className="mt-6 flex gap-3">
                    {document.storageUrl && (
                      <Button
                        variant="primary"
                        size="md"
                        leftIcon={<Eye className="w-4 h-4" />}
                        onClick={() => window.open(document.storageUrl!, "_blank")}
                      >
                        Open PDF
                      </Button>
                    )}
                    {(onDownload || document.storageUrl) && (
                      <Button
                        variant="outline"
                        size="md"
                        onClick={onDownload || (() => {
                          const a = window.document.createElement("a");
                          a.href = document.storageUrl!;
                          a.download = document.name;
                          window.document.body.appendChild(a);
                          a.click();
                          window.document.body.removeChild(a);
                        })}
                        leftIcon={<Download className="w-4 h-4" />}
                      >
                        Download
                      </Button>
                    )}
                  </div>
                </div>
              )}
              {!document.storageUrl && (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <FileText className="w-16 h-16 text-text-muted mb-4" />
                  <p className="text-lg font-medium text-text-primary">Preview not available</p>
                  <p className="text-sm text-text-muted mt-1">The document file is not accessible for preview.</p>
                </div>
              )}
            </div>
          </div>

          {/* Extracted Information */}
          {document.extractedData && (
            <div className="space-y-4">
              {document.extractedData.structuredMedicalInfo ? (
                <StructuredMedicalRecordCard
                  data={document.extractedData.structuredMedicalInfo}
                  parameters={document.extractedData.parameters}
                  documentName={document.name}
                  documentDate={document.documentDate}
                />
              ) : (
                <>
                  <div className="p-4 bg-brand-50 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800 rounded-xl">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-brand-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-brand-800 dark:text-brand-200">Extracted Information</h3>
                        <p className="text-sm text-brand-700 dark:text-brand-300 mt-0.5">
                          JIVYYA has extracted the following information from your document. Please review for accuracy.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-bg-secondary border border-border-primary rounded-xl overflow-hidden">
                    <div className="p-4 border-b border-border-primary bg-bg-tertiary/50">
                      <h4 className="font-semibold text-text-primary">{document.extractedData.documentTitle}</h4>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-text-muted">
                        {document.documentDate && (
                          <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Document date: {document.documentDate}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Extracted: {new Date(document.extractedData.extractedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-4">
                  {document.extractedData.summary && (
                    <div>
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">Summary</h5>
                      <p className="text-sm text-text-secondary leading-relaxed bg-bg-tertiary/50 p-3 rounded-lg border border-border-primary">
                        {document.extractedData.summary}
                      </p>
                    </div>
                  )}

                  {document.extractedData.parameters.length > 0 && (
                    <div>
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">Extracted Values</h5>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-border-primary">
                              <th className="text-left p-2 font-medium text-text-secondary">Parameter</th>
                              <th className="text-right p-2 font-medium text-text-secondary">Value</th>
                              <th className="text-right p-2 font-medium text-text-secondary">Unit</th>
                              <th className="text-right p-2 font-medium text-text-secondary">Reference Range</th>
                              <th className="text-center p-2 font-medium text-text-secondary">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {document.extractedData.parameters.map((param, index) => (
                              <tr key={index} className="border-b border-border-primary/50">
                                <td className="p-2 text-text-primary">{param.name}</td>
                                <td className="p-2 text-right font-mono font-medium text-text-primary">{param.value}</td>
                                <td className="p-2 text-right text-text-muted">{param.unit || "-"}</td>
                                <td className="p-2 text-right text-text-muted">{param.referenceRange || "-"}</td>
                                <td className="p-2 text-center">
                                  {param.isAbnormal !== undefined && (
                                    <Badge variant={param.isAbnormal ? "error" : "success"}>
                                      {param.isAbnormal ? "Abnormal" : "Normal"}
                                    </Badge>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-border-primary">
                    <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-amber-800 dark:text-amber-200">Important Medical Safety Notice</p>
                        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1 leading-relaxed">
                          JIVYYA extracted this information from your document. Please review it for accuracy.
                        </p>
                        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1 leading-relaxed">
                          Your doctor can review these records during your consultation.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="flex items-start gap-3 p-3 bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 rounded-lg">
                      <Info className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-sky-800 dark:text-sky-200">Source Information</p>
                        <ul className="text-sm text-sky-700 dark:text-sky-300 mt-1 space-y-1 list-disc list-inside">
                          <li>Data extracted using OCR (Optical Character Recognition)</li>
                          <li>Medical values identified and structured automatically</li>
                          <li>No AI diagnosis or medical interpretation performed</li>
                          <li>All extracted information should be verified with your healthcare provider</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

          {(!document.extractedData || document.status === "ready_for_review") && document.status !== "processed" && (
            <div className="p-6 bg-bg-secondary border border-border-primary rounded-xl text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-xl bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center">
                {document.status === "uploading" && <Loader2 className="w-7 h-7 text-brand-600 animate-spin" />}
                {document.status === "processing" && <ScanLine className="w-7 h-7 text-amber-600" />}
                {document.status === "ready_for_review" && <Brain className="w-7 h-7 text-brand-600" />}
                {document.status === "failed" && <XCircle className="w-7 h-7 text-rose-600" />}
              </div>
              <h3 className="font-semibold text-text-primary mb-1">
                {document.status === "uploading" && "Uploading document..."}
                {document.status === "processing" && "Processing document..."}
                {document.status === "ready_for_review" && "Ready for review"}
                {document.status === "failed" && "Processing failed"}
              </h3>
              <p className="text-sm text-text-muted">
                {document.status === "uploading" && "Please wait while we securely transfer your file"}
                {document.status === "processing" && "Extracting medical information from your document"}
                {document.status === "ready_for_review" && "Click to view extracted information"}
                {document.status === "failed" && document.errorMessage || "Something went wrong. You can try reprocessing."}
              </p>
              {(document.status === "failed" || document.status === "ready_for_review") && onReprocess && (
                <Button variant="primary" size="md" onClick={onReprocess} className="mt-4" leftIcon={<Loader2 className="w-4 h-4" />}>
                  {document.status === "ready_for_review" ? "Run OCR extraction" : "Reprocess"}
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Sidebar - Document Info */}
        <div className="space-y-6">
          <div className="bg-bg-secondary border border-border-primary rounded-2xl p-5 sticky top-24">
            <h3 className="font-semibold text-text-primary mb-4">Document Details</h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Name</label>
                <p className="text-sm text-text-primary mt-1 truncate">{document.name}</p>
              </div>

              <div>
                <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Type</label>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-xs">
                    {document.kind.toUpperCase()}
                  </Badge>
                  {document.documentType && (
                    <Badge variant="secondary" className="text-xs capitalize">
                      {document.documentType.replace("_", " ")}
                    </Badge>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Size</label>
                <p className="text-sm text-text-primary mt-1">{formatFileSize(document.sizeBytes)}</p>
              </div>

              {document.pageCount && document.pageCount > 1 && (
                <div>
                  <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Pages</label>
                  <p className="text-sm text-text-primary mt-1">{document.pageCount} pages</p>
                </div>
              )}

              <div>
                <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Uploaded</label>
                <p className="text-sm text-text-primary mt-1">{new Date(document.uploadedAt).toLocaleString()}</p>
              </div>

              {document.documentDate && (
                <div>
                  <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Document Date</label>
                  <p className="text-sm text-text-primary mt-1">{document.documentDate}</p>
                </div>
              )}

              <div>
                <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Status</label>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={getStatusBadgeVariant(document.status)} className="gap-1.5">
                    {getStatusIcon(document.status)}
                    {DOCUMENT_STATUS_LABELS[document.status]}
                  </Badge>
                </div>
              </div>

              {document.hospitalId && (
                <div>
                  <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Hospital</label>
                  <p className="text-sm text-text-primary mt-1">{document.hospitalId}</p>
                </div>
              )}

              {document.errorMessage && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-rose-800 dark:text-rose-200">
                    <AlertCircle className="w-4 h-4" />
                    <span>{document.errorMessage}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 pt-5 border-t border-border-primary">
              <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Privacy & Security</h4>
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Your medical documents are protected and only shared with authorized healthcare providers according to your consent.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}