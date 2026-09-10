// Intake Service for Pre-Consultation Clinical Assessment
import 'package:flutter/foundation.dart';
import '../models/clinical_intake.dart';

class IntakeService extends ChangeNotifier {
  static final IntakeService _instance = IntakeService._internal();
  factory IntakeService() => _instance;
  IntakeService._internal();

  final List<ClinicalIntakeModel> _intakes = [];
  ClinicalIntakeModel? _currentIntake;
  int _currentStep = 0;
  bool _isSubmitting = false;
  String? _errorMessage;

  List<ClinicalIntakeModel> get intakes => List.unmodifiable(_intakes);
  ClinicalIntakeModel? get currentIntake => _currentIntake;
  int get currentStep => _currentStep;
  bool get isSubmitting => _isSubmitting;
  String? get errorMessage => _errorMessage;

  final List<IntakeQuestion> _questions = [
    const IntakeQuestion(
      id: 'chiefComplaint',
      label: 'What is your primary health concern today?',
      hint: 'Describe your main symptom or reason for visit',
      type: IntakeQuestionType.textarea,
      required: true,
    ),
    const IntakeQuestion(
      id: 'complaintDuration',
      label: 'How long have you had this concern?',
      hint: 'e.g., 3 days, 2 weeks, 6 months',
      type: IntakeQuestionType.text,
      required: true,
    ),
    const IntakeQuestion(
      id: 'painScore',
      label: 'On a scale of 0-10, how severe is your pain/discomfort?',
      hint: '0 = No pain, 10 = Worst imaginable pain',
      type: IntakeQuestionType.slider,
      required: true,
    ),
    const IntakeQuestion(
      id: 'painLocation',
      label: 'Where is the pain/discomfort located?',
      hint: 'e.g., chest center, left arm, upper abdomen',
      type: IntakeQuestionType.text,
      required: false,
    ),
    const IntakeQuestion(
      id: 'painTriggers',
      label: 'What makes it better or worse?',
      hint: 'e.g., worse with exertion, better with rest',
      type: IntakeQuestionType.textarea,
      required: false,
    ),
    const IntakeQuestion(
      id: 'chronicConditions',
      label: 'Do you have any chronic medical conditions?',
      hint: 'Select all that apply',
      type: IntakeQuestionType.multipleChoice,
      options: [
        'Hypertension',
        'Diabetes',
        'Heart Disease',
        'Asthma/COPD',
        'Thyroid Disorder',
        'Kidney Disease',
        'Liver Disease',
        'Cancer',
        'Arthritis',
        'Depression/Anxiety',
        'None',
        'Other',
      ],
      required: true,
    ),
    const IntakeQuestion(
      id: 'currentMedications',
      label: 'What medications are you currently taking?',
      hint: 'Include dosage and frequency if known',
      type: IntakeQuestionType.textarea,
      required: false,
    ),
    const IntakeQuestion(
      id: 'drugAllergies',
      label: 'Any known drug allergies?',
      hint: 'e.g., Penicillin, Sulfa drugs, Aspirin',
      type: IntakeQuestionType.textarea,
      required: true,
    ),
    const IntakeQuestion(
      id: 'redFlags',
      label: 'Are you experiencing any of these urgent symptoms?',
      hint: 'Select all that apply',
      type: IntakeQuestionType.multipleChoice,
      options: [
        'Chest pain or pressure',
        'Shortness of breath',
        'Sudden severe headache',
        'Weakness/numbness on one side',
        'Difficulty speaking',
        'Vision changes',
        'Fainting/dizziness',
        'Severe abdominal pain',
        'Blood in stool/urine',
        'None of the above',
      ],
      required: true,
    ),
    const IntakeQuestion(
      id: 'surgicalHistory',
      label: 'Any previous surgeries or hospitalizations?',
      hint: 'List procedures and approximate years',
      type: IntakeQuestionType.textarea,
      required: false,
    ),
    const IntakeQuestion(
      id: 'familyHistory',
      label: 'Relevant family medical history?',
      hint: 'e.g., Heart disease, diabetes, cancer in parents/siblings',
      type: IntakeQuestionType.textarea,
      required: false,
    ),
    const IntakeQuestion(
      id: 'socialHistory',
      label: 'Social history',
      hint: 'Smoking, alcohol, exercise, occupation',
      type: IntakeQuestionType.textarea,
      required: false,
    ),
    const IntakeQuestion(
      id: 'reviewOfSystems',
      label: 'Any other symptoms?',
      hint: 'Fever, weight change, fatigue, sleep issues, etc.',
      type: IntakeQuestionType.textarea,
      required: false,
    ),
    const IntakeQuestion(
      id: 'functionalStatus',
      label: 'How does this affect your daily activities?',
      hint: 'Work, exercise, sleep, self-care',
      type: IntakeQuestionType.singleChoice,
      options: [
        'No limitation',
        'Mildly limited',
        'Moderately limited',
        'Severely limited',
        'Unable to perform usual activities',
      ],
      required: true,
    ),
    const IntakeQuestion(
      id: 'additionalNotes',
      label: 'Anything else your doctor should know?',
      hint: 'Previous tests, preferences, concerns',
      type: IntakeQuestionType.textarea,
      required: false,
    ),
  ];

  List<IntakeQuestion> get questions => _questions;

  void startNewIntake(String patientId, String patientName) {
    _currentIntake = ClinicalIntakeModel(
      id: 'intake_${DateTime.now().millisecondsSinceEpoch}',
      patientId: patientId,
      patientName: patientName,
      submittedAt: DateTime.now(),
      answers: const IntakeAnswers(
        chiefComplaint: '',
        complaintDuration: '',
        painScore: 0,
        painLocation: '',
        painTriggers: '',
        chronicConditions: [],
        currentMedications: [],
        drugAllergies: [],
        redFlags: [],
        surgicalHistory: '',
        familyHistory: '',
        socialHistory: '',
        reviewOfSystems: '',
        functionalStatus: '',
        additionalNotes: '',
      ),
      isCompleted: false,
    );
    _currentStep = 0;
    _errorMessage = null;
    notifyListeners();
  }

  void updateAnswer(String questionId, dynamic value) {
    if (_currentIntake == null) return;

    final currentAnswers = _currentIntake!.answers;
    IntakeAnswers updatedAnswers;

    switch (questionId) {
      case 'chiefComplaint':
        updatedAnswers = currentAnswers.copyWith(chiefComplaint: value as String);
        break;
      case 'complaintDuration':
        updatedAnswers = currentAnswers.copyWith(complaintDuration: value as String);
        break;
      case 'painScore':
        updatedAnswers = currentAnswers.copyWith(painScore: value as int);
        break;
      case 'painLocation':
        updatedAnswers = currentAnswers.copyWith(painLocation: value as String);
        break;
      case 'painTriggers':
        updatedAnswers = currentAnswers.copyWith(painTriggers: value as String);
        break;
      case 'chronicConditions':
        updatedAnswers = currentAnswers.copyWith(chronicConditions: value as List<String>);
        break;
      case 'currentMedications':
        updatedAnswers = currentAnswers.copyWith(currentMedications: value as List<String>);
        break;
      case 'drugAllergies':
        updatedAnswers = currentAnswers.copyWith(drugAllergies: value as List<String>);
        break;
      case 'redFlags':
        updatedAnswers = currentAnswers.copyWith(redFlags: value as List<String>);
        break;
      case 'surgicalHistory':
        updatedAnswers = currentAnswers.copyWith(surgicalHistory: value as String);
        break;
      case 'familyHistory':
        updatedAnswers = currentAnswers.copyWith(familyHistory: value as String);
        break;
      case 'socialHistory':
        updatedAnswers = currentAnswers.copyWith(socialHistory: value as String);
        break;
      case 'reviewOfSystems':
        updatedAnswers = currentAnswers.copyWith(reviewOfSystems: value as String);
        break;
      case 'functionalStatus':
        updatedAnswers = currentAnswers.copyWith(functionalStatus: value as String);
        break;
      case 'additionalNotes':
        updatedAnswers = currentAnswers.copyWith(additionalNotes: value as String);
        break;
      default:
        return;
    }

    _currentIntake = _currentIntake!.copyWith(answers: updatedAnswers);
    notifyListeners();
  }

  void nextStep() {
    if (_currentStep < _questions.length - 1) {
      _currentStep++;
      notifyListeners();
    }
  }

  void previousStep() {
    if (_currentStep > 0) {
      _currentStep--;
      notifyListeners();
    }
  }

  bool canProceed() {
    final question = _questions[_currentStep];
    if (!question.required) return true;

    final answers = _currentIntake?.answers;
    if (answers == null) return false;

    switch (question.id) {
      case 'chiefComplaint':
        return answers.chiefComplaint.trim().isNotEmpty;
      case 'complaintDuration':
        return answers.complaintDuration.trim().isNotEmpty;
      case 'painScore':
        return answers.painScore > 0;
      case 'painLocation':
        return true;
      case 'painTriggers':
        return true;
      case 'chronicConditions':
        return answers.chronicConditions.isNotEmpty;
      case 'currentMedications':
        return true;
      case 'drugAllergies':
        return answers.drugAllergies.isNotEmpty;
      case 'redFlags':
        return answers.redFlags.isNotEmpty;
      case 'surgicalHistory':
        return true;
      case 'familyHistory':
        return true;
      case 'socialHistory':
        return true;
      case 'reviewOfSystems':
        return true;
      case 'functionalStatus':
        return answers.functionalStatus.isNotEmpty;
      case 'additionalNotes':
        return true;
      default:
        return true;
    }
  }

  Future<ClinicalIntakeModel?> submitIntake({String? appointmentId}) async {
    if (_currentIntake == null) return null;

    _isSubmitting = true;
    _errorMessage = null;
    notifyListeners();

    try {
      await Future.delayed(const Duration(milliseconds: 800));

      final completedIntake = _currentIntake!.copyWith(
        isCompleted: true,
        appointmentId: appointmentId,
      );

      _intakes.insert(0, completedIntake);
      _currentIntake = null;
      _currentStep = 0;
      _isSubmitting = false;
      notifyListeners();

      return completedIntake;
    } catch (e) {
      _errorMessage = 'Submission failed: $e';
      _isSubmitting = false;
      notifyListeners();
      rethrow;
    }
  }

  void cancelIntake() {
    _currentIntake = null;
    _currentStep = 0;
    _errorMessage = null;
    notifyListeners();
  }

  void clearError() {
    _errorMessage = null;
    notifyListeners();
  }
}

extension ClinicalIntakeModelExtension on ClinicalIntakeModel {
  ClinicalIntakeModel copyWith({
    String? id,
    String? patientId,
    String? patientName,
    DateTime? submittedAt,
    IntakeAnswers? answers,
    bool? isCompleted,
    String? appointmentId,
  }) {
    return ClinicalIntakeModel(
      id: id ?? this.id,
      patientId: patientId ?? this.patientId,
      patientName: patientName ?? this.patientName,
      submittedAt: submittedAt ?? this.submittedAt,
      answers: answers ?? this.answers,
      isCompleted: isCompleted ?? this.isCompleted,
      appointmentId: appointmentId ?? this.appointmentId,
    );
  }
}