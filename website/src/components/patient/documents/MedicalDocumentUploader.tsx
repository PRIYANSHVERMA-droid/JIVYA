"use client";

import * as React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PatientDocument, QueuedDocumentFile, DocumentType } from "@/types/healthcare";
import { DocumentDropzone } from "./DocumentDropzone";
import { DocumentSourceSelector } from "./DocumentSourceSelector";
import { DocumentUploadQueue } from "./DocumentUploadQueue";
import { getSupportedFormats } from "@/services/documentService";

interface MedicalDocumentUploaderProps {
  onUploadComplete?: (documents: PatientDocument[]) => void;
  onClose?: () => void;
  initialFiles?: QueuedDocumentFile[];
  showHeader?: boolean;
  compact?: boolean;
  className?: string;
}

export function MedicalDocumentUploader({
  onUploadComplete,
  onClose,
  initialFiles = [],
  showHeader = true,
  compact = false,
  className = "",
}: MedicalDocumentUploaderProps) {
  const [state, setState] = React.useState<"select" | "preview" | "uploading" | "complete" | "error">("select");
  const [queuedFiles, setQueuedFiles] = React.useState<QueuedDocumentFile[]>(initialFiles);
  const [isUploading, setIsUploading] = React.useState(false);

  const handleFilesSelected = (files: File[]) => {
    const newFiles = files.map((file) => ({
      id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      file,
      kind: file.type.startsWith("image/") ? "image" as const : "pdf" as const,
      previewUrl: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
      documentTypeSource: "auto" as const,
    }));
    setQueuedFiles((prev) => [...prev, ...newFiles]);
    setState("preview");
  };

  const handleRemove = (id: string) => {
    const file = queuedFiles.find((f) => f.id === id);
    if (file?.previewUrl) URL.revokeObjectURL(file.previewUrl);
    setQueuedFiles((prev) => prev.filter((f) => f.id !== id));
    if (queuedFiles.length <= 1) setState("select");
  };

  const handleReorder = (files: QueuedDocumentFile[]) => {
    setQueuedFiles(files);
  };

  const handlePreview = (file: QueuedDocumentFile) => {
    if (file.previewUrl) {
      window.open(file.previewUrl, "_blank");
    }
  };

  const handleTypeChange = (id: string, type: string) => {
    setQueuedFiles((prev) => prev.map((f) => (f.id === id ? { ...f, documentType: type as DocumentType || undefined } : f)));
  };

  const handleUpload = async () => {
    setIsUploading(true);
    setState("uploading");
    // The DocumentUploadQueue handles the actual upload
  };

  const handleCancel = () => {
    queuedFiles.forEach((f) => f.previewUrl && URL.revokeObjectURL(f.previewUrl));
    setQueuedFiles([]);
    setState("select");
    onClose?.();
  };

  const formats = getSupportedFormats();

  if (compact) {
    return (
      <div className={className}>
        <DocumentDropzone
          onFilesSelected={handleFilesSelected}
          queuedFiles={queuedFiles}
          disabled={isUploading}
        />
        {queuedFiles.length > 0 && (
          <DocumentUploadQueue
            files={queuedFiles}
            onRemove={handleRemove}
            onReorder={handleReorder}
            onPreview={handlePreview}
            onTypeChange={handleTypeChange}
            onUpload={handleUpload}
            onCancel={handleCancel}
            onUploadComplete={onUploadComplete}
            isUploading={isUploading}
          />
        )}
      </div>
    );
  }

  return (
    <Card className={className}>
      {showHeader && (
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Add your medical records</CardTitle>
              <CardDescription className="text-sm">
                Upload prescriptions, lab reports, scans, or discharge summaries. JIVYYA will organize them for your healthcare journey.
              </CardDescription>
            </div>
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose} className="min-w-[44px] min-h-[44px]">
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardHeader>
      )}

      <CardContent className={showHeader ? "pt-0" : ""}>
        {state === "select" && (
          <div className="space-y-5 animate-in fade-in duration-300">
            <div className="hidden sm:block"><DocumentDropzone onFilesSelected={handleFilesSelected} queuedFiles={queuedFiles} disabled={isUploading} /></div>

            <div className="sm:mt-5 sm:border-t sm:border-border-primary sm:pt-5">
              <p className="mb-2.5 text-xs font-medium text-text-muted sm:hidden">
                Add a document from your camera, gallery, or files.
              </p>
              <DocumentSourceSelector
                onTakePhoto={() => {
                  const input = document.createElement("input");
                  input.type = "file";
                  input.accept = "image/*";
                  input.capture = "environment";
                  input.multiple = true;
                  input.onchange = () => handleFilesSelected(Array.from(input.files || []));
                  input.click();
                }}
                onChooseImages={() => {
                  const input = document.createElement("input");
                  input.type = "file";
                  input.accept = "image/*";
                  input.multiple = true;
                  input.onchange = () => handleFilesSelected(Array.from(input.files || []));
                  input.click();
                }}
                onUploadPDF={() => {
                  const input = document.createElement("input");
                  input.type = "file";
                  input.accept = ".pdf";
                  input.multiple = true;
                  input.onchange = () => handleFilesSelected(Array.from(input.files || []));
                  input.click();
                }}
                disabled={isUploading}
              />
            </div>

            <div className="rounded-xl border border-border-primary bg-bg-tertiary/50 p-3">
              <p className="text-[11px] text-text-muted text-center">
                Supported formats: {formats.join(", ")} • Maximum 20 MB per file • Your documents are encrypted and private
              </p>
            </div>
          </div>
        )}

        {state === "preview" && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-300">
            <DocumentUploadQueue
              files={queuedFiles}
              onRemove={handleRemove}
              onReorder={handleReorder}
              onPreview={handlePreview}
              onTypeChange={handleTypeChange}
              onUpload={handleUpload}
              onCancel={handleCancel}
              onUploadComplete={onUploadComplete}
              isUploading={isUploading}
            />
          </div>
        )}

        {(state === "uploading" || state === "complete" || state === "error") && (
          <div className="animate-in fade-in duration-300">
            <DocumentUploadQueue
              files={queuedFiles}
              onRemove={handleRemove}
              onReorder={handleReorder}
              onPreview={handlePreview}
              onTypeChange={handleTypeChange}
              onUpload={handleUpload}
              onCancel={handleCancel}
              onUploadComplete={onUploadComplete}
              isUploading={true}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function MedicalDocumentUploaderCompact({ className = "", ...props }: MedicalDocumentUploaderProps) {
  return <MedicalDocumentUploader {...props} compact showHeader={false} className={className} />;
}
