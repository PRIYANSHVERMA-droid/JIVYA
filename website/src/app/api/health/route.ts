import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      status: "healthy",
      service: "JIVYYA Health Platform",
      environment: process.env.NODE_ENV,
    },
    { status: 200 }
  );
}
