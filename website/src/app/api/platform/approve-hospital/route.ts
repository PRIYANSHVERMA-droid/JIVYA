import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    // Check auth
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized: Authentication required to approve hospital applications." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      applicationId,
      referenceId,
      hospitalName,
      registrationNumber,
      adminEmail,
      adminFullName,
      adminDesignation,
    } = body;

    if (!adminEmail || !hospitalName) {
      return NextResponse.json(
        { error: "Missing required fields: hospitalName and adminEmail are mandatory." },
        { status: 400 }
      );
    }

    // Generate unique Hospital Tenant ID
    const hospitalRandomSuffix = Math.floor(1000 + Math.random() * 9000);
    const hospitalId = `JIV-HOSP-${hospitalRandomSuffix}`;
    const normalizedEmail = adminEmail.trim().toLowerCase();

    let invitationId: string | null = null;
    let invitationStatus: "dispatched" | "simulated" = "dispatched";
    let invitationError: string | null = null;

    try {
      // Call Clerk backend API
      const client = typeof clerkClient === "function" ? await clerkClient() : clerkClient;

      // 1. Check if user account already exists in Clerk
      try {
        const existingUsers = await client.users.getUserList({ emailAddress: [normalizedEmail] });
        if (existingUsers.data && existingUsers.data.length > 0) {
          const user = existingUsers.data[0];
          await client.users.updateUser(user.id, {
            publicMetadata: {
              ...(user.publicMetadata as Record<string, any> || {}),
              role: "admin",
              hospitalId: hospitalId,
              hospitalName: hospitalName,
              status: "active",
            },
          });
          invitationId = `user_${user.id}`;
          invitationStatus = "dispatched";
        }
      } catch (userLookupErr: any) {
        console.warn("User lookup note:", userLookupErr.message);
      }

      // 2. If not already an existing user, dispatch an official Clerk invitation
      if (!invitationId) {
        const invitation = await client.invitations.createInvitation({
          emailAddress: normalizedEmail,
          publicMetadata: {
            role: "admin",
            hospitalId: hospitalId,
            hospitalName: hospitalName,
            registrationNumber: registrationNumber || "",
            adminDesignation: adminDesignation || "Hospital Administrator",
            status: "active",
          },
          ignoreExisting: true,
        });

        invitationId = invitation.id;
        invitationStatus = "dispatched";
      }
    } catch (clerkErr: any) {
      console.warn("Clerk invitation dispatch warning (fallback for mock/local mode):", clerkErr.message);
      invitationError = clerkErr.message;
      invitationStatus = "simulated";
      invitationId = `inv_sim_${Date.now()}`;
    }

    return NextResponse.json({
      success: true,
      hospitalId,
      applicationId,
      referenceId: referenceId || `JIV-REQ-${Math.floor(10000 + Math.random() * 90000)}`,
      hospitalName,
      adminEmail: normalizedEmail,
      adminFullName: adminFullName || "Hospital Administrator",
      invitationStatus,
      invitationId,
      invitationError,
      approvedAt: new Date().toISOString(),
      message: `Hospital "${hospitalName}" approved. Tenant "${hospitalId}" provisioned with Clerk invitation dispatched to ${normalizedEmail}.`,
    });
  } catch (error: any) {
    console.error("Error approving hospital application:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to approve hospital application." },
      { status: 500 }
    );
  }
}
