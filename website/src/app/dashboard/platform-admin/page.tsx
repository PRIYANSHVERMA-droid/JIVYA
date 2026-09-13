import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PlatformAdminConsole } from "@/components/admin/platform-admin-console";

export default async function PlatformAdminDashboardPage() {
  const user = await currentUser();

  const role =
    (user?.publicMetadata as any)?.role ||
    (user?.privateMetadata as any)?.role ||
    (user?.unsafeMetadata as any)?.role;

  // Strict tenant boundary: only super_admin can view platform admin
  if (role && role !== "super_admin") {
    redirect(role === "admin" ? "/dashboard/admin" : "/unauthorized?requiredRole=super_admin");
  }

  const userEmail = user?.emailAddresses[0]?.emailAddress || "platform.admin@jivyya.com";
  const adminName = user?.firstName ? `${user.firstName} ${user.lastName || ""}` : "Platform Super Admin";

  return (
    <DashboardShell role="super_admin" userEmail={userEmail}>
      <PlatformAdminConsole adminName={adminName} />
    </DashboardShell>
  );
}
