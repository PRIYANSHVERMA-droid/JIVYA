# Jivyya API Contract & Architecture Baseline

This document outlines the API contracts, authentication headers, and data transfer objects for Jivyya services.

---

## 1. Authentication Standards

All backend API requests from the **Next.js Web App** or **Flutter App** must include the Clerk Session Bearer Token in the `Authorization` header:

```http
Authorization: Bearer <clerk_session_jwt>
```

### JWT Validation
Backend services verify the token using Clerk's JSON Web Key Set (JWKS) endpoint and inspect the `metadata.role` claim to enforce authorization.

---

## 2. Shared Data Models

### 2.1 User Profile
```typescript
interface JivyyaUserProfile {
  id: string;             // Clerk User ID (e.g., "user_2...")
  email: string;
  firstName?: string;
  lastName?: string;
  role: "patient" | "doctor" | "admin";
  createdAt: string;      // ISO 8601 string
}
```

### 2.2 Patient Digital Check-In
```typescript
interface PatientCheckInRequest {
  patientId: string;
  deviceId: string;
  reasonForVisit: string;
  symptoms?: string[];
}

interface PatientCheckInResponse {
  checkInId: string;
  queueNumber: number;
  estimatedWaitMinutes: number;
  assignedDepartment: string;
  status: "queued" | "in_triage" | "completed";
}
```

---

## 3. Error Responses

Standardized RFC 7807 problem details:

```json
{
  "type": "https://api.jivyya.com/errors/unauthorized",
  "title": "Unauthorized Access",
  "status": 403,
  "detail": "User does not have the required 'doctor' role to access this resource.",
  "instance": "/api/v1/doctor/records"
}
```

---

## 4. MongoDB Database & GridFS File Storage Specifications

JIVYYA uses **MongoDB** as its primary document database and **MongoDB GridFS** (`medical_files` bucket) for storing all images (JPEG, PNG, WebP, HEIC) and clinical documents (PDF, DICOM). Both the Next.js Web Portal and the Flutter Mobile App share these endpoints.

### 4.1 Document & Image Upload (GridFS)
- **Endpoint**: `POST /api/documents/upload`
- **Content-Type**: `multipart/form-data`
- **Payload**:
  - `file`: Binary file (image/pdf, max 25MB)
  - `patientId`: String (e.g. `pat-current` or Clerk user ID)
  - `documentType`: String (`prescription`, `lab_report`, `diagnostic_report`, `discharge_summary`, `medical_certificate`, `other`)
  - `hospitalId`: String (optional, e.g. `hosp-001`)
- **Response**:
  ```json
  {
    "success": true,
    "document": {
      "id": "DOC-1726112345678",
      "name": "cardiology_ecg_scan.png",
      "kind": "image",
      "mimeType": "image/png",
      "sizeBytes": 204850,
      "documentType": "diagnostic_report",
      "status": "ready_for_review",
      "uploadedAt": "2026-09-12T04:20:00.000Z",
      "patientId": "pat-current",
      "storageUrl": "/api/files/66e27b9c9f...",
      "thumbnailUrl": "/api/files/66e27b9c9f...",
      "gridFsFileId": "66e27b9c9f..."
    }
  }
  ```

### 4.2 Image & Document Streaming
- **Endpoint**: `GET /api/files/:id`
- **Description**: Streams the stored binary image or document directly from MongoDB GridFS.
- **Headers**:
  - `Content-Type`: Stored MIME type (`image/jpeg`, `image/png`, `application/pdf`)
  - `Content-Disposition`: `inline; filename="..."` (enables in-browser rendering and Flutter `Image.network`)
  - `Cache-Control`: `public, max-age=31536000, immutable`

### 4.3 Document Metadata Management
- `GET /api/documents?patientId=:id&type=:type&status=:status`: Lists document records from MongoDB.
- `GET /api/documents/:id`: Returns single document metadata.
- `DELETE /api/documents/:id`: Atomically deletes document metadata and its corresponding GridFS chunks.

### 4.4 Clinical Data Collections
- `GET /api/data/appointments` | `POST /api/data/appointments` | `PATCH /api/data/appointments`
- `GET /api/data/prescriptions` | `POST /api/data/prescriptions`
- `GET /api/data/records` | `POST /api/data/records`
- `GET /api/data/reports` | `POST /api/data/reports`
- `GET /api/data/intake` | `POST /api/data/intake`
- `POST /api/data/seed`: Verifies/seeds default healthcare collections in MongoDB if empty.
