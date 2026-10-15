import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

async function forward(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const baseUrl = process.env.JIVYYA_ASSISTANT_API_BASE_URL || "";
  if (!baseUrl) {
    return NextResponse.json(
      { error: "JIVYYA Assistant backend is not configured. Set JIVYYA_ASSISTANT_API_BASE_URL in your environment." },
      { status: 503 }
    );
  }
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) return NextResponse.json({ error: "Sign in to use JIVYYA Assistant." }, { status: 401 });
  const { path } = await context.params;
  const url = new URL(path.join("/"), `${baseUrl.replace(/\/$/, "")}/`);
  const body = request.method === "GET" || request.method === "HEAD" ? undefined : await request.text();
  try {
    const upstream = await fetch(url, { method: request.method, headers: { Authorization: `Bearer ${token}`, "Content-Type": request.headers.get("content-type") || "application/json" }, body, cache: "no-store" });
    return new NextResponse(await upstream.text(), { status: upstream.status, headers: { "Content-Type": upstream.headers.get("content-type") || "application/json" } });
  } catch { return NextResponse.json({ error: "JIVYYA Assistant is temporarily unavailable." }, { status: 503 }); }
}
export const GET = forward;
export const POST = forward;
