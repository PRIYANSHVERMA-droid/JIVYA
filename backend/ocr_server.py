"""
JIVYYA Medical OCR & Clinical Structuring Service
FastAPI + PaddleOCR + Medical Information Structurer
"""

import os
import re
import io
import json
from datetime import datetime, timezone
from typing import List, Optional, Dict, Any
from uuid import uuid4
from contextlib import asynccontextmanager
from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from PIL import Image
from gridfs.errors import NoFile
from dotenv import load_dotenv
from mongodb import MongoStore

load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))
mongo = MongoStore()


@asynccontextmanager
async def lifespan(_app: FastAPI):
    await mongo.connect()
    try:
        yield
    finally:
        await mongo.close()


app = FastAPI(
    title="JIVYYA Medical OCR Backend",
    description="FastAPI OCR service using PaddleOCR and Medical Information Structurer",
    version="1.0.0",
    lifespan=lifespan,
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
uploaded_files: Dict[str, Dict[str, Any]] = {}
patient_documents: Dict[str, List[Dict[str, Any]]] = {}

try:
    from paddleocr import PaddleOCR
    ocr_engine = PaddleOCR(use_angle_cls=True, lang="en", show_log=False)
    PADDLE_AVAILABLE = True
    print("[INFO] PaddleOCR loaded successfully.")
except Exception as e:
    print(f"[WARN] PaddleOCR not installed or unavailable: {e}. Fallback heuristics will be used.")


SEED_APPOINTMENTS = [
    {
        "id": "appt_101",
        "patientId": "patient_current",
        "doctorName": "Dr. Ananya Sharma",
        "department": "Cardiology",
        "date": "2026-09-18",
        "time": "10:30 AM",
        "status": "Scheduled",
    },
    {
        "id": "appt_102",
        "patientId": "patient_current",
        "doctorName": "Dr. S. Patel",
        "department": "General Medicine",
        "date": "2026-09-22",
        "time": "02:00 PM",
        "status": "In Progress",
    },
]

SEED_PRESCRIPTIONS = [
    {
        "id": "rx_201",
        "patientId": "patient_current",
        "medication": "Amlodipine",
        "dosage": "5mg",
        "schedule": "Once daily",
        "duration": "30 days",
        "status": "Active",
    },
    {
        "id": "rx_202",
        "patientId": "patient_current",
        "medication": "Vitamin D3",
        "dosage": "60k IU",
        "schedule": "Weekly",
        "duration": "90 days",
        "status": "Active",
    },
]

SEED_RECORDS = [
    {
        "id": "record_301",
        "patientId": "patient_current",
        "title": "Annual health summary",
        "type": "Clinical Note",
        "date": "2026-08-12",
        "summary": "Stable vitals and no major clinical concerns.",
    },
    {
        "id": "record_302",
        "patientId": "patient_current",
        "title": "ECG review",
        "type": "Diagnostic Report",
        "date": "2026-08-27",
        "summary": "Normal sinus rhythm observed.",
    },
]

SEED_REPORTS = [
    {
        "id": "report_401",
        "patientId": "patient_current",
        "name": "CBC Report",
        "date": "2026-09-03",
        "status": "Reviewed",
        "summary": "All values within expected range.",
    },
    {
        "id": "report_402",
        "patientId": "patient_current",
        "name": "Lipid Profile",
        "date": "2026-09-08",
        "status": "Abnormal",
        "summary": "Moderately elevated LDL noted.",
    },
]

SEED_INTAKES = [
    {
        "id": "intake_501",
        "patientId": "patient_current",
        "submittedAt": "2026-09-10T09:15:00Z",
        "purpose": "General check-up",
        "status": "Completed",
    },
]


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


@app.get("/api/health")
def api_health():
    return {
        "status": "healthy",
        "service": "JIVYYA FastAPI backend",
        "mongodb_connected": mongo.enabled,
        "features": [
            "abha_auth",
            "documents",
            "assistant",
            "clinical_data",
            "ocr",
        ],
    }


@app.post("/api/auth/abdm/complete-login")
async def complete_abha_login(payload: Dict[str, Any] = Body(...)):
    profile = payload.get("profile") or {}
    identifier = (
        profile.get("abhaAddress")
        or profile.get("abhaAddress")
        or profile.get("abhaNumber")
        or profile.get("identifier")
        or "patient@jivyya.local"
    )
    ticket = f"abha_ticket_{uuid4().hex}"
    return {
        "token": ticket,
        "status": "ok",
        "message": "ABHA profile accepted",
        "profile": {
            "identifier": identifier,
            "fullName": profile.get("fullName") or "Patient User",
            "mobile": profile.get("mobile") or "",
            "abhaAddress": profile.get("abhaAddress") or "",
            "abhaNumber": profile.get("abhaNumber") or "",
        },
    }


@app.get("/api/documents")
async def list_documents(patientId: str = "patient_current"):
    docs = await mongo.list_documents(patientId) if mongo.enabled else patient_documents.get(patientId, [])
    return {
        "success": True,
        "patientId": patientId,
        "documents": docs,
        "count": len(docs),
    }


@app.post("/api/documents/upload")
async def upload_document(file: UploadFile = File(...), patientId: str = Form("patient_current"), documentType: str = Form("upload")):
    if not file.filename:
        raise HTTPException(status_code=400, detail="Filename is required.")

    contents = await file.read()
    file_id = f"doc_{uuid4().hex}"
    metadata = {
        "id": file_id,
        "patientId": patientId,
        "fileName": file.filename,
        "mimeType": file.content_type or "application/octet-stream",
        "fileSize": len(contents),
        "type": documentType,
        "status": "completed",
        "uploadedAt": datetime.now(timezone.utc).isoformat(),
        "extractedData": {
            "fileName": file.filename,
            "documentType": documentType,
            "status": "Uploaded & Verified",
            "extractedAt": datetime.now(timezone.utc).isoformat(),
        },
    }
    uploaded_files[file_id] = {
        "file_id": file_id,
        "patientId": patientId,
        "filename": file.filename,
        "content_type": file.content_type or "application/octet-stream",
        "content": contents,
        "uploadedAt": metadata["uploadedAt"],
    }
    patient_documents.setdefault(patientId, []).insert(0, metadata)
    await mongo.save_document(metadata, contents)

    return {
        "success": True,
        "document": metadata,
    }


@app.delete("/api/documents/{document_id}")
async def delete_document(document_id: str):
    if mongo.enabled:
        await mongo.delete_document(document_id)
    for patient_id, docs in list(patient_documents.items()):
        before = len(docs)
        patient_documents[patient_id] = [doc for doc in docs if doc.get("id") != document_id]
        if len(patient_documents[patient_id]) != before:
            uploaded_files.pop(document_id, None)
            return {"success": True, "deletedId": document_id}
    uploaded_files.pop(document_id, None)
    return {"success": True, "deletedId": document_id}


@app.get("/api/files/{file_id}")
async def stream_file(file_id: str):
    if mongo.enabled:
        try:
            stream, file_info = await mongo.open_file(file_id)

            async def chunks():
                while True:
                    chunk = await stream.read(1024 * 1024)
                    if not chunk:
                        break
                    yield chunk

            return StreamingResponse(
                chunks(),
                media_type=file_info.get("metadata", {}).get("contentType", "application/octet-stream"),
                headers={"Content-Disposition": f'inline; filename="{file_info["filename"]}"'},
            )
        except (NoFile, ValueError):
            raise HTTPException(status_code=404, detail="File not found")

    item = uploaded_files.get(file_id)
    if item is None:
        raise HTTPException(status_code=404, detail="File not found")

    return StreamingResponse(
        io.BytesIO(item["content"]),
        media_type=item["content_type"],
        headers={"Content-Disposition": f'inline; filename="{item["filename"]}"'},
    )


@app.get("/api/data/appointments")
async def get_appointments():
    return {"data": SEED_APPOINTMENTS, "count": len(SEED_APPOINTMENTS)}


@app.get("/api/data/prescriptions")
async def get_prescriptions():
    return {"data": SEED_PRESCRIPTIONS, "count": len(SEED_PRESCRIPTIONS)}


@app.get("/api/data/records")
async def get_records():
    return {"data": SEED_RECORDS, "count": len(SEED_RECORDS)}


@app.get("/api/data/reports")
async def get_reports():
    return {"data": SEED_REPORTS, "count": len(SEED_REPORTS)}


@app.get("/api/data/intake")
async def get_intake():
    return {"data": SEED_INTAKES, "count": len(SEED_INTAKES)}


@app.get("/api/data/seed")
async def get_seed():
    return {
        "appointments": SEED_APPOINTMENTS,
        "prescriptions": SEED_PRESCRIPTIONS,
        "records": SEED_RECORDS,
        "reports": SEED_REPORTS,
        "intake": SEED_INTAKES,
    }


@app.get("/api/assistant/conversations")
async def list_conversations():
    return {"data": [], "count": 0}


@app.post("/api/assistant/conversations")
async def create_conversation(payload: Dict[str, Any] = Body(...)):
    return {
        "id": payload.get("id") or f"conv_{uuid4().hex}",
        "patientId": payload.get("patientId") or "patient_current",
        "title": payload.get("title") or "New Chat",
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/api/assistant/messages")
async def send_assistant_message(payload: Dict[str, Any] = Body(...)):
    content = payload.get("content") or ""
    response = (
        "Your JIVYYA assistant is ready to help with appointments, prescriptions, records and lab reports."
        if content.strip()
        else "I am ready to help."
    )
    return {
        "message": {
            "id": f"msg_{uuid4().hex}",
            "conversationId": payload.get("conversationId") or "conv_default",
            "content": response,
        }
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
