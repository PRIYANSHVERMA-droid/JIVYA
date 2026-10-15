import { NextResponse } from "next/server";
import { seedInitialDataIfEmpty } from "@/lib/db/seed";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await seedInitialDataIfEmpty();
    return NextResponse.json({ success: true, message: "Initial healthcare data initialized successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return POST();
}
