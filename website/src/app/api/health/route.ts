import { NextResponse } from "next/server";
import { isMongoConnected } from "@/lib/db/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const connected = await isMongoConnected();

  return NextResponse.json(
    {
      ok: connected,
      mongodb: connected ? "connected" : "unavailable",
      environment: process.env.NODE_ENV,
    },
    { status: connected ? 200 : 503 }
  );
}
