"use client";

import * as React from "react";
import { X, ChevronRight, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PatientDocument, QueuedDocumentFile, DOCUMENT_TYPE_LABELS, DocumentType } from "@/types/healthcare";
import { DocumentPreview } from "./DocumentPreview";
import { DocumentTypeSelector } from "./DocumentTypeSelector";
import { DocumentProcessingStatus } from "./DocumentProcessingStatus";
import { StructuredMedicalRecordCard } from "./StructuredMedicalRecordCard";
import { formatFileSize, uploadMultipleDocuments, uploadMedicalDocument } from "@/services/documentService";

type QueueState = "preview" | "uploading" | "processing" | "complete" | "error";

interface DocumentUploadQueueProps {
  files: QueuedDocumentFile[];
  onRemove: (id: string) => void;
  onReorder: (files: QueuedDocumentFile[]) => void;
  onPreview: (file: QueuedDocumentFile) => void;
  onTypeChange: (id: string, type: string) => void;
  onUpload: (files: QueuedDocumentFile[]) => Promise<void>;
  onCancel: () => void;
  onUploadComplete?: (documents: PatientDocument[]) => void;
  isUploading?: boolean;
  className?: string;
}

export function DocumentUploadQueue({
  files,
  onRemove,
  onReorder,
  onPreview,
  onTypeChange,
  onUpload,
  onCancel,
  onUploadComplete,
  isUploading = false,
  className = "",
}: DocumentUploadQueueProps) {
  const [state, setState] = React.useState<QueueState>("preview");
  const [uploadProgress, setUploadProgress] = React.useState<Record<string, { status: string; progress: number; message: string }>>({});
  const [completedFiles, setCompletedFiles] = React.useState<QueuedDocumentFile[]>([]);
  const [failedFiles, setFailedFiles] = React.useState<QueuedDocumentFile[]>([]);
  const [processedDocs, setProcessedDocs] = React.useState<PatientDocument[]>([]);
  const [selectedDocIndex, setSelectedDocIndex] = React.useState(0);

  const documentTypes = Object.entries(DOCUMENT_TYPE_LABELS).map(([value, label]) => ({ value, label }));

  const handleUpload = async () => {
    if (files.length === 0) return;

    setState("uploading");
    setUploadProgress({});

    try {
      const results = await uploadMultipleDocuments(files, (progress) => {
        setUploadProgress((prev) => ({
          ...prev,
          [progress.fileId]: {
            status: progress.status,
            progress: progress.progress,
            message: progress.message,
          },
        }));
      });

      const successFiles = files.filter((f, i) => results[i].success);
      const failedFilesList = files.filter((f, i) => !results[i].success);
      const createdDocs = results.flatMap((result) => result.document ? [result.document] : []);

      setCompletedFiles(successFiles);
      setFailedFiles(failedFilesList);
      setProcessedDocs(createdDocs);
      onUploadComplete?.(createdDocs);

      if (failedFilesList.length === 0) {
        setState("complete");
      } else {
        setState("error");
      }
    } catch (error) {
      setFailedFiles(files);
      setState("error");
    }
  };

  const handleRetry = async (file: QueuedDocumentFile) => {
    setFailedFiles((prev) => prev.filter((f) => f.id !== file.id));
    setUploadProgress((prev) => ({ ...prev, [file.id]: { status: "uploading", progress: 0, message: "Retrying..." } }));

    const result = await uploadMedicalDocument(file.file, file.documentType, (progress) => {
      setUploadProgress((prev) => ({
        ...prev,
        [file.id]: {
          status: progress.status,
          progress: progress.progress,
          message: progress.message,
        },
      }));
    });

    if (result.success) {
      setCompletedFiles((prev) => [...prev, file]);
      if (result.document) {
        setProcessedDocs((prev) => [...prev, result.document!]);
      }
      if (failedFiles.length === 1) {
        setState("complete");
      }
    }
  };

  const handleCancel = () => {
    setState("preview");
    setUploadProgress({});
    setCompletedFiles([]);
    setFailedFiles([]);
    setProcessedDocs([]);
    setSelectedDocIndex(0);
    onCancel();
  };

  if (state === "complete") {
    const activeDoc = processedDocs[selectedDocIndex] || processedDocs[0];
    const structuredInfo = activeDoc?.extractedData?.structuredMedicalInfo;
    const hasMeaningfulData = Boolean(
      structuredInfo && (
        structuredInfo.patient?.name ||
        structuredInfo.doctor ||
        structuredInfo.diagnosis ||
        (structuredInfo.medications && structuredInfo.medications.length > 0) ||
        (activeDoc?.extractedData?.parameters && activeDoc.extractedData.parameters.length > 0)
      )
    );

    return (
      <div className={`space-y-6 ${className}`}>
        {/* Document Selector Tabs (if multiple files were uploaded) */}
        {processedDocs.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border-primary">
            {processedDocs.map((doc, idx) => (
              <button
                key={doc.id}
                onClick={() => setSelectedDocIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedDocIndex === idx
                    ? "bg-emerald-600 text-white"
                    : "bg-bg-tertiary text-text-secondary hover:bg-bg-tertiary/80"
                }`}
              >
                {doc.name}
              </button>
            ))}
          </div>
        )}

        {/* Structured Medical Record Display */}
        {hasMeaningfulData && structuredInfo ? (
          <StructuredMedicalRecordCard
            data={structuredInfo}
            parameters={activeDoc?.extractedData?.parameters}
            documentName={activeDoc?.name}
            documentDate={activeDoc?.documentDate}
          />
        ) : (
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="font-medium text-emerald-800 dark:text-emerald-200">
                  {completedFiles.length} document{completedFiles.length > 1 ? "s" : ""} uploaded successfully
                </p>
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                  Saved to your health library with encrypted storage and verified file metadata.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-border-primary">
          <Button variant="outline" size="md" onClick={handleCancel}>
            Upload Another Document
          </Button>
          <Button variant="primary" size="md" onClick={handleCancel} leftIcon={<CheckCircle2 className="w-4 h-4" />}>
            Done (Save to Library)
          </Button>
        </div>
      </div>
    );
  }

  if (state === "error" && failedFiles.length > 0) {
    return (
      <div className={className}>
        <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-medium text-rose-800 dark:text-rose-200">
                {failedFiles.length} of {files.length} document{failedFiles.length > 1 ? "s" : ""} failed to upload
              </p>
              <p className="text-sm text-rose-700 dark:text-rose-300 mt-1">
                {failedFiles.map((f) => `${f.file.name}: ${uploadProgress[f.id]?.message || "Unknown error"}`).join("; ")}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {failedFiles.map((file) => (
            <div key={file.id} className="p-3 bg-bg-secondary border border-rose-200 dark:border-rose-800 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-rose-50 dark:bg-rose-900/50 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-rose-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{file.file.name}</p>
                  <p className="text-xs text-text-muted">{formatFileSize(file.file.size)}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleRetry(file)} leftIcon={<Loader2 className="w-3.5 h-3.5" />}>
                Retry
              </Button>
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" size="md" onClick={handleCancel}>
            Cancel
          </Button>
        </div>
      </div>
    );
  }

  if (state === "uploading" || state === "processing") {
    const currentFile = files.find((f) => uploadProgress[f.id]?.status === "uploading" || uploadProgress[f.id]?.status === "processing");
    const overallProgress = files.reduce((acc, f) => {
      const p = uploadProgress[f.id];
      return acc + (p?.progress || 0);
    }, 0) / files.length;

    return (
      <div className={className}>
        <DocumentProcessingStatus
          currentStatus={currentFile ? uploadProgress[currentFile.id].status as any : "uploading"}
          fileName={currentFile?.file.name}
          progress={overallProgress}
          showSteps={true}
        />
        <div className="mt-4 p-3 bg-bg-secondary border border-border-primary rounded-xl">
          <p className="text-xs text-text-muted mb-2">Upload Queue</p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {files.map((file) => {
              const progress = uploadProgress[file.id];
              const isCurrent = progress && (progress.status === "uploading" || progress.status === "processing");
              return (
                <div
                  key={file.id}
                  className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${isCurrent ? "bg-brand-50 dark:bg-brand-950/30" : ""}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-bg-tertiary flex items-center justify-center flex-shrink-0">
                    {progress?.status === "ready_for_review" ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : progress?.status === "failed" ? (
                      <AlertCircle className="w-4 h-4 text-rose-600" />
                    ) : (
                      <Loader2 className="w-4 h-4 text-brand-600 animate-spin" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{file.file.name}</p>
                    <p className="text-xs text-text-muted">{progress?.message || "Waiting..."}</p>
                  </div>
                  {progress && (
                    <div className="w-24 h-1.5 bg-bg-tertiary rounded-full overflow-hidden flex-shrink-0">
                      <div
                        className="h-full bg-brand-600 rounded-full transition-all duration-300"
                        style={{ width: `${progress.progress}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button variant="ghost" size="sm" onClick={handleCancel} disabled={state === "uploading"}>
            Cancel Upload
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="space-y-3">
        <DocumentPreview
          files={files}
          onRemove={onRemove}
          onReorder={onReorder}
          onPreview={onPreview}
          onTypeChange={onTypeChange}
          documentTypes={documentTypes}
          isUploading={isUploading}
        />
        {files.length > 0 && (
          <div className="border-t border-border-primary pt-4">
            <DocumentTypeSelector
              selectedType={files[0]?.documentType}
              onChange={(type) => files.forEach((f) => onTypeChange(f.id, type))}
              disabled={isUploading}
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border-primary">
        <p className="text-sm text-text-secondary">
          {files.length} file{files.length > 1 ? "s" : ""} selected
          {files.length > 0 && (
            <>
              <span className="mx-2">•</span>
              <span>Total: {formatFileSize(files.reduce((acc, f) => acc + f.file.size, 0))}</span>
            </>
          )}
        </p>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="md" onClick={onCancel} disabled={isUploading}>
            <X className="w-4 h-4" />
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleUpload}
            disabled={files.length === 0 || isUploading}
            leftIcon={isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : undefined}
          >
            {isUploading ? "Uploading..." : `Upload ${files.length} Document${files.length > 1 ? "s" : ""} →`}
          </Button>
        </div>
      </div>
    </div>
  );
}
