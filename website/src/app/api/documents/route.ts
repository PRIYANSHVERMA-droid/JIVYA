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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const doc = body.document || body;

    if (!doc.id || !doc.name) {
      return NextResponse.json(
        { success: false, error: "Missing document id or name" },
        { status: 400 }
      );
    }

    const docRecord: MongoPatientDocument = {
      id: doc.id,
      name: doc.name,
      kind: doc.kind || "pdf",
      mimeType: doc.mimeType || "application/pdf",
      sizeBytes: doc.sizeBytes || 1024 * 48,
      pageCount: doc.pageCount || 1,
      documentType: doc.documentType || "prescription",
      documentTypeSource: doc.documentTypeSource || "auto",
      status: doc.status || "processed",
      uploadedAt: doc.uploadedAt || new Date().toISOString(),
      documentDate: doc.documentDate || new Date().toISOString().split("T")[0],
      patientId: doc.patientId || "pat-current",
      hospitalId: doc.hospitalId || "hosp-001",
      storageUrl: doc.storageUrl || "/dashboard/patient/prescriptions",
      thumbnailUrl: doc.thumbnailUrl,
      extractedData: doc.extractedData,
      gridFsFileId: doc.gridFsFileId || "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    try {
      const db = await getDatabase();
      await db.collection<MongoPatientDocument>(COLLECTIONS.DOCUMENTS).updateOne(
        { id: doc.id },
        { $set: docRecord },
        { upsert: true }
      );
    } catch (dbErr: any) {
      console.warn("[Documents POST] MongoDB persist failed, continuing:", dbErr?.message || dbErr);
    }

    return NextResponse.json({ success: true, document: docRecord }, { status: 201 });
  } catch (error: any) {
    console.error("[Documents POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
