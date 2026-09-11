import {
  StructuredMedicalInfo,
  StructuredMedicationItem,
  StructuredPatientInfo,
  ExtractedMedicalParameter,
} from "@/types/healthcare";

export interface OCRProcessingResult {
  success: boolean;
  structuredInfo: StructuredMedicalInfo;
  parameters?: ExtractedMedicalParameter[];
  isSimulated?: boolean;
  source?: string;
  error?: string;
  rawJson?: any;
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
      if (json.success && json.data) {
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

  // Direct backend call attempt (http://127.0.0.1:8000/ocr)
  try {
    const directUrl = process.env.NEXT_PUBLIC_OCR_API_URL || "http://127.0.0.1:8000/ocr";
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

  // Graceful local simulation fallback matching the user demo
  const sampleStructured: StructuredMedicalInfo = {
    patient: {
      name: "Riya Sharma",
      patientId: "CCH-2025-1784",
      age: "24 Years",
      gender: "Female",
    },
    doctor: "Dr. Meera Nair",
    diagnosis: "Acute Viral Fever (with sore throat)",
    medications: [
      { medicine: "Paracetamol", dose: "650 mg", frequency: "TDS", duration: "3 days" },
      { medicine: "Azithromycin", dose: "500 mg", frequency: "OD", duration: "5 days" },
      { medicine: "Cetirizine", dose: "10 mg", frequency: "HS", duration: "5 days" },
      { medicine: "Pantoprazole", dose: "40 mg", frequency: "OD", duration: "5 days" },
      { medicine: "ORS", dose: "—", frequency: "BD", duration: "As needed" },
    ],
    instructions: [
      "Take adequate rest and maintain comfortable room temperature",
      "Keep yourself hydrated by consuming water, coconut water, or warm soups",
      "Follow a normal, easily digestible diet (avoid oily or spicy food)",
      "Consult immediately if high fever persists beyond 48 hours or breathing discomfort occurs",
    ],
  };

  return {
    success: true,
    structuredInfo: sampleStructured,
    isSimulated: true,
    source: "local_simulation",
    rawJson: sampleStructured,
  };
}
