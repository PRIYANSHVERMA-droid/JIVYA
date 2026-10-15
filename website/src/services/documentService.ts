import {
  PatientDocument,
  ExtractedMedicalData,
  QueuedDocumentFile,
  DocumentType,
  DocumentProcessingStatus,
  Prescription,
} from "@/types/healthcare";
import {
  getStoredPatientDocuments,
  saveStoredPatientDocument,
  deleteStoredPatientDocument,
  getStoredPatientDocumentById,
  getStoredPrescriptions,
} from "@/data/mock";
import { processDocumentWithOCR } from "./ocrService";

const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/heic", "image/heif"];
const ACCEPTED_PDF_TYPES = ["application/pdf"];
const ACCEPTED_TYPES = [...ACCEPTED_IMAGE_TYPES, ...ACCEPTED_PDF_TYPES];

export interface UploadProgress {
  fileId: string;
  status: DocumentProcessingStatus;
  progress: number;
  message: string;
}

export interface DocumentUploadResult {
  success: boolean;
  document?: PatientDocument;
  error?: string;
}

export async function validateFile(file: File): Promise<{ valid: boolean; error?: string; kind: "image" | "pdf" }> {
  const isImageByExt = /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name);
  const isPdfByExt = /\.pdf$/i.test(file.name);
  const isImage = ACCEPTED_IMAGE_TYPES.includes(file.type) || file.type.startsWith("image/") || isImageByExt;
  const isPdf = ACCEPTED_PDF_TYPES.includes(file.type) || isPdfByExt;

  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: `This file is larger than 20 MB.`, kind: isImage ? "image" : "pdf" };
  }

  if (isImage) {
    return { valid: true, kind: "image" };
  }

  if (isPdf) {
    return { valid: true, kind: "pdf" };
  }

  return { valid: false, error: "This file type isn't supported. Please upload JPG, PNG, HEIC, or PDF.", kind: "pdf" };
}

export async function getFilePageCount(file: File): Promise<number | undefined> {
  if (file.type === "application/pdf") {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const bytes = new Uint8Array(reader.result as ArrayBuffer);
        const content = String.fromCharCode(...bytes.slice(0, 1000));
        const pageCountMatch = content.match(/\/Count\s+(\d+)/);
        if (pageCountMatch) {
          resolve(parseInt(pageCountMatch[1], 10));
        } else {
          resolve(undefined);
        }
      };
      reader.readAsArrayBuffer(file.slice(0, 10000));
    });
  }
  return 1;
}

export function createQueuedFile(file: File, kind: "image" | "pdf", pageCount?: number): QueuedDocumentFile {
  const id = `file-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  let previewUrl: string | undefined;

  if (kind === "image") {
    previewUrl = URL.createObjectURL(file);
  }

  return {
    id,
    file,
    kind,
    previewUrl,
    pageCount,
    documentTypeSource: "auto",
  };
}

export async function uploadMedicalDocument(
  file: File,
  documentType?: DocumentType,
  onProgress?: (progress: UploadProgress) => void,
  patientId?: string
): Promise<DocumentUploadResult> {
  const validation = await validateFile(file);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  const pageCount = await getFilePageCount(file);
  const kind = validation.kind;

  onProgress?.({
    fileId: file.name,
    status: "uploading",
    progress: 20,
    message: "Uploading file to server...",
  });

  let newDoc: PatientDocument | undefined;

  try {
    const formData = new FormData();
    formData.append("file", file);
    if (documentType) formData.append("documentType", documentType);
    if (patientId) formData.append("patientId", patientId);

    const res = await fetch("/api/documents/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      if (data.success && data.document) {
        newDoc = data.document;
      }
    }
  } catch (err) {
    console.warn("[DocumentService] Direct server upload error, using local fallback:", err);
  }

  if (!newDoc) {
    // Local fallback if API is unreachable or during offline mode
    let dataUrl: string | undefined;
    if (typeof window !== "undefined" && file.size < 2 * 1024 * 1024) {
      try {
        dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      } catch {
        dataUrl = undefined;
      }
    }

    const effectiveStorageUrl = dataUrl || (typeof window !== "undefined" ? URL.createObjectURL(file) : "");
    const effectiveThumbnailUrl = kind === "image" ? effectiveStorageUrl : undefined;

    newDoc = {
      id: `DOC-${Date.now()}`,
      name: file.name,
      kind,
      mimeType: file.type || (kind === "image" ? "image/jpeg" : "application/pdf"),
      sizeBytes: file.size,
      pageCount,
      documentType: documentType || "other",
      documentTypeSource: documentType ? "manual" : "auto",
      status: "ready_for_review",
      uploadedAt: new Date().toISOString(),
      documentDate: new Date().toISOString().split("T")[0],
      patientId: patientId || "",
      hospitalId: undefined,
      storageUrl: effectiveStorageUrl,
      thumbnailUrl: effectiveThumbnailUrl,
      extractedData: generateBasicExtractedData(file.name, kind, documentType),
    };
  }

  // Invoke OCR extraction (PaddleOCR + Medical Structurer)
  onProgress?.({
    fileId: file.name,
    status: "processing",
    progress: 70,
    message: "Extracting clinical details via PaddleOCR...",
  });

  const ocrResult = await processDocumentWithOCR(file);

  if (newDoc) {
    const existingExtracted = newDoc.extractedData;

    // Only merge OCR data if extraction actually returned meaningful results
    const hasOCRData = ocrResult.success &&
      ocrResult.source !== "ocr_unavailable" &&
      (ocrResult.structuredInfo.diagnosis ||
       ocrResult.structuredInfo.doctor ||
       ocrResult.structuredInfo.patient?.name ||
       (ocrResult.structuredInfo.medications && ocrResult.structuredInfo.medications.length > 0) ||
      (ocrResult.parameters && ocrResult.parameters.length > 0) ||
      Boolean(ocrResult.structuredInfo.rawText?.trim()));

    if (hasOCRData) {
      const patientName = ocrResult.structuredInfo.patient?.name || "";
      const doctorName = ocrResult.structuredInfo.doctor || "";
      const diagnosis = ocrResult.structuredInfo.diagnosis || "";

      newDoc.extractedData = {
        documentTitle: existingExtracted?.documentTitle || file.name.replace(/\.[^.]+$/, "").replace(/[_-]/g, " "),
        documentDate: newDoc.documentDate || new Date().toISOString().split("T")[0],
        summary: diagnosis
          ? `${diagnosis}${doctorName ? ` (Prescribed by ${doctorName})` : ""}. ${ocrResult.structuredInfo.medications?.length || 0} medications extracted.`
          : ocrResult.structuredInfo.rawText
          ? "Text extracted from the image. Review the raw OCR output below for the detected content."
          : (existingExtracted?.summary || "Document processed successfully."),
        parameters: ocrResult.parameters && ocrResult.parameters.length > 0
          ? ocrResult.parameters
          : (existingExtracted?.parameters || []),
        structuredMedicalInfo: ocrResult.structuredInfo,
        extractedAt: new Date().toISOString(),
        source: "uploaded_document",
      };
    } else {
      // OCR unavailable or returned no data — keep basic file metadata only
      newDoc.extractedData = {
        documentTitle: existingExtracted?.documentTitle || file.name.replace(/\.[^.]+$/, "").replace(/[_-]/g, " "),
        documentDate: newDoc.documentDate || new Date().toISOString().split("T")[0],
        summary: existingExtracted?.summary || "Document uploaded successfully. Start the OCR server to extract medical data.",
        parameters: existingExtracted?.parameters || [],
        extractedAt: new Date().toISOString(),
        source: "uploaded_document",
      };
    }

    if (newDoc.id.startsWith("DOC-") && typeof window !== "undefined") {
      try {
        await fetch(`/api/documents/${encodeURIComponent(newDoc.id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            extractedData: newDoc.extractedData,
            status: hasOCRData ? "processed" : "ready_for_review",
          }),
        });
      } catch (persistError) {
        console.warn("[DocumentService] Failed to persist OCR result:", persistError);
      }
    }
  }

  saveStoredPatientDocument(newDoc);

  onProgress?.({
    fileId: file.name,
    status: "ready_for_review",
    progress: 100,
    message: "✓ Document processed",
  });

  return { success: true, document: newDoc };
}

export async function uploadMultipleDocuments(
  files: QueuedDocumentFile[],
  onProgress?: (progress: UploadProgress) => void
): Promise<DocumentUploadResult[]> {
  const results: DocumentUploadResult[] = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const progress: UploadProgress = {
      fileId: file.id,
      status: "uploading",
      progress: 0,
      message: `Uploading ${i + 1} of ${files.length}...`,
    };
    onProgress?.(progress);

    const result = await uploadMedicalDocument(
      file.file,
      file.documentType,
      (p) => onProgress?.({ ...p, fileId: file.id })
    );

    results.push(result);

    if (result.success) {
      onProgress?.({
        fileId: file.id,
        status: "ready_for_review",
        progress: 100,
        message: "Document ready for review",
      });
    } else {
      onProgress?.({
        fileId: file.id,
        status: "failed",
        progress: 100,
        message: result.error || "Upload failed",
      });
    }
  }

  return results;
}

export function formatPrescriptionDocName(date: string, doctorName: string): string {
  const cleanDoc = doctorName
    .replace(/^dr\.?\s+/i, "dr_")
    .replace(/[^a-zA-Z0-9_]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "")
    .toLowerCase();
  return `prescription_${date}_${cleanDoc}.pdf`;
}

export function createPrescriptionPatientDocument(rx: Prescription): PatientDocument {
  const docDate = rx.date || new Date().toISOString().split("T")[0];
  const docName = formatPrescriptionDocName(docDate, rx.doctorName);

  return {
    id: `doc-${rx.id}`,
    name: docName,
    kind: "pdf",
    mimeType: "application/pdf",
    sizeBytes: 1024 * 48,
    pageCount: 1,
    documentType: "prescription",
    documentTypeSource: "auto",
    status: "processed",
    uploadedAt: new Date().toISOString(),
    documentDate: docDate,
    patientId: rx.patientId || "",
    hospitalId: (rx as any).hospitalId,
    storageUrl: "/dashboard/patient/prescriptions",
    extractedData: {
      documentTitle: `Prescription - ${rx.doctorName}`,
      documentDate: docDate,
      summary: `Digital prescription issued by ${rx.doctorName}. Regimen: ${rx.medications
        .map((m) => `${m.name} (${m.dosage}, ${m.frequency})`)
        .join(", ")}.${
        rx.followUpRequired
          ? ` Follow-up advised in ${rx.followUpDays} days (${rx.followUpDate}).`
          : ""
      }`,
      parameters: [],
      structuredMedicalInfo: {
        doctor: rx.doctorName,
        diagnosis: rx.notes || "Clinical OPD Consultation",
        medications: rx.medications.map((m) => ({
          medicine: m.name,
          dose: m.dosage,
          frequency: m.frequency,
          duration: m.duration,
          instructions: m.instructions,
        })),
        notes: rx.notes,
        instructions: rx.followUpRequired
          ? [`Follow-up advised in ${rx.followUpDays} days (${rx.followUpDate})`]
          : undefined,
      },
      extractedAt: new Date().toISOString(),
      source: "jivyya_summary",
    },
  };
}

export function syncPrescriptionsToDocuments(): PatientDocument[] {
  if (typeof window === "undefined") return [];
  try {
    const prescriptions = getStoredPrescriptions();
    const existingDocs = getStoredPatientDocuments();
    const docMap = new Map<string, PatientDocument>();
    existingDocs.forEach((d) => docMap.set(d.id, d));

    let updated = false;
    prescriptions.forEach((rx) => {
      const docId = `doc-${rx.id}`;
      if (!docMap.has(docId)) {
        const doc = createPrescriptionPatientDocument(rx);
        docMap.set(docId, doc);
        saveStoredPatientDocument(doc);
        updated = true;

        try {
          fetch("/api/documents", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(doc),
          }).catch(() => {});
        } catch {
          // ignore
        }
      }
    });

    if (updated) {
      return Array.from(docMap.values());
    }
    return existingDocs;
  } catch (err) {
    console.warn("[DocumentService] syncPrescriptionsToDocuments error:", err);
    return getStoredPatientDocuments();
  }
}

export async function fetchPatientDocuments(patientId?: string): Promise<PatientDocument[]> {
  // Sync any local prescriptions to documents first
  syncPrescriptionsToDocuments();

  try {
    const url = patientId ? `/api/documents?patientId=${encodeURIComponent(patientId)}` : "/api/documents";
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.documents)) {
        const local = getStoredPatientDocuments();
        const map = new Map<string, PatientDocument>();
        // Add remote documents
        data.documents.forEach((d: PatientDocument) => map.set(d.id, d));
        // Merge local documents so nothing is lost
        local.forEach((d: PatientDocument) => map.set(d.id, d));
        const merged = Array.from(map.values());
        if (typeof window !== "undefined") {
          localStorage.setItem("jivyya_patient_documents", JSON.stringify(merged));
        }
        return merged;
      }
    }
  } catch (err) {
    console.warn("[DocumentService] Failed to fetch documents from server API, using local storage:", err);
  }
  return getStoredPatientDocuments();
}

export function getPatientDocuments(): PatientDocument[] {
  return getStoredPatientDocuments();
}

export async function getDocumentById(id: string): Promise<PatientDocument | null> {
  try {
    const res = await fetch(`/api/documents/${encodeURIComponent(id)}`);
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.document) {
        return data.document;
      }
    }
  } catch {
    // Fall back to local storage
  }
  return getStoredPatientDocumentById(id);
}

export async function deleteDocument(id: string): Promise<void> {
  try {
    await fetch(`/api/documents/${encodeURIComponent(id)}`, { method: "DELETE" });
  } catch (err) {
    console.warn("[DocumentService] Failed to delete from server API:", err);
  }
  deleteStoredPatientDocument(id);
}

export async function processDocument(id: string): Promise<PatientDocument | null> {
  const doc = getStoredPatientDocumentById(id);
  if (!doc) return null;

  let extractedData = doc.extractedData;
  let status: DocumentProcessingStatus = "ready_for_review";
  let extractionCompleted = false;

  if (doc.storageUrl && doc.kind === "image") {
    try {
      const response = await fetch(doc.storageUrl);
      if (!response.ok) throw new Error("Document image could not be loaded.");
      const blob = await response.blob();
      const file = new File([blob], doc.name, { type: doc.mimeType || blob.type || "image/jpeg" });
      const ocrResult = await processDocumentWithOCR(file);
      const hasText = Boolean(ocrResult.structuredInfo.rawText?.trim());
      const hasStructuredData = Boolean(
        ocrResult.structuredInfo.doctor ||
        ocrResult.structuredInfo.diagnosis ||
        ocrResult.structuredInfo.medications?.length ||
        ocrResult.parameters?.length
      );

      if (ocrResult.success && (hasText || hasStructuredData)) {
        extractedData = {
          documentTitle: doc.name.replace(/\.[^.]+$/, "").replace(/[_-]/g, " "),
          documentDate: doc.documentDate,
          summary: hasStructuredData
            ? "Clinical information extracted from the document. Review the values below for accuracy."
            : "Text extracted from the image. Review the raw OCR output below for the detected content.",
          parameters: ocrResult.parameters || [],
          structuredMedicalInfo: ocrResult.structuredInfo,
          extractedAt: new Date().toISOString(),
          source: "uploaded_document",
        };
        status = "processed";
        extractionCompleted = true;
      }
    } catch (error) {
      console.warn("[DocumentService] Reprocess OCR failed:", error);
    }
  }

  const processedDoc: PatientDocument = {
    ...doc,
    status,
    extractedData,
  };
  saveStoredPatientDocument(processedDoc);

  try {
    await fetch(`/api/documents/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ extractedData, status }),
    });
  } catch (error) {
    console.warn("[DocumentService] Failed to persist reprocessed document:", error);
  }


  if (!extractionCompleted) return null;
  return processedDoc;
}

function generateBasicExtractedData(
  fileName: string,
  kind: "image" | "pdf",
  documentType?: DocumentType
): ExtractedMedicalData {
  const baseTitle = fileName.replace(/\.[^.]+$/, "").replace(/[_-]/g, " ");
  const today = new Date().toISOString().split("T")[0];

  return {
    documentTitle: baseTitle,
    documentDate: today,
    summary: "Document uploaded and stored in health records. Ready for physician review.",
    parameters: [],
    extractedAt: new Date().toISOString(),
    source: "uploaded_document",
  };
}

export async function processUserMessage(
  message: string,
  selectedDocumentIds?: string[]
): Promise<{ response: string; context?: PatientDocument[] }> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const documents = selectedDocumentIds
    ? selectedDocumentIds.map((id) => getStoredPatientDocumentById(id)).filter(Boolean) as PatientDocument[]
    : [];

  let response = "I can help explain the information shown in your uploaded documents. Please remember that this is informational and does not replace your doctor's advice.";

  if (message.toLowerCase().includes("explain") && documents.length > 0) {
    response = `Based on your ${documents[0].documentType ? documents[0].documentType.replace("_", " ") : "document"} (${documents[0].name}), I can see it contains medical information. ${documents[0].extractedData?.summary || "The document has been uploaded and is ready for review."} Please discuss these results with your healthcare provider.`;
  } else if (message.toLowerCase().includes("summarize")) {
    response = "Here's a summary of your recent documents: " + documents.map(d => `${d.documentType || "Document"}: ${d.name}`).join(", ") + ". Would you like me to explain any specific report?";
  } else if (message.toLowerCase().includes("symptom")) {
    response = "I can help you record symptoms for your next appointment. What symptoms are you experiencing, and when did they start?";
  } else if (message.toLowerCase().includes("appointment") || message.toLowerCase().includes("prepare")) {
    response = "To prepare for your appointment, make sure you have: 1) Your recent test results uploaded here, 2) A list of current medications, 3) Any symptoms or concerns written down, 4) Questions for your doctor. Would you like help with any of these?";
  } else if (message.toLowerCase().includes("ask") || message.toLowerCase().includes("question")) {
    response = "Good questions to ask your doctor: 1) What do my test results mean? 2) Are there any changes to my medications? 3) What lifestyle changes would help? 4) When should I follow up? 5) Are there any warning signs to watch for?";
  }

  return { response, context: documents };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function isHeicSupported(): boolean {
  if (typeof window === "undefined") return false;
  const canvas = document.createElement("canvas");
  return canvas.toBlob !== undefined;
}

export function getSupportedFormats(): string[] {
  const formats = ["JPG", "PNG", "PDF"];
  if (isHeicSupported()) formats.push("HEIC");
  return formats;
}