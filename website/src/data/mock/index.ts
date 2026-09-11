import {
  Appointment,
  PatientQueueItem,
  MedicalRecord,
  Prescription,
  DiagnosticReport,
  ClinicMetrics,
  StaffMember,
  AuditLog,
  PatientDocument,
  ExtractedMedicalData,
} from "@/types/healthcare";

// Clean, realistic zero-states for fresh installations and new users
export const MOCK_CLINIC_METRICS: ClinicMetrics = {
  totalPatientsToday: 0,
  completedConsultations: 0,
  activeQueueCount: 0,
  avgWaitTimeMinutes: 0,
  occupancyRatePercent: 0,
  activeDoctorsCount: 0,
};

export const DEFAULT_PATIENT_APPOINTMENTS: Appointment[] = [];
export const DEFAULT_PATIENT_PRESCRIPTIONS: Prescription[] = [];
export const DEFAULT_PATIENT_REPORTS: DiagnosticReport[] = [];
export const DEFAULT_PATIENT_RECORDS: MedicalRecord[] = [];

export const MOCK_APPOINTMENTS: Appointment[] = DEFAULT_PATIENT_APPOINTMENTS;
export const MOCK_QUEUE_ITEMS: PatientQueueItem[] = [];
export const MOCK_MEDICAL_RECORDS: MedicalRecord[] = DEFAULT_PATIENT_RECORDS;
export const MOCK_PRESCRIPTIONS: Prescription[] = DEFAULT_PATIENT_PRESCRIPTIONS;
export const MOCK_DIAGNOSTIC_REPORTS: DiagnosticReport[] = DEFAULT_PATIENT_REPORTS;
export const MOCK_STAFF_MEMBERS: StaffMember[] = [];
export const MOCK_AUDIT_LOGS: AuditLog[] = [];

// Local storage keys
const APPOINTMENTS_STORAGE_KEY = "jivyya_appointments";
const PRESCRIPTIONS_STORAGE_KEY = "jivyya_prescriptions";
const REPORTS_STORAGE_KEY = "jivyya_reports";
const RECORDS_STORAGE_KEY = "jivyya_records";

export function getStoredAppointments(): Appointment[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveStoredAppointment(apt: Appointment): Appointment[] {
  if (typeof window === "undefined") return [apt];
  try {
    const existing = getStoredAppointments();
    const updated = [apt, ...existing.filter((a) => a.id !== apt.id)];
    localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [apt];
  }
}

export function cancelStoredAppointment(aptId: string, cancelReason?: string): Appointment[] {
  if (typeof window === "undefined") return [];
  try {
    const existing = getStoredAppointments();
    const updated = existing.map((apt) =>
      apt.id === aptId
        ? {
            ...apt,
            status: "cancelled" as const,
            cancelReason: cancelReason || "Cancelled by patient",
          }
        : apt
    );
    localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function getStoredPrescriptions(): Prescription[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(PRESCRIPTIONS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveStoredPrescription(rx: Prescription): Prescription[] {
  if (typeof window === "undefined") return [rx];
  try {
    const existing = getStoredPrescriptions();
    const updated = [rx, ...existing.filter((r) => r.id !== rx.id)];
    localStorage.setItem(PRESCRIPTIONS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [rx];
  }
}

export function getStoredDiagnosticReports(): DiagnosticReport[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REPORTS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveStoredDiagnosticReport(report: DiagnosticReport): DiagnosticReport[] {
  if (typeof window === "undefined") return [report];
  try {
    const existing = getStoredDiagnosticReports();
    const updated = [report, ...existing.filter((r) => r.id !== report.id)];
    localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [report];
  }
}

export function getStoredMedicalRecords(): MedicalRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveStoredMedicalRecord(record: MedicalRecord): MedicalRecord[] {
  if (typeof window === "undefined") return [record];
  try {
    const existing = getStoredMedicalRecords();
    const updated = [record, ...existing.filter((r) => r.id !== record.id)];
    localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [record];
  }
}

// ==========================================
// Patient Documents Mock Data & Storage
// ==========================================

const DOCUMENTS_STORAGE_KEY = "jivyya_patient_documents";

export const DEFAULT_PATIENT_DOCUMENTS: PatientDocument[] = [];

export function getStoredPatientDocuments(): PatientDocument[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DOCUMENTS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveStoredPatientDocument(doc: PatientDocument): PatientDocument[] {
  if (typeof window === "undefined") return [doc];
  try {
    const existing = getStoredPatientDocuments();
    const updated = [doc, ...existing.filter((d) => d.id !== doc.id)];
    localStorage.setItem(DOCUMENTS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [doc];
  }
}

export function deleteStoredPatientDocument(docId: string): PatientDocument[] {
  if (typeof window === "undefined") return [];
  try {
    const existing = getStoredPatientDocuments();
    const updated = existing.filter((d) => d.id !== docId);
    localStorage.setItem(DOCUMENTS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function getStoredPatientDocumentById(docId: string): PatientDocument | null {
  try {
    const documents = getStoredPatientDocuments();
    return documents.find((d) => d.id === docId) || null;
  } catch {
    return null;
  }
}