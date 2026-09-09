"use client";

import * as React from "react";
import { Camera, Image, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QueuedDocumentFile } from "@/types/healthcare";

interface DocumentSourceSelectorProps {
  onTakePhoto: () => void;
  onChooseImages: () => void;
  onUploadPDF: () => void;
  isUploading?: boolean;
  queuedFiles?: QueuedDocumentFile[];
  disabled?: boolean;
  className?: string;
}

export function DocumentSourceSelector({
  onTakePhoto,
  onChooseImages,
  onUploadPDF,
  isUploading = false,
  queuedFiles = [],
  disabled = false,
  className = "",
}: DocumentSourceSelectorProps) {
  const hasFiles = queuedFiles.length > 0;

  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <div className="flex-1">
        <Button
          variant="outline"
          size="lg"
          onClick={onTakePhoto}
          disabled={disabled || isUploading}
          className="w-full min-h-[56px] gap-3 justify-start"
          leftIcon={<Camera className="w-5 h-5" />}
          aria-label="Take a photo of your medical document using the camera"
        >
          <div className="flex flex-col items-start">
            <span className="font-medium text-sm">📷 Take Photo</span>
            <span className="text-[11px] text-text-muted font-normal">
              Use camera to capture document
            </span>
          </div>
        </Button>
      </div>

      <div className="flex-1">
        <Button
          variant="outline"
          size="lg"
          onClick={onChooseImages}
          disabled={disabled || isUploading}
          className="w-full min-h-[56px] gap-3 justify-start"
          leftIcon={<Image className="w-5 h-5" />}
          aria-label="Choose images from your device gallery or files"
        >
          <div className="flex flex-col items-start">
            <span className="font-medium text-sm">🖼 Choose Images</span>
            <span className="text-[11px] text-text-muted font-normal">
              JPG, PNG, HEIC from gallery
            </span>
          </div>
        </Button>
      </div>

      <div className="flex-1">
        <Button
          variant="outline"
          size="lg"
          onClick={onUploadPDF}
          disabled={disabled || isUploading}
          className="w-full min-h-[56px] gap-3 justify-start"
          leftIcon={<FileText className="w-5 h-5" />}
          aria-label="Upload PDF documents from your device"
        >
          <div className="flex flex-col items-start">
            <span className="font-medium text-sm">📄 Upload PDF</span>
            <span className="text-[11px] text-text-muted font-normal">
              Single or multiple PDFs
            </span>
          </div>
        </Button>
      </div>

      {isUploading && (
        <div className="w-full sm:col-span-3 flex items-center justify-center gap-3 p-3 bg-brand-50 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800 rounded-xl animate-in fade-in duration-200">
          <Loader2 className="w-5 h-5 text-brand-600 animate-spin" />
          <span className="text-sm font-medium text-brand-700 dark:text-brand-300">
            Uploading {queuedFiles.length} document{queuedFiles.length > 1 ? "s" : ""}...
          </span>
        </div>
      )}

      {!hasFiles && !isUploading && !disabled && (
        <p className="text-center text-[11px] text-text-muted mt-2 sm:col-span-3">
          All three options use the same secure upload process
        </p>
      )}
    </div>
  );
}