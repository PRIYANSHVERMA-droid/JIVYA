import { NextResponse } from "next/server";
import { HospitalApplication } from "@/types/healthcare";
import { getDatabase } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoHospitalApplication } from "@/lib/db/models";

export const dynamic = "force-dynamic";

declare global {
  // eslint-disable-next-line no-var
  var _inMemoryHospitalApps: HospitalApplication[] | undefined;
}

if (!global._inMemoryHospitalApps) {
  global._inMemoryHospitalApps = [];
}

function saveInMemory(app: HospitalApplication) {
  const apps = global._inMemoryHospitalApps || [];
  const existingIdx = apps.findIndex(
    (x) => (x.id && x.id === app.id) || (x.referenceId && x.referenceId === app.referenceId)
  );
  if (existingIdx >= 0) {
    apps[existingIdx] = { ...apps[existingIdx], ...app };
  } else {
    apps.unshift(app);
  }
  global._inMemoryHospitalApps = apps;
}

const LEGACY_IDS = new Set([
  "app-dh-41514",
  "app-01",
  "app-02",
  "app-03",
  "JIV-REQ-41514",
  "JIV-REQ-84920",
  "JIV-REQ-51203",
  "JIV-REQ-19402",
]);

export async function GET() {
  let mongoApps: HospitalApplication[] = [];
  let mongoConnected = false;

  try {
    const db = await getDatabase();

    // Purge any legacy mock seed data
    await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).deleteMany({
      $or: [
        { id: { $in: Array.from(LEGACY_IDS) } },
        { referenceId: { $in: Array.from(LEGACY_IDS) } },
      ],
    }).catch(() => {});

    const rawApps = await db
      .collection<MongoHospitalApplication>(COLLECTIONS.HOSPITAL_APPLICATIONS)
      .find({})
      .sort({ submittedAt: -1 })
      .toArray();

    mongoApps = rawApps.map(({ _id, ...rest }) => rest as HospitalApplication);
    mongoConnected = true;
  } catch (error: any) {
    console.warn("[MongoDB Applications GET Failover to Server Memory]:", error?.message || error);
  }

  // Combine server in-memory apps with MongoDB apps so nothing is ever lost
  const memoryApps = (global._inMemoryHospitalApps || []).filter(
    (item) => !LEGACY_IDS.has(item.id) && !LEGACY_IDS.has(item.referenceId)
  );

  const mergedMap = new Map<string, HospitalApplication>();

  // 1. In-memory apps
  for (const app of memoryApps) {
    const key = app.referenceId || app.id;
    if (key) mergedMap.set(key, app);
  }

  // 2. MongoDB apps (override/enrich)
  for (const app of mongoApps) {
    if (LEGACY_IDS.has(app.id) || LEGACY_IDS.has(app.referenceId)) continue;
    const key = app.referenceId || app.id;
    if (key) mergedMap.set(key, app);
  }

  const applications = Array.from(mergedMap.values()).sort(
    (a, b) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime()
  );

  return NextResponse.json({
    success: true,
    applications,
    mongoConnected,
  });
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const appId = searchParams.get("id");
    const purgeAll = searchParams.get("purgeAll") === "true";

    if (purgeAll) {
      global._inMemoryHospitalApps = [];
      try {
        const db = await getDatabase();
        await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).deleteMany({});
      } catch (e) {}
      return NextResponse.json({ success: true, message: "All hospital applications purged." });
    }

    if (appId) {
      if (global._inMemoryHospitalApps) {
        global._inMemoryHospitalApps = global._inMemoryHospitalApps.filter(
          (x) => x.id !== appId && x.referenceId !== appId
        );
      }
      try {
        const db = await getDatabase();
        await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).deleteOne({ id: appId });
      } catch (e) {}
      return NextResponse.json({ success: true, message: `Application ${appId} deleted.` });
    }

    return NextResponse.json({ error: "Missing id or purgeAll parameter" }, { status: 400 });
  } catch (error: any) {
    console.error("[Hospital Applications DELETE Error]:", error);
    return NextResponse.json({ error: error?.message || "Failed to delete application." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const isPreConstructed = Boolean(data.id && data.referenceId && data.status);

    const referenceId = data.referenceId || `JIV-REQ-${Math.floor(10000 + Math.random() * 90000)}`;
    const appId = data.id || `app-${Date.now()}`;

    const newApplication: HospitalApplication = isPreConstructed
      ? {
          ...data,
          submittedAt: data.submittedAt || new Date().toISOString().replace("T", " ").substring(0, 16),
        }
      : {
          id: appId,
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

    // 1. ALWAYS store in server memory first
    saveInMemory(newApplication);

    // 2. Try to persist in MongoDB Atlas
    try {
      const db = await getDatabase();
      await db.collection(COLLECTIONS.HOSPITAL_APPLICATIONS).updateOne(
        { $or: [{ id: newApplication.id }, { referenceId: newApplication.referenceId }] },
        {
          $set: {
            ...newApplication,
            updatedAt: new Date(),
          },
          $setOnInsert: {
            createdAt: new Date(),
          },
        },
        { upsert: true }
      );
    } catch (dbError: any) {
      console.warn("[MongoDB Application POST Failover - saved to server memory]:", dbError?.message || dbError);
    }

    return NextResponse.json({
      success: true,
      referenceId: newApplication.referenceId,
      application: newApplication,
      message: "Hospital onboarding application received and saved.",
    });
  } catch (error: any) {
    console.error("[Hospital Application POST Error]:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process application." },
      { status: 500 }
    );
  }
}
