import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { AssistantView } from "@/components/patient/assistant-view";

export const dynamic = "force-dynamic";

export default async function PatientAssistantPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@jivyya.com";
  return <DashboardShell role="patient" userEmail={userEmail}><AssistantView /></DashboardShell>;
}
