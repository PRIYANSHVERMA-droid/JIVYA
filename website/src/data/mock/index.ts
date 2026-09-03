import {
  Appointment,
  PatientQueueItem,
  MedicalRecord,
  Prescription,
  DiagnosticReport,
  ClinicMetrics,
  StaffMember,
  AuditLog,
} from "@/types/healthcare";

// Clean, realistic zero-states for fresh installations and unonboarded clinics
export const MOCK_CLINIC_METRICS: ClinicMetrics = {
  totalPatientsToday: 0,
  completedConsultations: 0,
  activeQueueCount: 0,
  avgWaitTimeMinutes: 0,
  occupancyRatePercent: 0,
  activeDoctorsCount: 0,
};

export const MOCK_APPOINTMENTS: Appointment[] = [];
export const MOCK_QUEUE_ITEMS: PatientQueueItem[] = [];
export const MOCK_MEDICAL_RECORDS: MedicalRecord[] = [];
export const MOCK_PRESCRIPTIONS: Prescription[] = [];
export const MOCK_DIAGNOSTIC_REPORTS: DiagnosticReport[] = [];
export const MOCK_STAFF_MEMBERS: StaffMember[] = [];
export const MOCK_AUDIT_LOGS: AuditLog[] = [];

// Local storage storage keys for dynamic testing
const APPOINTMENTS_STORAGE_KEY = "jivyya_appointments";
const PRESCRIPTIONS_STORAGE_KEY = "jivyya_prescriptions";
const RECORDS_STORAGE_KEY = "jivyya_records";

export function getStoredAppointments(): Appointment[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveStoredAppointment(apt: Appointment): Appointment[] {
  if (typeof window === "undefined") return [];
  try {
    const existing = getStoredAppointments();
    const updated = [apt, ...existing.filter((a) => a.id !== apt.id)];
    localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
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
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveStoredPrescription(rx: Prescription): Prescription[] {
  if (typeof window === "undefined") return [];
  try {
    const existing = getStoredPrescriptions();
    const updated = [rx, ...existing];
    localStorage.setItem(PRESCRIPTIONS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}