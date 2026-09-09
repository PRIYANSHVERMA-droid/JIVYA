"use client";

import * as React from "react";
import { Search, Filter, ChevronDown, ChevronUp, FileText, Image, Download, MoreVertical, Trash2, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PatientDocument, DocumentType, DOCUMENT_TYPE_LABELS, DocumentProcessingStatus, DOCUMENT_STATUS_LABELS } from "@/types/healthcare";
import { DocumentCard } from "./DocumentCard";
import { formatFileSize } from "@/services/documentService";
import { EmptyState } from "@/components/ui/empty-state";

type FilterType = "all" | DocumentType;
type SortType = "newest" | "oldest" | "name_asc" | "size_desc";

const FILTER_OPTIONS: { value: FilterType; label: string; count?: number }[] = [
  { value: "all", label: "All" },
  { value: "prescription", label: "Prescriptions" },
  { value: "lab_report", label: "Lab Reports" },
  { value: "diagnostic_report", label: "Diagnostic Reports" },
  { value: "discharge_summary", label: "Discharge Summaries" },
  { value: "medical_certificate", label: "Medical Certificates" },
  { value: "other", label: "Other" },
];

const SORT_OPTIONS: { value: SortType; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "name_asc", label: "Name A-Z" },
  { value: "size_desc", label: "Size (Largest)" },
];

export function DocumentLibrary({
  documents: initialDocuments,
  onDocumentClick,
  onDocumentDelete,
  onDocumentRename,
  onUploadClick,
  className = "",
}: {
  documents: PatientDocument[];
  onDocumentClick?: (doc: PatientDocument) => void;
  onDocumentDelete?: (doc: PatientDocument) => void;
  onDocumentRename?: (doc: PatientDocument) => void;
  onUploadClick?: () => void;
  className?: string;
}) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filter, setFilter] = React.useState<FilterType>("all");
  const [sort, setSort] = React.useState<SortType>("newest");
  const [viewMode, setViewMode] = React.useState<"list" | "grid">("list");
  const [selectedDoc, setSelectedDoc] = React.useState<PatientDocument | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState<PatientDocument | null>(null);

  const filteredDocuments = initialDocuments
    .filter((doc) => {
      if (filter !== "all" && doc.documentType !== filter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          doc.name.toLowerCase().includes(q) ||
          doc.documentType?.toLowerCase().includes(q) ||
          (doc.extractedData?.documentTitle.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    })
    .sort((a, b) => {
      switch (sort) {
        case "newest":
          return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
        case "oldest":
          return new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
        case "name_asc":
          return a.name.localeCompare(b.name);
        case "size_desc":
          return b.sizeBytes - a.sizeBytes;
        default:
          return 0;
      }
    });

  const handleDelete = (doc: PatientDocument) => {
    setSelectedDoc(doc);
    setShowDeleteConfirm(doc);
  };

  const confirmDelete = () => {
    if (showDeleteConfirm) {
      onDocumentDelete?.(showDeleteConfirm);
      setShowDeleteConfirm(null);
      setSelectedDoc(null);
    }
  };

  const handleDownload = (doc: PatientDocument) => {
    if (doc.storageUrl) {
      const a = document.createElement("a");
      a.href = doc.storageUrl;
      a.download = doc.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <div className={className}>
      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search documents by name, type, or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-bg-secondary border border-border-primary rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <Button variant="outline" size="sm" onClick={() => setViewMode((v) => v === "list" ? "grid" : "list")} aria-label="Toggle view">
            {viewMode === "list" ? <Image className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
          </Button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFilter("all")}
              className={filter === "all" ? "bg-brand-50 dark:bg-brand-950/30 border-brand-300 text-brand-700 dark:text-brand-300" : ""}
            >
              <Filter className="w-3.5 h-3.5 mr-1.5" />
              {filter === "all" ? "All" : FILTER_OPTIONS.find(f => f.value === filter)?.label || "All"}
              <ChevronDown className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {FILTER_OPTIONS.slice(1).map((opt) => (
              <Button
                key={opt.value}
                variant={filter === opt.value ? "primary" : "outline"}
                size="sm"
                onClick={() => setFilter(opt.value)}
                className="whitespace-nowrap"
              >
                {opt.label}
              </Button>
            ))}
          </div>

          <div className="relative hidden sm:block">
            <Button variant="outline" size="sm" onClick={() => setSort("newest")} className={sort === "newest" ? "bg-brand-50 dark:bg-brand-950/30 border-brand-300 text-brand-700 dark:text-brand-300" : ""}>
              <ChevronUp className="w-3.5 h-3.5 mr-1.5" />
              {SORT_OPTIONS.find(s => s.value === sort)?.label || "Sort"}
              <ChevronDown className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-text-muted mb-4">
        Showing <span className="font-medium">{filteredDocuments.length}</span> of {initialDocuments.length} document{initialDocuments.length !== 1 ? "s" : ""}
      </p>

      {/* Document List */}
      {filteredDocuments.length === 0 ? (
        <div className="p-12">
          <EmptyState
            icon={FileText}
            title={searchQuery ? "No matching documents found" : "No documents yet"}
            description={searchQuery
              ? "Try adjusting your search or filters."
              : "Upload your first medical document to build your health record library."}
            actionLabel={onUploadClick ? "Upload Document" : undefined}
            onAction={onUploadClick || (() => {})}
          />
        </div>
      ) : viewMode === "list" ? (
        <div className="space-y-3">
          {filteredDocuments.map((doc) => (
            <DocumentCard
              key={doc.id}
              document={doc}
              onClick={() => onDocumentClick?.(doc)}
              onView={() => onDocumentClick?.(doc)}
              onDownload={() => handleDownload(doc)}
              onRename={() => onDocumentRename?.(doc)}
              onDelete={() => handleDelete(doc)}
              compact
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocuments.map((doc) => (
            <DocumentCard
              key={doc.id}
              document={doc}
              onClick={() => onDocumentClick?.(doc)}
              onView={() => onDocumentClick?.(doc)}
              onDownload={() => handleDownload(doc)}
              onRename={() => onDocumentRename?.(doc)}
              onDelete={() => handleDelete(doc)}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowDeleteConfirm(null)} />
          <div className="relative z-10 w-full max-w-md bg-bg-elevated rounded-2xl shadow-modal border border-border-primary overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-rose-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">Delete document?</h3>
                  <p className="text-sm text-text-muted">This action cannot be undone.</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary mb-4">
                <strong>{showDeleteConfirm.name}</strong> will be permanently removed from your library.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" size="md" className="flex-1" onClick={() => setShowDeleteConfirm(null)}>
                  Cancel
                </Button>
                <Button variant="danger" size="md" className="flex-1" onClick={confirmDelete}>
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}