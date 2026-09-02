import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PlatformAdminConsole } from "@/components/admin/platform-admin-console";

export default async function PlatformAdminDashboardPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "platform.admin@jivyya.com";
  const adminName = user?.firstName ? `${user.firstName} ${user.lastName || ""}` : "Platform Super Admin";

  return (
    <DashboardShell role="super_admin" userEmail={userEmail}>
      <PlatformAdminConsole adminName={adminName} />
    </DashboardShell>
  );
}
