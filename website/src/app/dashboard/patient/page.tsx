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
  const abhaId = (metadata.abhaId as string) || "91-1255-3273-2612";
  const abhaAddress = (metadata.abhaAddress as string) || "91125532732612@sbx";
  const isAbhaVerified = metadata.isAbhaVerified !== undefined ? Boolean(metadata.isAbhaVerified) : true;
  const gender = (metadata.gender as string) || "M";
  const dob = (metadata.dob as string) || "2005-04-25";
  const mobile = (metadata.mobile as string) || "8057898281";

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
