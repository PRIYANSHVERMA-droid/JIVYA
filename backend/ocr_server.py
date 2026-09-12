"""
JIVYYA Medical OCR & Clinical Structuring Service
FastAPI + PaddleOCR + Medical Information Structurer
"""

import os
import re
import io
import json
from typing import List, Optional, Dict, Any
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from PIL import Image

# Initialize FastAPI app
app = FastAPI(
    title="JIVYYA Medical OCR Backend",
    description="FastAPI OCR service using PaddleOCR and Medical Information Structurer",
    version="1.0.0",
)

# Enable CORS for Next.js frontend (localhost:3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
        "*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Optional PaddleOCR Initialization
PADDLE_AVAILABLE = False
ocr_engine = None

try:
    from paddleocr import PaddleOCR
    ocr_engine = PaddleOCR(use_angle_cls=True, lang="en", show_log=False)
    PADDLE_AVAILABLE = True
    print("[INFO] PaddleOCR loaded successfully.")
except Exception as e:
    print(f"[WARN] PaddleOCR not installed or unavailable: {e}. Fallback heuristics will be used.")


# Data Models
class MedicationItem(BaseModel):
    medicine: str
    dose: Optional[str] = "—"
    frequency: Optional[str] = "—"
    duration: Optional[str] = ""
    instructions: Optional[str] = ""

class PatientInfo(BaseModel):
    name: Optional[str] = "Patient"
    patientId: Optional[str] = ""
    age: Optional[str] = ""
    gender: Optional[str] = ""

class StructuredMedicalResponse(BaseModel):
    patient: PatientInfo
    doctor: Optional[str] = ""
    diagnosis: Optional[str] = ""
    medications: List[MedicationItem] = []
    instructions: List[str] = []
    notes: Optional[str] = ""
    raw_text: Optional[str] = ""


def extract_text_with_paddle(image_bytes: bytes) -> str:
    """Runs PaddleOCR on image bytes and returns full recognized text."""
    if not PADDLE_AVAILABLE or ocr_engine is None:
        return ""

    try:
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        # Save temp image for PaddleOCR or pass numpy array
        import numpy as np
        img_np = np.array(image)
        result = ocr_engine.ocr(img_np, cls=True)

        lines = []
        if result and len(result) > 0 and result[0]:
            for line in result[0]:
                text = line[1][0]
                lines.append(text)
        return "\n".join(lines)
    except Exception as err:
        print(f"[ERROR] PaddleOCR inference error: {err}")
        return ""


def structure_medical_text(text: str) -> Dict[str, Any]:
    """
    Medical Structurer:
    Extracts structured fields (Patient, Doctor, Diagnosis, Medications, Instructions)
    from recognized clinical document text.
    """
    lines = [l.strip() for l in text.split("\n") if l.strip()]

    patient = {
        "name": "",
        "patientId": "",
        "age": "",
        "gender": "",
    }
    doctor = ""
    diagnosis = ""
    medications = []
    instructions = []

    if not lines:
        return {
            "patient": patient,
            "doctor": doctor,
            "diagnosis": diagnosis,
            "medications": medications,
            "instructions": instructions,
            "raw_text": text,
        }

    # Heuristic extraction over detected lines if actual text is found
    for line in lines:
        name_match = re.search(r"(?:Patient\s*Name|Name|Pt)\s*[:\-]?\s*([A-Za-z\s\.]+)", line, re.IGNORECASE)
        if name_match:
            candidate = name_match.group(1).strip()
            if len(candidate) > 2 and not re.search(r"age|gender|sex|date|hospital|clinic", candidate, re.IGNORECASE):
                patient["name"] = candidate

        id_match = re.search(r"(?:Patient\s*ID|PID|UHID|Reg\s*No|CCH)[\s#:\-]*([A-Za-z0-9\-]+)", line, re.IGNORECASE)
        if id_match:
            patient["patientId"] = id_match.group(1).strip()

        age_match = re.search(r"(?:Age|Yrs|Years)[\s:\-]*(\d{1,3})\s*(?:Y|Yrs|Years)?", line, re.IGNORECASE)
        if age_match:
            patient["age"] = f"{age_match.group(1)} Years"

        gender_match = re.search(r"\b(Male|Female|Other|M|F)\b", line, re.IGNORECASE)
        if gender_match:
            g = gender_match.group(1).upper()
            patient["gender"] = "Female" if g in ["F", "FEMALE"] else "Male" if g in ["M", "MALE"] else g

        doc_match = re.search(r"(?:Dr\.|Doctor)\s+([A-Za-z\s\.]+)", line, re.IGNORECASE)
        if doc_match:
            doctor = f"Dr. {doc_match.group(1).strip()}"

        diag_match = re.search(r"(?:Diagnosis|Dx|Impression|Condition)[\s:\-]*([A-Za-z0-9\s,\(\)\-]+)", line, re.IGNORECASE)
        if diag_match:
            candidate_diag = diag_match.group(1).strip()
            if len(candidate_diag) > 3:
                diagnosis = candidate_diag

        # Dynamic medication detection from line
        med_match = re.search(r"(?:Tab(?:let)?|Cap(?:sule)?|Syr(?:up)?|Inj(?:ection)?)\.?\s+([A-Za-z0-9\s\-]+?)(?:\s+(\d+(?:\.\d+)?\s*(?:mg|ml|gm|g|mcg|iu)))?(?:\s+(OD|BD|TDS|TID|QID|HS|SOS|PRN))?", line, re.IGNORECASE)
        if med_match:
            med_name = med_match.group(1).strip()
            dose = med_match.group(2) or "—"
            freq = (med_match.group(3) or "As directed").upper()
            if len(med_name) > 2:
                medications.append({
                    "medicine": med_name,
                    "dose": dose,
                    "frequency": freq,
                    "duration": "",
                    "instructions": "",
                })

        # Instruction detection
        inst_match = re.search(r"(?:Advise|Advice|Instruction|Note)[\s:\-]*([A-Za-z0-9\s,\.\-]+)", line, re.IGNORECASE)
        if inst_match:
            inst = inst_match.group(1).strip()
            if len(inst) > 5:
                instructions.append(inst)

    return {
        "patient": patient,
        "doctor": doctor,
        "diagnosis": diagnosis,
        "medications": medications,
        "instructions": instructions,
        "raw_text": text,
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "JIVYYA Medical OCR",
        "paddleocr_available": PADDLE_AVAILABLE,
    }


@app.post("/ocr")
async def process_ocr(file: UploadFile = File(...)):
    """
    Main OCR Endpoint:
    Accepts medical document image, applies PaddleOCR,
    structures the clinical data, and returns clean JSON.
    """
    if not file:
        raise HTTPException(status_code=400, detail="No document provided.")

    contents = await file.read()
    if len(contents) == 0:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    # 1. PaddleOCR Recognition
    raw_text = extract_text_with_paddle(contents)

    # 2. Medical Structurer
    structured = structure_medical_text(raw_text)

    # Return standard clean structured medical record
    return {
        "success": True,
        "engine": "PaddleOCR" if PADDLE_AVAILABLE else "Mock/Fallback Structurer",
        "patient": structured["patient"],
        "doctor": structured["doctor"],
        "diagnosis": structured["diagnosis"],
        "medications": structured["medications"],
        "instructions": structured["instructions"],
        "raw_text": structured["raw_text"],
    }


if __name__ == "__main__":
    import uvicorn
    print("[INFO] Starting JIVYYA OCR Backend on http://127.0.0.1:8000...")
    uvicorn.run("ocr_server:app", host="127.0.0.1", port=8000, reload=True)
