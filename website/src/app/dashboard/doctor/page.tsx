import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { DoctorWorkspace } from "@/components/doctor/doctor-workspace";

export const dynamic = "force-dynamic";

export default async function DoctorDashboardPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "doctor@jivyya.com";
  const doctorName = user?.firstName
    ? `Dr. ${user.firstName} ${user.lastName || ""}`.trim()
    : "Attending Clinician";

  return (
    <DashboardShell role="doctor" userEmail={userEmail}>
      <DoctorWorkspace doctorName={doctorName} />
    </DashboardShell>
  );
}
