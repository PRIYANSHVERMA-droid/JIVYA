import { NextResponse } from "next/server";
import { seedInitialDataIfEmpty } from "@/lib/db/seed";
import { isMongoConnected } from "@/lib/db/mongodb";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const connected = await isMongoConnected();
    if (!connected) {
      return NextResponse.json(
        {
          success: false,
          error: "MongoDB is not currently connected. Please check your MONGODB_URI in .env.local",
        },
        { status: 503 }
      );
    }

    await seedInitialDataIfEmpty();
    return NextResponse.json({ success: true, message: "MongoDB initial data verified/seeded successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return POST();
}
