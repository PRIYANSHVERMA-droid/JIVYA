import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PrescriptionsView } from "@/components/patient/prescriptions-view";

export const dynamic = "force-dynamic";

export default async function PatientPrescriptionsPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@jivyya.com";
  const patientName = user?.firstName
    ? `${user.firstName} ${user.lastName || ""}`.trim()
    : (userEmail.split("@")[0] || "Patient");

  return (
    <DashboardShell role="patient" userEmail={userEmail}>
      <PrescriptionsView patientName={patientName} />
    </DashboardShell>
  );
}
