import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/intake_service.dart';
import '../../theme/app_theme.dart';
import '../../models/clinical_intake.dart';
import 'intake_step_widgets.dart';

class IntakeScreen extends StatefulWidget {
  final String patientId;
  final String patientName;
  final VoidCallback? onCompleted;
  final String? appointmentId;

  const IntakeScreen({
    super.key,
    required this.patientId,
    required this.patientName,
    this.onCompleted,
    this.appointmentId,
  });

  @override
  State<IntakeScreen> createState() => _IntakeScreenState();
}

class _IntakeScreenState extends State<IntakeScreen> {
  late IntakeService _intakeService;
  final PageController _pageController = PageController();
  bool _showReview = false;

  @override
  void initState() {
    super.initState();
    _intakeService = context.read<IntakeService>();
    _intakeService.startNewIntake(widget.patientId, widget.patientName);
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  void _nextStep() {
    if (_intakeService.currentStep < _intakeService.questions.length - 1) {
      if (_intakeService.canProceed()) {
        _intakeService.nextStep();
        _pageController.nextPage(
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeInOut,
        );
      } else {
        _showValidationError();
      }
    } else {
      setState(() => _showReview = true);
    }
  }

  void _previousStep() {
    if (_showReview) {
      setState(() => _showReview = false);
      _pageController.jumpToPage(_intakeService.questions.length - 1);
    } else if (_intakeService.currentStep > 0) {
      _intakeService.previousStep();
      _pageController.previousPage(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeInOut,
      );
    }
  }

  void _showValidationError() {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: const Text('Please complete the required fields before continuing'),
        backgroundColor: AppTheme.errorRed,
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      ),
    );
  }

  Future<void> _submitIntake() async {
    if (!_intakeService.canProceed()) {
      _showValidationError();
      return;
    }

    try {
      await _intakeService.submitIntake(appointmentId: widget.appointmentId);
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: const Text('Pre-consultation assessment submitted successfully!'),
            backgroundColor: AppTheme.patientEmerald,
            behavior: SnackBarBehavior.floating,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
        );
        widget.onCompleted?.call();
        Navigator.pop(context);
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Failed to submit: $e'),
            backgroundColor: AppTheme.errorRed,
            behavior: SnackBarBehavior.floating,
          ),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<IntakeService>(
      builder: (context, intakeService, _) {
        final isLastStep = intakeService.currentStep == intakeService.questions.length - 1;

        return Scaffold(
          backgroundColor: AppTheme.bgPage,
          appBar: AppBar(
            title: Text(
              _showReview ? 'Review & Submit' : 'Pre-Consultation Intake',
              style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 18),
            ),
            leading: IconButton(
              icon: const Icon(Icons.close_rounded),
              onPressed: () => _showExitDialog(),
            ),
            actions: [
              if (!_showReview)
                TextButton(
                  onPressed: () => _showExitDialog(),
                  child: const Text('Exit', style: TextStyle(color: AppTheme.textSecondary, fontWeight: FontWeight.w600)),
                ),
            ],
          ),
          body: Column(
            children: [
              // Progress Indicator
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
                color: AppTheme.bgSurface,
                child: Column(
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: LinearProgressIndicator(
                            value: _showReview ? 1.0 : (intakeService.currentStep + 1) / intakeService.questions.length,
                            backgroundColor: AppTheme.borderLight,
                            valueColor: const AlwaysStoppedAnimation(AppTheme.primarySky),
                            minHeight: 6,
                            borderRadius: BorderRadius.circular(3),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Text(
                          _showReview ? 'Review' : 'Step ${intakeService.currentStep + 1} of ${intakeService.questions.length}',
                          style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.textSecondary),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          _showReview ? 'Review your answers' : intakeService.questions[intakeService.currentStep].label,
                          style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                        ),
                        if (!_showReview)
                          Text(
                            intakeService.questions[intakeService.currentStep].required ? 'Required' : 'Optional',
                            style: TextStyle(
                              fontSize: 11,
                              color: intakeService.questions[intakeService.currentStep].required
                                  ? AppTheme.errorRed
                                  : AppTheme.textSecondary,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                      ],
                    ),
                  ],
                ),
              ),

              // Content
              Expanded(
                child: _showReview
                    ? _buildReviewScreen(intakeService)
                    : PageView.builder(
                        controller: _pageController,
                        physics: const NeverScrollableScrollPhysics(),
                        itemCount: intakeService.questions.length,
                        itemBuilder: (context, index) {
                          final question = intakeService.questions[index];
                          return _buildQuestionWidget(question, intakeService);
                        },
                      ),
              ),

              // Navigation Buttons
              if (!_showReview)
                Container(
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(
                    color: AppTheme.bgSurface,
                    border: Border(top: BorderSide(color: AppTheme.borderLight)),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withValues(alpha: 0.03),
                        blurRadius: 10,
                        offset: const Offset(0, -2),
                      ),
                    ],
                  ),
                  child: Row(
                    children: [
                      if (intakeService.currentStep > 0)
                        Expanded(
                          child: OutlinedButton(
                            onPressed: _previousStep,
                            style: OutlinedButton.styleFrom(
                              padding: const EdgeInsets.symmetric(vertical: 16),
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                              side: BorderSide(color: AppTheme.borderLight),
                            ),
                            child: const Text('Back', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)),
                          ),
                        ),
                      if (intakeService.currentStep > 0) const SizedBox(width: 12),
                      Expanded(
                        flex: intakeService.currentStep > 0 ? 1 : 2,
                        child: ElevatedButton(
                          onPressed: intakeService.isSubmitting ? null : _nextStep,
                          style: ElevatedButton.styleFrom(
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            backgroundColor: AppTheme.primarySky,
                            foregroundColor: Colors.white,
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                            elevation: 0,
                          ),
                          child: intakeService.isSubmitting
                              ? const SizedBox(
                                  height: 20,
                                  width: 20,
                                  child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
                                )
                              : Text(
                                  isLastStep ? 'Review' : 'Continue',
                                  style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 16),
                                ),
                        ),
                      ),
                    ],
                  ),
                ),

              if (_showReview)
                Container(
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(
                    color: AppTheme.bgSurface,
                    border: Border(top: BorderSide(color: AppTheme.borderLight)),
                  ),
                  child: SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      onPressed: intakeService.isSubmitting ? null : _submitIntake,
                      style: ElevatedButton.styleFrom(
                        padding: const EdgeInsets.symmetric(vertical: 16),
                        backgroundColor: AppTheme.patientEmerald,
                        foregroundColor: Colors.white,
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                        elevation: 0,
                      ),
                      child: intakeService.isSubmitting
                          ? const SizedBox(
                              height: 20,
                              width: 20,
                              child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
                            )
                          : const Text(
                              'Submit Assessment',
                              style: TextStyle(fontWeight: FontWeight.w700, fontSize: 16),
                            ),
                    ),
                  ),
                ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildQuestionWidget(IntakeQuestion question, IntakeService service) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: IntakeStepWidget(
        question: question,
        currentAnswers: service.currentIntake?.answers,
        onAnswerChanged: (value) => service.updateAnswer(question.id, value),
      ),
    );
  }

  Widget _buildReviewScreen(IntakeService service) {
    final intake = service.currentIntake;
    if (intake == null) return const SizedBox();

    final answers = intake.answers;
    final questions = service.questions;

    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppTheme.primaryLight,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: AppTheme.primarySky.withValues(alpha: 0.3)),
            ),
            child: Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: AppTheme.primarySky,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Icon(Icons.assignment_turned_in_rounded, color: Colors.white, size: 24),
                ),
                const SizedBox(width: 12),
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Review Your Assessment',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                      ),
                      Text(
                        'Please verify all information before submitting',
                        style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          ...questions.map((q) => _buildReviewItem(q, answers)),
          const SizedBox(height: 20),
          if (widget.appointmentId != null)
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: AppTheme.primaryLight,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: AppTheme.primarySky.withValues(alpha: 0.3)),
              ),
              child: Row(
                children: [
                  const Icon(Icons.info_outline_rounded, color: AppTheme.primarySky, size: 18),
                  const SizedBox(width: 8),
                  const Expanded(
                    child: Text(
                      'This assessment will be shared with your doctor before your consultation.',
                      style: TextStyle(fontSize: 12, color: AppTheme.textPrimary),
                    ),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildReviewItem(IntakeQuestion question, IntakeAnswers answers) {
    String? value;
    switch (question.id) {
      case 'chiefComplaint':
        value = answers.chiefComplaint;
        break;
      case 'complaintDuration':
        value = answers.complaintDuration;
        break;
      case 'painScore':
        value = '${answers.painScore}/10';
        break;
      case 'painLocation':
        value = answers.painLocation;
        break;
      case 'painTriggers':
        value = answers.painTriggers;
        break;
      case 'chronicConditions':
        value = answers.chronicConditions.isEmpty ? 'None' : answers.chronicConditions.join(', ');
        break;
      case 'currentMedications':
        value = answers.currentMedications.isEmpty ? 'None' : answers.currentMedications.join(', ');
        break;
      case 'drugAllergies':
        value = answers.drugAllergies.isEmpty ? 'None' : answers.drugAllergies.join(', ');
        break;
      case 'redFlags':
        value = answers.redFlags.isEmpty ? 'None' : answers.redFlags.join(', ');
        break;
      case 'surgicalHistory':
        value = answers.surgicalHistory;
        break;
      case 'familyHistory':
        value = answers.familyHistory;
        break;
      case 'socialHistory':
        value = answers.socialHistory;
        break;
      case 'reviewOfSystems':
        value = answers.reviewOfSystems;
        break;
      case 'functionalStatus':
        value = answers.functionalStatus;
        break;
      case 'additionalNotes':
        value = answers.additionalNotes;
        break;
    }

    if (value == null || value.isEmpty) value = 'Not provided';

    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppTheme.bgSurface,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppTheme.borderLight),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            question.label,
            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
          ),
          const SizedBox(height: 6),
          Text(
            value,
            style: const TextStyle(fontSize: 13, color: AppTheme.textSecondary, height: 1.4),
          ),
        ],
      ),
    );
  }

  void _showExitDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: const Row(
          children: [
            Icon(Icons.warning_amber_rounded, color: AppTheme.warningAmber, size: 24),
            SizedBox(width: 8),
            Flexible(child: Text('Exit Assessment?', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700))),
          ],
        ),
        content: const Text(
          'Your progress will be lost. Are you sure you want to exit?',
          style: TextStyle(fontSize: 13, color: AppTheme.textSecondary),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text('Continue Assessment'),
          ),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(ctx);
              _intakeService.cancelIntake();
              Navigator.pop(context);
            },
            style: ElevatedButton.styleFrom(backgroundColor: AppTheme.errorRed, foregroundColor: Colors.white),
            child: const Text('Exit & Discard'),
          ),
        ],
      ),
    );
  }
}