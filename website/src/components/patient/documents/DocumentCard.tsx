"use client";

import * as React from "react";
import { FileText, Image, Eye, Download, MoreVertical, Trash2, Edit2, Calendar, Clock, AlertCircle, CheckCircle2, Loader2, XCircle, ScanLine, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PatientDocument, DocumentProcessingStatus, DOCUMENT_STATUS_LABELS } from "@/types/healthcare";
import { formatFileSize } from "@/services/documentService";

interface DocumentCardProps {
  document: PatientDocument;
  onClick?: () => void;
  onView?: () => void;
  onDownload?: () => void;
  onRename?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
  compact?: boolean;
  className?: string;
}

const getStatusIcon = (status: DocumentProcessingStatus) => {
  switch (status) {
    case "uploading":
      return <Loader2 className="w-3.5 h-3.5 animate-spin" />;
    case "processing":
      return <ScanLine className="w-3.5 h-3.5" />;
    case "ready_for_review":
      return <Brain className="w-3.5 h-3.5" />;
    case "processed":
      return <CheckCircle2 className="w-3.5 h-3.5" />;
    case "needs_review":
      return <AlertCircle className="w-3.5 h-3.5" />;
    case "failed":
      return <XCircle className="w-3.5 h-3.5" />;
    default:
      return <FileText className="w-3.5 h-3.5" />;
  }
};

const getStatusBadgeVariant = (status: DocumentProcessingStatus) => {
  switch (status) {
    case "uploading":
      return "info";
    case "processing":
      return "warning";
    case "ready_for_review":
      return "info";
    case "processed":
      return "success";
    case "needs_review":
      return "warning";
    case "failed":
      return "error";
    default:
      return "default";
  }
};

export function DocumentCard({
  document,
  onClick,
  onView,
  onDownload,
  onRename,
  onDelete,
  showActions = true,
  compact = false,
  className = "",
}: DocumentCardProps) {
  const isImage = document.kind === "image";

  const handleClick = (e: React.MouseEvent) => {
    if (!onClick) return;
    if (
      e.target instanceof HTMLElement &&
      (e.target.closest("button") || e.target.closest('[role="menuitem"]'))
    ) {
      return;
    }
    onClick();
  };

  return (
    <div
      onClick={handleClick}
      className={`
        group relative p-4 rounded-xl border bg-bg-secondary transition-all duration-200
        ${compact ? "hover:bg-bg-tertiary cursor-pointer" : "hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-card"}
        ${className}
      `}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="flex items-start gap-3">
        <div className={`
          w-14 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-bg-tertiary flex items-center justify-center
          ${compact ? "w-12 h-12" : ""}
        `}>
          {document.thumbnailUrl && isImage ? (
            <img
              src={document.thumbnailUrl}
              alt={`Thumbnail of ${document.name}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="text-text-muted">
              {isImage ? <Image className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className={`
                font-medium truncate ${compact ? "text-sm" : "text-base"}
                ${document.status === "failed" ? "text-rose-600" : "text-text-primary"}
              `}>
                {document.name}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  {isImage ? <Image className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                  {document.kind.toUpperCase()}
                </span>
                <span>•</span>
                <span>{formatFileSize(document.sizeBytes)}</span>
                {document.pageCount && document.pageCount > 1 && (
                  <>
                    <span>•</span>
                    <span>{document.pageCount} pages</span>
                  </>
                )}
                {document.documentType && (
                  <>
                    <span>•</span>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0.5">
                      {document.documentType.replace("_", " ")}
                    </Badge>
                  </>
                )}
              </div>
            </div>

            {showActions && (
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => { e.stopPropagation(); onView?.(); }}
                  className="min-w-[40px] min-h-[40px]"
                  aria-label={`View ${document.name}`}
                >
                  <Eye className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => { e.stopPropagation(); onDownload?.(); }}
                  className="min-w-[40px] min-h-[40px]"
                  aria-label={`Download ${document.name}`}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] text-text-muted">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              Uploaded {new Date(document.uploadedAt).toLocaleDateString()}
            </span>
            {document.documentDate && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Document: {document.documentDate}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <Badge variant={getStatusBadgeVariant(document.status)} className="gap-1.5">
              {getStatusIcon(document.status)}
              {DOCUMENT_STATUS_LABELS[document.status]}
            </Badge>

            {document.errorMessage && (
              <Badge variant="error" className="gap-1.5">
                <AlertCircle className="w-3 h-3" />
                {document.errorMessage}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DocumentCardCompact({ document, onClick, className = "" }: DocumentCardProps) {
  return <DocumentCard document={document} onClick={onClick} compact showActions={false} className={className} />;
}