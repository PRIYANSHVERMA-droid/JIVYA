import 'package:flutter/material.dart';
import '../../mock/mock_patient_data.dart';
import '../../theme/app_theme.dart';
import '../../widgets/token_qr_dialog.dart';
import '../../widgets/cancel_appointment_dialog.dart';
import '../../models/patient_domain.dart';

class AppointmentsScreen extends StatefulWidget {
  const AppointmentsScreen({super.key});

  @override
  State<AppointmentsScreen> createState() => _AppointmentsScreenState();
}

class _AppointmentsScreenState extends State<AppointmentsScreen> {
  final List<AppointmentModel> _appointments = List.from(MockPatientData.appointments);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text(
          "My Appointments",
          style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18),
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.add_rounded, color: AppTheme.primarySky),
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Book new appointment via Home > Start Assessment')),
              );
            },
            tooltip: 'Book Appointment',
          ),
        ],
      ),
      body: _appointments.isEmpty
          ? _buildEmptyState()
          : RefreshIndicator(
              onRefresh: _refreshAppointments,
              child: ListView.separated(
                padding: const EdgeInsets.all(16),
                itemCount: _appointments.length,
                separatorBuilder: (_, __) => const SizedBox(height: 12),
                itemBuilder: (context, index) {
                  final apt = _appointments[index];
                  final isInProgress = apt.status == "In Progress";
                  final isUpcoming = apt.status == "Scheduled";

                  return Dismissible(
                    key: Key(apt.id),
                    direction: isUpcoming ? DismissDirection.endToStart : DismissDirection.none,
                    background: Container(
                      alignment: Alignment.centerRight,
                      padding: const EdgeInsets.only(right: 20),
                      decoration: BoxDecoration(
                        color: AppTheme.errorRed,
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: const Icon(Icons.cancel_rounded, color: Colors.white, size: 28),
                    ),
                    onDismissed: (_) => _showCancelDialog(apt),
                    confirmDismiss: (_) async {
                      await _showCancelDialog(apt);
                      return false;
                    },
                    child: InkWell(
                      onTap: () => _showAppointmentDetail(apt),
                      borderRadius: BorderRadius.circular(16),
                      child: Container(
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(
                            color: isInProgress ? AppTheme.primarySky.withValues(alpha: 0.3) : AppTheme.borderLight,
                            width: isInProgress ? 2 : 1,
                          ),
                          boxShadow: const [
                            BoxShadow(
                              color: Color(0x05000000),
                              blurRadius: 8,
                              offset: Offset(0, 2),
                            ),
                          ],
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: isInProgress
                                        ? AppTheme.primaryLight
                                        : isUpcoming
                                            ? const Color(0xFFEFF6FF)
                                            : const Color(0xFFF1F5F9),
                                    borderRadius: BorderRadius.circular(8),
                                  ),
                                  child: Text(
                                    "Token #${apt.tokenNumber}",
                                    style: TextStyle(
                                      fontSize: 12,
                                      fontWeight: FontWeight.w700,
                                      color: isInProgress
                                          ? AppTheme.primarySky
                                          : isUpcoming
                                              ? AppTheme.doctorBlue
                                              : AppTheme.textPrimary,
                                    ),
                                  ),
                                ),
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                  decoration: BoxDecoration(
                                    color: _getStatusColor(apt.status).withValues(alpha: 0.1),
                                    borderRadius: BorderRadius.circular(6),
                                  ),
                                  child: Text(
                                    apt.status,
                                    style: TextStyle(
                                      fontSize: 11,
                                      fontWeight: FontWeight.w600,
                                      color: _getStatusColor(apt.status),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 12),
                            Text(
                              apt.doctorName,
                              style: const TextStyle(
                                fontSize: 16,
                                fontWeight: FontWeight.w700,
                                color: AppTheme.textPrimary,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              "${apt.doctorSpecialty} • ${apt.roomNumber}",
                              style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                            ),
                            const SizedBox(height: 8),
                            Text(
                              apt.reason,
                              style: const TextStyle(fontSize: 13, color: AppTheme.textPrimary),
                            ),
                            const Divider(height: 20, color: Color(0xFFF1F5F9)),
                            Row(
                              children: [
                                const Icon(Icons.schedule_rounded, size: 14, color: AppTheme.textSecondary),
                                const SizedBox(width: 6),
                                Text(
                                  "${apt.date} at ${apt.time}",
                                  style: const TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w500,
                                    color: AppTheme.textSecondary,
                                  ),
                                ),
                                const Spacer(),
                                if (isInProgress || isUpcoming)
                                  IconButton(
                                    onPressed: () => _showTokenQR(apt),
                                    icon: const Icon(Icons.qr_code_rounded, color: AppTheme.primarySky, size: 20),
                                    tooltip: 'Show QR Token',
                                    constraints: const BoxConstraints(),
                                    padding: EdgeInsets.zero,
                                  ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ),
                  );
                },
              ),
            ),
    );
  }

  Widget _buildEmptyState() {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                color: AppTheme.primaryLight,
                shape: BoxShape.circle,
              ),
              child: const Icon(Icons.calendar_today_rounded, color: AppTheme.primarySky, size: 48),
            ),
            const SizedBox(height: 20),
            const Text(
              'No Appointments Yet',
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
            ),
            const SizedBox(height: 8),
            const Text(
              'Complete a pre-consultation assessment to book your first visit.',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 14, color: AppTheme.textSecondary),
            ),
            const SizedBox(height: 24),
            ElevatedButton.icon(
              onPressed: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Go to Home tab and tap "Start Assessment"')),
                );
              },
              icon: const Icon(Icons.add_rounded),
              label: const Text('Book Appointment', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)),
              style: ElevatedButton.styleFrom(
                padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
                backgroundColor: AppTheme.primarySky,
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _refreshAppointments() async {
    await Future.delayed(const Duration(milliseconds: 500));
    // In real app, would fetch from API
    if (mounted) setState(() {});
  }

  void _showTokenQR(AppointmentModel appointment) {
    showTokenQRDialog(
      context: context,
      tokenNumber: appointment.tokenNumber,
      doctorName: appointment.doctorName,
      roomNumber: appointment.roomNumber,
      date: appointment.date,
      time: appointment.time,
      department: appointment.department,
    );
  }

  Future<void> _showCancelDialog(AppointmentModel appointment) async {
    showCancelAppointmentDialog(
      context: context,
      appointment: appointment,
      onConfirm: (reason) async {
        setState(() {
          final index = _appointments.indexWhere((a) => a.id == appointment.id);
          if (index != -1) {
            _appointments[index] = AppointmentModel(
              id: appointment.id,
              doctorName: appointment.doctorName,
              doctorSpecialty: appointment.doctorSpecialty,
              department: appointment.department,
              date: appointment.date,
              time: appointment.time,
              status: "Cancelled",
              reason: appointment.reason,
              tokenNumber: appointment.tokenNumber,
              roomNumber: appointment.roomNumber,
            );
          }
        });
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text('Appointment with ${appointment.doctorName} cancelled'),
              backgroundColor: AppTheme.patientEmerald,
              behavior: SnackBarBehavior.floating,
            ),
          );
        }
      },
    );
  }

  void _showAppointmentDetail(AppointmentModel appointment) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => _AppointmentDetailSheet(appointment: appointment),
    );
  }

  Color _getStatusColor(String status) {
    switch (status) {
      case 'In Progress':
        return AppTheme.primarySky;
      case 'Scheduled':
        return AppTheme.doctorBlue;
      case 'Completed':
        return AppTheme.patientEmerald;
      case 'Cancelled':
        return AppTheme.errorRed;
      default:
        return AppTheme.textSecondary;
    }
  }
}

class _AppointmentDetailSheet extends StatelessWidget {
  final AppointmentModel appointment;

  const _AppointmentDetailSheet({required this.appointment});

  @override
  Widget build(BuildContext context) {
    final isInProgress = appointment.status == "In Progress";
    final isUpcoming = appointment.status == "Scheduled";

    return Padding(
      padding: EdgeInsets.only(
        bottom: MediaQuery.of(context).viewInsets.bottom,
      ),
      child: Container(
        padding: const EdgeInsets.all(24),
        constraints: BoxConstraints(maxHeight: MediaQuery.of(context).size.height * 0.8),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: AppTheme.primaryLight,
                    borderRadius: BorderRadius.circular(14),
                  ),
                  child: const Icon(Icons.event_rounded, color: AppTheme.primarySky, size: 24),
                ),
                const SizedBox(width: 12),
                const Expanded(
                  child: Text(
                    'Appointment Details',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
                  ),
                ),
                IconButton(
                  onPressed: () => Navigator.pop(context),
                  icon: const Icon(Icons.close_rounded),
                ),
              ],
            ),
            const SizedBox(height: 20),
            _buildDetailRow(Icons.person_rounded, 'Doctor', appointment.doctorName),
            _buildDetailRow(Icons.medical_services_rounded, 'Specialty', appointment.doctorSpecialty),
            _buildDetailRow(Icons.local_hospital_rounded, 'Department', appointment.department),
            _buildDetailRow(Icons.meeting_room_rounded, 'Room', appointment.roomNumber),
            _buildDetailRow(Icons.calendar_today_rounded, 'Date', appointment.date),
            _buildDetailRow(Icons.access_time_rounded, 'Time', appointment.time),
            _buildDetailRow(Icons.confirmation_number_rounded, 'Token', '#${appointment.tokenNumber}'),
            _buildDetailRow(Icons.medical_information_rounded, 'Reason', appointment.reason),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: _getStatusColor(appointment.status).withValues(alpha: 0.1),
                borderRadius: BorderRadius.circular(20),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(
                    _getStatusIcon(appointment.status),
                    size: 14,
                    color: _getStatusColor(appointment.status),
                  ),
                  const SizedBox(width: 6),
                  Text(
                    appointment.status,
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: _getStatusColor(appointment.status),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            if (isInProgress || isUpcoming) ...[
              SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  onPressed: () {
                    Navigator.pop(context);
                    _showTokenQRInContext(context);
                  },
                  icon: const Icon(Icons.qr_code_rounded, size: 18),
                  label: const Text('Show Digital Token', style: TextStyle(fontWeight: FontWeight.w600)),
                  style: ElevatedButton.styleFrom(
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    backgroundColor: AppTheme.primarySky,
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  ),
                ),
              ),
              const SizedBox(height: 12),
            ],
            if (isUpcoming) ...[
              SizedBox(
                width: double.infinity,
                child: OutlinedButton.icon(
                  onPressed: () {
                    Navigator.pop(context);
                    _showCancelDialogInContext(context);
                  },
                  icon: const Icon(Icons.cancel_rounded, size: 18, color: AppTheme.errorRed),
                  label: const Text('Cancel Appointment', style: TextStyle(fontWeight: FontWeight.w600, color: AppTheme.errorRed)),
                  style: OutlinedButton.styleFrom(
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    side: const BorderSide(color: AppTheme.errorRed),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  void _showTokenQRInContext(BuildContext context) {
    showTokenQRDialog(
      context: context,
      tokenNumber: appointment.tokenNumber,
      doctorName: appointment.doctorName,
      roomNumber: appointment.roomNumber,
      date: appointment.date,
      time: appointment.time,
      department: appointment.department,
    );
  }

  void _showCancelDialogInContext(BuildContext context) {
    showCancelAppointmentDialog(
      context: context,
      appointment: appointment,
      onConfirm: (reason) async {
        // The parent screen handles the state update
      },
    );
  }

  Widget _buildDetailRow(IconData icon, String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, size: 20, color: AppTheme.textSecondary),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.textSecondary)),
                const SizedBox(height: 2),
                Text(value, style: const TextStyle(fontSize: 14, color: AppTheme.textPrimary)),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Color _getStatusColor(String status) {
    switch (status) {
      case 'In Progress':
        return AppTheme.primarySky;
      case 'Scheduled':
        return AppTheme.doctorBlue;
      case 'Completed':
        return AppTheme.patientEmerald;
      case 'Cancelled':
        return AppTheme.errorRed;
      default:
        return AppTheme.textSecondary;
    }
  }

  IconData _getStatusIcon(String status) {
    switch (status) {
      case 'In Progress':
        return Icons.play_circle_rounded;
      case 'Scheduled':
        return Icons.schedule_rounded;
      case 'Completed':
        return Icons.check_circle_rounded;
      case 'Cancelled':
        return Icons.cancel_rounded;
      default:
        return Icons.help_rounded;
    }
  }
}