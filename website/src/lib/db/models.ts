import { ObjectId } from "mongodb";
import {
  PatientDocument,
  Appointment,
  Prescription,
  MedicalRecord,
  DiagnosticReport,
  ClinicalIntakeData,
  ClinicMetrics,
  UserProfile,
} from "@/types/healthcare";

export const COLLECTIONS = {
  DOCUMENTS: "documents",
  APPOINTMENTS: "appointments",
  PRESCRIPTIONS: "prescriptions",
  MEDICAL_RECORDS: "medical_records",
  DIAGNOSTIC_REPORTS: "diagnostic_reports",
  CLINICAL_INTAKES: "clinical_intakes",
  CLINIC_METRICS: "clinic_metrics",
  USERS: "users",
  HOSPITAL_APPLICATIONS: "hospital_applications",
  AUDIT_LOGS: "audit_logs",
} as const;

export type CollectionName = (typeof COLLECTIONS)[keyof typeof COLLECTIONS];

/**
 * MongoDB Document representation for Stored Medical Document & Images
 */
export interface MongoPatientDocument extends Omit<PatientDocument, "id"> {
  _id?: ObjectId;
  id: string; // Uniform string ID for API consistency (e.g. DOC-123456)
  gridFsFileId: string; // ObjectId string referencing fs.files / GridFS bucket
  uploadedBy?: string; // Clerk user ID
  createdAt: Date;
  updatedAt: Date;
}

/**
 * MongoDB representation for Appointments
 */
export interface MongoAppointment extends Omit<Appointment, "id"> {
  _id?: ObjectId;
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * MongoDB representation for Prescriptions
 */
export interface MongoPrescription extends Omit<Prescription, "id"> {
  _id?: ObjectId;
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * MongoDB representation for Medical Records
 */
export interface MongoMedicalRecord extends Omit<MedicalRecord, "id"> {
  _id?: ObjectId;
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * MongoDB representation for Diagnostic Reports
 */
export interface MongoDiagnosticReport extends Omit<DiagnosticReport, "id"> {
  _id?: ObjectId;
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * MongoDB representation for Clinical Intake
 */
export interface MongoClinicalIntake extends Omit<ClinicalIntakeData, "intakeId"> {
  _id?: ObjectId;
  intakeId: string;
  patientId: string;
  createdAt: Date;
  updatedAt: Date;
}
