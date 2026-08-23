# Jivyya API Contract & Architecture Baseline

This document outlines the API contracts, authentication headers, and data transfer objects for Jivyya services.

---

## 1. Authentication Standards

All backend API requests from the **Next.js Web App** or **Flutter Kiosk App** must include the Clerk Session Bearer Token in the `Authorization` header:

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

### 2.2 Patient Kiosk Check-In (Future Contract)
```typescript
interface PatientCheckInRequest {
  patientId: string;
  kioskDeviceId: string;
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
