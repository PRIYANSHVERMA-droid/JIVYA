import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDatabase, getGridFSBucket } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoPatientDocument } from "@/lib/db/models";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const db = await getDatabase();
    const doc = await db.collection<MongoPatientDocument>(COLLECTIONS.DOCUMENTS).findOne({ id });

    if (!doc) {
      return NextResponse.json({ success: false, error: "Document not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      document: {
        id: doc.id,
        name: doc.name,
        kind: doc.kind,
        mimeType: doc.mimeType,
        sizeBytes: doc.sizeBytes,
        pageCount: doc.pageCount,
        documentType: doc.documentType,
        documentTypeSource: doc.documentTypeSource,
        status: doc.status,
        uploadedAt: doc.uploadedAt,
        documentDate: doc.documentDate,
        patientId: doc.patientId,
        hospitalId: doc.hospitalId,
        storageUrl: doc.storageUrl,
        thumbnailUrl: doc.thumbnailUrl,
        extractedData: doc.extractedData,
        gridFsFileId: doc.gridFsFileId,
      },
    });
  } catch (error: any) {
    console.error("[MongoDB Get Document Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const db = await getDatabase();
    const bucket = await getGridFSBucket("medical_files");

    const doc = await db.collection<MongoPatientDocument>(COLLECTIONS.DOCUMENTS).findOne({ id });

    if (!doc) {
      return NextResponse.json({ success: false, error: "Document not found" }, { status: 404 });
    }

    // Delete file from GridFS if gridFsFileId exists
    if (doc.gridFsFileId && ObjectId.isValid(doc.gridFsFileId)) {
      try {
        await bucket.delete(new ObjectId(doc.gridFsFileId));
      } catch (gridFsErr) {
        console.warn("[GridFS Delete Warning]:", gridFsErr);
      }
    }

    // Delete metadata document
    await db.collection(COLLECTIONS.DOCUMENTS).deleteOne({ id });

    return NextResponse.json({ success: true, message: "Document deleted successfully" });
  } catch (error: any) {
    console.error("[MongoDB Delete Document Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const updates: Record<string, unknown> = {};

    if (body.extractedData) updates.extractedData = body.extractedData;
    if (body.status) updates.status = body.status;
    updates.updatedAt = new Date();

    if (Object.keys(updates).length === 1) {
      return NextResponse.json({ success: false, error: "No document updates provided" }, { status: 400 });
    }

    const db = await getDatabase();
    const result = await db.collection<MongoPatientDocument>(COLLECTIONS.DOCUMENTS).updateOne(
      { id },
      { $set: updates }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Document not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[MongoDB Update Document Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
