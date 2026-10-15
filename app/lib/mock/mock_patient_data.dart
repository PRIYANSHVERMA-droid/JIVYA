import '../models/patient_domain.dart';

class MockPatientData {
  static const String patientName = "Ananya Sharma";
  static const String patientId = "JIV-PAT-4920";
  static const String abhaId = "91-4920-8812-4410";
  static const String phoneNumber = "+91 98765 *****";

  static const List<AppointmentModel> appointments = [
    AppointmentModel(
      id: "apt-101",
      doctorName: "Dr. Sarah Jensen, BAMS",
      doctorSpecialty: "Ayurvedic Medicine & Panchakarma",
      department: "Integrative AYUSH OPD",
      date: "Oct 28, 2024",
      time: "10:30 AM",
      status: "Scheduled",
      reason: "Follow-up: Chronic Acidity & Pitta Management",
      tokenNumber: 14,
      roomNumber: "OPD-3",
    ),
    AppointmentModel(
      id: "apt-102",
      doctorName: "Dr. Aris Thorne, BAMS",
      doctorSpecialty: "Holistic Gut Health & Agni",
      department: "Internal Medicine",
      date: "Nov 12, 2024",
      time: "02:15 PM",
      status: "Scheduled",
      reason: "Sleep Disruption & Vata Balance",
      tokenNumber: 22,
      roomNumber: "OPD-5",
    ),
  ];

  static const List<ClinicalConsultationModel> consultations = [
    ClinicalConsultationModel(
      id: "#JIV-8841",
      title: "Ayurvedic Intake: Chronic Acidity & Bloating",
      date: "Oct 24, 2024",
      time: "4:15 PM",
      status: ConsultationStatus.pendingReview,
      findingsSummary: "Epigastric burning, postprandial bloating, mild fatigue after Pitta aggravation.",
      findingsCount: 3,
      tag: "Intake",
    ),
    ClinicalConsultationModel(
      id: "#JIV-8712",
      title: "Seasonal Joint Stiffness Assessment",
      date: "Oct 14, 2024",
      time: "11:30 AM",
      status: ConsultationStatus.clinicianVerified,
      doctorName: "Dr. Sarah Jensen",
      doctorDegree: "BAMS",
      findingsSummary: "Prescription & dietary anti-inflammatory regimen finalized",
      findingsCount: 4,
      followUpDate: "In 14 days",
    ),
    ClinicalConsultationModel(
      id: "#JIV-8540",
      title: "Sleep Disruption & Stress Profile",
      date: "Sep 29, 2024",
      time: "03:45 PM",
      status: ConsultationStatus.clinicianVerified,
      doctorName: "Dr. Aris Thorne",
      doctorDegree: "BAMS",
      findingsSummary: "Circadian sleep cycle irregularities with elevated restless mind markers. Vata Imbalance Logged.",
      findingsCount: 2,
      followUpDate: "Nov 12, 2024",
    ),
    ClinicalConsultationModel(
      id: "#JIV-8419",
      title: "Prakriti Constitutional Mapping",
      date: "Sep 10, 2024",
      time: "10:00 AM",
      status: ConsultationStatus.clinicianVerified,
      doctorName: "Dr. Sarah Jensen",
      doctorDegree: "BAMS",
      findingsSummary: "Primary Pitta-Vata baseline validated with tailored seasonal regimen.",
      findingsCount: 5,
    ),
    ClinicalConsultationModel(
      id: "#JIV-8210",
      title: "Post-Monsoon Detox & Agni Assessment",
      date: "Aug 15, 2024",
      time: "11:15 AM",
      status: ConsultationStatus.clinicianVerified,
      doctorName: "Dr. Aris Thorne",
      doctorDegree: "BAMS",
      findingsSummary: "Seasonal Koshtha assessment and Triphala micro-dosing protocol completed.",
      findingsCount: 3,
    ),
    ClinicalConsultationModel(
      id: "#JIV-8104",
      title: "Migraine & Pitta Shiro-Roga Screen",
      date: "Jul 22, 2024",
      time: "02:30 PM",
      status: ConsultationStatus.clinicianVerified,
      doctorName: "Dr. Sarah Jensen",
      doctorDegree: "BAMS",
      findingsSummary: "Right temporal throbbing associated with sun exposure and missed meals.",
      findingsCount: 3,
    ),
  ];

  static const List<ClinicalFindingModel> intakeFindings = [
    ClinicalFindingModel(
      title: "Epigastric Burning",
      ayushTerm: "Daha",
      attributes: "Attributes: Nocturnal episodes, prominent post-prandial empty stomach exacerbation",
      status: FindingStatus.reported,
      confidencePercentage: 98,
      sourceMessageRef: "Msg #3 [Jump to transcript]",
    ),
    ClinicalFindingModel(
      title: "Sour Eructation & Acid Regurgitation",
      ayushTerm: "Amlodgara",
      attributes: "Frequency: 3 to 4 distinct episodes daily following meals",
      status: FindingStatus.reported,
      confidencePercentage: 96,
      sourceMessageRef: "Msg #2 [Jump to transcript]",
    ),
    ClinicalFindingModel(
      title: "Morning Nausea",
      ayushTerm: "Hrillasa",
      attributes: "Intensity: Mild, subsides post hydration intake",
      status: FindingStatus.reported,
      confidencePercentage: 92,
      sourceMessageRef: "Msg #6 [Jump to transcript]",
    ),
    ClinicalFindingModel(
      title: "Dizziness & Lightheadedness",
      ayushTerm: "Bhrama",
      attributes: "Explicitly denied upon direct physician screening questionnaire",
      status: FindingStatus.denied,
      confidencePercentage: 99,
      sourceMessageRef: "Msg #6 [Jump to transcript]",
    ),
    ClinicalFindingModel(
      title: "Bowel Irregularity / Sluggish Evacuation",
      ayushTerm: "Vibandha",
      attributes: "Patient reported 'sometimes irregular' without qualifying stool consistency or exact frequency metrics.",
      status: FindingStatus.unclear,
      confidencePercentage: 64,
      probeNote: "Requires clinician probe",
    ),
    ClinicalFindingModel(
      title: "Fever / Body Ache",
      ayushTerm: "Jwara",
      attributes: "Omitted during automated intake; queued for primary care physician confirmation.",
      status: FindingStatus.notYetAsked,
      confidencePercentage: 0,
      probeNote: "Scheduled for clinician live intake",
    ),
  ];

  static const List<HealthTimelineItem> healthTimeline = [
    HealthTimelineItem(
      id: "time-1",
      title: "Ayurvedic Digestive Assessment",
      date: "Oct 2024 · 3 Weeks Ago",
      statusLabel: "Completed",
      description: "Evaluated Agni (digestive fire) balance and gut motility. Prescribed Triphala micro-dosing and warm cumin water regimen.",
      doctorName: "Dr. Aris Thorne, BAMS",
      iconType: "check",
    ),
    HealthTimelineItem(
      id: "time-2",
      title: "Annual Lipid Panel & Blood Sugar",
      date: "Aug 2024 · Biometrics",
      statusLabel: "Report attached",
      description: "Fasting glucose stabilized at 88 mg/dL. Triglycerides decreased 14% since initiating Guggulu protocol.",
      attachedPdf: "Lipid_Panel_0824.pdf",
      iconType: "attach_file",
    ),
    HealthTimelineItem(
      id: "time-3",
      title: "Joint & Musculoskeletal Baseline",
      date: "Jun 2024 · Intake Baseline",
      statusLabel: "Initial Entry",
      description: "Recorded early morning bilateral stiffness in finger joints. Correlated with seasonal Vata elevation. Targeted yoga therapy integrated.",
      iconType: "nature_people",
    ),
  ];

  static const List<PrescriptionModel> prescriptions = [
    PrescriptionModel(
      id: "rx-4920-1",
      doctorName: "Dr. Sarah Jensen, BAMS",
      date: "Oct 14, 2024",
      status: "Active",
      notes: "Follow anti-inflammatory Pitta soothing diet. Avoid spicy and fried street snacks.",
      medications: [
        MedicationItem(
          name: "Avipattikar Churna",
          dosage: "3g",
          frequency: "Twice daily",
          duration: "21 days",
          instructions: "Take with warm water before meals",
        ),
        MedicationItem(
          name: "Kamadudha Ras (Mukta Yukta)",
          dosage: "250mg",
          frequency: "Twice daily",
          duration: "14 days",
          instructions: "Take with cow's milk or lukewarm water",
        ),
        MedicationItem(
          name: "Sutshekhar Ras",
          dosage: "125mg",
          frequency: "Once daily",
          duration: "14 days",
          instructions: "Post meal with honey",
        ),
      ],
    ),
  ];

  static const List<MedicalRecordModel> records = [
    MedicalRecordModel(
      id: "rec-8841",
      doctorName: "Dr. Sarah Jensen",
      department: "AYUSH Clinical OPD",
      date: "Oct 14, 2024",
      diagnosis: "Amlapitta with Pitta-Vata vitiation",
      clinicalNotes: "Patient reported epigastric burning with sour eructation. Tongue examination shows mild white coating (Amadosha). Pulse (Nadi) reveals Pitta dominance with mild Vata fluctuation.",
      treatmentPlan: "Pitta pacifying regimen, lifestyle modification with fixed meal times, Avipattikar Churna and Kamadudha Ras.",
    ),
  ];

  static const List<DiagnosticReportModel> reports = [
    DiagnosticReportModel(
      id: "rep-0824",
      testName: "Lipid Panel & Fasting Plasma Glucose",
      category: "Biochemistry",
      date: "Aug 18, 2024",
      status: "Normal",
      summary: "Total cholesterol: 178 mg/dL, HDL: 52 mg/dL, Triglycerides: 132 mg/dL, Fasting Sugar: 88 mg/dL.",
    ),
    DiagnosticReportModel(
      id: "rep-0711",
      testName: "Complete Blood Count (CBC) & ESR",
      category: "Hematology",
      date: "Jul 11, 2024",
      status: "Normal",
      summary: "Hemoglobin 13.4 g/dL, WBC 6,800/uL, Platelets 240,000/uL, ESR 12 mm/hr.",
    ),
  ];
}
