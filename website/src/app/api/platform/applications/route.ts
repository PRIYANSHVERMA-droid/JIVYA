import { NextResponse } from "next/server";
import { HospitalApplication } from "@/types/healthcare";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoHospitalApplication } from "@/lib/db/models";

export const dynamic = "force-dynamic";

const DEFAULT_APPLICATIONS: HospitalApplication[] = [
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

export async function GET() {
  try {
    const db = await getDatabase();
    const count = await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).countDocuments();

    if (count === 0) {
      // Seed default applications
      const toInsert = DEFAULT_APPLICATIONS.map((app) => ({
        ...app,
        createdAt: new Date(),
        updatedAt: new Date(),
      }));
      await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).insertMany(toInsert);
    }

    const rawApps = await db
      .collection<MongoHospitalApplication>(COLLECTIONS.HOSPITAL_APPLICATIONS)
      .find({})
      .sort({ submittedAt: -1 })
      .toArray();

    const applications = rawApps.map(({ _id, ...rest }) => rest);
    return NextResponse.json({
      success: true,
      applications,
    });
  } catch (error: any) {
    console.error("[MongoDB Hospital Applications GET Error]:", error);
    return NextResponse.json({
      success: true,
      applications: DEFAULT_APPLICATIONS,
    });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const referenceId = `JIV-REQ-${Math.floor(10000 + Math.random() * 90000)}`;

    const newApplication: HospitalApplication = {
      id: `app-${Date.now()}`,
      referenceId,
      hospitalName: data.hospitalName,
      legalName: data.legalName,
      hospitalType: data.hospitalType || "Hospital",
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

    const db = await getDatabase();
    await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).insertOne({
      ...newApplication,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      referenceId,
      application: newApplication,
      message: "Hospital onboarding application received and logged in MongoDB.",
    });
  } catch (error: any) {
    console.error("[MongoDB Hospital Application POST Error]:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process application." },
      { status: 500 }
    );
  }
}
