import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isDoctorRoute = createRouteMatcher(["/dashboard/doctor(.*)"]);
const isAdminRoute = createRouteMatcher(["/dashboard/admin(.*)"]);
const isPatientRoute = createRouteMatcher(["/dashboard/patient(.*)"]);
const isPlatformAdminRoute = createRouteMatcher(["/dashboard/platform-admin(.*)"]);
const isPublicRoute = createRouteMatcher([
  "/",
  "/doctors(.*)",
  "/patients(.*)",
  "/hospitals(.*)",
  "/get-started(.*)",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/unauthorized(.*)",
  "/api/webhooks/clerk(.*)",
  "/api/auth/abdm(.*)",
  "/api/abdm/webhook(.*)",
  "/api/platform(.*)",
  "/api/data(.*)",
  "/api/ocr(.*)",
  "/api/documents(.*)",
  "/api/support(.*)",
  "/api/contact(.*)",
  "/privacy(.*)",
  "/terms(.*)",
  "/consent(.*)",
  "/security(.*)",
  "/accessibility(.*)",
  "/disclaimer(.*)",
  "/cookies(.*)",
  "/contact(.*)",
  "/help(.*)",
  "/support(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  // Allow public routes
  if (isPublicRoute(req)) {
    return NextResponse.next();
  }

  const { userId, sessionClaims, redirectToSignIn } = await auth();

  // If user is not authenticated, redirect to unified sign in
  if (!userId) {
    return redirectToSignIn({ returnBackUrl: req.url });
  }

  const claims = sessionClaims as Record<string, any> | undefined;
  const role =
    claims?.metadata?.role ||
    claims?.publicMetadata?.role ||
    claims?.public_metadata?.role ||
    claims?.role;

  // Protect Doctor Dashboard
  if (isDoctorRoute(req) && role && role !== "doctor") {
    const url = new URL("/unauthorized", req.url);
    url.searchParams.set("requiredRole", "doctor");
    url.searchParams.set("currentRole", role);
    return NextResponse.redirect(url);
  }

  // Protect Admin Dashboard
  if (isAdminRoute(req) && role && role !== "admin" && role !== "super_admin") {
    const url = new URL("/unauthorized", req.url);
    url.searchParams.set("requiredRole", "admin");
    url.searchParams.set("currentRole", role);
    return NextResponse.redirect(url);
  }

  // Protect Platform Super Admin Dashboard (Strictly super_admin only)
  if (isPlatformAdminRoute(req) && role && role !== "super_admin") {
    if (role === "admin") {
      return NextResponse.redirect(new URL("/dashboard/admin", req.url));
    }
    const url = new URL("/unauthorized", req.url);
    url.searchParams.set("requiredRole", "super_admin");
    url.searchParams.set("currentRole", role);
    return NextResponse.redirect(url);
  }

  // Protect Patient Dashboard
  if (isPatientRoute(req) && role && role !== "patient") {
    // If role is explicitly doctor, admin or super_admin, redirect them to their respective dashboard instead
    if (role === "doctor") return NextResponse.redirect(new URL("/dashboard/doctor", req.url));
    if (role === "super_admin") return NextResponse.redirect(new URL("/dashboard/platform-admin", req.url));
    if (role === "admin") return NextResponse.redirect(new URL("/dashboard/admin", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
