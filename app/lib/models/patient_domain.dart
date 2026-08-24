class AppointmentModel {
  final String id;
  final String doctorName;
  final String doctorSpecialty;
  final String department;
  final String date;
  final String time;
  final String status;
  final String reason;
  final int tokenNumber;
  final String roomNumber;

  const AppointmentModel({
    required this.id,
    required this.doctorName,
    required this.doctorSpecialty,
    required this.department,
    required this.date,
    required this.time,
    required this.status,
    required this.reason,
    required this.tokenNumber,
    required this.roomNumber,
  });
}

class PrescriptionModel {
  final String id;
  final String doctorName;
  final String date;
  final String status;
  final List<MedicationItem> medications;
  final String? notes;

  const PrescriptionModel({
    required this.id,
    required this.doctorName,
    required this.date,
    required this.status,
    required this.medications,
    this.notes,
  });
}

class MedicationItem {
  final String name;
  final String dosage;
  final String frequency;
  final String duration;
  final String instructions;

  const MedicationItem({
    required this.name,
    required this.dosage,
    required this.frequency,
    required this.duration,
    this.instructions = "Take as prescribed",
  });
}

class MedicalRecordModel {
  final String id;
  final String doctorName;
  final String department;
  final String date;
  final String diagnosis;
  final String clinicalNotes;
  final String treatmentPlan;

  const MedicalRecordModel({
    required this.id,
    required this.doctorName,
    required this.department,
    required this.date,
    required this.diagnosis,
    required this.clinicalNotes,
    required this.treatmentPlan,
  });
}

class DiagnosticReportModel {
  final String id;
  final String testName;
  final String category;
  final String date;
  final String status;
  final String summary;

  const DiagnosticReportModel({
    required this.id,
    required this.testName,
    required this.category,
    required this.date,
    required this.status,
    required this.summary,
  });
}
