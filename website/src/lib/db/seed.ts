import { getDatabase } from "./store";
import { COLLECTIONS } from "./models";

export async function seedInitialDataIfEmpty() {
  try {
    const db = await getDatabase();
    const now = new Date();

    // 1. Patient profile
    const patients = db.collection(COLLECTIONS.PATIENTS);
    const existingPatient = await patients.findOne({ id: "pat-current" });
    if (!existingPatient) {
      await patients.insertOne({
        id: "pat-current",
        firstName: "Aarav",
        lastName: "Mehta",
        fullName: "Aarav Mehta",
        dateOfBirth: "1993-04-18",
        age: 32,
        gender: "Male",
        email: "aarav.mehta@example.com",
        phone: "+91 98765 43210",
        bloodGroup: "O+",
        allergies: ["No known drug allergies"],
        chronicConditions: ["Primary essential hypertension"],
        emergencyContact: {
          name: "Priya Mehta",
          relationship: "Spouse",
          phone: "+91 98765 43211",
        },
        hospitalId: "hosp-jivya-care",
        createdAt: now,
        updatedAt: now,
      });
    }

    // 2. Hospital Tenant
    const tenants = db.collection(COLLECTIONS.HOSPITAL_TENANTS);
    const existingTenant = await tenants.findOne({ id: "hosp-jivya-care" });
    if (!existingTenant) {
      await tenants.insertOne({
        id: "hosp-jivya-care",
        code: "JIV-HOSP-0001",
        name: "JIVYYA Care Hospital",
        legalName: "JIVYYA Care Health Services Private Limited",
        type: "Multi-specialty Hospital",
        registrationNumber: "JIV-REG-2026-0001",
        facility: {
          address: "42 Health Avenue",
          city: "Bengaluru",
          state: "Karnataka",
          pinCode: "560001",
          country: "India",
          bedsCount: 120,
          consultationRoomsCount: 18,
          hasEmergency247: true,
          hasInpatient: true,
          hasOutpatient: true,
          hasDiagnostic: true,
        },
        departments: [
          { id: "dept-cardiology", hospitalId: "hosp-jivya-care", name: "Cardiology", code: "CARD", status: "active" },
          { id: "dept-medicine", hospitalId: "hosp-jivya-care", name: "General Medicine", code: "MED", status: "active" },
          { id: "dept-pathology", hospitalId: "hosp-jivya-care", name: "Pathology", code: "PATH", status: "active" },
        ],
        operations: {
          opdWorkingHours: "08:00 AM - 08:00 PM",
          departmentTimings: "Monday - Saturday",
          avgDailyPatientVolume: "250-300",
          expectedDoctorCount: 35,
          expectedStaffCount: 90,
          hasDigitalCheckIn: true,
          hasTokenQueue: true,
          hasDocumentScanning: true,
          hasAiHistory: true,
          hasAbhaIntegration: true,
        },
        adminContact: {
          fullName: "Neha Kapoor",
          designation: "Hospital Administrator",
          email: "admin@jivyyacare.example.com",
          phone: "+91 98765 40000",
        },
        status: "active",
        setupProgress: 100,
        createdAt: now.toISOString(),
      });
    }

    // 3. Appointments
    const appointments = db.collection(COLLECTIONS.APPOINTMENTS);
    const appointmentsCount = await appointments.countDocuments();
    if (appointmentsCount === 0) {
      await appointments.insertMany([
        {
          id: "apt-101",
          patientId: "pat-current",
          patientName: "Aarav Mehta",
          patientAge: 32,
          patientGender: "Male",
          doctorId: "doc-1",
          doctorName: "Dr. Sarah Jenkins, MD",
          doctorSpecialty: "Cardiology",
          department: "Cardiology OPD",
          date: new Date(now.getTime() + 86400000).toISOString().split("T")[0],
          time: "10:30 AM",
          status: "scheduled",
          reason: "Hypertension follow-up & routine cardiac rhythm check",
          tokenNumber: 14,
          roomNumber: "OPD Room 102",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: "apt-102",
          patientId: "pat-current",
          patientName: "Aarav Mehta",
          patientAge: 32,
          patientGender: "Male",
          doctorId: "doc-2",
          doctorName: "Dr. Rajesh Sharma, MD",
          doctorSpecialty: "Internal Medicine",
          department: "General Medicine",
          date: new Date(now.getTime() + 7 * 86400000).toISOString().split("T")[0],
          time: "02:15 PM",
          status: "scheduled",
          reason: "Annual general health evaluation & lipid screening",
          tokenNumber: 28,
          roomNumber: "OPD Room 102",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);
    }

    // 4. Prescriptions
    const prescriptions = db.collection(COLLECTIONS.PRESCRIPTIONS);
    const prescriptionsCount = await prescriptions.countDocuments();
    if (prescriptionsCount === 0) {
      await prescriptions.insertMany([
        {
          id: "RX-8492",
          patientId: "pat-current",
          doctorId: "doc-1",
          doctorName: "Dr. Sarah Jenkins, MD",
          date: new Date().toISOString().split("T")[0],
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
              instructions: "Take after dinner.",
            },
          ],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);
    }

    // 5. Medical Records
    const records = db.collection(COLLECTIONS.MEDICAL_RECORDS);
    const recordsCount = await records.countDocuments();
    if (recordsCount === 0) {
      await records.insertMany([
        {
          id: "rec-501",
          patientId: "pat-current",
          doctorId: "doc-1",
          doctorName: "Dr. Sarah Jenkins, MD",
          date: new Date().toISOString().split("T")[0],
          diagnosis: "Primary Essential Hypertension (Stage 1)",
          clinicalNotes: "Patient reports mild exertion-related shortness of breath. Resting BP 138/88 mmHg. Heart rate 72 bpm regular. S1/S2 normal.",
          treatmentPlan: "Prescribed Telmisartan 40mg daily. Low-sodium DASH diet recommended. 30 min daily walking.",
          department: "Cardiology OPD",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);
    }

    // 6. Diagnostic Reports
    const reports = db.collection(COLLECTIONS.DIAGNOSTIC_REPORTS);
    const reportsCount = await reports.countDocuments();
    if (reportsCount === 0) {
      await reports.insertMany([
        {
          id: "rep-201",
          patientId: "pat-current",
          patientName: "Aarav Mehta",
          testName: "Complete Blood Count (CBC) & Lipid Profile",
          category: "Pathology",
          date: new Date().toISOString().split("T")[0],
          status: "reviewed",
          orderedBy: "Dr. Sarah Jenkins, MD",
          summary: "Lipid panel shows borderline elevated LDL-C (132 mg/dL). Hemoglobin and WBC within normal limits.",
          values: [
            { parameter: "Hemoglobin", result: "14.2", unit: "g/dL", referenceRange: "13.0 - 17.0", isAbnormal: false },
            { parameter: "Total Cholesterol", result: "215", unit: "mg/dL", referenceRange: "< 200", isAbnormal: true },
            { parameter: "LDL Cholesterol", result: "132", unit: "mg/dL", referenceRange: "< 100", isAbnormal: true },
            { parameter: "HDL Cholesterol", result: "48", unit: "mg/dL", referenceRange: "> 40", isAbnormal: false },
            { parameter: "Triglycerides", result: "160", unit: "mg/dL", referenceRange: "< 150", isAbnormal: true },
          ],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);
    }
  } catch (error) {
    console.warn("[Data Seed] Skipping seed initialization:", error);
  }
}
