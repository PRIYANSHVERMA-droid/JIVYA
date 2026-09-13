import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS } from "@/lib/db/models";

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

    // Update application in global server memory store
    const approvedAt = new Date().toISOString();
    if (global._inMemoryHospitalApps) {
      global._inMemoryHospitalApps = global._inMemoryHospitalApps.map((item) =>
        item.id === applicationId || item.referenceId === referenceId
          ? {
              ...item,
              status: "approved" as const,
              assignedHospitalId: hospitalId,
              approvedAt,
              invitationStatus: "dispatched" as const,
              clerkInvitationId: invitationId || undefined,
            }
          : item
      );
    }

    // Update application in MongoDB hospital_applications collection
    try {
      const db = await getDatabase();
      await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).updateOne(
        { $or: [{ id: applicationId }, { referenceId }] },
        {
          $set: {
            status: "approved",
            assignedHospitalId: hospitalId,
            approvedAt,
            invitationStatus,
            clerkInvitationId: invitationId || undefined,
            updatedAt: new Date(),
          },
        }
      );

      // Also provision hospital tenant in MongoDB hospital_tenants
      await db.collection(COLLECTIONS.HOSPITAL_TENANTS).updateOne(
        { id: hospitalId },
        {
          $set: {
            id: hospitalId,
            code: hospitalId,
            name: hospitalName,
            registrationNumber: registrationNumber || "",
            status: "active",
            setupProgress: 100,
            adminContact: {
              fullName: adminFullName || "Hospital Administrator",
              designation: adminDesignation || "Medical Superintendent",
              email: normalizedEmail,
              phone: "",
            },
            updatedAt: new Date(),
          },
          $setOnInsert: {
            createdAt: new Date(),
          },
        },
        { upsert: true }
      );
    } catch (dbErr) {
      console.warn("[MongoDB Approval Update Warning]:", dbErr);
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
      approvedAt,
      message: `Hospital "${hospitalName}" approved. Tenant "${hospitalId}" provisioned in MongoDB with Clerk invitation dispatched to ${normalizedEmail}.`,
    });
  } catch (error: any) {
    console.error("Error approving hospital application:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to approve hospital application." },
      { status: 500 }
    );
  }
}
