import {
  PatientDocument,
  ExtractedMedicalData,
  QueuedDocumentFile,
  DocumentType,
  DocumentProcessingStatus,
} from "@/types/healthcare";
import {
  getStoredPatientDocuments,
  saveStoredPatientDocument,
  deleteStoredPatientDocument,
  getStoredPatientDocumentById,
} from "@/data/mock";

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
  onProgress?: (progress: UploadProgress) => void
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
    progress: 0,
    message: "Uploading your records...",
  });

  await new Promise((resolve) => setTimeout(resolve, 800));

  onProgress?.({
    fileId: file.name,
    status: "processing",
    progress: 30,
    message: "Reading your document...",
  });

  await new Promise((resolve) => setTimeout(resolve, 1200));

  onProgress?.({
    fileId: file.name,
    status: "processing",
    progress: 60,
    message: "Organizing medical information...",
  });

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

  const newDoc: PatientDocument = {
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
    patientId: "pat-current",
    hospitalId: "hosp-001",
    storageUrl: effectiveStorageUrl,
    thumbnailUrl: effectiveThumbnailUrl,
    extractedData: generateMockExtractedData(file.name, kind, documentType),
  };

  saveStoredPatientDocument(newDoc);

  onProgress?.({
    fileId: file.name,
    status: "ready_for_review",
    progress: 100,
    message: "Document ready for review",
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

export function getPatientDocuments(): PatientDocument[] {
  return getStoredPatientDocuments();
}

export async function getDocumentById(id: string): Promise<PatientDocument | null> {
  return getStoredPatientDocumentById(id);
}

export async function deleteDocument(id: string): Promise<void> {
  deleteStoredPatientDocument(id);
}

export async function processDocument(id: string): Promise<PatientDocument | null> {
  const doc = getStoredPatientDocumentById(id);
  if (!doc) return null;

  const processingDoc: PatientDocument = {
    ...doc,
    status: "processing",
  };
  saveStoredPatientDocument(processingDoc);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  const processedDoc: PatientDocument = {
    ...doc,
    status: "processed",
    extractedData: generateMockExtractedData(doc.name, doc.kind, doc.documentType),
  };
  saveStoredPatientDocument(processedDoc);

  return processedDoc;
}

function generateMockExtractedData(
  fileName: string,
  kind: "image" | "pdf",
  documentType?: DocumentType
): ExtractedMedicalData {
  const baseTitle = fileName.replace(/\.[^.]+$/, "").replace(/[_-]/g, " ");
  const today = new Date().toISOString().split("T")[0];

  if (documentType === "lab_report" || fileName.toLowerCase().includes("blood") || fileName.toLowerCase().includes("lab")) {
    return {
      documentTitle: baseTitle,
      documentDate: today,
      summary: "Complete blood count and basic metabolic panel results. Hemoglobin within normal range. White blood cell count slightly elevated. Platelets normal.",
      parameters: [
        { name: "Hemoglobin", value: "13.4", unit: "g/dL", referenceRange: "12.0 - 15.5", isAbnormal: false },
        { name: "WBC", value: "7,200", unit: "/µL", referenceRange: "4,500 - 11,000", isAbnormal: false },
        { name: "Platelets", value: "2.4", unit: "lakh/µL", referenceRange: "1.5 - 4.5", isAbnormal: false },
      ],
      extractedAt: new Date().toISOString(),
      source: "uploaded_document",
    };
  }

  if (documentType === "prescription" || fileName.toLowerCase().includes("prescription") || fileName.toLowerCase().includes("rx")) {
    return {
      documentTitle: baseTitle,
      documentDate: today,
      summary: "Prescription for hypertension management.",
      parameters: [
        { name: "Medication", value: "Telmisartan 40mg", unit: "", referenceRange: "", isAbnormal: false },
        { name: "Dosage", value: "40 mg", unit: "", referenceRange: "", isAbnormal: false },
        { name: "Frequency", value: "Once daily in the morning", unit: "", referenceRange: "", isAbnormal: false },
        { name: "Duration", value: "30 days", unit: "", referenceRange: "", isAbnormal: false },
      ],
      extractedAt: new Date().toISOString(),
      source: "uploaded_document",
    };
  }

  return {
    documentTitle: baseTitle,
    documentDate: today,
    summary: "Medical document uploaded for review.",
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