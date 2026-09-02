import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function DashboardRouterPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const role = (user.publicMetadata?.role as string | undefined)?.toLowerCase();

  // Role-based automated routing
  if (role === "doctor") {
    redirect("/dashboard/doctor");
  } else if (role === "super_admin") {
    redirect("/dashboard/platform-admin");
  } else if (role === "admin") {
    redirect("/dashboard/admin");
  } else {
    // Standard users / patients default to patient dashboard
    redirect("/dashboard/patient");
  }
}

