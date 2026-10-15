import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDatabase, getFileStore } from "@/lib/db/store";
import { COLLECTIONS, PatientDocumentRecord } from "@/lib/db/models";
import { DocumentType, DocumentFileKind, ExtractedMedicalData } from "@/types/healthcare";

export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

function generateExtractedData(fileName: string, _kind: DocumentFileKind, type?: DocumentType): ExtractedMedicalData {
  const baseTitle = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
  const isPrescription = type === "prescription" || /rx|presc/i.test(fileName);
  const isLab = type === "lab_report" || type === "diagnostic_report" || /lab|blood|cbc|lipid/i.test(fileName);

  return {
    documentTitle: isPrescription ? "Prescription Document" : isLab ? "Diagnostic & Lab Report" : baseTitle,
    documentDate: new Date().toISOString().split("T")[0],
    summary: isPrescription
      ? "Prescription uploaded to health locker. Ready for clinical extraction."
      : isLab
      ? "Diagnostic report uploaded to health locker. Ready for clinical extraction."
      : "Medical document archived in patient digital health locker.",
    parameters: [],
    extractedAt: new Date().toISOString(),
    source: "uploaded_document",
  };
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth().catch(() => ({ userId: null }));
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const patientId = (formData.get("patientId") as string) || userId;
    const documentType = (formData.get("documentType") as DocumentType) || "other";
    const hospitalId = (formData.get("hospitalId") as string) || undefined;

    if (!patientId) {
      return NextResponse.json({ success: false, error: "Patient ID is required" }, { status: 400 });
    }

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: "File exceeds 25 MB size limit" },
        { status: 400 }
      );
    }

    const isImage = file.type.startsWith("image/") || /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name);
    const kind: DocumentFileKind = isImage ? "image" : "pdf";
    const mimeType = file.type || (isImage ? "image/jpeg" : "application/pdf");

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Save file buffer in memory file store
    const fileId = `file_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const fileStore = getFileStore();
    await fileStore.saveFile(fileId, file.name, buffer, mimeType, {
      patientId,
      documentType,
      hospitalId,
      fileSize: file.size,
      uploadedAt: new Date(),
    });

    const docId = `DOC-${Date.now()}`;
    const storageUrl = `/api/files/${fileId}`;
    const thumbnailUrl = isImage ? storageUrl : undefined;

    const extractedData = generateExtractedData(file.name, kind, documentType);

    const docRecord: PatientDocumentRecord = {
      id: docId,
      name: file.name,
      kind,
      mimeType,
      sizeBytes: file.size,
      pageCount: kind === "pdf" ? 1 : undefined,
      documentType,
      documentTypeSource: documentType ? "manual" : "auto",
      status: "ready_for_review",
      uploadedAt: new Date().toISOString(),
      documentDate: new Date().toISOString().split("T")[0],
      patientId,
      hospitalId,
      storageUrl,
      thumbnailUrl,
      extractedData,
      gridFsFileId: fileId,
      fileId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const db = await getDatabase();
    await db.collection<PatientDocumentRecord>(COLLECTIONS.DOCUMENTS).insertOne(docRecord);

    return NextResponse.json(
      {
        success: true,
        document: {
          id: docRecord.id,
          name: docRecord.name,
          kind: docRecord.kind,
          mimeType: docRecord.mimeType,
          sizeBytes: docRecord.sizeBytes,
          pageCount: docRecord.pageCount,
          documentType: docRecord.documentType,
          documentTypeSource: docRecord.documentTypeSource,
          status: docRecord.status,
          uploadedAt: docRecord.uploadedAt,
          documentDate: docRecord.documentDate,
          patientId: docRecord.patientId,
          hospitalId: docRecord.hospitalId,
          storageUrl: docRecord.storageUrl,
          thumbnailUrl: docRecord.thumbnailUrl,
          extractedData: docRecord.extractedData,
          gridFsFileId: docRecord.gridFsFileId,
          fileId: docRecord.fileId,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("[Document Upload Error]:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to upload document",
      },
      { status: 500 }
    );
  }
}
