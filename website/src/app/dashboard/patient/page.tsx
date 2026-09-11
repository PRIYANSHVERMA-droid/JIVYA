import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PatientPortal } from "@/components/patient/patient-portal";

export const dynamic = "force-dynamic";

export default async function PatientDashboardPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@jivyya.com";
  const patientName = user?.firstName
    ? `${user.firstName} ${user.lastName || ""}`.trim()
    : (userEmail.split("@")[0] || "Patient");

  const metadata = (user?.publicMetadata || {}) as Record<string, any>;
  const abhaId = (metadata.abhaId as string) || "";
  const abhaAddress = (metadata.abhaAddress as string) || "";
  const isAbhaVerified = metadata.isAbhaVerified !== undefined ? Boolean(metadata.isAbhaVerified) : false;
  const gender = (metadata.gender as string) || "";
  const dob = (metadata.dob as string) || "";
  const mobile = (metadata.mobile as string) || "";

  return (
    <DashboardShell role="patient" userEmail={userEmail}>
      <PatientPortal
        patientName={patientName}
        abhaId={abhaId}
        abhaAddress={abhaAddress}
        isAbhaVerified={isAbhaVerified}
        gender={gender}
        dob={dob}
        mobile={mobile}
      />
    </DashboardShell>
  );
}
