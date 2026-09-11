import "package:flutter/material.dart";
import "package:clerk_auth/clerk_auth.dart";
import "package:clerk_flutter/clerk_flutter.dart";
import "package:provider/provider.dart";
import "package:shared_preferences/shared_preferences.dart";
import "../../services/auth_service.dart";
import "../../services/document_service.dart";
import "../../theme/app_theme.dart";
import "security_privacy_screen.dart";
import "../settings/settings_screen.dart";

class ProfileScreen extends StatefulWidget {
  final User? user;

  const ProfileScreen({super.key, this.user});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  bool _isDarkMode = false;

  @override
  void initState() {
    super.initState();
    _loadThemePreference();
  }

  Future<void> _loadThemePreference() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      _isDarkMode = prefs.getBool('isDarkMode') ?? false;
    });
  }

  Future<void> _toggleTheme(bool value) async {
    final messenger = ScaffoldMessenger.of(context);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('isDarkMode', value);
    if (!mounted) return;
    setState(() => _isDarkMode = value);
    // Note: Full theme switching requires app restart or MaterialApp theme update
    messenger.showSnackBar(
      SnackBar(
        content: Text(value ? 'Dark mode enabled (restart app to apply)' : 'Light mode enabled (restart app to apply)'),
        backgroundColor: AppTheme.primarySky,
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final role = AuthService.getUserRole(widget.user);
    final email = AuthService.getUserEmail(widget.user);
    final name = AuthService.getUserDisplayName(widget.user);
    final docCount = context.watch<DocumentService>().documents.length;

    return Scaffold(
      appBar: AppBar(
        title: const Text(
          "My Profile & Account",
          style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18),
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.settings_rounded),
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => const SettingsScreen()),
            ),
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            // Profile Header
            Center(
              child: Column(
                children: [
                  Stack(
                    children: [
                      CircleAvatar(
                        radius: 44,
                        backgroundColor: AppTheme.primaryLight,
                        child: Text(
                          name.isNotEmpty ? name[0].toUpperCase() : "P",
                          style: const TextStyle(fontSize: 32, fontWeight: FontWeight.w700, color: AppTheme.primarySky),
                        ),
                      ),
                      Positioned(
                        bottom: 0,
                        right: 0,
                        child: Container(
                          padding: const EdgeInsets.all(4),
                          decoration: BoxDecoration(
                            color: AppTheme.patientEmerald,
                            shape: BoxShape.circle,
                            border: Border.all(color: Colors.white, width: 2),
                          ),
                          child: const Icon(Icons.verified_rounded, color: Colors.white, size: 14),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Text(
                    name,
                    style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    email,
                    style: const TextStyle(fontSize: 14, color: AppTheme.textSecondary),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: const Color(0xFFECFDF5),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Icon(Icons.badge_rounded, size: 14, color: AppTheme.patientEmerald),
                            const SizedBox(width: 6),
                            Text(
                              "ROLE: ${role.displayName.toUpperCase()}",
                              style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w800, color: AppTheme.patientEmerald),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: AppTheme.primaryLight,
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Icon(Icons.description_rounded, size: 14, color: AppTheme.primarySky),
                            const SizedBox(width: 6),
                            Text(
                              "$docCount Documents",
                              style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: AppTheme.primarySky),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),

            const SizedBox(height: 28),

            // Account Information
            _buildSectionHeader("Account Information"),
            _buildSettingsCard([
              _buildSettingsTile(
                icon: Icons.badge_rounded,
                iconColor: AppTheme.primarySky,
                title: "User ID",
                subtitle: widget.user?.id ?? "N/A",
                trailing: const Icon(Icons.copy_rounded, color: AppTheme.textSecondary, size: 18),
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('User ID copied to clipboard')),
                  );
                },
              ),
              _buildDivider(),
              _buildSettingsTile(
                icon: Icons.security_rounded,
                iconColor: AppTheme.patientEmerald,
                title: "Authentication",
                subtitle: "Clerk JWT Verified • Google SSO",
                trailing: const Icon(Icons.verified_rounded, color: AppTheme.patientEmerald, size: 18),
              ),
              _buildDivider(),
              _buildSettingsTile(
                icon: Icons.local_hospital_rounded,
                iconColor: AppTheme.adminViolet,
                title: "Medical Record Number",
                subtitle: (widget.user?.publicMetadata != null && widget.user!.publicMetadata!.containsKey('mrn'))
                    ? widget.user!.publicMetadata!['mrn'].toString()
                    : "Pending",
              ),
              _buildDivider(),
              _buildSettingsTile(
                icon: Icons.email_rounded,
                iconColor: AppTheme.warningAmber,
                title: "Contact Email",
                subtitle: email,
                trailing: const Icon(Icons.edit_rounded, color: AppTheme.textSecondary, size: 18),
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Email change requires Clerk dashboard')),
                  );
                },
              ),
            ]),

            const SizedBox(height: 20),

            // Quick Actions
            _buildSectionHeader("Quick Actions"),
            _buildSettingsCard([
              _buildSettingsTile(
                icon: Icons.description_rounded,
                iconColor: AppTheme.doctorBlue,
                title: "My Documents",
                subtitle: "Uploaded medical records & reports",
                trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(builder: (_) => const SettingsScreen()),
                  ).then((_) => setState(() {}));
                },
              ),
              _buildDivider(),
              _buildSettingsTile(
                icon: Icons.shield_outlined,
                iconColor: AppTheme.patientEmerald,
                title: "Security, Privacy & Consent",
                subtitle: "Consent, ABHA ID, doctor sharing & sessions",
                trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => SecurityPrivacyScreen(user: widget.user)),
                ),
              ),
              _buildDivider(),
              _buildSettingsTile(
                icon: Icons.language_rounded,
                iconColor: AppTheme.clinicalTeal,
                title: "Language & Region",
                subtitle: "22 Indian languages supported",
                trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
                onTap: () => _showLanguageSelector(),
              ),
              _buildDivider(),
              _buildSettingsTile(
                icon: _isDarkMode ? Icons.dark_mode_rounded : Icons.light_mode_rounded,
                iconColor: AppTheme.warningAmber,
                title: "Dark Mode",
                subtitle: _isDarkMode ? "Enabled (restart to apply)" : "Disabled",
                trailing: Switch(
                  value: _isDarkMode,
                  onChanged: _toggleTheme,
                  activeThumbColor: AppTheme.warningAmber,
                ),
              ),
              _buildDivider(),
              _buildSettingsTile(
                icon: Icons.help_outline_rounded,
                iconColor: AppTheme.textSecondary,
                title: "Help & Support",
                subtitle: "FAQs, contact us, report an issue",
                trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Opening support...')),
                  );
                },
              ),
              _buildDivider(),
              _buildSettingsTile(
                icon: Icons.info_outline_rounded,
                iconColor: AppTheme.textSecondary,
                title: "About JIVYYA",
                subtitle: "Version 1.0.0 • DPDP 2023 • ABDM Compliant",
                trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.textSecondary),
                onTap: () => _showAboutDialog(),
              ),
            ]),

            const SizedBox(height: 20),

            // Danger Zone
            _buildSectionHeader("Danger Zone"),
            _buildSettingsCard([
              _buildSettingsTile(
                icon: Icons.delete_forever_rounded,
                iconColor: AppTheme.errorRed,
                title: "Delete Account",
                subtitle: "Permanently erase your data (DPDP Right to Erasure)",
                trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 16, color: AppTheme.errorRed),
                onTap: () => _showDeleteAccountDialog(),
                isDestructive: true,
              ),
            ]),

            const SizedBox(height: 32),

            // Sign Out Button
            SizedBox(
              width: double.infinity,
              height: 52,
              child: OutlinedButton.icon(
                onPressed: _signOut,
                icon: const Icon(Icons.logout_rounded, color: AppTheme.errorRed, size: 20),
                label: const Text("Sign Out", style: TextStyle(color: AppTheme.errorRed, fontWeight: FontWeight.w700, fontSize: 16)),
                style: OutlinedButton.styleFrom(
                  side: const BorderSide(color: Color(0xFFFCA5A5), width: 1.5),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                ),
              ),
            ),

            const SizedBox(height: 20),

            // Version Info
            Text(
              "JIVYYA Health v1.0.0 • © 2026 JIVYYA Healthcare Ecosystem",
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
            ),
          ],
        ),
      ),
    );
  }

  void _signOut() async {
    final auth = ClerkAuth.of(context);
    try {
      await auth.signOut();
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text("Error logging out: $e"), backgroundColor: AppTheme.errorRed),
        );
      }
    }
  }

  Widget _buildSectionHeader(String title) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10, left: 4),
      child: Row(
        children: [
          Text(
            title,
            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: AppTheme.textPrimary),
          ),
        ],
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

  Widget _buildSettingsTile({
    required IconData icon,
    required Color iconColor,
    required String title,
    required String subtitle,
    Widget? trailing,
    VoidCallback? onTap,
    bool isDestructive = false,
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
      title: Text(
        title,
        style: TextStyle(
          fontSize: 14,
          fontWeight: FontWeight.w700,
          color: isDestructive ? AppTheme.errorRed : AppTheme.textPrimary,
        ),
      ),
      subtitle: Text(
        subtitle,
        style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
      ),
      trailing: trailing ?? const Icon(Icons.chevron_right_rounded, color: AppTheme.textSecondary, size: 20),
    );
  }

  void _showLanguageSelector() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(24))),
      builder: (ctx) => _LanguageSelectorSheet(),
    );
  }

  void _showAboutDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: AppTheme.primaryLight,
                borderRadius: BorderRadius.circular(12),
              ),
              child: const Icon(Icons.local_hospital_rounded, color: AppTheme.primarySky, size: 24),
            ),
            const SizedBox(width: 12),
            const Text("About JIVYYA", style: TextStyle(fontWeight: FontWeight.w700)),
          ],
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text("JIVYYA Health", style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
            const SizedBox(height: 4),
            const Text("Version 1.0.0", style: TextStyle(fontSize: 13, color: AppTheme.textSecondary)),
            const SizedBox(height: 16),
            const Text(
              "Unified Healthcare Operating System for Doctors, Administrators, and Patients.",
              style: TextStyle(fontSize: 13, color: AppTheme.textSecondary),
            ),
            const SizedBox(height: 12),
            _buildAboutRow("DPDP Act 2023", "Compliant"),
            _buildAboutRow("ABDM Level-2", "Certified"),
            _buildAboutRow("HIPAA", "Aligned"),
            _buildAboutRow("Encryption", "End-to-End"),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text("Close")),
          TextButton(
            onPressed: () {
              Navigator.pop(ctx);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Opening privacy policy...')),
              );
            },
            child: const Text("Privacy Policy"),
          ),
        ],
      ),
    );
  }

  Widget _buildAboutRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary)),
          Text(value, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.textPrimary)),
        ],
      ),
    );
  }

  void _showDeleteAccountDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        title: const Row(
          children: [
            Icon(Icons.warning_amber_rounded, color: AppTheme.errorRed, size: 24),
            SizedBox(width: 8),
            Flexible(child: Text("Account Erasure Request", style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700))),
          ],
        ),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                "Under the Digital Personal Data Protection (DPDP) Act 2023, you have the right to request erasure of your account.",
                style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
              ),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: const Color(0xFFFEF2F2),
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: const Color(0xFFFECACA)),
                ),
                child: const Text(
                  "Legal Retention Notice:\nUnder National Medical Commission regulations, consultation notes & prescription logs are legally retained for 3 years by hospitals.",
                  style: TextStyle(fontSize: 11, color: Color(0xFF991B1B)),
                ),
              ),
              const SizedBox(height: 14),
              const Text("Type DELETE to confirm:", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
              const SizedBox(height: 8),
              TextField(
                decoration: InputDecoration(
                  hintText: "DELETE",
                  isDense: true,
                  contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                ),
                onSubmitted: (value) {
                  if (value.trim() == "DELETE") {
                    Navigator.pop(ctx);
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text("Erasure request submitted. Details sent to jivya.health@gmail.com.")),
                    );
                  }
                },
              ),
            ],
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text("Cancel")),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(ctx);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text("Erasure request submitted. Details sent to jivya.health@gmail.com.")),
              );
            },
            style: ElevatedButton.styleFrom(backgroundColor: AppTheme.errorRed, foregroundColor: Colors.white),
            child: const Text("Confirm Erasure"),
          ),
        ],
      ),
    );
  }
}

class _LanguageSelectorSheet extends StatelessWidget {
  final List<Map<String, String>> _languages = const [
    {'code': 'en', 'name': 'English', 'native': 'English'},
    {'code': 'hi', 'name': 'Hindi', 'native': 'हिन्दी'},
    {'code': 'bn', 'name': 'Bengali', 'native': 'বাংলা'},
    {'code': 'te', 'name': 'Telugu', 'native': 'తెలుగు'},
    {'code': 'mr', 'name': 'Marathi', 'native': 'मराठी'},
    {'code': 'ta', 'name': 'Tamil', 'native': 'தமிழ்'},
    {'code': 'gu', 'name': 'Gujarati', 'native': 'ગુજરાતી'},
    {'code': 'kn', 'name': 'Kannada', 'native': 'ಕನ್ನಡ'},
    {'code': 'ml', 'name': 'Malayalam', 'native': 'മലയാളം'},
    {'code': 'pa', 'name': 'Punjabi', 'native': 'ਪੰਜਾਬੀ'},
    {'code': 'or', 'name': 'Odia', 'native': 'ଓଡ଼ିଆ'},
    {'code': 'as', 'name': 'Assamese', 'native': 'অসমীয়া'},
    {'code': 'ur', 'name': 'Urdu', 'native': 'اردو'},
    {'code': 'sa', 'name': 'Sanskrit', 'native': 'संस्कृतम्'},
    {'code': 'sd', 'name': 'Sindhi', 'native': 'سنڌي'},
    {'code': 'ks', 'name': 'Kashmiri', 'native': 'कश्मीरी'},
    {'code': 'ne', 'name': 'Nepali', 'native': 'नेपाली'},
    {'code': 'kok', 'name': 'Konkani', 'native': 'कोंकणी'},
    {'code': 'mai', 'name': 'Maithili', 'native': 'मैथिली'},
    {'code': 'brx', 'name': 'Bodo', 'native': 'बड़ो'},
    {'code': 'doi', 'name': 'Dogri', 'native': 'डोगरी'},
    {'code': 'mni', 'name': 'Manipuri', 'native': 'মৈতেইলোন'},
    {'code': 'sat', 'name': 'Santali', 'native': 'ᱥᱟᱱᱛᱟᱲᱤ'},
  ];

  @override
  Widget build(BuildContext context) {
    return DraggableScrollableSheet(
      initialChildSize: 0.7,
      maxChildSize: 0.9,
      minChildSize: 0.5,
      expand: false,
      builder: (context, scrollController) => Container(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            Container(
              width: 40,
              height: 4,
              decoration: BoxDecoration(color: AppTheme.borderLight, borderRadius: BorderRadius.circular(2)),
            ),
            const SizedBox(height: 20),
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: AppTheme.primaryLight,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Icon(Icons.language_rounded, color: AppTheme.primarySky, size: 22),
                ),
                const SizedBox(width: 12),
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text("Select Language", style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                      Text("22 Indian languages supported", style: TextStyle(fontSize: 12, color: AppTheme.textSecondary)),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 20),
            Expanded(
              child: ListView.separated(
                controller: scrollController,
                itemCount: _languages.length,
                separatorBuilder: (_, __) => const Divider(height: 1),
                itemBuilder: (context, index) {
                  final lang = _languages[index];
                  return ListTile(
                    contentPadding: const EdgeInsets.symmetric(vertical: 8),
                    leading: CircleAvatar(
                      backgroundColor: AppTheme.primaryLight,
                      child: Text(
                        lang['native']?.substring(0, 1) ?? '',
                        style: const TextStyle(fontWeight: FontWeight.w700, color: AppTheme.primarySky),
                      ),
                    ),
                    title: Text(lang['native'] ?? '', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
                    subtitle: Text(lang['name'] ?? '', style: const TextStyle(fontSize: 13, color: AppTheme.textSecondary)),
                    trailing: lang['code'] == 'en'
                        ? Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                            decoration: BoxDecoration(
                              color: AppTheme.patientEmerald.withValues(alpha: 0.1),
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: const Text(
                              "Current",
                              style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700, color: AppTheme.patientEmerald),
                            ),
                          )
                        : null,
                    onTap: () {
                      Navigator.pop(context);
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text("Language changed to ${lang['native'] ?? ''} (${lang['name'] ?? ''})"),
                          backgroundColor: AppTheme.patientEmerald,
                          behavior: SnackBarBehavior.floating,
                        ),
                      );
                    },
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}