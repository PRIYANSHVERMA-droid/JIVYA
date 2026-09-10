import 'package:flutter/material.dart';
import '../../models/patient_domain.dart';
import '../../theme/app_theme.dart';

class CancelAppointmentDialog extends StatefulWidget {
  final AppointmentModel appointment;
  final Future<void> Function(String reason) onConfirm;

  const CancelAppointmentDialog({
    super.key,
    required this.appointment,
    required this.onConfirm,
  });

  @override
  State<CancelAppointmentDialog> createState() => _CancelAppointmentDialogState();
}

class _CancelAppointmentDialogState extends State<CancelAppointmentDialog> {
  String _selectedReason = 'Personal scheduling conflict';
  final TextEditingController _customReasonController = TextEditingController();
  bool _isSubmitting = false;

  final List<String> _reasons = [
    'Personal scheduling conflict',
    'Health condition improved / feeling better',
    'Booked wrong doctor or department',
    'Consulted another doctor elsewhere',
    'Transportation / distance difficulty',
    'Other',
  ];

  @override
  void dispose() {
    _customReasonController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
      titlePadding: const EdgeInsets.fromLTRB(24, 24, 24, 0),
      contentPadding: const EdgeInsets.fromLTRB(24, 16, 24, 0),
      actionsPadding: const EdgeInsets.fromLTRB(24, 0, 24, 24),
      title: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(
              color: AppTheme.errorRed.withValues(alpha: 0.1),
              borderRadius: BorderRadius.circular(10),
            ),
            child: const Icon(Icons.cancel_outlined, color: AppTheme.errorRed, size: 22),
          ),
          const SizedBox(width: 12),
          const Expanded(
            child: Text(
              'Cancel Appointment',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
            ),
          ),
        ],
      ),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Appointment Info
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppTheme.errorRed.withValues(alpha: 0.05),
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: AppTheme.errorRed.withValues(alpha: 0.2)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  widget.appointment.doctorName,
                  style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                ),
                const SizedBox(height: 4),
                Text(
                  '${widget.appointment.department} • ${widget.appointment.roomNumber}',
                  style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(
                        color: AppTheme.primaryLight,
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Text(
                        'Token #${widget.appointment.tokenNumber}',
                        style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: AppTheme.primarySky),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      '${widget.appointment.date} at ${widget.appointment.time}',
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w500, color: AppTheme.textPrimary),
                    ),
                  ],
                ),
              ],
            ),
          ),

          const SizedBox(height: 16),

          const Text(
            'Cancelling will release your slot back to the clinic and remove your live token from the doctor queue.',
            style: TextStyle(fontSize: 12, color: AppTheme.textSecondary, height: 1.4),
          ),

          const SizedBox(height: 20),

          // Reason Selection
          const Text(
            'Reason for Cancellation',
            style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
          ),
          const SizedBox(height: 12),

          ..._reasons.map((reason) => _buildReasonOption(reason)),

          if (_selectedReason == 'Other') ...[
            const SizedBox(height: 12),
            TextField(
              controller: _customReasonController,
              decoration: InputDecoration(
                hintText: 'Please provide a brief reason...',
                hintStyle: const TextStyle(fontSize: 13, color: AppTheme.textSecondary),
                filled: true,
                fillColor: AppTheme.bgPage,
                contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: BorderSide(color: AppTheme.borderLight),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: const BorderSide(color: AppTheme.primarySky, width: 2),
                ),
              ),
              style: const TextStyle(fontSize: 14, color: AppTheme.textPrimary),
              maxLines: 3,
              minLines: 2,
            ),
          ],
        ],
      ),
      actions: [
        TextButton(
          onPressed: _isSubmitting ? null : () => Navigator.pop(context),
          child: const Text('Keep Appointment', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
        ),
        ElevatedButton(
          onPressed: _isSubmitting ? null : _handleConfirm,
          style: ElevatedButton.styleFrom(
            backgroundColor: AppTheme.errorRed,
            foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            elevation: 0,
          ),
          child: _isSubmitting
              ? const SizedBox(
                  width: 20,
                  height: 20,
                  child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
                )
              : const Text('Confirm Cancellation', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
        ),
      ],
    );
  }

  Widget _buildReasonOption(String reason) {
    final isSelected = _selectedReason == reason;
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        onTap: () => setState(() => _selectedReason = reason),
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: isSelected ? AppTheme.errorRed.withValues(alpha: 0.05) : AppTheme.bgPage,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(
              color: isSelected ? AppTheme.errorRed : AppTheme.borderLight,
              width: isSelected ? 2 : 1,
            ),
          ),
          child: Row(
            children: [
              Container(
                width: 22,
                height: 22,
                decoration: BoxDecoration(
                  color: isSelected ? AppTheme.errorRed : Colors.transparent,
                  borderRadius: BorderRadius.circular(11),
                  border: Border.all(
                    color: isSelected ? AppTheme.errorRed : AppTheme.borderLight,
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
                  reason,
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: isSelected ? FontWeight.w600 : FontWeight.w500,
                    color: isSelected ? AppTheme.errorRed : AppTheme.textPrimary,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _handleConfirm() async {
    final reason = _selectedReason == 'Other' && _customReasonController.text.trim().isNotEmpty
        ? _customReasonController.text.trim()
        : _selectedReason;

    setState(() => _isSubmitting = true);

    try {
      await widget.onConfirm(reason);
      if (mounted) Navigator.pop(context);
    } catch (e) {
      if (mounted) {
        setState(() => _isSubmitting = false);
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Failed to cancel: $e'),
            backgroundColor: AppTheme.errorRed,
            behavior: SnackBarBehavior.floating,
          ),
        );
      }
    }
  }
}

void showCancelAppointmentDialog({
  required BuildContext context,
  required AppointmentModel appointment,
  required Future<void> Function(String reason) onConfirm,
}) {
  showDialog(
    context: context,
    builder: (ctx) => CancelAppointmentDialog(
      appointment: appointment,
      onConfirm: onConfirm,
    ),
  );
}