import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const payload = await req.json();

    // Log the incoming ABDM/HIP consent callback (matches Eka Care handleConsentGrant flow)
    console.log("[ABDM HIP Webhook] Received consent event:", JSON.stringify(payload, null, 2));

    // Acknowledge receipt of the consent or fetch request
    return NextResponse.json(
      {
        status: "SUCCESS",
        message: "Consent / Care Context event acknowledged",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[ABDM HIP Webhook Error]:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process ABDM callback" },
      { status: 500 }
    );
  }
}
