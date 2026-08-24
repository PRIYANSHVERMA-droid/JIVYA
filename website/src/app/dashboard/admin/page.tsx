import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { AdminConsole } from "@/components/admin/admin-console";

export default async function AdminDashboardPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "admin@jivyya.com";
  const adminName = user?.firstName ? `${user.firstName} ${user.lastName || ""}` : "System Admin";

  return (
    <DashboardShell role="admin" userEmail={userEmail}>
      <AdminConsole adminName={adminName} />
    </DashboardShell>
  );
}
