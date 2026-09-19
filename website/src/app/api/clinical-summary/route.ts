import { NextRequest, NextResponse } from "next/server";
import { CLINICAL_SUMMARY_API_BASE_URL } from "@/lib/clinical-summary-config";

export const dynamic = "force-dynamic";

const MODEL_6_TIMEOUT_MS = 90_000;
const HEALTH_TIMEOUT_MS = 10_000;

async function callModel6(path: string, init: RequestInit, timeoutMs: number) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(`${CLINICAL_SUMMARY_API_BASE_URL}${path}`, {
      ...init,
      signal: controller.signal,
      cache: "no-store",
    });
  } finally {
    clearTimeout(timeout);
  }
}

function getExternalError(payload: any) {
  if (typeof payload?.detail === "string") return payload.detail;
  if (typeof payload?.error === "string") return payload.error;
  return "Clinical summary service is currently unavailable.";
}

export async function GET() {
  try {
    const response = await callModel6("/health", { method: "GET" }, HEALTH_TIMEOUT_MS);
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        { error: "Clinical summary service is currently unavailable." },
        { status: 503 }
      );
    }

    return NextResponse.json(payload);
  } catch (error) {
    console.error("[Clinical Summary Health Check Error]:", error);
    return NextResponse.json(
      { error: "Clinical summary service is currently unavailable." },
      { status: 503 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const conversation = Array.isArray(body?.conversation)
      ? body.conversation.filter(
          (message: any) =>
            typeof message?.role === "string" &&
            typeof message?.text === "string" &&
            message.text.trim().length > 0
        )
      : [];

    if (conversation.length === 0) {
      return NextResponse.json(
        { error: "A conversation is required to generate a clinical summary." },
        { status: 400 }
      );
    }

    const modelConversation = conversation.map((m: any) => ({
      role: m.role === "patient" ? "user" : m.role,
      content: m.text || m.content || "",
    }));

    const response = await callModel6(
      "/api/clinical/analyze",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversation: modelConversation }),
      },
      MODEL_6_TIMEOUT_MS
    );
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      console.error("[Clinical Summary API Error]:", response.status, payload);
      return NextResponse.json(
        { error: "Clinical summary service is currently unavailable." },
        { status: 503 }
      );
    }

    const summaryText =
      payload?.structured_summary?.doctor_facing_summary ||
      payload?.summary ||
      (typeof payload?.structured_summary === "string" ? payload.structured_summary : null) ||
      (payload?.extracted_information?.text ? `Clinical Summary: ${payload.extracted_information.text}` : null);

    if (!summaryText) {
      console.error("[Clinical Summary API Invalid Response]:", payload);
      return NextResponse.json(
        { error: "Clinical summary service returned an invalid response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ summary: summaryText });
  } catch (error) {
    console.error("[Clinical Summary Request Error]:", error);
    const message = error instanceof Error && error.name === "AbortError"
      ? "Clinical summary generation timed out. Please try again."
      : "Clinical summary service is currently unavailable.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
