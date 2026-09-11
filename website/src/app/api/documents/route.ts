import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoPatientDocument } from "@/lib/db/models";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const documentType = searchParams.get("type");
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "100", 10);

    const query: Record<string, any> = {};
    if (patientId) query.patientId = patientId;
    if (documentType) query.documentType = documentType;
    if (status) query.status = status;

    const db = await getDatabase();
    const rawDocs = await db
      .collection<MongoPatientDocument>(COLLECTIONS.DOCUMENTS)
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    const documents = rawDocs.map((doc) => ({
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
    }));

    return NextResponse.json({ success: true, documents });
  } catch (error: any) {
    console.error("[MongoDB Get Documents Error]:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch documents", documents: [] },
      { status: 500 }
    );
  }
}
