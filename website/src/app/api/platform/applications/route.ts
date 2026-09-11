import { NextResponse } from "next/server";
import { HospitalApplication } from "@/types/healthcare";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoHospitalApplication } from "@/lib/db/models";

export const dynamic = "force-dynamic";

const DEFAULT_APPLICATIONS: HospitalApplication[] = [];

export async function GET() {
  try {
    const db = await getDatabase();
    
    // Purge any legacy mock seed data
    await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).deleteMany({
      $or: [
        { id: { $in: ["app-dh-41514", "app-01", "app-02", "app-03"] } },
        { referenceId: { $in: ["JIV-REQ-41514", "JIV-REQ-84920", "JIV-REQ-51203", "JIV-REQ-19402"] } },
      ],
    });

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
      applications: [],
    });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const appId = searchParams.get("id");
    const purgeAll = searchParams.get("purgeAll") === "true";

    const db = await getDatabase();
    if (purgeAll) {
      await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).deleteMany({});
      return NextResponse.json({ success: true, message: "All hospital applications purged." });
    }

    if (appId) {
      await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).deleteOne({ id: appId });
      return NextResponse.json({ success: true, message: `Application ${appId} deleted.` });
    }

    return NextResponse.json({ error: "Missing id or purgeAll parameter" }, { status: 400 });
  } catch (error: any) {
    console.error("[MongoDB Hospital Applications DELETE Error]:", error);
    return NextResponse.json({ error: error?.message || "Failed to delete application." }, { status: 500 });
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
