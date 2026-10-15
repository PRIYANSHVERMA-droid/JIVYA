import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const OCR_BACKEND_URL = process.env.OCR_API_URL;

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

    // 1. Try dedicated FastAPI OCR backend if configured
    if (OCR_BACKEND_URL) {
      try {
        const backendFormData = new FormData();
        backendFormData.append("file", file);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout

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
            source: "fastapi_ocr_model",
            data,
          });
        }
      } catch {
        // Configured server not available, fall through to Cloud AI Model
      }
    }

    // 2. Try Google Gemini Vision AI model if API key is configured
    const geminiApiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (geminiApiKey) {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const base64Data = Buffer.from(arrayBuffer).toString("base64");
        const mimeType = file.type || "image/jpeg";

        const prompt = `You are a clinical document extraction AI model.
Analyze the attached image or medical record document.
If the image is a prescription, medical test result, lab report, diagnostic scan, hospital bill, or clinical note:
Extract all clinical information and return valid JSON with this exact schema:
{
  "isMedicalDocument": true,
  "patient": {
    "name": "Patient Name if clearly visible, else empty string",
    "patientId": "UHID or Patient ID if visible, else empty string",
    "age": "Patient age e.g. '28 Years' if visible, else empty string",
    "gender": "Male / Female / Other if visible, else empty string"
  },
  "doctor": "Doctor name with title e.g. Dr. ... if visible, else empty string",
  "diagnosis": "Clinical diagnosis or condition if visible, else empty string",
  "medications": [
    {
      "medicine": "Brand or chemical drug name",
      "dose": "Dosage e.g. '500 mg' or '—'",
      "frequency": "Timing / schedule e.g. 'OD' or 'TDS' or '—'",
      "duration": "Duration e.g. '5 days' or empty string",
      "instructions": "Specific intake advice e.g. 'After meals' or empty string"
    }
  ],
  "instructions": [
    "Advice or precautionary note line 1"
  ],
  "parameters": [
    {
      "name": "Laboratory parameter name",
      "value": "Numeric/text result value",
      "unit": "Measurement unit",
      "referenceRange": "Normal reference range",
      "isAbnormal": false
    }
  ],
  "raw_text": "Extracted text summary from the document"
}

CRITICAL: If the image is NOT a medical document (e.g. a website screenshot, computer interface, personal photo, receipt, or random illustration with no medical prescriptions or health data):
You must return:
{
  "isMedicalDocument": false,
  "patient": { "name": "", "patientId": "", "age": "", "gender": "" },
  "doctor": "",
  "diagnosis": "",
  "medications": [],
  "instructions": [],
  "parameters": [],
  "raw_text": ""
}

Respond ONLY with valid JSON. No markdown code blocks, no backticks.`;

        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`;
        const geminiRes = await fetch(geminiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: prompt },
                  {
                    inline_data: {
                      mime_type: mimeType,
                      data: base64Data,
                    },
                  },
                ],
              },
            ],
            generationConfig: {
              response_mime_type: "application/json",
              temperature: 0.1,
            },
          }),
        });

        if (geminiRes.ok) {
          const geminiJson = await geminiRes.json();
          const textResponse = geminiJson.candidates?.[0]?.content?.parts?.[0]?.text;
          if (textResponse) {
            const cleanText = textResponse.replace(/^```json\s*/i, "").replace(/\s*```$/i, "").trim();
            const parsed = JSON.parse(cleanText);
            return NextResponse.json({
              success: true,
              source: "gemini_ai_model",
              data: parsed,
            });
          }
        }
      } catch (geminiErr: any) {
        console.warn("[OCR API] Gemini extraction error:", geminiErr?.message || geminiErr);
      }
    }

    // 3. Try OpenAI Vision AI model if OPENAI_API_KEY is configured
    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey) {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const base64Data = Buffer.from(arrayBuffer).toString("base64");
        const mimeType = file.type || "image/jpeg";

        const openAiRes = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openAiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
            messages: [
              {
                role: "user",
                content: [
                  {
                    type: "text",
                    text: `Analyze this image. If it is a medical prescription or lab report, extract structured clinical data: patient (name, patientId, age, gender), doctor, diagnosis, medications (medicine, dose, frequency, duration, instructions), instructions (array), parameters (name, value, unit, referenceRange, isAbnormal). If NOT a medical document, set isMedicalDocument to false and medications to empty array. Return pure JSON.`,
                  },
                  {
                    type: "image_url",
                    image_url: {
                      url: `data:${mimeType};base64,${base64Data}`,
                    },
                  },
                ],
              },
            ],
            temperature: 0.1,
          }),
        });

        if (openAiRes.ok) {
          const openAiJson = await openAiRes.json();
          const content = openAiJson.choices?.[0]?.message?.content;
          if (content) {
            const parsed = JSON.parse(content);
            return NextResponse.json({
              success: true,
              source: "openai_ai_model",
              data: parsed,
            });
          }
        }
      } catch (openAiErr: any) {
        console.warn("[OCR API] OpenAI extraction error:", openAiErr?.message || openAiErr);
      }
    }

    // 4. Default: No AI model responded / No key configured
    // Clean empty result — absolutely NO fake or hardcoded patient data!
    return NextResponse.json({
      success: true,
      source: "ocr_unavailable",
      note: "No AI vision key configured and local OCR backend is offline. Document saved with standard file metadata.",
      data: {
        patient: { name: "", patientId: "", age: "", gender: "" },
        doctor: "",
        diagnosis: "",
        medications: [],
        instructions: [],
        parameters: [],
        raw_text: "",
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Internal server error during OCR processing" },
      { status: 500 }
    );
  }
}
