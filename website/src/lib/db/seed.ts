import { getDatabase } from "./mongodb";
import { COLLECTIONS } from "./models";

export async function seedInitialDataIfEmpty() {
  try {
    const db = await getDatabase();

    // Check appointments
    const appointmentsCount = await db.collection(COLLECTIONS.APPOINTMENTS).countDocuments();
    if (appointmentsCount === 0) {
      const now = new Date();
      await db.collection(COLLECTIONS.APPOINTMENTS).insertMany([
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
          patientName: "Patient",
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

    // Check prescriptions
    const prescriptionsCount = await db.collection(COLLECTIONS.PRESCRIPTIONS).countDocuments();
    if (prescriptionsCount === 0) {
      await db.collection(COLLECTIONS.PRESCRIPTIONS).insertMany([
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

    // Check records
    const recordsCount = await db.collection(COLLECTIONS.MEDICAL_RECORDS).countDocuments();
    if (recordsCount === 0) {
      await db.collection(COLLECTIONS.MEDICAL_RECORDS).insertMany([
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

    // Check reports
    const reportsCount = await db.collection(COLLECTIONS.DIAGNOSTIC_REPORTS).countDocuments();
    if (reportsCount === 0) {
      await db.collection(COLLECTIONS.DIAGNOSTIC_REPORTS).insertMany([
        {
          id: "rep-201",
          patientId: "pat-current",
          patientName: "Patient",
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
    console.warn("[MongoDB Seed] Skipping seed due to connection state:", error);
  }
}
