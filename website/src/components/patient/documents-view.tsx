"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  ArrowLeft,
  ShieldCheck,
  Upload,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableSkeleton } from "@/components/ui/skeleton";
import { Modal } from "@/components/ui/modal";
import { DocumentLibrary } from "@/components/patient/documents/DocumentLibrary";
import { MedicalDocumentUploader } from "@/components/patient/documents/MedicalDocumentUploader";
import { getStoredPatientDocuments } from "@/data/mock";
import { fetchPatientDocuments, deleteDocument } from "@/services/documentService";
import { PatientDocument } from "@/types/healthcare";

interface DocumentsViewProps {
  patientName: string;
}

export function DocumentsView({ patientName }: DocumentsViewProps) {
  const router = useRouter();
  const [documents, setDocuments] = React.useState<PatientDocument[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const toastTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    // Initial quick load from local cache
    setDocuments(getStoredPatientDocuments());
    setIsLoading(false);

    const loadDocs = () => {
      fetchPatientDocuments().then((remoteDocs) => {
        if (remoteDocs && remoteDocs.length > 0) {
          setDocuments(remoteDocs);
        } else {
          setDocuments(getStoredPatientDocuments());
        }
      });
    };

    // Asynchronously synchronize with MongoDB and sync prescriptions
    loadDocs();

    window.addEventListener("jivyya_document_created", loadDocs);
    window.addEventListener("jivyya_prescription_created", loadDocs);
    window.addEventListener("storage", loadDocs);

    return () => {
      window.removeEventListener("jivyya_document_created", loadDocs);
      window.removeEventListener("jivyya_prescription_created", loadDocs);
      window.removeEventListener("storage", loadDocs);
    };
  }, []);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleDocumentClick = (doc: PatientDocument) => {
    router.push(`/dashboard/patient/documents/${doc.id}`);
  };

  const handleDocumentDelete = async (doc: PatientDocument) => {
    await deleteDocument(doc.id);
    setDocuments((prev) => prev.filter((d) => d.id !== doc.id));
    triggerToast(`"${doc.name}" was removed from your library`);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <TableSkeleton rows={5} columns={4} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/patient"
          className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary hover:text-brand-600 active:text-brand-700 active:scale-[0.98] transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to My Health Home</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>ABDM &amp; FHIR R4 Compliant Document Store</span>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center justify-between text-xs text-emerald-950 dark:text-emerald-200 animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">{toastMessage}</span>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 font-bold ml-4"
          >
            ✕
          </button>
        </div>
      )}

      {/* Page Header Banner */}
      <div className="jivya-product-banner p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-2">
            <FileText className="w-3.5 h-3.5" />
            My Documents
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Medical Document Library
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl">
            All your uploaded medical documents in one place. Search, filter, and organize your health records.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="white"
            size="md"
            onClick={() => setIsUploadModalOpen(true)}
            leftIcon={<Upload className="w-4 h-4 text-emerald-700" />}
            className="!text-emerald-900 hover:!bg-emerald-50 font-bold shadow-sm"
          >
            Upload Document
          </Button>
        </div>
      </div>

      {/* Document Library Component */}
      <DocumentLibrary
        documents={documents}
        onDocumentClick={handleDocumentClick}
        onDocumentDelete={handleDocumentDelete}
        onUploadClick={() => setIsUploadModalOpen(true)}
      />

      {/* Upload Document Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Medical Document"
        description="Upload prescriptions, lab reports, diagnostic scans, or discharge summaries."
        maxWidth="xl"
      >
        <div className="pt-2">
          <MedicalDocumentUploader
            showHeader={false}
            onUploadComplete={() => {
              setDocuments(getStoredPatientDocuments());
              triggerToast("Document uploaded and saved to your library");
            }}
            onClose={() => {
              setDocuments(getStoredPatientDocuments());
              setIsUploadModalOpen(false);
            }}
          />
        </div>
      </Modal>
    </div>
  );
}
