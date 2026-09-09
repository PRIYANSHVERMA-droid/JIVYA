"use client";

import * as React from "react";
import { FileText, Upload, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PatientDocument } from "@/types/healthcare";
import { DocumentCard } from "./DocumentCard";
import { EmptyState } from "@/components/ui/empty-state";

interface RecentDocumentsProps {
  documents: PatientDocument[];
  onViewAll?: () => void;
  onDocumentClick?: (document: PatientDocument) => void;
  maxItems?: number;
  className?: string;
}

export function RecentDocuments({
  documents,
  onViewAll,
  onDocumentClick,
  maxItems = 5,
  className = "",
}: RecentDocumentsProps) {
  const displayDocuments = documents.slice(0, maxItems);

  if (documents.length === 0) {
    return (
      <div className={className}>
        <div className="p-6 border border-dashed border-border-primary rounded-2xl">
          <EmptyState
            icon={FileText}
            title="No Documents Yet"
            description="Upload your first medical document to get started. You can add prescriptions, lab reports, scans, and more."
            actionLabel="Upload Document"
            onAction={onViewAll}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-text-primary">Your recent documents</h3>
        {onViewAll && documents.length > maxItems && (
          <Button variant="ghost" size="sm" onClick={onViewAll} className="gap-1.5">
            View all
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {displayDocuments.map((doc) => (
          <DocumentCard
            key={doc.id}
            document={doc}
            onClick={() => onDocumentClick?.(doc)}
            onView={() => onDocumentClick?.(doc)}
            compact
          />
        ))}
      </div>

      {documents.length > maxItems && onViewAll && (
        <div className="mt-4 text-center">
          <Button variant="outline" size="sm" onClick={onViewAll} leftIcon={<FileText className="w-4 h-4" />}>
            View all {documents.length} documents
          </Button>
        </div>
      )}
    </div>
  );
}