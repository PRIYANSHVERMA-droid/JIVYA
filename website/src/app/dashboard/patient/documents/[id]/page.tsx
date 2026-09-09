import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { DocumentViewer } from "@/components/patient/documents/DocumentViewer";
import { getStoredPatientDocumentById, deleteStoredPatientDocument } from "@/data/mock";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export default async function PatientDocumentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@jivyya.com";
  const patientName = user?.firstName
    ? `${user.firstName} ${user.lastName || ""}`.trim()
    : (userEmail.split("@")[0] || "Patient");

  const document = getStoredPatientDocumentById(id);

  if (!document) {
    notFound();
  }

  return (
    <DashboardShell role="patient" userEmail={userEmail}>
      <div className="space-y-6">
        <DocumentViewer
          document={document}
          onBack={() => window.location.href = "/dashboard/patient/documents"}
          onDownload={() => {
            if (document.storageUrl) {
              const a = window.document.createElement("a");
              a.href = document.storageUrl;
              a.download = document.name;
              a.click();
            }
          }}
          onRename={() => {
            const newName = prompt("Enter new name:", document.name);
            if (newName && newName !== document.name) {
              // In a real app, this would call an API
              alert("Rename functionality would call backend API");
            }
          }}
          onDelete={() => {
            if (confirm(`Are you sure you want to delete "${document.name}"? This cannot be undone.`)) {
              deleteStoredPatientDocument(document.id);
              window.location.href = "/dashboard/patient/documents";
            }
          }}
          onReprocess={() => {
            alert("Reprocess functionality would call backend API");
          }}
        />
      </div>
    </DashboardShell>
  );
}