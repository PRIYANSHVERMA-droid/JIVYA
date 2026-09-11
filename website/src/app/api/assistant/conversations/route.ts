import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoConversation } from "@/lib/db/models";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId") || userId || "pat-current";

    const db = await getDatabase();
    const rawConversations = await db
      .collection<MongoConversation>(COLLECTIONS.CONVERSATIONS)
      .find({ patientId })
      .sort({ updatedAt: -1 })
      .toArray();

    const conversations = rawConversations.map(({ _id, ...rest }) => rest);
    return NextResponse.json(conversations);
  } catch (error: any) {
    console.error("[MongoDB Conversations GET Error]:", error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    let body: any = {};
    try {
      body = await request.json();
    } catch {
      body = {};
    }

    const patientId = body.patientId || userId || "pat-current";
    const conversationId = body.id || `conv_${Date.now()}`;
    const title = body.title || "Health Consultation Chat";

    const newConversation: MongoConversation = {
      id: conversationId,
      patientId,
      title,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const db = await getDatabase();
    await db.collection<MongoConversation>(COLLECTIONS.CONVERSATIONS).insertOne(newConversation);

    const { _id, ...clean } = newConversation;
    return NextResponse.json(clean, { status: 201 });
  } catch (error: any) {
    console.error("[MongoDB Conversations POST Error]:", error);
    return NextResponse.json({ error: error.message || "Failed to create conversation" }, { status: 500 });
  }
}
