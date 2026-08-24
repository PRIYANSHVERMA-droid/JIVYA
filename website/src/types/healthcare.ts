export type UserRole = "patient" | "doctor" | "admin";

export interface UserProfile {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: UserRole;
  avatarUrl?: string;
  phoneNumber?: string;
  specialization?: string; // For doctors
  department?: string;
}

export type AppointmentStatus = "scheduled" | "in_progress" | "completed" | "cancelled" | "no_show";

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: "Male" | "Female" | "Other";
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  department: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm AM/PM
  status: AppointmentStatus;
  reason: string;
  tokenNumber: number;
  roomNumber: string;
  vitals?: {
    bloodPressure?: string;
    pulseRate?: number;
    temperature?: string;
    spO2?: string;
    weightKg?: number;
  };
}

export interface PatientQueueItem {
  id: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  tokenNumber: number;
  estimatedWaitMinutes: number;
  department: string;
  doctorName: string;
  status: "waiting" | "in_consultation" | "triaged" | "completed";
  checkInTime: string;
  priority: "normal" | "urgent" | "emergency";
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  clinicalNotes: string;
  treatmentPlan: string;
  department: string;
  attachments?: {
    id: string;
    name: string;
    type: "pdf" | "image" | "dicom";
    url: string;
    size: string;
  }[];
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string; // e.g. "Twice daily after meals"
    duration: string;  // e.g. "5 days"
    instructions?: string;
  }[];
  notes?: string;
  status: "active" | "completed" | "discontinued";
}

export interface DiagnosticReport {
  id: string;
  patientId: string;
  patientName: string;
  testName: string;
  category: "Pathology" | "Radiology" | "Cardiology" | "Biochemistry";
  date: string;
  status: "pending" | "reviewed" | "critical" | "normal";
  orderedBy: string;
  summary: string;
  values?: { parameter: string; result: string; unit: string; referenceRange: string; isAbnormal: boolean }[];
}

export interface ClinicMetrics {
  totalPatientsToday: number;
  completedConsultations: number;
  activeQueueCount: number;
  avgWaitTimeMinutes: number;
  occupancyRatePercent: number;
  activeDoctorsCount: number;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: "doctor" | "admin";
  department: string;
  specialization?: string;
  status: "active" | "invited" | "on_leave";
  joinedDate: string;
}

export interface AuditLog {
  id: string;
  actorEmail: string;
  actorRole: UserRole;
  action: string;
  target: string;
  timestamp: string;
  ipAddress?: string;
  status: "success" | "warning" | "failure";
}
