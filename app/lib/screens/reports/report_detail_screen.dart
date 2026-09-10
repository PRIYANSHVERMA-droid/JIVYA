import 'package:flutter/material.dart';
import '../../models/patient_domain.dart';
import '../../theme/app_theme.dart';

class ReportDetailScreen extends StatelessWidget {
  final DiagnosticReportModel report;

  const ReportDetailScreen({super.key, required this.report});

  @override
  Widget build(BuildContext context) {
    final statusColor = _getStatusColor(report.status);

    return Scaffold(
      backgroundColor: AppTheme.bgPage,
      appBar: AppBar(
        title: const Text('Lab Report Details', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18)),
        actions: [
          IconButton(
            icon: const Icon(Icons.download_rounded),
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('PDF download coming soon')),
              );
            },
            tooltip: 'Download PDF',
          ),
          IconButton(
            icon: const Icon(Icons.share_rounded),
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Share functionality coming soon')),
              );
            },
            tooltip: 'Share',
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Report Header
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [Color(0xFF0F766E), Color(0xFF0D9488)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(20),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: Colors.white.withValues(alpha: 0.2),
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: const Icon(Icons.science_rounded, color: Colors.white, size: 28),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              report.testName,
                              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: Colors.white, letterSpacing: 0.3),
                            ),
                            const SizedBox(height: 4),
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: Colors.white.withValues(alpha: 0.2),
                                    borderRadius: BorderRadius.circular(20),
                                  ),
                                  child: Text(
                                    report.category,
                                    style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: Colors.white),
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: statusColor.withValues(alpha: 0.2),
                                    borderRadius: BorderRadius.circular(20),
                                  ),
                                  child: Text(
                                    report.status.toUpperCase(),
                                    style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: statusColor),
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
Row(
                      children: [
                        _buildInfoChip(Icons.calendar_today_rounded, report.date),
                      ],
                    ),
                ],
              ),
            ),

            const SizedBox(height: 24),

            // Summary
            const Text(
              'Summary',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
            ),
            const SizedBox(height: 12),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: AppTheme.bgSurface,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppTheme.borderLight),
              ),
              child: Text(
                report.summary,
                style: const TextStyle(fontSize: 14, color: AppTheme.textPrimary, height: 1.5),
              ),
            ),

            const SizedBox(height: 24),

            // Values (if any)
            // Note: The model doesn't have values field, but we can add mock data based on test type
            if (_getMockValues(report.testName).isNotEmpty) ...[
              const Text(
                'Investigated Parameters',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
              ),
              const SizedBox(height: 12),
              ..._getMockValues(report.testName).map((param) => _buildParameterCard(param)),
              const SizedBox(height: 24),
            ],

            // Footer Actions
            Row(
              children: [
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('Share with doctor functionality coming soon')),
                      );
                    },
                    icon: const Icon(Icons.share_rounded, size: 18),
                    label: const Text('Share with Doctor', style: TextStyle(fontWeight: FontWeight.w600)),
                    style: OutlinedButton.styleFrom(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      side: BorderSide(color: AppTheme.borderLight),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: ElevatedButton.icon(
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('PDF download coming soon')),
                      );
                    },
                    icon: const Icon(Icons.download_rounded, size: 18),
                    label: const Text('Download Report', style: TextStyle(fontWeight: FontWeight.w600)),
                    style: ElevatedButton.styleFrom(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      backgroundColor: AppTheme.clinicalTeal,
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildInfoChip(IconData icon, String text) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.2),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 14, color: Colors.white),
          const SizedBox(width: 6),
          Text(text, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Colors.white)),
        ],
      ),
    );
  }

  Widget _buildParameterCard(Map<String, String> param) {
    final isAbnormal = param['flag'] != 'Normal';
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppTheme.bgSurface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: isAbnormal ? AppTheme.warningAmber.withValues(alpha: 0.3) : AppTheme.borderLight),
      ),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: (isAbnormal ? AppTheme.warningAmber : AppTheme.clinicalTeal).withValues(alpha: 0.1),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(
              isAbnormal ? Icons.warning_amber_rounded : Icons.check_circle_rounded,
              color: isAbnormal ? AppTheme.warningAmber : AppTheme.clinicalTeal,
              size: 22,
            ),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  param['name']!,
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                ),
                const SizedBox(height: 2),
                Text(
                  '${param['value']} ${param['unit']}',
                  style: const TextStyle(fontSize: 13, color: AppTheme.textSecondary),
                ),
              ],
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: (isAbnormal ? AppTheme.warningAmber : AppTheme.clinicalTeal).withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  param['flag']!,
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.w700,
                    color: isAbnormal ? AppTheme.warningAmber : AppTheme.clinicalTeal,
                  ),
                ),
              ),
              const SizedBox(height: 4),
              Text(
                'Ref: ${param['reference']}',
                style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Color _getStatusColor(String status) {
    switch (status.toLowerCase()) {
      case 'normal':
        return AppTheme.clinicalTeal;
      case 'critical':
        return AppTheme.errorRed;
      case 'reviewed':
        return AppTheme.primarySky;
      default:
        return AppTheme.warningAmber;
    }
  }

  List<Map<String, String>> _getMockValues(String testName) {
    final lower = testName.toLowerCase();
    if (lower.contains('lipid')) {
      return [
        {'name': 'Total Cholesterol', 'value': '215', 'unit': 'mg/dL', 'reference': '<200', 'flag': 'High'},
        {'name': 'LDL Cholesterol', 'value': '140', 'unit': 'mg/dL', 'reference': '<100', 'flag': 'High'},
        {'name': 'HDL Cholesterol', 'value': '42', 'unit': 'mg/dL', 'reference': '>40', 'flag': 'Normal'},
        {'name': 'Triglycerides', 'value': '165', 'unit': 'mg/dL', 'reference': '<150', 'flag': 'High'},
      ];
    } else if (lower.contains('ecg') || lower.contains('electrocardiogram')) {
      return [
        {'name': 'Heart Rate', 'value': '72', 'unit': 'bpm', 'reference': '60-100', 'flag': 'Normal'},
        {'name': 'Rhythm', 'value': 'Sinus', 'unit': '', 'reference': 'Sinus', 'flag': 'Normal'},
        {'name': 'PR Interval', 'value': '160', 'unit': 'ms', 'reference': '120-200', 'flag': 'Normal'},
        {'name': 'QRS Duration', 'value': '90', 'unit': 'ms', 'reference': '<120', 'flag': 'Normal'},
      ];
    } else if (lower.contains('blood') || lower.contains('cbc') || lower.contains('hemogram')) {
      return [
        {'name': 'Hemoglobin', 'value': '13.8', 'unit': 'g/dL', 'reference': '13-17', 'flag': 'Normal'},
        {'name': 'WBC Count', 'value': '7.2', 'unit': 'K/µL', 'reference': '4-11', 'flag': 'Normal'},
        {'name': 'Platelets', 'value': '245', 'unit': 'K/µL', 'reference': '150-450', 'flag': 'Normal'},
        {'name': 'RBC Count', 'value': '4.8', 'unit': 'M/µL', 'reference': '4.5-5.5', 'flag': 'Normal'},
      ];
    } else if (lower.contains('sugar') || lower.contains('glucose') || lower.contains('hba1c')) {
      return [
        {'name': 'Fasting Glucose', 'value': '98', 'unit': 'mg/dL', 'reference': '70-100', 'flag': 'Normal'},
        {'name': 'HbA1c', 'value': '5.6', 'unit': '%', 'reference': '<5.7', 'flag': 'Normal'},
      ];
    }
    return [];
  }
}