import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PatientPortal } from "@/components/patient/patient-portal";

export default async function PatientDashboardPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@example.com";
  const patientName = user?.firstName ? `${user.firstName} ${user.lastName || ""}` : "Aarav Sharma";

  return (
    <DashboardShell role="patient" userEmail={userEmail}>
      <PatientPortal patientName={patientName} />
    </DashboardShell>
  );
}
