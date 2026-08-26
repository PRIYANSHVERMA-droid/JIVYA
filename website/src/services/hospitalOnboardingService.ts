import {
  HospitalTenant,
  HospitalDoctor,
  Department,
  HospitalOnboardingInput,
  CreateDoctorInput,
} from "@/types/healthcare";

// Initial mock hospital tenant demonstrating isolated multi-hospital workspace
export const MOCK_PRIMARY_HOSPITAL: HospitalTenant = {
  id: "hosp-001",
  code: "JIV-HOSP-0142",
  name: "Metro Health City & Research Center",
  legalName: "Metro Health City Hospitals Pvt. Ltd.",
  type: "Multi-specialty Hospital",
  registrationNumber: "REG-HOSP-2024-MH889",
  facility: {
    address: "Plot 42, Sector 18, Institutional Area",
    city: "New Delhi",
    state: "Delhi",
    pinCode: "110001",
    country: "India",
    bedsCount: 250,
    consultationRoomsCount: 18,
    hasEmergency247: true,
    hasInpatient: true,
    hasOutpatient: true,
    hasDiagnostic: true,
  },
  departments: [
    { id: "dept-01", hospitalId: "hosp-001", name: "Cardiology", code: "CARD", status: "active", activeDoctorsCount: 4 },
    { id: "dept-02", hospitalId: "hosp-001", name: "Internal Medicine", code: "MED", status: "active", activeDoctorsCount: 6 },
    { id: "dept-03", hospitalId: "hosp-001", name: "Pulmonology", code: "PULM", status: "active", activeDoctorsCount: 3 },
    { id: "dept-04", hospitalId: "hosp-001", name: "Pediatrics", code: "PED", status: "active", activeDoctorsCount: 4 },
    { id: "dept-05", hospitalId: "hosp-001", name: "Orthopedics", code: "ORTHO", status: "active", activeDoctorsCount: 3 },
    { id: "dept-06", hospitalId: "hosp-001", name: "Emergency & Trauma", code: "EMER", status: "active", activeDoctorsCount: 5 },
  ],
  operations: {
    opdWorkingHours: "08:00 AM - 08:00 PM (Mon-Sat)",
    departmentTimings: "OPD: 09:00 AM - 05:00 PM | Emergency: 24/7",
    avgDailyPatientVolume: "350 - 500 patients/day",
    expectedDoctorCount: 25,
    expectedStaffCount: 45,
    hasDigitalCheckIn: true,
    hasTokenQueue: true,
    hasDocumentScanning: true,
    hasAiHistory: true,
    hasAbhaIntegration: true,
  },
  adminContact: {
    fullName: "Facility Administrator",
    designation: "Medical Superintendent",
    email: "admin.operations@jivyya.com",
    phone: "+91 98765 43210",
  },
  status: "setup_in_progress",
  setupProgress: 75,
  createdAt: "2026-08-15",
};

export const MOCK_HOSPITAL_DOCTORS: HospitalDoctor[] = [
  {
    id: "doc-001",
    doctorId: "JIV-HOSP01-DOC-0042",
    hospitalId: "hosp-001",
    hospitalName: "Metro Health City & Research Center",
    departmentId: "dept-01",
    departmentName: "Cardiology",
    firstName: "Cardiology",
    lastName: "Specialist",
    fullName: "Cardiology Specialist",
    email: "cardiology.specialist@jivyya.com",
    phone: "+91 98111 22334",
    gender: "Female",
    medicalRegistrationNumber: "MCI-CARD-2018-8842",
    registrationCouncil: "Delhi Medical Council",
    specialization: "Interventional Cardiology & Electrophysiology",
    qualification: "MD, DM (Cardiology)",
    experienceYears: 12,
    consultationRoom: "OPD Room 302",
    designation: "Senior Consultant Cardiologist",
    opdSchedule: "Mon, Wed, Fri (09:00 AM - 02:00 PM)",
    status: "active",
    joinedDate: "2024-03-15",
  },
  {
    id: "doc-002",
    doctorId: "JIV-HOSP01-DOC-0043",
    hospitalId: "hosp-001",
    hospitalName: "Metro Health City & Research Center",
    departmentId: "dept-02",
    departmentName: "Internal Medicine",
    firstName: "Internal Medicine",
    lastName: "Specialist",
    fullName: "Internal Medicine Specialist",
    email: "internal.med@jivyya.com",
    phone: "+91 98222 33445",
    gender: "Male",
    medicalRegistrationNumber: "MCI-MED-2016-5120",
    registrationCouncil: "Delhi Medical Council",
    specialization: "General Medicine & Diabetology",
    qualification: "MD (General Medicine)",
    experienceYears: 14,
    consultationRoom: "OPD Room 104",
    designation: "Consultant Physician",
    opdSchedule: "Mon - Sat (10:00 AM - 04:00 PM)",
    status: "active",
    joinedDate: "2024-05-20",
  },
  {
    id: "doc-003",
    doctorId: "JIV-HOSP01-DOC-0044",
    hospitalId: "hosp-001",
    hospitalName: "Metro Health City & Research Center",
    departmentId: "dept-03",
    departmentName: "Pulmonology",
    firstName: "Pulmonology",
    lastName: "Consultant",
    fullName: "Pulmonology Consultant",
    email: "pulmonology.lead@jivyya.com",
    phone: "+91 98333 44556",
    gender: "Female",
    medicalRegistrationNumber: "MCI-PULM-2019-9031",
    registrationCouncil: "Delhi Medical Council",
    specialization: "Consultant Pulmonologist & Sleep Medicine",
    qualification: "MD (Respiratory Medicine)",
    experienceYears: 9,
    consultationRoom: "OPD Room 208",
    designation: "Consultant Pulmonologist",
    opdSchedule: "Tue, Thu, Sat (09:00 AM - 01:00 PM)",
    status: "pending_first_login",
    joinedDate: "2026-08-20",
  },
];

/**
 * Isolated Frontend Integration Service for Hospital Onboarding & Tenancy
 * The senior backend team will replace these endpoints with authenticated API routes.
 */
export const HospitalOnboardingService = {
  /**
   * Submit a multi-step hospital onboarding request
   */
  async submitOnboarding(data: HospitalOnboardingInput): Promise<{
    success: boolean;
    referenceId: string;
    hospitalName: string;
    adminEmail: string;
    status: string;
    message: string;
  }> {
    // Simulating API call latency
    await new Promise((resolve) => setTimeout(resolve, 800));

    const referenceId = `JIV-REQ-${Math.floor(10000 + Math.random() * 90000)}`;

    // In a real environment, this dispatches to POST /api/hospitals/onboard
    return {
      success: true,
      referenceId,
      hospitalName: data.hospitalName,
      adminEmail: data.adminEmail,
      status: "pending_review",
      message: "Hospital onboarding request submitted successfully.",
    };
  },

  /**
   * Fetch current hospital tenant context for authenticated admin
   */
  async getCurrentHospitalTenant(): Promise<HospitalTenant> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_PRIMARY_HOSPITAL;
  },

  /**
   * Fetch hospital-scoped doctors
   */
  async getHospitalDoctors(): Promise<HospitalDoctor[]> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_HOSPITAL_DOCTORS;
  },

  /**
   * Create a new hospital-scoped doctor (Admin only)
   */
  async createDoctor(
    hospitalId: string,
    hospitalName: string,
    input: CreateDoctorInput
  ): Promise<{ success: boolean; doctor: HospitalDoctor }> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const num = Math.floor(1000 + Math.random() * 9000);
    const doctorId = `JIV-HOSP01-DOC-${num}`;

    const newDoctor: HospitalDoctor = {
      id: `doc-${Date.now()}`,
      doctorId,
      hospitalId,
      hospitalName,
      departmentId: input.departmentId,
      departmentName: input.departmentName,
      firstName: input.firstName,
      lastName: input.lastName,
      fullName: `Dr. ${input.firstName} ${input.lastName}`,
      email: input.email,
      phone: input.phone,
      gender: input.gender,
      medicalRegistrationNumber: input.medicalRegistrationNumber,
      registrationCouncil: input.registrationCouncil,
      specialization: input.specialization,
      qualification: input.qualification,
      experienceYears: input.experienceYears,
      consultationRoom: input.consultationRoom,
      designation: input.designation,
      opdSchedule: input.opdSchedule,
      status: "pending_first_login",
      joinedDate: new Date().toISOString().split("T")[0],
    };

    return {
      success: true,
      doctor: newDoctor,
    };
  },
};
