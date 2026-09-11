import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SecurityPrivacyHub } from "@/components/patient/security-privacy-hub";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Security, Privacy & ABHA Management | JIVYYA",
  description: "Manage ABDM ABHA connection, clinical consent artifacts, active sessions, and data permissions.",
};

export default async function PatientSecurityPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient_2732612sbx@jivyya.com";
  const patientName = user?.firstName
    ? `${user.firstName} ${user.lastName || ""}`.trim()
    : (user?.username || userEmail.split("@")[0] || "Patient");

  // Read ABHA & clinical metadata stored in Clerk publicMetadata
  const metadata = (user?.publicMetadata || {}) as Record<string, any>;
  const abhaId = (metadata.abhaId as string) || "91-1255-3273-2612";
  const abhaAddress = (metadata.abhaAddress as string) || "91125532732612@sbx";
  const isAbhaVerified = metadata.isAbhaVerified !== undefined ? Boolean(metadata.isAbhaVerified) : true;
  const gender = (metadata.gender as string) || "M";
  const dob = (metadata.dob as string) || "2005-04-25";
  const mobile = (metadata.mobile as string) || "8057898281";

  return (
    <DashboardShell role="patient" userEmail={userEmail}>
      <SecurityPrivacyHub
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
