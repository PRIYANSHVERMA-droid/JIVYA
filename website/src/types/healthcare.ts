export type UserRole = "patient" | "doctor" | "admin" | "super_admin";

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

export interface ClinicalIntakeData {
  intakeId: string;
  submittedAt: string;
  primaryConcern: string;
  symptomDetails: string;
  duration: string;
  severityRating: number; // 1-10
  progression: string;
  triggers: string;
  chronicConditions: string[];
  currentMedications: string;
  knownAllergies: string;
  priorSurgeries: string;
  lifestyle: {
    smoking: boolean;
    alcohol: boolean;
    sedentary: boolean;
  };
  redFlags: string[];
  consultationMode: "in_person" | "teleconsultation";
  targetSpecialty: string;
  triageCategory: "routine" | "priority" | "urgent";
  clinicalSummary?: string;
  assignedDoctor?: {
    id: string;
    name: string;
    specialty: string;
    department: string;
    degree: string;
    fee: string;
    location: string;
    distance: string;
    experience?: string;
    rating?: string;
    roomNumber?: string;
    choiceMode?: "ai_suggested" | "custom_choose";
    matchedReason?: string;
  };
}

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
  intakeBrief?: ClinicalIntakeData;
  clinicalSummary?: string;
  cancelReason?: string;
  doctorFee?: string;
  doctorLocation?: string;
  doctorDistance?: string;
  doctorDegree?: string;
  doctorChoiceMode?: "ai_suggested" | "custom_choose";
  vitals?: {
    bloodPressure?: string;
    pulseRate?: number;
    temperature?: string;
    spO2?: string;
    weightKg?: number;
  };
  diagnosis?: string;
  clinicalNotes?: string;
  prescriptionId?: string;
  followUpRequired?: boolean;
  followUpDays?: number;
  followUpDate?: string;
  followUpInstructions?: string;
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
  appointmentId?: string;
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
  followUpRequired?: boolean;
  followUpDays?: number;
  followUpDate?: string;
  followUpInstructions?: string;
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

// ==========================================
// Multi-Hospital Tenancy & Onboarding Types
// ==========================================

export type HospitalType =
  | "Hospital"
  | "Clinic"
  | "Multi-specialty Hospital"
  | "Diagnostic Centre"
  | "AYUSH Facility"
  | "Other";

export type HospitalStatus =
  | "draft"
  | "pending_review"
  | "approved"
  | "setup_in_progress"
  | "active"
  | "suspended";

export interface Department {
  id: string;
  hospitalId: string;
  name: string;
  code: string;
  headOfDepartment?: string;
  activeDoctorsCount?: number;
  status: "active" | "inactive";
}

export interface HospitalFacility {
  address: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;
  bedsCount: number;
  consultationRoomsCount: number;
  hasEmergency247: boolean;
  hasInpatient: boolean;
  hasOutpatient: boolean;
  hasDiagnostic: boolean;
}

export interface HospitalOperations {
  opdWorkingHours: string;
  departmentTimings: string;
  avgDailyPatientVolume: string;
  expectedDoctorCount: number;
  expectedStaffCount: number;
  hasDigitalCheckIn: boolean;
  hasTokenQueue: boolean;
  hasDocumentScanning: boolean;
  hasAiHistory: boolean;
  hasAbhaIntegration: boolean;
}

export interface HospitalAdminContact {
  fullName: string;
  designation: string;
  email: string;
  phone: string;
}

export interface HospitalTenant {
  id: string;
  code: string; // e.g. JIV-HOSP-0142
  name: string;
  legalName: string;
  type: HospitalType;
  registrationNumber: string;
  facility: HospitalFacility;
  departments: Department[];
  operations: HospitalOperations;
  adminContact: HospitalAdminContact;
  status: HospitalStatus;
  setupProgress: number; // 0 to 100
  createdAt: string;
}

export interface HospitalDoctor {
  id: string;
  doctorId: string; // e.g. JIV-HOSP01-DOC-0042
  hospitalId: string;
  hospitalName: string;
  departmentId: string;
  departmentName: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  gender?: string;
  medicalRegistrationNumber: string;
  registrationCouncil: string;
  specialization: string;
  qualification: string;
  experienceYears: number;
  consultationRoom: string;
  designation: string;
  opdSchedule: string;
  status: "pending_first_login" | "active" | "suspended";
  joinedDate: string;
}

export interface HospitalOnboardingInput {
  // Step 1: Identity
  hospitalName: string;
  legalName: string;
  hospitalType: HospitalType;
  registrationNumber: string;

  // Step 2: Facility
  address: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;
  bedsCount: number;
  consultationRoomsCount: number;
  hasEmergency247: boolean;
  hasInpatient: boolean;
  hasOutpatient: boolean;
  hasDiagnostic: boolean;

  // Step 3: Departments
  selectedDepartments: string[];
  customDepartments: string[];

  // Step 4: Operations
  opdWorkingHours: string;
  departmentTimings: string;
  avgDailyPatientVolume: string;
  expectedDoctorCount: number;
  expectedStaffCount: number;
  hasDigitalCheckIn: boolean;
  hasTokenQueue: boolean;
  hasDocumentScanning: boolean;
  hasAiHistory: boolean;
  hasAbhaIntegration: boolean;

  // Step 5: Admin Contact
  adminFullName: string;
  adminDesignation: string;
  adminEmail: string;
  adminPhone: string;
}

export interface CreateDoctorInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender?: string;
  medicalRegistrationNumber: string;
  registrationCouncil: string;
  specialization: string;
  departmentId: string;
  departmentName: string;
  qualification: string;
  experienceYears: number;
  consultationRoom: string;
  designation: string;
  opdSchedule: string;
}

export interface HospitalApplication {
  id: string;
  referenceId: string;
  hospitalName: string;
  legalName?: string;
  hospitalType: HospitalType;
  registrationNumber: string;
  facility: HospitalFacility;
  departments: string[];
  operations: HospitalOperations;
  adminContact: {
    fullName: string;
    designation: string;
    email: string;
    phone: string;
  };
  status: "pending_review" | "approved" | "rejected";
  submittedAt: string;
  approvedAt?: string;
  assignedHospitalId?: string;
  invitationStatus?: "pending" | "dispatched" | "accepted";
  clerkInvitationId?: string;
  reviewNotes?: string;
}

// ==========================================
// Medical Document Upload Types
// ==========================================

export type DocumentType =
  | "prescription"
  | "lab_report"
  | "diagnostic_report"
  | "discharge_summary"
  | "medical_certificate"
  | "other";

export type DocumentFileKind = "image" | "pdf";

export type DocumentProcessingStatus =
  | "uploading"
  | "processing"
  | "ready_for_review"
  | "processed"
  | "needs_review"
  | "failed";

export interface ExtractedMedicalParameter {
  name: string;
  value: string;
  unit?: string;
  referenceRange?: string;
  isAbnormal?: boolean;
}

export interface StructuredMedicationItem {
  medicine: string;
  dose?: string;
  frequency?: string;
  duration?: string;
  instructions?: string;
}

export interface StructuredPatientInfo {
  name?: string;
  patientId?: string;
  age?: string | number;
  gender?: string;
}

export interface StructuredMedicalInfo {
  patient?: StructuredPatientInfo;
  doctor?: string;
  diagnosis?: string;
  medications?: StructuredMedicationItem[];
  instructions?: string[];
  notes?: string;
  rawText?: string;
}

export interface ExtractedMedicalData {
  documentTitle: string;
  documentDate?: string;
  summary: string;
  parameters: ExtractedMedicalParameter[];
  structuredMedicalInfo?: StructuredMedicalInfo;
  extractedAt: string;
  source: "uploaded_document" | "jivyya_summary";
}

export interface PatientDocument {
  id: string;
  name: string;
  kind: DocumentFileKind;
  mimeType: string;
  sizeBytes: number;
  pageCount?: number;
  documentType?: DocumentType;
  documentTypeSource: "auto" | "manual";
  status: DocumentProcessingStatus;
  uploadedAt: string;
  documentDate?: string;
  patientId: string;
  hospitalId?: string;
  storageUrl?: string;
  thumbnailUrl?: string;
  extractedData?: ExtractedMedicalData;
  errorMessage?: string;
}

export interface QueuedDocumentFile {
  id: string;
  file: File;
  kind: DocumentFileKind;
  previewUrl?: string;
  pageCount?: number;
  documentType?: DocumentType;
  documentTypeSource: "auto" | "manual";
  error?: string;
}

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  prescription: "Prescription",
  lab_report: "Lab Report",
  diagnostic_report: "Diagnostic Report",
  discharge_summary: "Discharge Summary",
  medical_certificate: "Medical Certificate",
  other: "Other",
};

export const DOCUMENT_STATUS_LABELS: Record<DocumentProcessingStatus, string> = {
  uploading: "Uploading",
  processing: "Processing",
  ready_for_review: "Ready for Review",
  processed: "Processed",
  needs_review: "Needs Review",
  failed: "Failed",
};


