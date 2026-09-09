"use client";

import * as React from "react";
import { Loader2, CheckCircle2, AlertCircle, FileText, ScanLine, Brain } from "lucide-react";
import type { DocumentProcessingStatus } from "@/types/healthcare";

const PROCESSING_STEPS: { status: DocumentProcessingStatus; label: string; icon: React.ReactNode }[] = [
  { status: "uploading", label: "Uploading your records...", icon: <FileText className="w-4 h-4" /> },
  { status: "processing", label: "Reading your document...", icon: <ScanLine className="w-4 h-4" /> },
  { status: "processing", label: "Organizing medical information...", icon: <Brain className="w-4 h-4" /> },
  { status: "ready_for_review", label: "Document ready for review", icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" /> },
];

interface DocumentProcessingStatusProps {
  currentStatus: DocumentProcessingStatus;
  fileName?: string;
  progress?: number;
  showSteps?: boolean;
  onRetry?: () => void;
  className?: string;
}

export function DocumentProcessingStatus({
  currentStatus,
  fileName,
  progress = 0,
  showSteps = true,
  onRetry,
  className = "",
}: DocumentProcessingStatusProps) {
  const statusOrder: DocumentProcessingStatus[] = ["uploading", "processing", "ready_for_review", "processed", "needs_review", "failed"];
  const currentIndex = statusOrder.indexOf(currentStatus);

  const getStepStatus = (stepStatus: DocumentProcessingStatus) => {
    const stepIndex = statusOrder.indexOf(stepStatus);
    if (stepIndex < currentIndex) return "complete";
    if (stepIndex === currentIndex) return "current";
    return "pending";
  };

  const StatusIcon = ({ status }: { status: DocumentProcessingStatus }) => {
    switch (status) {
      case "uploading":
        return <FileText className="w-4 h-4 text-brand-600" />;
      case "processing":
        return <ScanLine className="w-4 h-4 text-amber-600" />;
      case "ready_for_review":
      case "processed":
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case "needs_review":
        return <AlertCircle className="w-4 h-4 text-amber-600" />;
      case "failed":
        return <AlertCircle className="w-4 h-4 text-rose-600" />;
      default:
        return <FileText className="w-4 h-4 text-text-muted" />;
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {fileName && (
        <div className="p-3 bg-bg-secondary border border-border-primary rounded-xl">
          <p className="text-xs text-text-muted">Processing</p>
          <p className="text-sm font-medium text-text-primary truncate">{fileName}</p>
        </div>
      )}

      <div className="p-4 bg-bg-secondary border border-border-primary rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center">
            {currentStatus === "uploading" || currentStatus === "processing" ? (
              <Loader2 className="w-5 h-5 text-brand-600 animate-spin" />
            ) : (
              <StatusIcon status={currentStatus} />
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-text-primary">
              {currentStatus === "uploading"
                ? `Uploading${progress > 0 ? ` ${Math.round(progress)}%` : ""}...`
                : currentStatus === "processing"
                ? `Reading document${progress > 0 ? ` ${Math.round(progress)}%` : ""}...`
                : currentStatus === "ready_for_review"
                ? "Document ready for review"
                : currentStatus === "processed"
                ? "Processing complete"
                : currentStatus === "needs_review"
                ? "Needs your review"
                : "Upload failed"}
            </p>
            <p className="text-xs text-text-muted mt-0.5">
              {currentStatus === "uploading"
                ? "Please wait while we securely transfer your file"
                : currentStatus === "processing"
                ? "Extracting medical information from your document"
                : currentStatus === "ready_for_review"
                ? "Review the extracted information below"
                : currentStatus === "processed"
                ? "Your document has been processed and organized"
                : currentStatus === "needs_review"
                ? "Some information needs verification"
                : "Something went wrong. You can try again."}
            </p>
          </div>
        </div>

        {(currentStatus === "uploading" || currentStatus === "processing") && progress > 0 && (
          <div className="mt-3">
            <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-600 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[11px] text-text-muted text-right mt-1">
              {Math.round(progress)}% complete
            </p>
          </div>
        )}

        {currentStatus === "failed" && onRetry && (
          <div className="mt-3 pt-3 border-t border-border-primary">
            <button
              onClick={onRetry}
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              <Loader2 className="w-4 h-4" />
              Try Again
            </button>
          </div>
        )}
      </div>

      {showSteps && (
        <div className="space-y-2" role="list" aria-label="Processing steps">
          {PROCESSING_STEPS.map((step, index) => {
            const stepState = getStepStatus(step.status);
            return (
              <div
                key={step.status}
                className={`
                  flex items-center gap-3 p-3 rounded-xl transition-all duration-300
                  ${stepState === "complete" ? "bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50"
                  : stepState === "current" ? "bg-brand-50/50 dark:bg-brand-950/30 border border-brand-200/50 animate-pulse"
                  : "bg-bg-secondary border border-border-primary"}
                `}
                role="listitem"
                aria-current={stepState === "current" ? "step" : undefined}
              >
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300
                  ${stepState === "complete" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50"
                  : stepState === "current" ? "bg-brand-100 text-brand-600 dark:bg-brand-900/50"
                  : "bg-bg-tertiary text-text-muted"}
                `}>
                  {stepState === "complete" ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : stepState === "current" && (step.status === "uploading" || step.status === "processing") ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    step.icon
                  )}
                </div>
                <p className={`
                  text-sm font-medium flex-1 transition-colors duration-300
                  ${stepState === "complete" ? "text-emerald-700 dark:text-emerald-300"
                  : stepState === "current" ? "text-brand-700 dark:text-brand-300"
                  : "text-text-muted"}
                `}>
                  {step.label}
                </p>
                {index < PROCESSING_STEPS.length - 1 && stepState !== "pending" && (
                  <div className="absolute left-6 top-10 bottom-0 w-0.5 bg-emerald-200 dark:bg-emerald-800" />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}