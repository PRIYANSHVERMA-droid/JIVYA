import {
  PatientDocument,
  Appointment,
  Prescription,
  MedicalRecord,
  DiagnosticReport,
  ClinicalIntakeData,
  ClinicMetrics,
  UserProfile,
  HospitalApplication,
  HospitalTenant,
} from "@/types/healthcare";
import { AssistantMessage } from "@/types/assistant";

export const COLLECTIONS = {
  PATIENTS: "patients",
  DOCUMENTS: "documents",
  APPOINTMENTS: "appointments",
  PRESCRIPTIONS: "prescriptions",
  MEDICAL_RECORDS: "medical_records",
  DIAGNOSTIC_REPORTS: "diagnostic_reports",
  CLINICAL_INTAKES: "clinical_intakes",
  CLINIC_METRICS: "clinic_metrics",
  USERS: "users",
  HOSPITAL_APPLICATIONS: "hospital_applications",
  HOSPITAL_TENANTS: "hospital_tenants",
  CONVERSATIONS: "conversations",
  CLINICAL_SUMMARIES: "clinical_summaries",
  AUDIT_LOGS: "audit_logs",
} as const;

export type CollectionName = (typeof COLLECTIONS)[keyof typeof COLLECTIONS];

/**
 * Healthcare Document Record for Stored Medical Documents & Images
 */
export interface PatientDocumentRecord extends Omit<PatientDocument, "id"> {
  id: string; // Uniform string ID (e.g. DOC-123456)
  gridFsFileId?: string; // Legacy file ID alias
  fileId?: string;
  uploadedBy?: string; // Clerk user ID
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Appointment Record
 */
export interface AppointmentRecord extends Omit<Appointment, "id"> {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Prescription Record
 */
export interface PrescriptionRecord extends Omit<Prescription, "id"> {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Medical Record
 */
export interface MedicalRecordRecord extends Omit<MedicalRecord, "id"> {
  id: string;
  doctorSummary?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Diagnostic Report Record
 */
export interface DiagnosticReportRecord extends Omit<DiagnosticReport, "id"> {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Clinical Intake Record
 */
export interface ClinicalIntakeRecord extends Omit<ClinicalIntakeData, "intakeId"> {
  intakeId: string;
  patientId: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Chatbot Conversation Record
 */
export interface ConversationRecord {
  id: string; // Conversation ID (e.g. conv_12345)
  patientId: string;
  title?: string;
  messages: AssistantMessage[];
  summary?: string; // Summary given by the chatbot
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Clinical Summary Record (Chatbot & Doctor)
 */
export interface ClinicalSummaryRecord {
  id: string;
  patientId: string;
  appointmentId?: string;
  conversationId?: string;
  source: "chatbot" | "doctor" | "combined" | "chat_board";
  primaryConcern?: string;
  symptoms?: string[];
  aiChatSummary?: string; // Summary given by the chatbot
  doctorSummary?: string; // Summary documented by the doctor
  diagnosis?: string;
  clinicalNotes?: string;
  treatmentPlan?: string;
  doctorName?: string;
  doctorId?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Super Admin Hospital Application Record
 */
export interface HospitalApplicationRecord extends Omit<HospitalApplication, "id"> {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}
