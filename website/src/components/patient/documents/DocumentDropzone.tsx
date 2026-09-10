"use client";

import * as React from "react";
import { Upload, CheckCircle2 } from "lucide-react";
import { getSupportedFormats } from "@/services/documentService";
import { QueuedDocumentFile } from "@/types/healthcare";

interface DocumentDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  queuedFiles: QueuedDocumentFile[];
  disabled?: boolean;
  className?: string;
}

export function DocumentDropzone({
  onFilesSelected,
  queuedFiles,
  disabled = false,
  className = "",
}: DocumentDropzoneProps) {
  const [isDragOver, setIsDragOver] = React.useState(false);
  const [dragCounter, setDragCounter] = React.useState(0);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const formats = getSupportedFormats();

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter((c) => c + 1);
    if (dragCounter === 0) setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter((c) => c - 1);
    if (dragCounter <= 1) setIsDragOver(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter(0);
    setIsDragOver(false);

    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesSelected(files);
    }
    e.target.value = "";
  };

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className={className}>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".jpg,.jpeg,.png,.pdf,.heic,.heif,image/jpeg,image/png,image/heic,application/pdf"
        onChange={handleFileSelect}
        className="hidden"
        disabled={disabled}
        aria-label="Upload medical documents"
      />

      <div
        onClick={handleClick}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`
          relative rounded-2xl border-2 border-dashed transition-all duration-200
          ${isDragOver
            ? "border-brand-500 bg-brand-50 dark:bg-brand-950/30"
            : "border-border-primary hover:border-brand-300 dark:hover:border-brand-700"}
          ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}
          bg-bg-secondary
        `}
        role="button"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
          }}
        }
        aria-label="Upload medical documents - drag and drop or click to browse"
      >
        <div className="p-5 sm:p-6 text-center">
          <div className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl
            ${isDragOver
              ? "bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-400"
              : "bg-bg-tertiary text-text-muted"}
            transition-colors duration-200`}>
            <Upload className="w-5 h-5" />
          </div>

          <h3 className="text-base font-semibold text-text-primary mb-1">
            Upload a medical document
          </h3>

          <p className="text-sm text-text-secondary mb-3">
            Drag &amp; drop files here or choose from your device
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-text-muted mb-3">
            {formats.map((format) => (
              <span
                key={format}
                className="inline-flex items-center rounded-full bg-bg-tertiary border border-border-primary px-2.5 py-0.5 font-semibold text-text-secondary"
              >
                {format}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 rounded-full bg-bg-tertiary border border-border-primary px-2.5 py-0.5">
              <span className="font-semibold text-text-secondary">Maximum 20 MB</span>
            </span>
          </div>

          <p className="text-[11px] text-text-muted">
            Your documents are protected and handled according to your consent.
          </p>
        </div>
      </div>

      {queuedFiles.length > 0 && (
        <div className="mt-4 p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/50 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-medium text-emerald-800 dark:text-emerald-200">
                {queuedFiles.length} file{queuedFiles.length > 1 ? "s" : ""} ready to upload
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
