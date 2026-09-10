import { NextResponse } from "next/server";
import { clerkClient } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const profile = body.profile || body;

    const abhaNumber =
      profile.abhaNumber ||
      profile.healthIdNumber ||
      profile.health_id_number ||
      profile.abhaId;

    const abhaAddress =
      profile.abhaAddress ||
      profile.healthId ||
      profile.health_id ||
      profile.phrAddress;

    if (!abhaNumber && !abhaAddress) {
      return NextResponse.json(
        { error: "Invalid ABHA Profile: Missing ABHA Number or Address" },
        { status: 400 }
      );
    }

    const fullName = profile.name || profile.fullName || "Verified Patient";
    const [firstName, ...rest] = fullName.split(" ");
    const lastName = rest.join(" ") || "Patient";

    const client = typeof clerkClient === "function" ? await clerkClient() : clerkClient;

    // 1. Check if user with this ABHA number already exists
    const existingUsers = await client.users.getUserList({
      query: abhaNumber || abhaAddress,
      limit: 1,
    });

    let targetUserId = existingUsers.data[0]?.id;

    // 2. If new user, create in Clerk with role: "patient"
    if (!targetUserId) {
      const cleanAbha = (abhaNumber || abhaAddress || Date.now().toString()).replace(/[^a-zA-Z0-9]/g, "").slice(-10);
      const safeUsername = `patient_${cleanAbha.toLowerCase()}`;
      const placeholderEmail = `patient_${cleanAbha.toLowerCase()}@jivyya.com`;

      const newUser = await client.users.createUser({
        firstName,
        lastName,
        username: safeUsername,
        emailAddress: [placeholderEmail],
        legalAcceptedAt: new Date(),
        publicMetadata: {
          role: "patient",
          abhaId: abhaNumber,
          abhaAddress: abhaAddress,
          isAbhaVerified: true,
          gender: profile.gender || "U",
          dob: profile.dob || (profile.yearOfBirth ? `${profile.yearOfBirth}-${profile.monthOfBirth || '01'}-${profile.dayOfBirth || '01'}` : undefined),
        },
        skipPasswordRequirement: true,
      });
      targetUserId = newUser.id;
    } else {
      // 3. Update existing user's metadata with verified ABHA information
      await client.users.updateUserMetadata(targetUserId, {
        publicMetadata: {
          ...existingUsers.data[0].publicMetadata,
          role: existingUsers.data[0].publicMetadata?.role || "patient",
          abhaId: abhaNumber,
          abhaAddress: abhaAddress,
          isAbhaVerified: true,
        },
      });
    }

    // 4. Issue a single-use Clerk Sign-In Token (ticket)
    const signInToken = await client.signInTokens.createSignInToken({
      userId: targetUserId,
      expiresInSeconds: 300,
    });

    return NextResponse.json({
      success: true,
      token: signInToken.token,
      profile: {
        name: fullName,
        abhaNumber,
        abhaAddress,
      },
    });
  } catch (error: any) {
    console.error("Clerk ABDM sync error details:", JSON.stringify(error, Object.getOwnPropertyNames(error)));
    const detailedMessage =
      error?.errors?.[0]?.longMessage ||
      error?.errors?.[0]?.message ||
      error?.message ||
      "Failed to process ABHA login";
    return NextResponse.json(
      { error: detailedMessage },
      { status: 500 }
    );
  }
}
