"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { DocumentViewer } from "@/components/patient/documents/DocumentViewer";
import { TableSkeleton } from "@/components/ui/skeleton";
import { getStoredPatientDocumentById, deleteStoredPatientDocument, saveStoredPatientDocument } from "@/data/mock";
import { PatientDocument } from "@/types/healthcare";
import { getDocumentById, processDocument } from "@/services/documentService";

interface DocumentDetailViewProps {
  documentId: string;
}

export function DocumentDetailView({ documentId }: DocumentDetailViewProps) {
  const router = useRouter();
  const [document, setDocument] = React.useState<PatientDocument | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    getDocumentById(documentId).then((serverDocument) => {
      if (cancelled) return;
      if (serverDocument) saveStoredPatientDocument(serverDocument);
      setDocument(serverDocument || getStoredPatientDocumentById(documentId));
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [documentId]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <TableSkeleton rows={4} columns={3} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DocumentViewer
        document={document}
        onBack={() => router.push("/dashboard/patient/documents")}
        onDownload={() => {
          if (document?.storageUrl) {
            const a = window.document.createElement("a");
            a.href = document.storageUrl;
            a.download = document.name;
            window.document.body.appendChild(a);
            a.click();
            window.document.body.removeChild(a);
          }
        }}
        onRename={() => {
          if (!document) return;
          const newName = prompt("Enter new name:", document.name);
          if (newName && newName.trim() && newName.trim() !== document.name) {
            const updated: PatientDocument = {
              ...document,
              name: newName.trim(),
            };
            saveStoredPatientDocument(updated);
            setDocument(updated);
          }
        }}
        onDelete={() => {
          if (!document) return;
          if (confirm(`Are you sure you want to delete "${document.name}"? This cannot be undone.`)) {
            deleteStoredPatientDocument(document.id);
            router.push("/dashboard/patient/documents");
          }
        }}
        onReprocess={() => {
          if (!document) return;
          void processDocument(document.id).then((processedDocument) => {
            if (!processedDocument) {
              alert("No readable text was found. Please use a clearer image or configure the OCR service.");
              return;
            }
            setDocument(processedDocument);
            alert("Document reprocessing completed. Review the extracted information below.");
          });
        }}
      />
    </div>
  );
}
