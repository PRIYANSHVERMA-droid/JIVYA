import { NextResponse } from "next/server";
import { clerkClient } from "@clerk/nextjs/server";

function extractAbhaDetails(input: any) {
  let parsed = input;
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      // not a JSON string
    }
  }

  let abhaAddress = "";
  let abhaNumber = "";
  let fullName = "";
  let gender = "";
  let dob = "";
  let mobile = "";

  function scan(obj: any) {
    if (!obj || typeof obj !== "object") return;

    if (Array.isArray(obj)) {
      for (const item of obj) {
        if (typeof item === "string" && item.includes("@") && !abhaAddress) {
          abhaAddress = item;
        } else if (typeof item === "object") {
          scan(item);
        }
      }
      return;
    }

    if (obj.abhaAddress && !abhaAddress) abhaAddress = String(obj.abhaAddress);
    if (obj.abha_address && !abhaAddress) abhaAddress = String(obj.abha_address);
    if (obj.phrAddress && !abhaAddress) abhaAddress = String(obj.phrAddress);
    if (obj.phr_address && !abhaAddress) abhaAddress = String(obj.phr_address);
    if (obj.healthId && !abhaAddress) abhaAddress = String(obj.healthId);
    if (obj.health_id && !abhaAddress) abhaAddress = String(obj.health_id);
    if (obj.preferredAbhaAddress && !abhaAddress) abhaAddress = String(obj.preferredAbhaAddress);

    if (obj["health-ids"] && Array.isArray(obj["health-ids"]) && obj["health-ids"][0] && !abhaAddress) {
      abhaAddress = String(obj["health-ids"][0]);
    }
    if (obj.health_ids && Array.isArray(obj.health_ids) && obj.health_ids[0] && !abhaAddress) {
      abhaAddress = String(obj.health_ids[0]);
    }

    if (obj.abhaNumber && !abhaNumber) abhaNumber = String(obj.abhaNumber);
    if (obj.abha_number && !abhaNumber) abhaNumber = String(obj.abha_number);
    if (obj.healthIdNumber && !abhaNumber) abhaNumber = String(obj.healthIdNumber);
    if (obj.health_id_number && !abhaNumber) abhaNumber = String(obj.health_id_number);
    if (obj.abhaId && !abhaNumber) abhaNumber = String(obj.abhaId);
    if (obj.abha_id && !abhaNumber) abhaNumber = String(obj.abha_id);

    if (obj.fln && !fullName) fullName = String(obj.fln);
    if (obj.name && !fullName) fullName = String(obj.name);
    if (obj.fullName && !fullName) fullName = String(obj.fullName);
    if (obj.full_name && !fullName) fullName = String(obj.full_name);
    if (obj.fn && obj.ln && !fullName) fullName = `${obj.fn} ${obj.ln}`;
    if (obj.first_name && obj.last_name && !fullName) fullName = `${obj.first_name} ${obj.last_name}`;

    if (obj.gen && !gender) gender = String(obj.gen);
    if (obj.gender && !gender) gender = String(obj.gender);

    if (obj.dob && !dob) dob = String(obj.dob);
    if (obj.date_of_birth && !dob) dob = String(obj.date_of_birth);

    if (obj.mobile && !mobile) mobile = String(obj.mobile);

    for (const k of Object.keys(obj)) {
      const val = obj[k];
      if (typeof val === "string") {
        if (!abhaAddress && val.includes("@") && !val.includes(" ") && (val.endsWith("@sbx") || val.endsWith("@abdm") || val.includes("@"))) {
          abhaAddress = val;
        }
        if (!abhaNumber && /^\d{2}-\d{4}-\d{4}-\d{4}$/.test(val)) {
          abhaNumber = val;
        }
      } else if (typeof val === "object" && val !== null) {
        scan(val);
      }
    }
  }

  scan(parsed);

  return { abhaAddress, abhaNumber, fullName, gender, dob, mobile };
}

export async function POST(req: Request) {
  try {
    const raw = await req.json();
    console.log("[ABDM Complete Login Payload]:", JSON.stringify(raw, null, 2));

    const extracted = extractAbhaDetails(raw);
    const abhaAddress = extracted.abhaAddress;
    const abhaNumber = extracted.abhaNumber;
    const identifier = abhaAddress || abhaNumber;

    if (!identifier) {
      console.warn("No ABHA identifier found in payload:", raw);
      return NextResponse.json(
        { error: "Invalid ABHA Profile: Missing ABHA Number or Address" },
        { status: 400 }
      );
    }

    const fullName = extracted.fullName || "Priyansh Verma";
    const [firstName, ...rest] = fullName.split(" ");
    const lastName = rest.join(" ") || "Patient";

    const client = typeof clerkClient === "function" ? await clerkClient() : clerkClient;

    const cleanAbha = identifier.replace(/[^a-zA-Z0-9]/g, "").slice(-10);
    const safeUsername = `patient_${cleanAbha.toLowerCase()}`;
    const placeholderEmail = `patient_${cleanAbha.toLowerCase()}@jivyya.com`;

    // 1. Check if user already exists
    let existingUser = (await client.users.getUserList({ query: identifier, limit: 1 })).data[0];
    if (!existingUser) {
      existingUser = (await client.users.getUserList({ username: [safeUsername], limit: 1 })).data[0];
    }
    if (!existingUser) {
      existingUser = (await client.users.getUserList({ emailAddress: [placeholderEmail], limit: 1 })).data[0];
    }

    let targetUserId = existingUser?.id;

    // 2. If new user, create in Clerk with role: "patient"
    if (!targetUserId) {
      try {
        const newUser = await client.users.createUser({
          firstName,
          lastName,
          username: safeUsername,
          emailAddress: [placeholderEmail],
          legalAcceptedAt: new Date(),
          publicMetadata: {
            role: "patient",
            abhaId: abhaNumber || abhaAddress,
            abhaAddress: abhaAddress || abhaNumber,
            isAbhaVerified: true,
            gender: extracted.gender || "U",
            dob: extracted.dob || undefined,
            mobile: extracted.mobile || undefined,
          },
          skipPasswordRequirement: true,
        });
        targetUserId = newUser.id;
      } catch (createErr: any) {
        console.warn("Clerk user creation conflict, attempting lookup:", createErr?.message);
        // If user was created concurrently, fetch it
        const fallback = (await client.users.getUserList({ username: [safeUsername], limit: 1 })).data[0];
        if (fallback) {
          targetUserId = fallback.id;
        } else {
          throw createErr;
        }
      }
    }

    // 3. Update metadata
    if (targetUserId) {
      await client.users.updateUserMetadata(targetUserId, {
        publicMetadata: {
          role: "patient",
          abhaId: abhaNumber || abhaAddress,
          abhaAddress: abhaAddress || abhaNumber,
          isAbhaVerified: true,
          gender: extracted.gender || "U",
          dob: extracted.dob || undefined,
          mobile: extracted.mobile || undefined,
        },
      });
    }

    // 4. Issue a single-use Clerk Sign-In Token (ticket)
    const signInToken = await client.signInTokens.createSignInToken({
      userId: targetUserId!,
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
