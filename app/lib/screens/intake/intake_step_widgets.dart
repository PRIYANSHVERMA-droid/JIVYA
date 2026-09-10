import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../models/clinical_intake.dart';
import '../../theme/app_theme.dart';

class IntakeStepWidget extends StatelessWidget {
  final IntakeQuestion question;
  final IntakeAnswers? currentAnswers;
  final ValueChanged<dynamic> onAnswerChanged;

  const IntakeStepWidget({
    super.key,
    required this.question,
    this.currentAnswers,
    required this.onAnswerChanged,
  });

  @override
  Widget build(BuildContext context) {
    final value = _getCurrentValue();

    switch (question.type) {
      case IntakeQuestionType.text:
        return _buildTextField(value, context);
      case IntakeQuestionType.textarea:
        return _buildTextArea(value, context);
      case IntakeQuestionType.singleChoice:
        return _buildSingleChoice(value, context);
      case IntakeQuestionType.multipleChoice:
        return _buildMultipleChoice(value, context);
      case IntakeQuestionType.number:
        return _buildNumberField(value, context);
      case IntakeQuestionType.slider:
        return _buildSlider(value, context);
      case IntakeQuestionType.date:
        return _buildDateField(value, context);
    }
  }

  dynamic _getCurrentValue() {
    if (currentAnswers == null) return null;
    switch (question.id) {
      case 'chiefComplaint':
        return currentAnswers!.chiefComplaint;
      case 'complaintDuration':
        return currentAnswers!.complaintDuration;
      case 'painScore':
        return currentAnswers!.painScore;
      case 'painLocation':
        return currentAnswers!.painLocation;
      case 'painTriggers':
        return currentAnswers!.painTriggers;
      case 'chronicConditions':
        return currentAnswers!.chronicConditions;
      case 'currentMedications':
        return currentAnswers!.currentMedications;
      case 'drugAllergies':
        return currentAnswers!.drugAllergies;
      case 'redFlags':
        return currentAnswers!.redFlags;
      case 'surgicalHistory':
        return currentAnswers!.surgicalHistory;
      case 'familyHistory':
        return currentAnswers!.familyHistory;
      case 'socialHistory':
        return currentAnswers!.socialHistory;
      case 'reviewOfSystems':
        return currentAnswers!.reviewOfSystems;
      case 'functionalStatus':
        return currentAnswers!.functionalStatus;
      case 'additionalNotes':
        return currentAnswers!.additionalNotes;
      default:
        return null;
    }
  }

  Widget _buildTextField(String? value, BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildLabel(),
        const SizedBox(height: 12),
        TextFormField(
          initialValue: value,
          decoration: _inputDecoration(question.hint),
          style: const TextStyle(fontSize: 16, color: AppTheme.textPrimary),
          onChanged: onAnswerChanged,
          textInputAction: TextInputAction.next,
        ),
      ],
    );
  }

  Widget _buildTextArea(String? value, BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildLabel(),
        const SizedBox(height: 12),
        TextFormField(
          initialValue: value,
          decoration: _inputDecoration(question.hint).copyWith(
            alignLabelWithHint: true,
          ),
          style: const TextStyle(fontSize: 16, color: AppTheme.textPrimary),
          maxLines: 4,
          minLines: 3,
          onChanged: onAnswerChanged,
          textInputAction: TextInputAction.newline,
        ),
      ],
    );
  }

  Widget _buildNumberField(int? value, BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildLabel(),
        const SizedBox(height: 12),
        TextFormField(
          initialValue: value?.toString() ?? '',
          decoration: _inputDecoration(question.hint),
          style: const TextStyle(fontSize: 16, color: AppTheme.textPrimary),
          keyboardType: TextInputType.number,
          inputFormatters: [FilteringTextInputFormatter.digitsOnly],
          onChanged: (v) => onAnswerChanged(int.tryParse(v) ?? 0),
        ),
      ],
    );
  }

  Widget _buildSlider(int? value, BuildContext context) {
    final currentValue = (value ?? 0).toDouble();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildLabel(),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 4),
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  _buildPainLabel(0, 'No pain', currentValue <= 1),
                  _buildPainLabel(3, 'Mild', currentValue > 1 && currentValue <= 4),
                  _buildPainLabel(5, 'Moderate', currentValue > 4 && currentValue <= 6),
                  _buildPainLabel(7, 'Severe', currentValue > 6 && currentValue <= 8),
                  _buildPainLabel(10, 'Worst', currentValue > 8),
                ],
              ),
              const SizedBox(height: 16),
              SliderTheme(
                data: SliderTheme.of(context).copyWith(
                  activeTrackColor: AppTheme.primarySky,
                  inactiveTrackColor: AppTheme.borderLight,
                  thumbColor: AppTheme.primarySky,
                  overlayColor: AppTheme.primarySky.withValues(alpha: 0.2),
                  valueIndicatorColor: AppTheme.primarySky,
                  valueIndicatorTextStyle: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700),
                  trackHeight: 6,
                  thumbShape: const RoundSliderThumbShape(enabledThumbRadius: 12),
                  overlayShape: const RoundSliderOverlayShape(overlayRadius: 20),
                ),
                child: Slider(
                  value: currentValue,
                  min: 0,
                  max: 10,
                  divisions: 10,
                  label: currentValue.toInt().toString(),
                  onChanged: (v) => onAnswerChanged(v.toInt()),
                ),
              ),
              const SizedBox(height: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                decoration: BoxDecoration(
                  color: _getPainColor(currentValue).withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _getPainColor(currentValue).withValues(alpha: 0.3)),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(
                      _getPainIcon(currentValue),
                      color: _getPainColor(currentValue),
                      size: 20,
                    ),
                    const SizedBox(width: 8),
                    Text(
                      _getPainDescription(currentValue),
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                        color: _getPainColor(currentValue),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildPainLabel(int level, String label, bool active) {
    return Column(
      children: [
        Text(
          '$level',
          style: TextStyle(
            fontSize: 10,
            fontWeight: FontWeight.w700,
            color: active ? AppTheme.primarySky : AppTheme.textSecondary,
          ),
        ),
        const SizedBox(height: 2),
        Text(
          label,
          style: TextStyle(
            fontSize: 9,
            fontWeight: FontWeight.w500,
            color: active ? AppTheme.primarySky : AppTheme.textSecondary,
          ),
        ),
      ],
    );
  }

  Color _getPainColor(double value) {
    if (value <= 1) return AppTheme.patientEmerald;
    if (value <= 4) return AppTheme.warningAmber;
    if (value <= 7) return AppTheme.warningAmber;
    return AppTheme.errorRed;
  }

  IconData _getPainIcon(double value) {
    if (value <= 1) return Icons.sentiment_very_satisfied_rounded;
    if (value <= 4) return Icons.sentiment_satisfied_rounded;
    if (value <= 7) return Icons.sentiment_dissatisfied_rounded;
    return Icons.sentiment_very_dissatisfied_rounded;
  }

  String _getPainDescription(double value) {
    if (value == 0) return 'No pain';
    if (value <= 2) return 'Very mild discomfort';
    if (value <= 4) return 'Mild pain';
    if (value <= 6) return 'Moderate pain';
    if (value <= 8) return 'Severe pain';
    return 'Worst possible pain';
  }

  Widget _buildSingleChoice(String? value, BuildContext context) {
    final options = question.options ?? [];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildLabel(),
        const SizedBox(height: 12),
        ...options.map((option) => _buildChoiceChip(option, value == option, context)),
      ],
    );
  }

  Widget _buildMultipleChoice(List<String>? value, BuildContext context) {
    final options = question.options ?? [];
    final selected = value ?? [];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildLabel(),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: options.map((option) {
            final isSelected = selected.contains(option);
            return FilterChip(
              label: Text(option, style: const TextStyle(fontSize: 13)),
              selected: isSelected,
              onSelected: (isSelected) {
                final newList = List<String>.from(selected);
                if (isSelected) {
                  newList.add(option);
                } else {
                  newList.remove(option);
                }
                onAnswerChanged(newList);
              },
              selectedColor: AppTheme.primaryLight,
              checkmarkColor: AppTheme.primarySky,
              labelStyle: TextStyle(
                color: isSelected ? AppTheme.primarySky : AppTheme.textPrimary,
                fontWeight: isSelected ? FontWeight.w600 : FontWeight.w500,
              ),
              side: BorderSide(
                color: isSelected ? AppTheme.primarySky : AppTheme.borderLight,
                width: isSelected ? 2 : 1,
              ),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            );
          }).toList(),
        ),
      ],
    );
  }

  Widget _buildChoiceChip(String option, bool isSelected, BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        onTap: () => onAnswerChanged(option),
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: isSelected ? AppTheme.primaryLight : AppTheme.bgSurface,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(
              color: isSelected ? AppTheme.primarySky : AppTheme.borderLight,
              width: isSelected ? 2 : 1,
            ),
          ),
          child: Row(
            children: [
              Container(
                width: 22,
                height: 22,
                decoration: BoxDecoration(
                  color: isSelected ? AppTheme.primarySky : Colors.transparent,
                  borderRadius: BorderRadius.circular(11),
                  border: Border.all(
                    color: isSelected ? AppTheme.primarySky : AppTheme.borderLight,
                    width: 2,
                  ),
                ),
                child: isSelected
                    ? const Icon(Icons.check_rounded, color: Colors.white, size: 14)
                    : null,
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Text(
                  option,
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: isSelected ? FontWeight.w600 : FontWeight.w500,
                    color: isSelected ? AppTheme.primarySky : AppTheme.textPrimary,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildDateField(String? value, BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildLabel(),
        const SizedBox(height: 12),
        InkWell(
          onTap: () async {
            final date = await showDatePicker(
              context: context,
              initialDate: DateTime.now(),
              firstDate: DateTime(1900),
              lastDate: DateTime.now(),
            );
            if (date != null) {
              onAnswerChanged(date.toIso8601String().split('T')[0]);
            }
          },
          borderRadius: BorderRadius.circular(12),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
            decoration: BoxDecoration(
              color: AppTheme.bgSurface,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: AppTheme.borderLight),
            ),
            child: Row(
              children: [
                const Icon(Icons.calendar_today_rounded, color: AppTheme.textSecondary, size: 20),
                const SizedBox(width: 12),
                Text(
                  value ?? 'Select date',
                  style: TextStyle(
                    fontSize: 16,
                    color: value != null ? AppTheme.textPrimary : AppTheme.textSecondary,
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildLabel() {
    return RichText(
      text: TextSpan(
        style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600, color: AppTheme.textPrimary, height: 1.4),
        children: [
          TextSpan(text: question.label),
          if (question.required)
            const TextSpan(
              text: ' *',
              style: TextStyle(color: AppTheme.errorRed, fontWeight: FontWeight.w700),
            ),
        ],
      ),
    );
  }

  InputDecoration _inputDecoration(String hint) {
    return InputDecoration(
      hintText: hint,
      hintStyle: const TextStyle(color: AppTheme.textSecondary, fontSize: 15),
      filled: true,
      fillColor: AppTheme.bgSurface,
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide(color: AppTheme.borderLight),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide(color: AppTheme.borderLight),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: const BorderSide(color: AppTheme.primarySky, width: 2),
      ),
      errorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide(color: AppTheme.errorRed),
      ),
    );
  }
}