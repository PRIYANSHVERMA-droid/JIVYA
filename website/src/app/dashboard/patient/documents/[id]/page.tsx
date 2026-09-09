import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { DocumentDetailView } from "@/components/patient/document-detail-view";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export default async function PatientDocumentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@jivyya.com";

  return (
    <DashboardShell role="patient" userEmail={userEmail}>
      <DocumentDetailView documentId={id} />
    </DashboardShell>
  );
}