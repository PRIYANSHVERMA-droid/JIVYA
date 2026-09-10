import 'package:flutter/material.dart';
import '../../theme/app_theme.dart';

class TokenQRDialog extends StatelessWidget {
  final int tokenNumber;
  final String doctorName;
  final String roomNumber;
  final String date;
  final String time;
  final String? department;

  const TokenQRDialog({
    super.key,
    required this.tokenNumber,
    required this.doctorName,
    required this.roomNumber,
    required this.date,
    required this.time,
    this.department,
  });

  @override
  Widget build(BuildContext context) {
    return Dialog(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
      insetPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 40),
      child: Container(
        padding: const EdgeInsets.all(24),
        decoration: BoxDecoration(
          color: AppTheme.bgSurface,
          borderRadius: BorderRadius.circular(24),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            // Header
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: AppTheme.primaryLight,
                    borderRadius: BorderRadius.circular(14),
                  ),
                  child: const Icon(Icons.qr_code_rounded, color: AppTheme.primarySky, size: 26),
                ),
                const SizedBox(width: 12),
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Digital OPD Arrival Pass', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary)),
                      Text('Show this at the clinic', style: TextStyle(fontSize: 12, color: AppTheme.textSecondary)),
                    ],
                  ),
                ),
              ],
            ),

            const SizedBox(height: 24),

            // QR Code Area
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: AppTheme.bgPage,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppTheme.borderLight),
              ),
              child: Column(
                children: [
                  Container(
                    width: 180,
                    height: 180,
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Center(
                      child: Container(
                        width: 160,
                        height: 160,
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: _buildQRCode(),
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'Token #$tokenNumber',
                    style: const TextStyle(
                      fontSize: 28,
                      fontWeight: FontWeight.w900,
                      fontFamily: 'monospace',
                      color: AppTheme.textPrimary,
                      letterSpacing: 2,
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 20),

            // Details
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: AppTheme.primaryLight,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppTheme.primarySky.withValues(alpha: 0.3)),
              ),
              child: Column(
                children: [
                  _buildDetailRow(Icons.person_rounded, 'Doctor', doctorName),
                  _buildDetailRow(Icons.meeting_room_rounded, 'Room', roomNumber),
                  if (department != null)
                    _buildDetailRow(Icons.local_hospital_rounded, 'Department', department!),
                  _buildDetailRow(Icons.calendar_today_rounded, 'Date', date),
                  _buildDetailRow(Icons.access_time_rounded, 'Time', time),
                ],
              ),
            ),

            const SizedBox(height: 20),

            // Instructions
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: AppTheme.warningAmber.withValues(alpha: 0.1),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: AppTheme.warningAmber.withValues(alpha: 0.3)),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.info_outline_rounded, color: AppTheme.warningAmber, size: 18),
                  const SizedBox(width: 10),
                  const Expanded(
                    child: Text(
                      'Present this QR code at the reception desk. Your token will be verified and you\'ll be directed to the waiting area.',
                      style: TextStyle(fontSize: 12, color: AppTheme.textPrimary, height: 1.4),
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 24),

            // Close Button
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () => Navigator.pop(context),
                style: ElevatedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  backgroundColor: AppTheme.primarySky,
                  foregroundColor: Colors.white,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  elevation: 0,
                ),
                child: const Text('Dismiss Pass', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 16)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildQRCode() {
    return Container(
      width: 160,
      height: 160,
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(8),
      ),
      child: CustomPaint(
        painter: _QRCodePainter(tokenNumber),
      ),
    );
  }

  Widget _buildDetailRow(IconData icon, String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Row(
        children: [
          Icon(icon, size: 18, color: AppTheme.primarySky),
          const SizedBox(width: 12),
          Text('$label: ', style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textSecondary)),
          Expanded(
            child: Text(
              value,
              style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500, color: AppTheme.textPrimary),
            ),
          ),
        ],
      ),
    );
  }
}

class _QRCodePainter extends CustomPainter {
  final int tokenNumber;

  _QRCodePainter(this.tokenNumber);

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = Colors.black;
    final cellSize = size.width / 25;

    // Generate a pseudo-QR pattern based on token number
    final random = _pseudoRandom(tokenNumber);

    for (int y = 0; y < 25; y++) {
      for (int x = 0; x < 25; x++) {
        if (random[x + y * 25] > 0.5) {
          canvas.drawRect(
            Rect.fromLTWH(x * cellSize, y * cellSize, cellSize, cellSize),
            paint,
          );
        }
      }
    }

    // Draw finder patterns (corners)
    _drawFinderPattern(canvas, paint, cellSize, 0, 0);
    _drawFinderPattern(canvas, paint, cellSize, 18, 0);
    _drawFinderPattern(canvas, paint, cellSize, 0, 18);
  }

  void _drawFinderPattern(Canvas canvas, Paint paint, double cellSize, int x, int y) {
    for (int i = 0; i < 7; i++) {
      for (int j = 0; j < 7; j++) {
        bool fill = i == 0 || i == 6 || j == 0 || j == 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4);
        if (fill) {
          canvas.drawRect(
            Rect.fromLTWH((x + i) * cellSize, (y + j) * cellSize, cellSize, cellSize),
            paint,
          );
        }
      }
    }
  }

  List<double> _pseudoRandom(int seed) {
    final List<double> result = List.filled(625, 0);
    int state = seed;
    for (int i = 0; i < 625; i++) {
      state = (state * 1664525 + 1013904223) & 0xFFFFFFFF;
      result[i] = (state & 0xFFFF) / 65535.0;
    }
    return result;
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

void showTokenQRDialog({
  required BuildContext context,
  required int tokenNumber,
  required String doctorName,
  required String roomNumber,
  required String date,
  required String time,
  String? department,
}) {
  showDialog(
    context: context,
    builder: (ctx) => TokenQRDialog(
      tokenNumber: tokenNumber,
      doctorName: doctorName,
      roomNumber: roomNumber,
      date: date,
      time: time,
      department: department,
    ),
  );
}