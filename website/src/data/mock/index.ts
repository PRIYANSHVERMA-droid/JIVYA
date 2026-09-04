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
  totalPatientsToday: 12,
  completedConsultations: 8,
  activeQueueCount: 3,
  avgWaitTimeMinutes: 14,
  occupancyRatePercent: 78,
  activeDoctorsCount: 4,
};

export const DEFAULT_PATIENT_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-101",
    patientId: "pat-current",
    patientName: "Patient",
    patientAge: 32,
    patientGender: "Male",
    doctorId: "doc-1",
    doctorName: "Dr. Sarah Jenkins, MD",
    doctorSpecialty: "Cardiology",
    department: "Cardiology OPD",
    date: "2026-09-04",
    time: "11:30 AM",
    status: "scheduled",
    reason: "Hypertension follow-up & routine cardiac rhythm check",
    tokenNumber: 14,
    roomNumber: "OPD Room 302",
    intakeBrief: {
      intakeId: "intake-101",
      submittedAt: "2026-09-04T09:15:00Z",
      primaryConcern: "Mild intermittent chest tightness after climbing stairs",
      symptomDetails: "Slight shortness of breath lasting 5-10 minutes, relieves with rest",
      duration: "1 to 2 weeks",
      severityRating: 4,
      progression: "Stable",
      triggers: "Physical exertion, climbing 2+ flights of stairs",
      chronicConditions: ["Hypertension"],
      currentMedications: "Telmisartan 40mg daily",
      knownAllergies: "Penicillin",
      priorSurgeries: "None",
      lifestyle: {
        smoking: false,
        alcohol: false,
        sedentary: true,
      },
      redFlags: [],
      consultationMode: "in_person",
      targetSpecialty: "Cardiology",
      triageCategory: "routine",
      clinicalSummary: "Patient with stage-1 hypertension presents for follow-up. Low cardiovascular emergency risk.",
    },
  },
  {
    id: "apt-102",
    patientId: "pat-current",
    patientName: "Patient",
    patientAge: 32,
    patientGender: "Male",
    doctorId: "doc-2",
    doctorName: "Dr. Rajesh Sharma, MD",
    doctorSpecialty: "Internal Medicine",
    department: "General Medicine",
    date: "2026-08-20",
    time: "02:15 PM",
    status: "completed",
    reason: "Annual general health evaluation & lipid screening",
    tokenNumber: 28,
    roomNumber: "OPD Room 104",
  },
];

export const DEFAULT_PATIENT_PRESCRIPTIONS: Prescription[] = [
  {
    id: "RX-8492",
    patientId: "pat-current",
    doctorId: "doc-1",
    doctorName: "Dr. Sarah Jenkins, MD",
    date: "2026-09-02",
    status: "active",
    notes: "Take Telmisartan in the morning with water. Monitor blood pressure twice a week.",
    medications: [
      {
        name: "Telmisartan 40mg Tablet",
        dosage: "40 mg",
        frequency: "Once daily in the morning",
        duration: "30 days",
        instructions: "Take with or without food. Avoid potassium supplements.",
      },
      {
        name: "Atorvastatin 10mg Tablet",
        dosage: "10 mg",
        frequency: "Once daily at bedtime",
        duration: "30 days",
        instructions: "Take after dinner at night.",
      },
    ],
  },
  {
    id: "RX-7930",
    patientId: "pat-current",
    doctorId: "doc-2",
    doctorName: "Dr. Rajesh Sharma, MD",
    date: "2026-08-20",
    status: "completed",
    notes: "Course complete. Repeat lipid panel after 6 weeks.",
    medications: [
      {
        name: "Vitamin D3 60,000 IU Capsule",
        dosage: "60k IU",
        frequency: "Once weekly on Sundays",
        duration: "8 weeks",
        instructions: "Take with milk after breakfast.",
      },
    ],
  },
];

export const DEFAULT_PATIENT_REPORTS: DiagnosticReport[] = [
  {
    id: "REP-4011",
    patientId: "pat-current",
    patientName: "Patient",
    testName: "Comprehensive Lipid Profile & Fasting Blood Sugar",
    category: "Biochemistry",
    date: "2026-09-01",
    status: "reviewed",
    orderedBy: "Dr. Rajesh Sharma, MD",
    summary: "Mild hypercholesterolemia with Total Cholesterol at 214 mg/dL. Fasting blood glucose is within normal physiological limits (92 mg/dL).",
    values: [
      { parameter: "Total Cholesterol", result: "214", unit: "mg/dL", referenceRange: "< 200", isAbnormal: true },
      { parameter: "HDL Good Cholesterol", result: "48", unit: "mg/dL", referenceRange: "> 40", isAbnormal: false },
      { parameter: "LDL Bad Cholesterol", result: "138", unit: "mg/dL", referenceRange: "< 100", isAbnormal: true },
      { parameter: "Triglycerides", result: "142", unit: "mg/dL", referenceRange: "< 150", isAbnormal: false },
      { parameter: "Fasting Blood Glucose", result: "92", unit: "mg/dL", referenceRange: "70 - 99", isAbnormal: false },
    ],
  },
  {
    id: "REP-3982",
    patientId: "pat-current",
    patientName: "Patient",
    testName: "12-Lead Electrocardiogram (ECG)",
    category: "Cardiology",
    date: "2026-08-20",
    status: "normal",
    orderedBy: "Dr. Sarah Jenkins, MD",
    summary: "Normal sinus rhythm at 72 bpm. PR and QTc intervals are normal. No evidence of acute ischemia or prior myocardial infarction.",
    values: [
      { parameter: "Heart Rate", result: "72", unit: "bpm", referenceRange: "60 - 100", isAbnormal: false },
      { parameter: "PR Interval", result: "160", unit: "ms", referenceRange: "120 - 200", isAbnormal: false },
      { parameter: "QRS Duration", result: "88", unit: "ms", referenceRange: "< 120", isAbnormal: false },
      { parameter: "QTc Interval", result: "412", unit: "ms", referenceRange: "< 450", isAbnormal: false },
    ],
  },
];

export const DEFAULT_PATIENT_RECORDS: MedicalRecord[] = [
  {
    id: "REC-901",
    patientId: "pat-current",
    doctorId: "doc-1",
    doctorName: "Dr. Sarah Jenkins, MD",
    date: "2026-08-20",
    diagnosis: "Essential (Primary) Hypertension - Grade 1",
    clinicalNotes: "Patient evaluated for borderline high BP readings during annual checkup. Vitals today 138/86 mmHg. Pulse 72 bpm regular. S1/S2 heard normally without murmur. Recommended lifestyle modifications alongside low-dose ARB therapy.",
    treatmentPlan: "Started on Telmisartan 40mg OD. Advised DASH diet, dietary sodium restriction (< 2g/day), and 30 minutes of aerobic exercise 5 days/week. Review in 4-6 weeks.",
    department: "Cardiology OPD",
  },
  {
    id: "REC-824",
    patientId: "pat-current",
    doctorId: "doc-2",
    doctorName: "Dr. Rajesh Sharma, MD",
    date: "2026-06-12",
    diagnosis: "Acute Upper Respiratory Tract Infection (Resolved)",
    clinicalNotes: "Patient presented with 3-day history of sore throat, dry cough, and nasal congestion. Afebrile on examination. Pharynx mildly erythematous without exudate. Lungs clear bilaterally.",
    treatmentPlan: "Symptomatic treatment with warm saline gargles, steam inhalation, and oral hydration. Complete resolution noted upon follow-up call.",
    department: "General Medicine",
  },
];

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
  if (typeof window === "undefined") return DEFAULT_PATIENT_APPOINTMENTS;
  try {
    const raw = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(DEFAULT_PATIENT_APPOINTMENTS));
      return DEFAULT_PATIENT_APPOINTMENTS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PATIENT_APPOINTMENTS;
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
  if (typeof window === "undefined") return DEFAULT_PATIENT_PRESCRIPTIONS;
  try {
    const raw = localStorage.getItem(PRESCRIPTIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PRESCRIPTIONS_STORAGE_KEY, JSON.stringify(DEFAULT_PATIENT_PRESCRIPTIONS));
      return DEFAULT_PATIENT_PRESCRIPTIONS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PATIENT_PRESCRIPTIONS;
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
  if (typeof window === "undefined") return DEFAULT_PATIENT_REPORTS;
  try {
    const raw = localStorage.getItem(REPORTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(DEFAULT_PATIENT_REPORTS));
      return DEFAULT_PATIENT_REPORTS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PATIENT_REPORTS;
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
  if (typeof window === "undefined") return DEFAULT_PATIENT_RECORDS;
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(DEFAULT_PATIENT_RECORDS));
      return DEFAULT_PATIENT_RECORDS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PATIENT_RECORDS;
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