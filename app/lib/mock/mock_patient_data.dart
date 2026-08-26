import '../models/patient_domain.dart';

class MockPatientData {
  static const List<AppointmentModel> appointments = [
    AppointmentModel(
      id: "apt-101",
      doctorName: "Cardiology Specialist",
      doctorSpecialty: "Cardiology",
      department: "Cardiology OPD",
      date: "Today, Aug 24",
      time: "10:30 AM",
      status: "In Progress",
      reason: "Post-op arrhythmia review & ECG evaluation",
      tokenNumber: 14,
      roomNumber: "OPD Room 302",
    ),
    AppointmentModel(
      id: "apt-102",
      doctorName: "Internal Medicine Specialist",
      doctorSpecialty: "Internal Medicine",
      department: "General OPD",
      date: "Sep 02, 2026",
      time: "02:00 PM",
      status: "Scheduled",
      reason: "Quarterly fasting blood sugar check",
      tokenNumber: 28,
      roomNumber: "OPD Room 104",
    ),
  ];

  static const List<PrescriptionModel> prescriptions = [
    PrescriptionModel(
      id: "RX-901",
      doctorName: "Cardiology Specialist",
      date: "Aug 24, 2026",
      status: "Active",
      notes: "Maintain low sodium diet and monitor morning blood pressure log.",
      medications: [
        MedicationItem(
          name: "Telmisartan 40mg Tablets",
          dosage: "40 mg",
          frequency: "Once daily in the morning",
          duration: "30 days",
          instructions: "Take with or without food",
        ),
        MedicationItem(
          name: "Atorvastatin 10mg Tablets",
          dosage: "10 mg",
          frequency: "Once daily at night",
          duration: "30 days",
          instructions: "Take after dinner",
        ),
      ],
    ),
  ];

  static const List<MedicalRecordModel> records = [
    MedicalRecordModel(
      id: "rec-501",
      doctorName: "Cardiology Specialist",
      department: "Cardiology",
      date: "Aug 10, 2026",
      diagnosis: "Stage 1 Essential Hypertension",
      clinicalNotes: "Patient reports mild intermittent palpitations. Vitals stable.",
      treatmentPlan: "Telmisartan 40mg daily, low sodium diet, 30 min daily brisk walk.",
    ),
    MedicalRecordModel(
      id: "rec-502",
      doctorName: "Pulmonology Specialist",
      department: "Pulmonology",
      date: "Jun 15, 2026",
      diagnosis: "Acute Bronchitis (Resolved)",
      clinicalNotes: "Productive cough and mild fever. Chest clear on auscultation.",
      treatmentPlan: "Steam inhalation, Levocetirizine 5mg, Paracetamol SOS.",
    ),
  ];

  static const List<DiagnosticReportModel> reports = [
    DiagnosticReportModel(
      id: "rep-301",
      testName: "Lipid Profile & Fasting Blood Sugar",
      category: "Biochemistry",
      date: "Aug 22, 2026",
      status: "Reviewed",
      summary: "Mild hypercholesterolemia (Total 215 mg/dL). Fasting glucose normal.",
    ),
    DiagnosticReportModel(
      id: "rep-302",
      testName: "12-Lead Electrocardiogram (ECG)",
      category: "Cardiology",
      date: "Aug 20, 2026",
      status: "Normal",
      summary: "Normal sinus rhythm, heart rate 72 bpm. No ST elevation or depression.",
    ),
  ];
}
