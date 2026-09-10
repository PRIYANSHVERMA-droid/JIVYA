/// Clinical Intake Models for Pre-Consultation Assessment
class ClinicalIntakeModel {
  final String id;
  final String patientId;
  final String patientName;
  final DateTime submittedAt;
  final IntakeAnswers answers;
  final bool isCompleted;
  final String? appointmentId;

  const ClinicalIntakeModel({
    required this.id,
    required this.patientId,
    required this.patientName,
    required this.submittedAt,
    required this.answers,
    required this.isCompleted,
    this.appointmentId,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'patientId': patientId,
        'patientName': patientName,
        'submittedAt': submittedAt.toIso8601String(),
        'answers': answers.toJson(),
        'isCompleted': isCompleted,
        'appointmentId': appointmentId,
      };

  factory ClinicalIntakeModel.fromJson(Map<String, dynamic> json) => ClinicalIntakeModel(
        id: json['id'],
        patientId: json['patientId'],
        patientName: json['patientName'],
        submittedAt: DateTime.parse(json['submittedAt']),
        answers: IntakeAnswers.fromJson(json['answers']),
        isCompleted: json['isCompleted'],
        appointmentId: json['appointmentId'],
      );
}

class IntakeAnswers {
  final String chiefComplaint;
  final String complaintDuration;
  final int painScore;
  final String painLocation;
  final String painTriggers;
  final List<String> chronicConditions;
  final List<String> currentMedications;
  final List<String> drugAllergies;
  final List<String> redFlags;
  final String surgicalHistory;
  final String familyHistory;
  final String socialHistory;
  final String reviewOfSystems;
  final String functionalStatus;
  final String additionalNotes;

  const IntakeAnswers({
    required this.chiefComplaint,
    required this.complaintDuration,
    required this.painScore,
    required this.painLocation,
    required this.painTriggers,
    required this.chronicConditions,
    required this.currentMedications,
    required this.drugAllergies,
    required this.redFlags,
    required this.surgicalHistory,
    required this.familyHistory,
    required this.socialHistory,
    required this.reviewOfSystems,
    required this.functionalStatus,
    required this.additionalNotes,
  });

  Map<String, dynamic> toJson() => {
        'chiefComplaint': chiefComplaint,
        'complaintDuration': complaintDuration,
        'painScore': painScore,
        'painLocation': painLocation,
        'painTriggers': painTriggers,
        'chronicConditions': chronicConditions,
        'currentMedications': currentMedications,
        'drugAllergies': drugAllergies,
        'redFlags': redFlags,
        'surgicalHistory': surgicalHistory,
        'familyHistory': familyHistory,
        'socialHistory': socialHistory,
        'reviewOfSystems': reviewOfSystems,
        'functionalStatus': functionalStatus,
        'additionalNotes': additionalNotes,
      };

  factory IntakeAnswers.fromJson(Map<String, dynamic> json) => IntakeAnswers(
        chiefComplaint: json['chiefComplaint'] ?? '',
        complaintDuration: json['complaintDuration'] ?? '',
        painScore: json['painScore'] ?? 0,
        painLocation: json['painLocation'] ?? '',
        painTriggers: json['painTriggers'] ?? '',
        chronicConditions: List<String>.from(json['chronicConditions'] ?? []),
        currentMedications: List<String>.from(json['currentMedications'] ?? []),
        drugAllergies: List<String>.from(json['drugAllergies'] ?? []),
        redFlags: List<String>.from(json['redFlags'] ?? []),
        surgicalHistory: json['surgicalHistory'] ?? '',
        familyHistory: json['familyHistory'] ?? '',
        socialHistory: json['socialHistory'] ?? '',
        reviewOfSystems: json['reviewOfSystems'] ?? '',
        functionalStatus: json['functionalStatus'] ?? '',
        additionalNotes: json['additionalNotes'] ?? '',
      );

  IntakeAnswers copyWith({
    String? chiefComplaint,
    String? complaintDuration,
    int? painScore,
    String? painLocation,
    String? painTriggers,
    List<String>? chronicConditions,
    List<String>? currentMedications,
    List<String>? drugAllergies,
    List<String>? redFlags,
    String? surgicalHistory,
    String? familyHistory,
    String? socialHistory,
    String? reviewOfSystems,
    String? functionalStatus,
    String? additionalNotes,
  }) {
    return IntakeAnswers(
      chiefComplaint: chiefComplaint ?? this.chiefComplaint,
      complaintDuration: complaintDuration ?? this.complaintDuration,
      painScore: painScore ?? this.painScore,
      painLocation: painLocation ?? this.painLocation,
      painTriggers: painTriggers ?? this.painTriggers,
      chronicConditions: chronicConditions ?? this.chronicConditions,
      currentMedications: currentMedications ?? this.currentMedications,
      drugAllergies: drugAllergies ?? this.drugAllergies,
      redFlags: redFlags ?? this.redFlags,
      surgicalHistory: surgicalHistory ?? this.surgicalHistory,
      familyHistory: familyHistory ?? this.familyHistory,
      socialHistory: socialHistory ?? this.socialHistory,
      reviewOfSystems: reviewOfSystems ?? this.reviewOfSystems,
      functionalStatus: functionalStatus ?? this.functionalStatus,
      additionalNotes: additionalNotes ?? this.additionalNotes,
    );
  }
}

class IntakeQuestion {
  final String id;
  final String label;
  final String hint;
  final IntakeQuestionType type;
  final List<String>? options;
  final bool required;
  final String? dependsOn;
  final String? dependsOnValue;

  const IntakeQuestion({
    required this.id,
    required this.label,
    required this.hint,
    required this.type,
    this.options,
    this.required = true,
    this.dependsOn,
    this.dependsOnValue,
  });
}

enum IntakeQuestionType {
  text,
  textarea,
  singleChoice,
  multipleChoice,
  number,
  slider,
  date,
}