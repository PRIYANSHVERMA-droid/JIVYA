import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { MedicalRecordsView } from "@/components/patient/records-view";

export const dynamic = "force-dynamic";

export default async function PatientRecordsPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@jivyya.com";
  const patientName = user?.firstName
    ? `${user.firstName} ${user.lastName || ""}`.trim()
    : (userEmail.split("@")[0] || "Patient");

  return (
    <DashboardShell role="patient" userEmail={userEmail}>
      <MedicalRecordsView patientName={patientName} />
    </DashboardShell>
  );
}
