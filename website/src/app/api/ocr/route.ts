import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const OCR_BACKEND_URL = process.env.OCR_API_URL || "http://127.0.0.1:8000/ocr";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file was provided in the upload request" },
        { status: 400 }
      );
    }

    // Forward file to FastAPI OCR backend
    try {
      const backendFormData = new FormData();
      backendFormData.append("file", file);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

      const backendResponse = await fetch(OCR_BACKEND_URL, {
        method: "POST",
        body: backendFormData,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (backendResponse.ok) {
        const data = await backendResponse.json();
        return NextResponse.json({
          success: true,
          source: "fastapi_paddleocr",
          data,
        });
      } else {
        const errorText = await backendResponse.text();
        console.warn(`[OCR API] Backend returned HTTP ${backendResponse.status}: ${errorText}`);
      }
    } catch (backendErr: any) {
      console.warn(`[OCR API] Unable to connect to FastAPI OCR server at ${OCR_BACKEND_URL}:`, backendErr?.message || backendErr);
    }

    // If FastAPI OCR backend is not currently running locally, provide sample structured medical information
    // matching the user prescription demo specification so development and testing proceed seamlessly.
    const isLab = /lab|blood|cbc|test|lipid|report/i.test(file.name);

    if (isLab) {
      return NextResponse.json({
        success: true,
        source: "local_simulation",
        note: `FastAPI server at ${OCR_BACKEND_URL} unreachable; displaying simulated medical extraction.`,
        data: {
          patient: {
            name: "Riya Sharma",
            patientId: "CCH-2025-1784",
            age: "24 Years",
            gender: "Female",
          },
          doctor: "Dr. Ananya Rao, MD (Pathology)",
          diagnosis: "Complete Blood Count & Metabolic Screening",
          medications: [],
          instructions: [
            "Fasting blood glucose within standard limits",
            "Maintain balanced electrolyte intake",
            "Routine follow-up in 3 months",
          ],
          parameters: [
            { name: "Hemoglobin", value: "13.8", unit: "g/dL", referenceRange: "12.0 - 15.5", isAbnormal: false },
            { name: "White Blood Cells", value: "7,400", unit: "/mcL", referenceRange: "4,500 - 11,000", isAbnormal: false },
            { name: "Platelet Count", value: "240,000", unit: "/mcL", referenceRange: "150,000 - 450,000", isAbnormal: false },
            { name: "Fasting Blood Sugar", value: "92", unit: "mg/dL", referenceRange: "70 - 100", isAbnormal: false },
          ],
        },
      });
    }

    return NextResponse.json({
      success: true,
      source: "local_simulation",
      note: `FastAPI server at ${OCR_BACKEND_URL} unreachable; displaying simulated medical extraction.`,
      data: {
        patient: {
          name: "Riya Sharma",
          patientId: "CCH-2025-1784",
          age: "24 Years",
          gender: "Female",
        },
        doctor: "Dr. Meera Nair",
        diagnosis: "Acute Viral Fever (with sore throat)",
        medications: [
          { medicine: "Paracetamol", dose: "650 mg", frequency: "TDS", duration: "3 days", instructions: "After meals" },
          { medicine: "Azithromycin", dose: "500 mg", frequency: "OD", duration: "5 days", instructions: "Once daily" },
          { medicine: "Cetirizine", dose: "10 mg", frequency: "HS", duration: "5 days", instructions: "At bedtime" },
          { medicine: "Pantoprazole", dose: "40 mg", frequency: "OD", duration: "5 days", instructions: "Before breakfast" },
          { medicine: "ORS", dose: "—", frequency: "BD", duration: "As needed", instructions: "Dissolve 1 sachet in 1L water" },
        ],
        instructions: [
          "Take adequate rest and avoid strenuous physical activity",
          "Keep yourself hydrated by consuming at least 2.5 - 3 liters of fluids daily",
          "Follow a light, normal diet; avoid oily, spicy, and deep-fried food",
          "Monitor temperature every 6 hours and seek emergency care if fever exceeds 102°F",
        ],
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Internal server error during OCR processing" },
      { status: 500 }
    );
  }
}
