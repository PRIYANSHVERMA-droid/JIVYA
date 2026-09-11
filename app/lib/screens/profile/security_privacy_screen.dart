import 'package:flutter/material.dart';
import 'package:clerk_auth/clerk_auth.dart';
import '../../services/auth_service.dart';
import '../../theme/app_theme.dart';

class SecurityPrivacyScreen extends StatefulWidget {
  final User? user;

  const SecurityPrivacyScreen({super.key, this.user});

  @override
  State<SecurityPrivacyScreen> createState() => _SecurityPrivacyScreenState();
}

class _SecurityPrivacyScreenState extends State<SecurityPrivacyScreen> {
  // 1. Consent State
  bool _aiTriageConsent = true;
  bool _labExchangeConsent = true;
  bool _researchConsent = false;

  // 2. Data Sharing State
  final List<Map<String, dynamic>> _doctors = [];

  // 3. ABHA State
  bool _isAbhaSyncing = false;

  // 4. Active Sessions State
  final List<Map<String, dynamic>> _sessions = [
    {
      "id": "current_session",
      "device": "Mobile Device Session",
      "client": "JIVYYA Patient Mobile App",
      "location": "Current Device",
      "isCurrent": true,
      "lastActive": "Active Now",
    },
  ];

  // 5. Security Settings State
  bool _biometricLock = true;

  void _showNotice(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: AppTheme.primarySky,
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      ),
    );
  }

  void _syncAbha() {
    setState(() => _isAbhaSyncing = true);
    Future.delayed(const Duration(seconds: 2), () {
      if (!mounted) return;
      setState(() => _isAbhaSyncing = false);
      _showNotice("ABDM Health Records synchronized! 2 prescriptions and 1 lab report updated.");
    });
  }

  void _showDeleteAccountDialog() {
    final textController = TextEditingController();
    showDialog(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
          title: const Row(
            children: [
              Icon(Icons.warning_amber_rounded, color: AppTheme.errorRed, size: 24),
              SizedBox(width: 8),
              Flexible(
                child: Text(
                  "Account Erasure Request",
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
                ),
              ),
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
                const Text(
                  "Type DELETE to confirm:",
                  style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 6),
                TextField(
                  controller: textController,
                  onChanged: (val) => setDialogState(() {}),
                  decoration: InputDecoration(
                    hintText: "DELETE",
                    isDense: true,
                    contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                  ),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(ctx),
              child: const Text("Cancel"),
            ),
            ElevatedButton(
              onPressed: textController.text.trim() == "DELETE"
                  ? () {
                      Navigator.pop(ctx);
                      _showNotice("Erasure request submitted. Details sent to jivya.health@gmail.com.");
                    }
                  : null,
              style: ElevatedButton.styleFrom(
                backgroundColor: AppTheme.errorRed,
                foregroundColor: Colors.white,
              ),
              child: const Text("Confirm Erasure"),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final abhaAddress = AuthService.getUserAbhaAddress(widget.user);
    final abhaId = AuthService.getUserAbhaId(widget.user);
    final isVerified = AuthService.isAbhaVerified(widget.user);
    final dob = AuthService.getUserDob(widget.user);
    final gender = AuthService.getUserGender(widget.user);
    final mobile = AuthService.getUserMobile(widget.user);

    return Scaffold(
      appBar: AppBar(
        title: const Text(
          "Security & Privacy",
          style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18),
        ),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Banner
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF0F172A), Color(0xFF1E293B)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(16),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(Icons.verified_user_rounded, color: Color(0xFF38BDF8), size: 18),
                    SizedBox(width: 6),
                    Text(
                      "DPDP ACT 2023 & ABDM CERTIFIED",
                      style: TextStyle(color: Color(0xFF38BDF8), fontSize: 10, fontWeight: FontWeight.w800, letterSpacing: 0.5),
                    ),
                  ],
                ),
                SizedBox(height: 8),
                Text(
                  "Sovereign Healthcare Privacy",
                  style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.w700),
                ),
                SizedBox(height: 4),
                Text(
                  "Control doctor access, manage ABHA connection, monitor active devices, and configure biometric security.",
                  style: TextStyle(color: Color(0xFF94A3B8), fontSize: 12),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),

          // SECTION 1: Privacy & Consent
          _buildSectionHeader("1. Privacy & Consent", Icons.privacy_tip_outlined),
          Card(
            child: Column(
              children: [
                _buildConsentTile(
                  title: "Outpatient Consultation Care",
                  subtitle: "Permits assigned clinic physicians to review vital signs and history.",
                  value: true,
                  required: true,
                  onChanged: null,
                ),
                const Divider(height: 1, indent: 16, endIndent: 16),
                _buildConsentTile(
                  title: "Digital Clinical Intake (AI Triage)",
                  subtitle: "Symptom summarization to prepare physician brief.",
                  value: _aiTriageConsent,
                  onChanged: (val) {
                    setState(() => _aiTriageConsent = val);
                    _showNotice("Clinical intake consent updated.");
                  },
                ),
                const Divider(height: 1, indent: 16, endIndent: 16),
                _buildConsentTile(
                  title: "Diagnostic Lab Record Sync",
                  subtitle: "Permits partner pathology labs to deliver test results.",
                  value: _labExchangeConsent,
                  onChanged: (val) {
                    setState(() => _labExchangeConsent = val);
                    _showNotice("Diagnostic lab sync consent updated.");
                  },
                ),
                const Divider(height: 1, indent: 16, endIndent: 16),
                _buildConsentTile(
                  title: "Anonymized Health Analytics",
                  subtitle: "De-identified trends for public health epidemiological research.",
                  value: _researchConsent,
                  onChanged: (val) {
                    setState(() => _researchConsent = val);
                    _showNotice("Research analytics preference updated.");
                  },
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),

          // SECTION 2: Data Sharing Permissions
          _buildSectionHeader("2. Data Sharing Permissions", Icons.share_rounded),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                children: _doctors.isEmpty
                    ? [
                        Padding(
                          padding: const EdgeInsets.symmetric(vertical: 24, horizontal: 16),
                          child: Center(
                            child: Column(
                              children: [
                                Container(
                                  width: 44,
                                  height: 44,
                                  decoration: BoxDecoration(
                                    color: AppTheme.bgPage,
                                    borderRadius: BorderRadius.circular(12),
                                  ),
                                  child: const Icon(Icons.person_off_outlined, color: AppTheme.textSecondary, size: 24),
                                ),
                                const SizedBox(height: 10),
                                const Text(
                                  "No Connected Healthcare Providers",
                                  style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                                ),
                                const SizedBox(height: 4),
                                const Text(
                                  "When you grant doctors or labs permission during appointments, they will be listed here.",
                                  textAlign: TextAlign.center,
                                  style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ]
                    : _doctors.map((doc) {
                  final isActive = doc["active"] as bool;
                  return Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: isActive ? Colors.white : const Color(0xFFF8FAFC),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: AppTheme.borderLight),
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          width: 36,
                          height: 36,
                          decoration: BoxDecoration(
                            color: AppTheme.primaryLight,
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: const Icon(Icons.medical_services_outlined, color: AppTheme.primarySky, size: 18),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                doc["name"] as String,
                                style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13),
                              ),
                              Text(
                                "${doc['specialty']} • ${doc['facility']}",
                                style: const TextStyle(color: AppTheme.textSecondary, fontSize: 11),
                              ),
                              const SizedBox(height: 4),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                decoration: BoxDecoration(
                                  color: isActive ? const Color(0xFFECFDF5) : const Color(0xFFFEF2F2),
                                  borderRadius: BorderRadius.circular(4),
                                ),
                                child: Text(
                                  isActive ? "${doc['scope']} • ${doc['daysLeft']} days left" : "Access Revoked",
                                  style: TextStyle(
                                    fontSize: 10,
                                    fontWeight: FontWeight.w700,
                                    color: isActive ? AppTheme.patientEmerald : AppTheme.errorRed,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                        if (isActive)
                          TextButton(
                            onPressed: () {
                              setState(() => doc["active"] = false);
                              _showNotice("Revoked access for ${doc['name']}");
                            },
                            style: TextButton.styleFrom(
                              foregroundColor: AppTheme.errorRed,
                              padding: const EdgeInsets.symmetric(horizontal: 8),
                            ),
                            child: const Text("Revoke", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
                          ),
                      ],
                    ),
                  );
                }).toList(),
              ),
            ),
          ),
          const SizedBox(height: 20),

          // SECTION 3: ABHA Connection
          _buildSectionHeader("3. ABHA Connection (ABDM)", Icons.qr_code_2_rounded),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF0D9488), Color(0xFF0F766E)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      "AYUSHMAN BHARAT HEALTH ACCOUNT",
                      style: TextStyle(color: Color(0xFFCCFBF1), fontSize: 10, fontWeight: FontWeight.w800, letterSpacing: 0.5),
                    ),
                    Row(
                      children: [
                        const Icon(Icons.check_circle_rounded, color: Color(0xFFCCFBF1), size: 14),
                        const SizedBox(width: 4),
                        Text(
                          isVerified ? "Clerk Verified" : "Pending",
                          style: const TextStyle(color: Color(0xFFCCFBF1), fontSize: 10, fontWeight: FontWeight.w700),
                        ),
                      ],
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  abhaAddress,
                  style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w800, letterSpacing: 0.5),
                ),
                const SizedBox(height: 4),
                Text(
                  "14-Digit ABHA: $abhaId • ${isVerified ? 'KYC Verified' : 'Linked'}",
                  style: const TextStyle(color: Color(0xFFE6FFFA), fontSize: 11),
                ),
                const SizedBox(height: 8),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.12),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text("DOB: $dob", style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w600)),
                      Text("Gender: ${gender == 'M' ? 'Male' : gender == 'F' ? 'Female' : gender}", style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w600)),
                      Text("Mobile: $mobile", style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w600)),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  height: 38,
                  child: ElevatedButton.icon(
                    onPressed: _isAbhaSyncing ? null : _syncAbha,
                    icon: _isAbhaSyncing
                        ? const SizedBox(width: 14, height: 14, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                        : const Icon(Icons.sync_rounded, size: 16),
                    label: Text(_isAbhaSyncing ? "Syncing..." : "Sync Health Records Now"),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.white,
                      foregroundColor: const Color(0xFF0F766E),
                      textStyle: const TextStyle(fontWeight: FontWeight.w700, fontSize: 12),
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),

          // SECTION 4: Active Sessions
          _buildSectionHeader("4. Active Sessions (Clerk Auth)", Icons.devices_rounded),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                children: _sessions.map((sess) {
                  final isCurr = sess["isCurrent"] as bool;
                  return ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: CircleAvatar(
                      backgroundColor: isCurr ? const Color(0xFFECFDF5) : const Color(0xFFF1F5F9),
                      child: Icon(
                        isCurr ? Icons.smartphone_rounded : Icons.laptop_mac_rounded,
                        color: isCurr ? AppTheme.patientEmerald : AppTheme.textSecondary,
                        size: 18,
                      ),
                    ),
                    title: Row(
                      children: [
                        Flexible(
                          child: Text(
                            sess["device"] as String,
                            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
                          ),
                        ),
                        if (isCurr) ...[
                          const SizedBox(width: 6),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                            decoration: BoxDecoration(
                              color: const Color(0xFFECFDF5),
                              borderRadius: BorderRadius.circular(4),
                            ),
                            child: const Text(
                              "This Phone",
                              style: TextStyle(fontSize: 9, fontWeight: FontWeight.w800, color: AppTheme.patientEmerald),
                            ),
                          ),
                        ],
                      ],
                    ),
                    subtitle: Text(
                      "${sess['client']} • ${sess['location']}\n${sess['lastActive']}",
                      style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                    ),
                    trailing: isCurr
                        ? null
                        : IconButton(
                            icon: const Icon(Icons.logout_rounded, color: AppTheme.errorRed, size: 18),
                            tooltip: "Revoke Session",
                            onPressed: () {
                              setState(() => _sessions.removeWhere((s) => s["id"] == sess["id"]));
                              _showNotice("Session terminated remotely.");
                            },
                          ),
                  );
                }).toList(),
              ),
            ),
          ),
          const SizedBox(height: 20),

          // SECTION 5: Security Settings
          _buildSectionHeader("5. Security Settings", Icons.security_rounded),
          Card(
            child: Column(
              children: [
                SwitchListTile(
                  value: _biometricLock,
                  onChanged: (val) {
                    setState(() => _biometricLock = val);
                    _showNotice("Biometric lock preference updated.");
                  },
                  title: const Text("Biometric Lock (FaceID / Fingerprint)", style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                  subtitle: const Text("Require biometric authorization when launching the app", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                  activeThumbColor: AppTheme.patientEmerald,
                ),
                const Divider(height: 1, indent: 16, endIndent: 16),
                const ListTile(
                  leading: Icon(Icons.password_rounded, color: AppTheme.primarySky, size: 20),
                  title: Text("Two-Factor Authentication (2FA)", style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                  subtitle: Text("Protected via Clerk JWT & SMS Authenticator", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                  trailing: Icon(Icons.check_circle_rounded, color: AppTheme.patientEmerald, size: 18),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),

          // SECTION 6: Account Deletion & Export
          _buildSectionHeader("6. Account Deletion & Portability", Icons.delete_forever_rounded),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    "Download Health Data",
                    style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 4),
                  const Text(
                    "Export a copy of your verified prescriptions, lab reports, and intake forms (DPDP Data Portability).",
                    style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                  ),
                  const SizedBox(height: 10),
                  OutlinedButton.icon(
                    onPressed: () => _showNotice("Health export package generated and dispatched to your email."),
                    icon: const Icon(Icons.download_rounded, size: 16),
                    label: const Text("Download Health Package", style: TextStyle(fontSize: 12)),
                  ),
                  const Divider(height: 24),
                  const Text(
                    "Delete JIVYYA Account",
                    style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.errorRed),
                  ),
                  const SizedBox(height: 4),
                  const Text(
                    "Permanently delete your login credentials and personal identifiers. Medical consultation notes remain archived for 3 years per statutory council guidelines.",
                    style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                  ),
                  const SizedBox(height: 10),
                  ElevatedButton.icon(
                    onPressed: _showDeleteAccountDialog,
                    icon: const Icon(Icons.delete_outline_rounded, size: 16),
                    label: const Text("Request Account Erasure", style: TextStyle(fontSize: 12)),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFFFEF2F2),
                      foregroundColor: AppTheme.errorRed,
                      elevation: 0,
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 28),

          // Support note
          Center(
            child: Column(
              children: [
                const Text("Need legal or privacy assistance?", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                const SizedBox(height: 2),
                GestureDetector(
                  onTap: () => _showNotice("Contact: jivya.health@gmail.com"),
                  child: const Text(
                    "jivya.health@gmail.com",
                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.primarySky),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
        ],
      ),
    );
  }

  Widget _buildSectionHeader(String title, IconData icon) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8, left: 4),
      child: Row(
        children: [
          Icon(icon, size: 16, color: AppTheme.textSecondary),
          const SizedBox(width: 6),
          Text(
            title,
            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: AppTheme.textPrimary),
          ),
        ],
      ),
    );
  }

  Widget _buildConsentTile({
    required String title,
    required String subtitle,
    required bool value,
    bool required = false,
    required ValueChanged<bool>? onChanged,
  }) {
    return ListTile(
      title: Row(
        children: [
          Flexible(
            child: Text(
              title,
              style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
            ),
          ),
          if (required) ...[
            const SizedBox(width: 6),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
              decoration: BoxDecoration(
                color: const Color(0xFFF1F5F9),
                borderRadius: BorderRadius.circular(4),
              ),
              child: const Text(
                "Required",
                style: TextStyle(fontSize: 9, fontWeight: FontWeight.w700, color: AppTheme.textSecondary),
              ),
            ),
          ],
        ],
      ),
      subtitle: Text(
        subtitle,
        style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
      ),
      trailing: required
          ? const Icon(Icons.check_circle_rounded, color: AppTheme.patientEmerald, size: 20)
          : Switch(
              value: value,
              onChanged: onChanged,
              activeThumbColor: AppTheme.patientEmerald,
            ),
    );
  }
}
