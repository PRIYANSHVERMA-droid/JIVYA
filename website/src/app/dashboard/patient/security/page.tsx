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
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@jivyya.com";
  const patientName = user?.firstName
    ? `${user.firstName} ${user.lastName || ""}`.trim()
    : (user?.username || userEmail.split("@")[0] || "Patient");

  // Read ABHA & clinical metadata stored in Clerk publicMetadata
  const metadata = (user?.publicMetadata || {}) as Record<string, any>;
  const abhaId = (metadata.abhaId as string) || "";
  const abhaAddress = (metadata.abhaAddress as string) || "";
  const isAbhaVerified = metadata.isAbhaVerified !== undefined ? Boolean(metadata.isAbhaVerified) : false;
  const gender = (metadata.gender as string) || "";
  const dob = (metadata.dob as string) || "";
  const mobile = (metadata.mobile as string) || "";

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
