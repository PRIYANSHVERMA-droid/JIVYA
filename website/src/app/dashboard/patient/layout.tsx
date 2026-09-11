import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function PatientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in?method=abha");
  }

  const role = (user.publicMetadata?.role as string | undefined)?.toLowerCase();
  if (role === "doctor") {
    redirect("/dashboard/doctor");
  } else if (role === "admin" || role === "super_admin") {
    redirect("/dashboard/admin");
  }

  const isAbhaVerified = user.publicMetadata?.isAbhaVerified;
  const abhaAddress = user.publicMetadata?.abhaAddress || user.publicMetadata?.abhaId;

  // Strict Policy: Patients must only access portal with verified ABHA ID
  if (!isAbhaVerified && !abhaAddress) {
    redirect("/sign-in?method=abha&reason=abha_required");
  }

  return <>{children}</>;
}
