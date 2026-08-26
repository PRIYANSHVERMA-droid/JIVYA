import {
  HospitalTenant,
  HospitalDoctor,
  Department,
  HospitalOnboardingInput,
  CreateDoctorInput,
  HospitalApplication,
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

export const MOCK_HOSPITAL_APPLICATIONS: HospitalApplication[] = [
  {
    id: "app-dh-41514",
    referenceId: "JIV-REQ-41514",
    hospitalName: "dh Healthcare Facility",
    legalName: "DH Medical Care Pvt. Ltd.",
    hospitalType: "Multi-specialty Hospital",
    registrationNumber: "REG-DH-2026-IND",
    facility: {
      address: "Main Institutional Boulevard",
      city: "New Delhi",
      state: "Delhi",
      pinCode: "110001",
      country: "India",
      bedsCount: 100,
      consultationRoomsCount: 12,
      hasEmergency247: true,
      hasInpatient: true,
      hasOutpatient: true,
      hasDiagnostic: true,
    },
    departments: ["Cardiology", "Internal Medicine", "Emergency & Trauma Care", "Radiology & Diagnostics", "General Surgery", "Orthopedics"],
    operations: {
      opdWorkingHours: "08:00 AM - 08:00 PM (Mon - Sat)",
      departmentTimings: "OPD: 08:30 AM - 06:00 PM | Emergency: 24/7",
      avgDailyPatientVolume: "200 - 350 patients/day",
      expectedDoctorCount: 15,
      expectedStaffCount: 35,
      hasDigitalCheckIn: true,
      hasTokenQueue: true,
      hasDocumentScanning: true,
      hasAiHistory: true,
      hasAbhaIntegration: true,
    },
    adminContact: {
      fullName: "Priyansh Verma",
      designation: "Hospital Administrator",
      email: "priyanshverma380@gmail.com",
      phone: "+91 98765 43210",
    },
    status: "pending_review",
    submittedAt: "2026-08-26 19:17",
  },
  {
    id: "app-01",
    referenceId: "JIV-REQ-84920",
    hospitalName: "Apex Heart & Vascular Super Specialty Institute",
    legalName: "Apex Cardiovascular Healthcare Limited",
    hospitalType: "Multi-specialty Hospital",
    registrationNumber: "REG-APEX-2024-DEL8821",
    facility: {
      address: "12 Ring Road, South Extension Part II",
      city: "New Delhi",
      state: "Delhi",
      pinCode: "110049",
      country: "India",
      bedsCount: 180,
      consultationRoomsCount: 14,
      hasEmergency247: true,
      hasInpatient: true,
      hasOutpatient: true,
      hasDiagnostic: true,
    },
    departments: ["Cardiology", "Cardiothoracic Surgery", "Critical Care & ICU", "Radiology & Imaging"],
    operations: {
      opdWorkingHours: "08:00 AM - 08:00 PM (Mon - Sat)",
      departmentTimings: "OPD: 08:30 AM - 06:00 PM | Cath Lab: 24/7",
      avgDailyPatientVolume: "200 - 350 patients/day",
      expectedDoctorCount: 18,
      expectedStaffCount: 40,
      hasDigitalCheckIn: true,
      hasTokenQueue: true,
      hasDocumentScanning: true,
      hasAiHistory: true,
      hasAbhaIntegration: true,
    },
    adminContact: {
      fullName: "Dr. Vikramaditya Sen",
      designation: "Medical Superintendent",
      email: "v.sen.admin@apexheartdelhi.org",
      phone: "+91 98101 44552",
    },
    status: "pending_review",
    submittedAt: "2026-08-25 14:30",
  },
  {
    id: "app-02",
    referenceId: "JIV-REQ-51203",
    hospitalName: "Shanti Memorial Mother & Child Hospital",
    legalName: "Shanti Healthcare Trust",
    hospitalType: "Hospital",
    registrationNumber: "REG-SMCH-2023-UP1094",
    facility: {
      address: "B-44, Sector 62, Institutional Area",
      city: "Noida",
      state: "Uttar Pradesh",
      pinCode: "201309",
      country: "India",
      bedsCount: 120,
      consultationRoomsCount: 10,
      hasEmergency247: true,
      hasInpatient: true,
      hasOutpatient: true,
      hasDiagnostic: true,
    },
    departments: ["Pediatrics", "Obstetrics & Gynecology", "Neonatology (NICU)", "General Medicine"],
    operations: {
      opdWorkingHours: "09:00 AM - 07:00 PM (Mon - Sat)",
      departmentTimings: "OPD: 09:00 AM - 05:00 PM | Emergency: 24/7",
      avgDailyPatientVolume: "150 - 250 patients/day",
      expectedDoctorCount: 12,
      expectedStaffCount: 28,
      hasDigitalCheckIn: true,
      hasTokenQueue: true,
      hasDocumentScanning: true,
      hasAiHistory: true,
      hasAbhaIntegration: true,
    },
    adminContact: {
      fullName: "Dr. Meenakshi Sharma",
      designation: "Hospital Administrator",
      email: "admin@shantimemorial.org",
      phone: "+91 98188 77665",
    },
    status: "pending_review",
    submittedAt: "2026-08-26 10:15",
  },
  {
    id: "app-03",
    referenceId: "JIV-REQ-19402",
    hospitalName: "Metro Health City & Research Center",
    legalName: "Metro Health City Hospitals Pvt. Ltd.",
    hospitalType: "Multi-specialty Hospital",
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
    departments: ["Cardiology", "Internal Medicine", "Pulmonology", "Pediatrics", "Orthopedics"],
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
    status: "approved",
    submittedAt: "2026-08-15 09:00",
    approvedAt: "2026-08-15 11:30",
    assignedHospitalId: "JIV-HOSP-0142",
    invitationStatus: "accepted",
  },
];

const STORAGE_KEY = "jivyya_hospital_applications";

function getLocalApps(): HospitalApplication[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalApp(app: HospitalApplication) {
  if (typeof window === "undefined") return;
  try {
    const existing = getLocalApps();
    const updated = [app, ...existing.filter((x) => x.referenceId !== app.referenceId && x.id !== app.id)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {}
}

function updateLocalAppStatus(appId: string, status: "approved" | "rejected", extra?: Partial<HospitalApplication>) {
  if (typeof window === "undefined") return;
  try {
    const existing = getLocalApps();
    const updated = existing.map((x) => (x.id === appId ? { ...x, status, ...extra } : x));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {}
}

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
    const referenceId = `JIV-REQ-${Math.floor(10000 + Math.random() * 90000)}`;

    const newApp: HospitalApplication = {
      id: `app-${Date.now()}`,
      referenceId,
      hospitalName: data.hospitalName,
      legalName: data.legalName,
      hospitalType: data.hospitalType,
      registrationNumber: data.registrationNumber || `REG-${Date.now()}`,
      facility: {
        address: data.address || "",
        city: data.city || "",
        state: data.state || "",
        pinCode: data.pinCode || "",
        country: "India",
        bedsCount: Number(data.bedsCount) || 0,
        consultationRoomsCount: Number(data.consultationRoomsCount) || 1,
        hasEmergency247: Boolean(data.hasEmergency247),
        hasInpatient: Boolean(data.hasInpatient),
        hasOutpatient: Boolean(data.hasOutpatient),
        hasDiagnostic: Boolean(data.hasDiagnostic),
      },
      departments: [
        ...(data.selectedDepartments || []),
        ...(data.customDepartments || []),
      ],
      operations: {
        opdWorkingHours: data.opdWorkingHours || "08:00 AM - 08:00 PM",
        departmentTimings: data.departmentTimings || "OPD: 09:00 AM - 05:00 PM",
        avgDailyPatientVolume: data.avgDailyPatientVolume || "200-300 patients/day",
        expectedDoctorCount: Number(data.expectedDoctorCount) || 10,
        expectedStaffCount: Number(data.expectedStaffCount) || 20,
        hasDigitalCheckIn: Boolean(data.hasDigitalCheckIn),
        hasTokenQueue: Boolean(data.hasTokenQueue),
        hasDocumentScanning: Boolean(data.hasDocumentScanning),
        hasAiHistory: Boolean(data.hasAiHistory),
        hasAbhaIntegration: Boolean(data.hasAbhaIntegration),
      },
      adminContact: {
        fullName: data.adminFullName || "Hospital Administrator",
        designation: data.adminDesignation || "Medical Superintendent",
        email: data.adminEmail || "",
        phone: data.adminPhone || "",
      },
      status: "pending_review",
      submittedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
    };

    // Save to browser localStorage immediately
    saveLocalApp(newApp);

    // Also dispatch to Next.js API route
    try {
      await fetch("/api/platform/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.warn("API post warning:", e);
    }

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
   * Fetch all hospital onboarding applications for platform review
   */
  async getApplications(): Promise<HospitalApplication[]> {
    let serverApps: HospitalApplication[] = [];
    try {
      const res = await fetch("/api/platform/applications");
      if (res.ok) {
        const json = await res.json();
        if (json.applications && Array.isArray(json.applications)) {
          serverApps = json.applications;
        }
      }
    } catch (e) {
      console.warn("Falling back to local storage applications:", e);
    }

    const localApps = getLocalApps();
    const all = [...localApps, ...serverApps, ...MOCK_HOSPITAL_APPLICATIONS];
    const seen = new Set<string>();
    const merged: HospitalApplication[] = [];

    for (const item of all) {
      const key = item.referenceId || item.id;
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(item);
      }
    }

    return merged;
  },

  /**
   * Approve a hospital onboarding application, provision tenant & dispatch Clerk invitation
   */
  async approveApplication(application: HospitalApplication): Promise<{
    success: boolean;
    hospitalId: string;
    invitationStatus: "dispatched" | "simulated";
    invitationId: string;
    approvedAt: string;
    message: string;
  }> {
    const num = Math.floor(1000 + Math.random() * 9000);
    const fallbackHospitalId = `JIV-HOSP-${num}`;
    const approvedAt = new Date().toISOString();

    let result = {
      success: true,
      hospitalId: fallbackHospitalId,
      invitationStatus: "dispatched" as "dispatched" | "simulated",
      invitationId: `inv_${Date.now()}`,
      approvedAt,
      message: `Hospital "${application.hospitalName}" approved. Tenant "${fallbackHospitalId}" provisioned with Clerk invitation dispatched to ${application.adminContact.email}.`,
    };

    try {
      const res = await fetch("/api/platform/approve-hospital", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: application.id,
          referenceId: application.referenceId,
          hospitalName: application.hospitalName,
          registrationNumber: application.registrationNumber,
          adminEmail: application.adminContact.email,
          adminFullName: application.adminContact.fullName,
          adminDesignation: application.adminContact.designation,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        result = data;
      }
    } catch (e) {
      console.warn("API call fallback for local demo mode:", e);
    }

    // Persist status change locally
    updateLocalAppStatus(application.id, "approved", {
      assignedHospitalId: result.hospitalId,
      approvedAt: result.approvedAt,
      invitationStatus: "dispatched",
    });

    return result;
  },

  /**
   * Reject a hospital onboarding application
   */
  async rejectApplication(applicationId: string, notes?: string): Promise<{ success: boolean; message: string }> {
    updateLocalAppStatus(applicationId, "rejected", { reviewNotes: notes });
    return {
      success: true,
      message: `Application ${applicationId} status updated to rejected.`,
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

