import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../../services/document_service.dart';
import '../../services/intake_service.dart';
import '../../theme/app_theme.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  bool _biometricEnabled = true;
  bool _pushNotifications = true;
  bool _emailNotifications = true;
  bool _dataSaver = false;
  bool _autoDownloadWifi = true;
  String _cacheSize = 'Calculating...';

  @override
  void initState() {
    super.initState();
    _loadSettings();
    _calculateCacheSize();
  }

  Future<void> _loadSettings() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      _biometricEnabled = prefs.getBool('biometricEnabled') ?? true;
      _pushNotifications = prefs.getBool('pushNotifications') ?? true;
      _emailNotifications = prefs.getBool('emailNotifications') ?? true;
      _dataSaver = prefs.getBool('dataSaver') ?? false;
      _autoDownloadWifi = prefs.getBool('autoDownloadWifi') ?? true;
    });
  }

  Future<void> _saveSetting(String key, bool value) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(key, value);
  }

  Future<void> _calculateCacheSize() async {
    // Mock cache calculation
    await Future.delayed(const Duration(milliseconds: 500));
    if (mounted) {
      setState(() => _cacheSize = '124 MB');
    }
  }

  Future<void> _clearCache() async {
    final messenger = ScaffoldMessenger.of(context);
    final docService = context.read<DocumentService>();
    final intakeService = context.read<IntakeService>();
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
    // Clear service data
    docService.dispose();
    intakeService.dispose();
    if (!mounted) return;
    setState(() => _cacheSize = '0 MB');
    messenger.showSnackBar(
      const SnackBar(content: Text('Cache cleared successfully'), behavior: SnackBarBehavior.floating),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.bgPage,
      appBar: AppBar(
        title: const Text('Settings', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18)),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Notifications
          _buildSectionHeader("Notifications"),
          _buildSettingsCard([
            _buildSwitchTile(
              icon: Icons.notifications_rounded,
              iconColor: AppTheme.warningAmber,
              title: "Push Notifications",
              subtitle: "Appointment reminders, lab results, queue updates",
              value: _pushNotifications,
              onChanged: (v) {
                setState(() => _pushNotifications = v);
                _saveSetting('pushNotifications', v);
              },
            ),
            _buildDivider(),
            _buildSwitchTile(
              icon: Icons.email_rounded,
              iconColor: AppTheme.primarySky,
              title: "Email Notifications",
              subtitle: "Prescription refills, appointment confirmations",
              value: _emailNotifications,
              onChanged: (v) {
                setState(() => _emailNotifications = v);
                _saveSetting('emailNotifications', v);
              },
            ),
          ]),

          const SizedBox(height: 20),

          // Security
          _buildSectionHeader("Security"),
          _buildSettingsCard([
            _buildSwitchTile(
              icon: Icons.fingerprint_rounded,
              iconColor: AppTheme.patientEmerald,
              title: "Biometric Lock",
              subtitle: "Require FaceID/Fingerprint to open app",
              value: _biometricEnabled,
              onChanged: (v) {
                setState(() => _biometricEnabled = v);
                _saveSetting('biometricEnabled', v);
              },
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.password_rounded,
              iconColor: AppTheme.primarySky,
              title: "Two-Factor Authentication",
              subtitle: "Protected via Clerk JWT & SMS Authenticator",
              trailing: const Icon(Icons.check_circle_rounded, color: AppTheme.patientEmerald, size: 20),
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('2FA managed via Clerk dashboard')),
                );
              },
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.devices_rounded,
              iconColor: AppTheme.adminViolet,
              title: "Active Sessions",
              subtitle: "View and manage logged-in devices",
              trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('View in Security & Privacy screen')),
                );
              },
            ),
          ]),

          const SizedBox(height: 20),

          // Data & Storage
          _buildSectionHeader("Data & Storage"),
          _buildSettingsCard([
            _buildSwitchTile(
              icon: Icons.data_saver_on_rounded,
              iconColor: AppTheme.clinicalTeal,
              title: "Data Saver Mode",
              subtitle: "Reduce mobile data usage for sync & downloads",
              value: _dataSaver,
              onChanged: (v) {
                setState(() => _dataSaver = v);
                _saveSetting('dataSaver', v);
              },
            ),
            _buildDivider(),
            _buildSwitchTile(
              icon: Icons.wifi_rounded,
              iconColor: AppTheme.doctorBlue,
              title: "Auto-download on WiFi",
              subtitle: "Download reports & documents automatically on WiFi",
              value: _autoDownloadWifi,
              onChanged: (v) {
                setState(() => _autoDownloadWifi = v);
                _saveSetting('autoDownloadWifi', v);
              },
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.storage_rounded,
              iconColor: AppTheme.warningAmber,
              title: "App Cache Size",
              subtitle: _cacheSize,
              trailing: TextButton(
                onPressed: _clearCache,
                child: const Text('Clear', style: TextStyle(fontWeight: FontWeight.w600, color: AppTheme.errorRed)),
              ),
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.backup_rounded,
              iconColor: AppTheme.patientEmerald,
              title: "Backup & Sync",
              subtitle: "Manage cloud backup settings",
              trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Backup settings coming soon')),
                );
              },
            ),
          ]),

          const SizedBox(height: 20),

          // Accessibility
          _buildSectionHeader("Accessibility"),
          _buildSettingsCard([
            _buildSettingsTile(
              icon: Icons.text_fields_rounded,
              iconColor: AppTheme.primarySky,
              title: "Font Size",
              subtitle: "Adjust text size across the app",
              trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
              onTap: () => _showFontSizeDialog(),
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.high_quality_rounded,
              iconColor: AppTheme.clinicalTeal,
              title: "High Contrast Mode",
              subtitle: "Improve visibility for low vision",
              trailing: Switch(
                value: false,
                onChanged: (v) {},
                activeThumbColor: AppTheme.clinicalTeal,
              ),
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.volume_up_rounded,
              iconColor: AppTheme.warningAmber,
              title: "Voice Assistant",
              subtitle: "Enable voice commands for hands-free use",
              trailing: Switch(
                value: false,
                onChanged: (v) {},
                activeThumbColor: AppTheme.warningAmber,
              ),
            ),
          ]),

          const SizedBox(height: 20),

          // App Info
          _buildSectionHeader("App Information"),
          _buildSettingsCard([
            _buildSettingsTile(
              icon: Icons.info_outline_rounded,
              iconColor: AppTheme.textSecondary,
              title: "Version",
              subtitle: "1.0.0 (Build 1)",
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.article_rounded,
              iconColor: AppTheme.primarySky,
              title: "Terms of Service",
              trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Opening Terms of Service...')),
                );
              },
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.privacy_tip_rounded,
              iconColor: AppTheme.patientEmerald,
              title: "Privacy Policy",
              trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Opening Privacy Policy...')),
                );
              },
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.medical_services_rounded,
              iconColor: AppTheme.errorRed,
              title: "Medical Disclaimer",
              trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Opening Medical Disclaimer...')),
                );
              },
            ),
            _buildDivider(),
            _buildSettingsTile(
              icon: Icons.code_rounded,
              iconColor: AppTheme.adminViolet,
              title: "Open Source Licenses",
              trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
              onTap: () => _showLicensesDialog(),
            ),
          ]),
        ],
      ),
    );
  }

  Widget _buildSectionHeader(String title) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10, left: 4),
      child: Text(
        title,
        style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: AppTheme.textPrimary),
      ),
    );
  }

  Widget _buildSettingsCard(List<Widget> children) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppTheme.borderLight),
      ),
      child: Column(children: children),
    );
  }

  Widget _buildDivider() {
    return const Divider(height: 1, indent: 16, endIndent: 16, color: Color(0xFFF1F5F9));
  }

  Widget _buildSwitchTile({
    required IconData icon,
    required Color iconColor,
    required String title,
    required String subtitle,
    required bool value,
    required ValueChanged<bool> onChanged,
  }) {
    return ListTile(
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
      leading: Container(
        width: 40,
        height: 40,
        decoration: BoxDecoration(
          color: iconColor.withValues(alpha: 0.1),
          borderRadius: BorderRadius.circular(10),
        ),
        child: Icon(icon, color: iconColor, size: 20),
      ),
      title: Text(title, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary)),
      subtitle: Text(subtitle, style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary)),
      trailing: Switch(value: value, onChanged: onChanged, activeThumbColor: iconColor),
    );
  }

  Widget _buildSettingsTile({
    required IconData icon,
    required Color iconColor,
    required String title,
    String subtitle = '',
    Widget? trailing,
    VoidCallback? onTap,
  }) {
    return ListTile(
      onTap: onTap,
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
      leading: Container(
        width: 40,
        height: 40,
        decoration: BoxDecoration(
          color: iconColor.withValues(alpha: 0.1),
          borderRadius: BorderRadius.circular(10),
        ),
        child: Icon(icon, color: iconColor, size: 20),
      ),
      title: Text(title, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary)),
      subtitle: subtitle.isNotEmpty ? Text(subtitle, style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary)) : null,
      trailing: trailing ?? const Icon(Icons.chevron_right_rounded, color: AppTheme.textSecondary, size: 20),
    );
  }

  void _showFontSizeDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        title: const Text("Font Size", style: TextStyle(fontWeight: FontWeight.w700)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            _buildFontSizeOption('Small', 0.85),
            _buildFontSizeOption('Medium (Default)', 1.0),
            _buildFontSizeOption('Large', 1.15),
            _buildFontSizeOption('Extra Large', 1.3),
          ],
        ),
        actions: [TextButton(onPressed: () => Navigator.pop(ctx), child: const Text("Close"))],
      ),
    );
  }

  Widget _buildFontSizeOption(String label, double factor) {
    return ListTile(
      title: Text(label, style: TextStyle(fontSize: 16 * factor)),
      trailing: Checkbox(
        value: factor == 1.0,
        onChanged: (_) {},
      ),
      onTap: () {
        Navigator.pop(context);
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Font size set to $label (requires restart)')),
        );
      },
    );
  }

  void _showLicensesDialog() {
    showLicensePage(
      context: context,
      applicationName: 'JIVYYA Health',
      applicationVersion: '1.0.0',
      applicationIcon: const Icon(Icons.local_hospital_rounded, color: AppTheme.primarySky, size: 48),
      applicationLegalese: '© 2026 JIVYYA Healthcare Ecosystem. All rights reserved.',
    );
  }
}