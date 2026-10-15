import {
  StructuredMedicalInfo,
  StructuredMedicationItem,
  StructuredPatientInfo,
  ExtractedMedicalParameter,
} from "@/types/healthcare";
import { createWorker } from "tesseract.js";

export interface OCRProcessingResult {
  success: boolean;
  structuredInfo: StructuredMedicalInfo;
  parameters?: ExtractedMedicalParameter[];
  isSimulated?: boolean;
  source?: string;
  error?: string;
  rawJson?: any;
}

async function processImageInBrowser(file: File): Promise<OCRProcessingResult> {
  if (!file.type.startsWith("image/")) {
    return {
      success: false,
      structuredInfo: {},
      parameters: [],
      source: "browser_ocr_unavailable",
      error: "Browser OCR supports image files only.",
    };
  }

  const worker = await createWorker("eng");
  try {
    const result = await worker.recognize(file);
    const text = result.data.text.trim();
    if (!text) throw new Error("No text was detected in the image.");

    const structuredInfo: StructuredMedicalInfo = {
      ...structureBrowserMedicalText(text),
      rawText: text,
    };

    return {
      success: true,
      structuredInfo,
      parameters: structureBrowserParameters(text),
      source: "browser_tesseract_ocr",
      rawJson: { raw_text: text },
    };
  } finally {
    await worker.terminate();
  }
}

function structureBrowserMedicalText(text: string): StructuredMedicalInfo {
  const patientMatch = text.match(/Name\s*:\s*([^\n(]+?)(?:\s*\((\d{1,3})\s*y[^,)]*,?\s*(Male|Female|Other))?/i);
  const doctorMatch = text.match(/\bDr\.?\s+([A-Za-z .]+?)(?=\s+(?:MBBS|MS|MD|DNB|Regd?\.?|$))/i);
  const diagnosisMatch = text.match(/Diagnosis\s*:\s*([^\n]+)/i);
  const medications: StructuredMedicationItem[] = [];

  for (const line of text.split(/\r?\n/)) {
    const medicationMatch = line.match(/^\s*\d+[.)]\s*(?:DRP\.?|TAB\.?|CAP\.?|SYP\.?|INJ\.?)\s+(.+?)(?:\s+\*|\s+\d+\s*[-–]\s*\d+|\s*$)/i);
    if (medicationMatch) {
      const medicine = medicationMatch[1].replace(/\s+/g, " ").trim();
      if (medicine) medications.push({ medicine, dose: "—", frequency: "As directed" });
    }
  }

  return {
    patient: patientMatch
      ? { name: patientMatch[1].replace(/\s+/g, " ").trim(), age: patientMatch[2] ? `${patientMatch[2]} years` : "", gender: patientMatch[3] || "" }
      : undefined,
    doctor: doctorMatch ? `Dr. ${doctorMatch[1].trim()}` : undefined,
    diagnosis: diagnosisMatch ? diagnosisMatch[1].replace(/\s+/g, " ").trim() : undefined,
    medications,
  };
}

function structureBrowserParameters(text: string): ExtractedMedicalParameter[] {
  const parameters: ExtractedMedicalParameter[] = [];
  const patterns = [
    ["Blood Pressure", /BP\s*([\d/]+)\s*mmHg/i, "mmHg"],
    ["Pulse", /Pulse\s*(\d+)\s*bpm/i, "bpm"],
    ["Height", /Height\s*(\d+)\s*cm/i, "cm"],
    ["Weight", /Weight\s*(\d+)\s*kg/i, "kg"],
    ["Temperature", /Temperature\s*([\d.]+)\s*F/i, "F"],
    ["BMI", /BMI\s*([\d.]+)\s*Kg\/m2/i, "Kg/m2"],
    ["SpO2", /SPO2\s*(\d+)\s*%/i, "%"],
  ] as const;

  for (const [name, pattern, unit] of patterns) {
    const match = text.match(pattern);
    if (match) parameters.push({ name, value: match[1], unit });
  }

  const existingNames = new Set(parameters.map((parameter) => parameter.name.toLowerCase()));
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+/g, " ").trim();
    if (!line || /^(name|address|phone|mobile|email|date|doctor|patient|diagnosis|medicine|timing|notes?)\b/i.test(line)) continue;

    const match = line.match(/^([A-Za-z][A-Za-z /().%'-]{2,}?)\s*(?:is\s+(?:male|female)\s*)?[:=]?\s*([<>]?\d+(?:\.\d+)?(?:\s*[-/]\s*\d+(?:\.\d+)?)?)\s*([A-Za-z%µ/]+)?\s*(?:\(?([<>]?\d+(?:\.\d+)?\s*[-/]\s*\d+(?:\.\d+)?)\s*([A-Za-z%µ/]+)?\)?)?$/i);
    if (!match) continue;

    const name = match[1].trim().replace(/\s+/g, " ");
    if (name.length < 3 || /^(sr|no|sl|ref|range|page|lab)$/i.test(name)) continue;
    if (existingNames.has(name.toLowerCase())) continue;

    parameters.push({
      name,
      value: match[2].replace(/\s+/g, ""),
      unit: match[3] || match[6] || "",
      referenceRange: match[4]?.replace(/\s+/g, "") || "",
    });
    existingNames.add(name.toLowerCase());
  }
  return parameters;
}

/**
 * Normalizes any variation of keys from Python / FastAPI backend
 * into the standard JIVYYA StructuredMedicalInfo format.
 */
export function normalizeOCRResponse(raw: any): {
  structuredInfo: StructuredMedicalInfo;
  parameters: ExtractedMedicalParameter[];
} {
  if (!raw || typeof raw !== "object") {
    return {
      structuredInfo: {},
      parameters: [],
    };
  }

  // Handle nested data wrappers e.g. { data: { ... } } or { response: { ... } }
  const data = raw.data || raw.result || raw.structured || raw;

  // 1. Patient info normalization
  const patientRaw = data.patient || data.patient_info || {};
  const patient: StructuredPatientInfo = {
    name:
      patientRaw.name ||
      patientRaw.patient_name ||
      data.patient_name ||
      data.patientName ||
      "Patient",
    patientId:
      patientRaw.patientId ||
      patientRaw.patient_id ||
      patientRaw.id ||
      data.patient_id ||
      data.patientId ||
      "",
    age:
      patientRaw.age ||
      data.patient_age ||
      data.age ||
      "",
    gender:
      patientRaw.gender ||
      patientRaw.sex ||
      data.patient_gender ||
      data.gender ||
      "",
  };

  // 2. Doctor normalization
  let doctorName = "";
  if (typeof data.doctor === "string") {
    doctorName = data.doctor;
  } else if (data.doctor && typeof data.doctor === "object") {
    doctorName = data.doctor.name || data.doctor.doctor_name || "";
  } else if (data.doctor_name) {
    doctorName = data.doctor_name;
  } else if (data.physician) {
    doctorName = typeof data.physician === "string" ? data.physician : data.physician.name || "";
  }

  // 3. Diagnosis normalization
  let diagnosis = "";
  if (Array.isArray(data.diagnosis)) {
    diagnosis = data.diagnosis.join(", ");
  } else if (typeof data.diagnosis === "string") {
    diagnosis = data.diagnosis;
  } else if (data.condition) {
    diagnosis = typeof data.condition === "string" ? data.condition : JSON.stringify(data.condition);
  } else if (data.impression) {
    diagnosis = data.impression;
  }

  // 4. Medications normalization
  const medsRaw =
    data.medications ||
    data.medicines ||
    data.prescription ||
    data.drugs ||
    data.rx ||
    [];

  const medications: StructuredMedicationItem[] = Array.isArray(medsRaw)
    ? medsRaw.map((m: any) => {
        if (typeof m === "string") {
          return { medicine: m, dose: "—", frequency: "As directed" };
        }
        return {
          medicine: m.medicine || m.name || m.drug || m.drug_name || "Medication",
          dose: m.dose || m.dosage || m.strength || "—",
          frequency: m.frequency || m.dosage_frequency || m.schedule || m.timing || "—",
          duration: m.duration || m.days || m.period || "",
          instructions: m.instructions || m.notes || m.remarks || "",
        };
      })
    : [];

  // 5. Instructions normalization
  const instructionsRaw =
    data.instructions ||
    data.advice ||
    data.precautions ||
    data.doctor_instructions ||
    data.notes ||
    [];

  const instructions: string[] = Array.isArray(instructionsRaw)
    ? instructionsRaw.map((item: any) => (typeof item === "string" ? item : String(item)))
    : typeof instructionsRaw === "string" && instructionsRaw.trim()
    ? instructionsRaw.split(/\r?\n|•|-|\*/).map((s: string) => s.trim()).filter(Boolean)
    : [];

  // 6. Extracted parameters for lab tests
  const paramsRaw = data.parameters || data.lab_results || data.test_results || data.values || [];
  const parameters: ExtractedMedicalParameter[] = Array.isArray(paramsRaw)
    ? paramsRaw.map((p: any) => ({
        name: p.name || p.parameter || p.test_name || "Parameter",
        value: String(p.value || p.result || ""),
        unit: p.unit || "",
        referenceRange: p.referenceRange || p.reference_range || p.normal_range || "",
        isAbnormal: Boolean(p.isAbnormal || p.is_abnormal || p.abnormal),
      }))
    : [];

  const rawText = typeof data.raw_text === "string" ? data.raw_text : typeof data.text === "string" ? data.text : "";

  return {
    structuredInfo: {
      patient,
      doctor: doctorName,
      diagnosis,
      medications,
      instructions,
      notes: typeof data.notes === "string" ? data.notes : undefined,
      rawText,
    },
    parameters,
  };
}

/**
 * Sends the selected medical document file to the OCR endpoint.
 * First tries the direct or configured endpoint, or proxies through /api/ocr.
 */
export async function processDocumentWithOCR(file: File): Promise<OCRProcessingResult> {
  const formData = new FormData();
  formData.append("file", file);

  // Try Next.js API proxy route first (avoids CORS and provides graceful fallback)
  try {
    const res = await fetch("/api/ocr", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data && json.source !== "ocr_unavailable") {
        const { structuredInfo, parameters } = normalizeOCRResponse(json.data);
        return {
          success: true,
          structuredInfo,
          parameters,
          isSimulated: json.source === "local_simulation",
          source: json.source || "api_ocr",
          rawJson: json.data,
        };
      }
    }
  } catch (proxyError) {
    console.warn("[OCR Service] /api/ocr error, trying direct backend fallback:", proxyError);
  }

  // Direct backend call attempt if NEXT_PUBLIC_OCR_API_URL is configured
  const directUrl = process.env.NEXT_PUBLIC_OCR_API_URL;
  if (directUrl) {
    try {
      const directRes = await fetch(directUrl, {
        method: "POST",
        body: formData,
      });

      if (directRes.ok) {
        const rawData = await directRes.json();
        const { structuredInfo, parameters } = normalizeOCRResponse(rawData);
        return {
          success: true,
          structuredInfo,
          parameters,
          isSimulated: false,
          source: "fastapi_direct",
          rawJson: rawData,
        };
      }
    } catch (directErr) {
      console.warn("[OCR Service] Direct backend fetch failed:", directErr);
    }
  }

  if (typeof window !== "undefined" && file.type.startsWith("image/")) {
    try {
      return await processImageInBrowser(file);
    } catch (browserError) {
      console.warn("[OCR Service] Browser OCR failed:", browserError);
    }
  }

  // OCR backend unavailable — return empty result so each document keeps its own metadata
  console.warn(
    "[OCR Service] All OCR backends unreachable. Returning empty extraction result. " +
    "Start the FastAPI OCR server to enable real document processing."
  );

  return {
    success: false,
    structuredInfo: {},
    parameters: [],
    isSimulated: false,
    source: "ocr_unavailable",
    error: "OCR backend is not running. Please start the FastAPI server to extract medical data from documents.",
  };
}
