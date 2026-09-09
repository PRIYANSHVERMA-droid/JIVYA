"use client";

import * as React from "react";
import { FileText, X, GripVertical, Eye, Image as ImageIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QueuedDocumentFile } from "@/types/healthcare";
import { formatFileSize } from "@/services/documentService";

interface DocumentPreviewProps {
  files: QueuedDocumentFile[];
  onRemove: (id: string) => void;
  onReorder: (files: QueuedDocumentFile[]) => void;
  onPreview: (file: QueuedDocumentFile) => void;
  onTypeChange: (id: string, type: string) => void;
  documentTypes: { value: string; label: string }[];
  isUploading?: boolean;
  className?: string;
}

export function DocumentPreview({
  files,
  onRemove,
  onReorder,
  onPreview,
  onTypeChange,
  documentTypes,
  isUploading = false,
  className = "",
}: DocumentPreviewProps) {
  const [dragOverId, setDragOverId] = React.useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverId(id);
  };

  const handleDragLeave = () => {
    setDragOverId(null);
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    setDragOverId(null);
    const sourceId = e.dataTransfer.getData("text/plain");
    if (sourceId && sourceId !== targetId) {
      const newFiles = [...files];
      const sourceIndex = newFiles.findIndex((f) => f.id === sourceId);
      const targetIndex = newFiles.findIndex((f) => f.id === targetId);
      if (sourceIndex !== -1 && targetIndex !== -1) {
        const [removed] = newFiles.splice(sourceIndex, 1);
        newFiles.splice(targetIndex, 0, removed);
        onReorder(newFiles);
      }
    }
  };

  const getFileIcon = (kind: "image" | "pdf") => {
    return kind === "image" ? <ImageIcon className="w-5 h-5" /> : <FileText className="w-5 h-5" />;
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {files.map((file, index) => (
        <div
          key={file.id}
          draggable={!isUploading}
          onDragStart={(e) => handleDragStart(e, file.id)}
          onDragOver={(e) => handleDragOver(e, file.id)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, file.id)}
          className={`
            relative flex items-center gap-3 p-3 rounded-xl border bg-bg-secondary transition-all duration-200
            ${dragOverId === file.id ? "border-brand-500 bg-brand-50/50 dark:bg-brand-950/30" : "border-border-primary hover:border-brand-200"}
            ${isUploading ? "opacity-60" : ""}
          `}
          data-drag-over={dragOverId === file.id}
        >
          <div
            className="w-9 h-9 flex-shrink-0 text-text-muted cursor-grab active:cursor-grabbing"
            aria-label="Drag to reorder"
          >
            <GripVertical className="w-5 h-5 mx-auto" />
          </div>

          <div className="w-14 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-bg-tertiary flex items-center justify-center">
            {file.previewUrl && file.kind === "image" ? (
              <img
                src={file.previewUrl}
                alt={`Preview of ${file.file.name}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex items-center justify-center text-text-muted">
                {getFileIcon(file.kind)}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-text-primary truncate">
                {file.file.name}
              </p>
              <div className="flex items-center gap-1.5">
                {file.error && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200 flex items-center gap-1">
                    <Loader2 className="w-3 h-3" />
                    Error
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-text-muted">
              <span className="flex items-center gap-1">
                {file.kind === "image" ? <ImageIcon className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                {file.kind.toUpperCase()}
              </span>
              <span>•</span>
              <span>{formatFileSize(file.file.size)}</span>
              {file.pageCount && file.pageCount > 1 && (
                <>
                  <span>•</span>
                  <span>{file.pageCount} pages</span>
                </>
              )}
            </div>
            <div className="mt-2">
              <select
                value={file.documentType || ""}
                onChange={(e) => onTypeChange(file.id, e.target.value)}
                disabled={isUploading}
                className="w-full sm:w-48 px-2.5 py-1.5 text-xs bg-bg-tertiary border border-border-primary rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500"
                aria-label="Document type"
              >
                <option value="">Let JIVYYA identify it</option>
                {documentTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPreview(file)}
              disabled={isUploading}
              aria-label={`Preview ${file.file.name}`}
              className="min-w-[44px] min-h-[44px]"
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemove(file.id)}
              disabled={isUploading}
              aria-label={`Remove ${file.file.name}`}
              className="min-w-[44px] min-h-[44px] text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}