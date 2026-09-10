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

const actions = [
  {
    key: "photo",
    title: "Take Photo",
    description: "Use camera to capture a document",
    icon: Camera,
    iconClass: "bg-sky-50 text-sky-600 dark:bg-sky-950/40",
    onClick: () => {},
    ariaLabel: "Take a photo of your medical document using the camera",
  },
  {
    key: "images",
    title: "Choose Images",
    description: "JPG, PNG, HEIC from gallery",
    icon: Image,
    iconClass: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40",
    onClick: () => {},
    ariaLabel: "Choose images from your device gallery or files",
  },
  {
    key: "pdf",
    title: "Upload PDF",
    description: "Single or multiple PDFs",
    icon: FileText,
    iconClass: "bg-brand-50 text-brand-600 dark:bg-brand-950/40",
    onClick: () => {},
    ariaLabel: "Upload PDF documents from your device",
  },
];

export function DocumentSourceSelector({
  onTakePhoto,
  onChooseImages,
  onUploadPDF,
  isUploading = false,
  queuedFiles = [],
  disabled = false,
  className = "",
}: DocumentSourceSelectorProps) {
  const handlers: Record<string, () => void> = {
    photo: onTakePhoto,
    images: onChooseImages,
    pdf: onUploadPDF,
  };

  return (
    <div className={`grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3 ${className}`}>
      {actions.map((action) => (
        <Button
          key={action.key}
          variant="outline"
          size="lg"
          onClick={handlers[action.key]}
          disabled={disabled || isUploading}
          className="h-auto min-h-[72px] w-full justify-start gap-3 text-left"
          aria-label={action.ariaLabel}
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${action.iconClass}`}
          >
            <action.icon className="h-5 w-5" />
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="font-semibold text-sm text-text-primary">{action.title}</span>
            <span className="text-[11px] text-text-muted font-normal">
              {action.description}
            </span>
          </span>
        </Button>
      ))}

      {isUploading && (
        <div className="flex w-full items-center justify-center gap-3 rounded-xl border border-brand-200 bg-brand-50 p-3 animate-in fade-in duration-200 dark:border-brand-800 dark:bg-brand-950/30 sm:col-span-3">
          <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
          <span className="text-sm font-medium text-brand-700 dark:text-brand-300">
            Uploading {queuedFiles.length} document{queuedFiles.length > 1 ? "s" : ""}...
          </span>
        </div>
      )}
    </div>
  );
}