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

export const MOCK_HOSPITAL_DOCTORS: HospitalDoctor[] = [];

export const MOCK_HOSPITAL_APPLICATIONS: HospitalApplication[] = [];

const STORAGE_KEY = "jivyya_hospital_applications";

const MOCK_LEGACY_IDS = new Set([
  "app-dh-41514",
  "app-01",
  "app-02",
  "app-03",
  "JIV-REQ-41514",
  "JIV-REQ-84920",
  "JIV-REQ-51203",
  "JIV-REQ-19402",
]);

function getLocalApps(): HospitalApplication[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: HospitalApplication[] = JSON.parse(raw);
    const filtered = parsed.filter(
      (x) => !MOCK_LEGACY_IDS.has(x.id) && !MOCK_LEGACY_IDS.has(x.referenceId)
    );
    if (filtered.length !== parsed.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    }
    return filtered;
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

    // 1. Save locally FIRST so client browser immediately stores the application
    saveLocalApp(newApp);

    // 2. Persist centrally to server API
    try {
      const response = await fetch("/api/platform/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newApp),
      });
      if (!response.ok) {
        console.warn("Server API returned non-OK status on submission, saved locally fallback.");
      }
    } catch (e) {
      console.warn("Network error submitting application to server API, saved locally fallback:", e);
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
      const res = await fetch("/api/platform/applications", { cache: "no-store" });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(json?.error || "Hospital applications could not be loaded.");
      }
      if (json.applications && Array.isArray(json.applications)) {
        serverApps = json.applications;
      }
    } catch (e) {
      console.warn("Falling back to local storage applications:", e);
    }

    const localApps = getLocalApps();

    // Server data is the source of truth — prioritize it over local data
    // Then add any local-only apps that aren't already on the server
    const all = [...serverApps, ...localApps, ...MOCK_HOSPITAL_APPLICATIONS];
    const seen = new Set<string>();
    const merged: HospitalApplication[] = [];

    for (const item of all) {
      if (MOCK_LEGACY_IDS.has(item.id) || MOCK_LEGACY_IDS.has(item.referenceId)) {
        continue;
      }
      const key = item.referenceId || item.id;
      if (!seen.has(key)) {
        seen.add(key);
        // Also track by id to prevent duplicates with different referenceIds
        if (item.id) seen.add(item.id);
        merged.push(item);
      }
    }

    // Sync any local-only applications to the server so the admin panel
    // can always see them even from a different browser
    if (localApps.length > 0 && serverApps.length === 0) {
      // All local apps are missing from the server — try to sync them
      for (const localApp of localApps) {
        if (MOCK_LEGACY_IDS.has(localApp.id) || MOCK_LEGACY_IDS.has(localApp.referenceId)) continue;
        try {
          await fetch("/api/platform/applications", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(localApp),
          });
        } catch (e) {
          // Sync is best-effort
        }
      }
    } else if (localApps.length > 0) {
      // Check for local apps that aren't in server data and sync them
      const serverKeys = new Set(serverApps.map((a) => a.referenceId || a.id));
      const serverIds = new Set(serverApps.map((a) => a.id));
      for (const localApp of localApps) {
        if (MOCK_LEGACY_IDS.has(localApp.id) || MOCK_LEGACY_IDS.has(localApp.referenceId)) continue;
        const key = localApp.referenceId || localApp.id;
        if (!serverKeys.has(key) && !serverIds.has(localApp.id)) {
          try {
            await fetch("/api/platform/applications", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(localApp),
            });
          } catch (e) {
            // Sync is best-effort
          }
        }
      }
    }

    return merged;
  },

  /**
   * Clear all hospital applications from local storage and database
   */
  async clearAllApplications(): Promise<void> {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
    }
    try {
      await fetch("/api/platform/applications?purgeAll=true", { method: "DELETE" });
    } catch (e) {
      console.warn("Purge API call error:", e);
    }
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
