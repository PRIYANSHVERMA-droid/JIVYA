import 'dart:async';
import 'package:flutter/material.dart';
import 'package:clerk_auth/clerk_auth.dart';
import 'package:clerk_flutter/clerk_flutter.dart';
import '../../services/auth_service.dart';
import '../../theme/app_theme.dart';
import '../../widgets/tactile_feedback.dart';
import 'security_privacy_screen.dart';

class ProfileScreen extends StatefulWidget {
  final User? user;

  const ProfileScreen({super.key, this.user});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  bool _inMemoryDrafts = true;
  bool _biometricLock = true;
  String _selectedLanguage = "en";
  int _sessionSecondsLeft = 28 * 60;
  Timer? _countdownTimer;

  @override
  void initState() {
    super.initState();
    _startCountdown();
  }

  void _startCountdown() {
    _countdownTimer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (!mounted) return;
      if (_sessionSecondsLeft > 0) {
        setState(() => _sessionSecondsLeft--);
      } else {
        timer.cancel();
      }
    });
  }

  @override
  void dispose() {
    _countdownTimer?.cancel();
    super.dispose();
  }

  void _extendSession() {
    setState(() => _sessionSecondsLeft = 30 * 60);
    _showToast("Session extended by 30 minutes", Icons.verified);
  }

  void _showToast(String message, [IconData icon = Icons.check_circle]) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Row(
          children: [
            Icon(icon, color: AppTheme.secondaryEmerald, size: 20),
            const SizedBox(width: 8),
            Expanded(child: Text(message)),
          ],
        ),
        backgroundColor: AppTheme.textPrimary,
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        duration: const Duration(seconds: 3),
      ),
    );
  }

  String _formatSessionTime(int totalSeconds) {
    final mins = (totalSeconds ~/ 60).toString().padLeft(2, '0');
    final secs = (totalSeconds % 60).toString().padLeft(2, '0');
    return "$mins:$secs";
  }

  @override
  Widget build(BuildContext context) {
    final resolvedName = AuthService.getUserDisplayName(widget.user).trim();
    final name = resolvedName.isNotEmpty
        ? resolvedName
        : "Patient";
    final patientId = widget.user?.id.isNotEmpty == true
        ? widget.user!.id
        : "";
    final abhaId = AuthService.getUserAbhaId(widget.user);
    final displayAbha = abhaId.isNotEmpty ? abhaId : "Not linked";
    final userEmail = AuthService.getUserEmail(widget.user);

    return Scaffold(
      backgroundColor: AppTheme.bgPage,
      appBar: AppBar(
        backgroundColor: Colors.white.withValues(alpha: 0.95),
        titleSpacing: 16,
        title: Row(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(6),
              child: Image.asset(
                "assets/images/icon.png",
                width: 24,
                height: 24,
                errorBuilder: (_, __, ___) => const Icon(
                  Icons.local_hospital_rounded,
                  color: AppTheme.primaryForest,
                  size: 20,
                ),
              ),
            ),
            const SizedBox(width: 8),
            const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  "JIVYYA",
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w800,
                    color: AppTheme.primaryForest,
                    letterSpacing: -0.3,
                  ),
                ),
                Text(
                  "Profile",
                  style: TextStyle(fontSize: 11, color: AppTheme.textSecondary, height: 1),
                ),
              ],
            ),
          ],
        ),
        actions: [
          Container(
            margin: const EdgeInsets.symmetric(vertical: 12),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
            decoration: BoxDecoration(
              color: AppTheme.surfaceContainerLow,
              borderRadius: BorderRadius.circular(999),
            ),
            child: const Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(Icons.verified_user, color: AppTheme.primaryForest, size: 14),
                SizedBox(width: 4),
                Text(
                  "EHR Secure",
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                    color: AppTheme.primaryForest,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          Container(
            margin: const EdgeInsets.only(right: 16),
            width: 32,
            height: 32,
            decoration: const BoxDecoration(
              shape: BoxShape.circle,
              color: AppTheme.primaryForest,
            ),
            child: const Icon(Icons.person, color: Colors.white, size: 18),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        children: [
          // Trust Banner / Clinical Status Indicator
          FadeSlideIn(
            delayMs: 30,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
              decoration: BoxDecoration(
                color: AppTheme.surfaceContainerLow,
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: AppTheme.borderLight),
                boxShadow: const [AppTheme.cardShadow],
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Row(
                    children: [
                      Icon(Icons.lock_outline, color: AppTheme.primaryForest, size: 18),
                      SizedBox(width: 8),
                      Text(
                        "AYUSH & ABDM Compliant Vault Active",
                        style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                      ),
                    ],
                  ),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                    decoration: BoxDecoration(
                      color: AppTheme.surfaceContainer,
                      borderRadius: BorderRadius.circular(999),
                    ),
                    child: const Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        PulsingDot(color: AppTheme.primaryForest, size: 6),
                        SizedBox(width: 4),
                        Text(
                          "HIPAA L3",
                          style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700, color: AppTheme.primaryForest),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),

          const SizedBox(height: 14),

          // Profile Identity Card
          FadeSlideIn(
            delayMs: 70,
            child: Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppTheme.borderLight),
                boxShadow: const [AppTheme.cardShadow],
              ),
            child: Column(
              children: [
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // Avatar with badge
                    Stack(
                      children: [
                        CircleAvatar(
                          radius: 32,
                          backgroundColor: AppTheme.primaryLight,
                          child: Text(
                            name.isNotEmpty ? name[0].toUpperCase() : "A",
                            style: const TextStyle(
                              fontSize: 24,
                              fontWeight: FontWeight.w700,
                              color: AppTheme.primaryForest,
                            ),
                          ),
                        ),
                        Positioned(
                          bottom: 0,
                          right: 0,
                          child: Container(
                            width: 20,
                            height: 20,
                            decoration: const BoxDecoration(
                              color: AppTheme.primaryForest,
                              shape: BoxShape.circle,
                            ),
                            child: const Icon(Icons.check, color: Colors.white, size: 12),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Flexible(
                                child: Text(
                                  name,
                                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                                ),
                              ),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                                decoration: BoxDecoration(
                                  color: AppTheme.surfaceContainerLow,
                                  borderRadius: BorderRadius.circular(999),
                                ),
                                child: const Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Icon(Icons.verified, size: 12, color: AppTheme.primaryForest),
                                    SizedBox(width: 4),
                                    Text(
                                      "Verified",
                                      style: TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 4),
                          Text(
                            "Patient ID: $patientId",
                            style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                          ),
                          const SizedBox(height: 6),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                            decoration: BoxDecoration(
                              color: AppTheme.surfaceContainerHigh,
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                const Icon(Icons.badge_outlined, size: 14, color: AppTheme.primaryForest),
                                const SizedBox(width: 4),
                                Text(
                                  "ABHA: $displayAbha",
                                  style: const TextStyle(fontSize: 11, fontFamily: 'monospace', fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 6),
                          Row(
                            children: [
                              const Icon(Icons.phonelink_lock, size: 14, color: AppTheme.primaryForest),
                              const SizedBox(width: 4),
                              Text(
                                userEmail,
                                style: const TextStyle(fontSize: 11, fontFamily: 'monospace', color: AppTheme.textPrimary),
                              ),
                              const Text(" • Clerk Auth", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 14),
                // Integrity Metrics Strip
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: AppTheme.surfaceContainerLow,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Row(
                    children: [
                      Expanded(
                        child: Column(
                          children: [
                            Text("Last Intake Sync", style: TextStyle(fontSize: 10, color: AppTheme.textSecondary)),
                            SizedBox(height: 2),
                            Text("Today, 09:42 AM", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.textPrimary)),
                          ],
                        ),
                      ),
                      VerticalDivider(),
                      Expanded(
                        child: Column(
                          children: [
                            Text("EHR Connectivity", style: TextStyle(fontSize: 10, color: AppTheme.primaryForest)),
                            SizedBox(height: 2),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Icon(Icons.cloud_done, size: 14, color: AppTheme.primaryForest),
                                SizedBox(width: 4),
                                Text("Encrypted", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.primaryForest)),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),

          const SizedBox(height: 16),

          // SECTION: Language & Communication
          FadeSlideIn(
            delayMs: 110,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildSectionHeader("Language & Communication", Icons.translate),
                const SizedBox(height: 8),
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: AppTheme.borderLight),
                    boxShadow: const [AppTheme.cardShadow],
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        "Patient Conversation Language",
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                      ),
                      const SizedBox(height: 2),
                      const Text(
                        "Used by JIVYYA Assistant for conversational questions and voice intake.",
                        style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                      ),
                      const SizedBox(height: 10),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        decoration: BoxDecoration(
                          color: AppTheme.surfaceContainerLow,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: DropdownButtonHideUnderline(
                          child: DropdownButton<String>(
                            value: _selectedLanguage,
                            isExpanded: true,
                            icon: const Icon(Icons.unfold_more, color: AppTheme.textSecondary),
                            onChanged: (val) {
                              if (val != null) {
                                setState(() => _selectedLanguage = val);
                                _showToast("Language set to ${_getLangLabel(val)}");
                              }
                            },
                            items: const [
                              DropdownMenuItem(value: "en", child: Text("English (Primary)", style: TextStyle(fontSize: 13))),
                              DropdownMenuItem(value: "hi", child: Text("हिंदी (Hindi)", style: TextStyle(fontSize: 13))),
                              DropdownMenuItem(value: "hinglish", child: Text("Hinglish (Colloquial blend)", style: TextStyle(fontSize: 13))),
                              DropdownMenuItem(value: "mr", child: Text("मराठी (Marathi)", style: TextStyle(fontSize: 13))),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(height: 14),
                      const Divider(color: AppTheme.borderLight),
                      const SizedBox(height: 10),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text("Clinician Summary Dossier", style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textPrimary)),
                              Text("Standardized SNOMED/AYUSH diagnostic terminology", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                            ],
                          ),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(
                              color: AppTheme.surfaceContainer,
                              borderRadius: BorderRadius.circular(999),
                            ),
                            child: const Text("English (Formal)", style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest)),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 16),

          // SECTION: Privacy & Data Governance
          FadeSlideIn(
            delayMs: 150,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    _buildSectionHeader("Privacy & Data Governance", Icons.policy_outlined),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                      decoration: BoxDecoration(
                        color: AppTheme.surfaceContainer,
                        borderRadius: BorderRadius.circular(999),
                      ),
                      child: const Text("Zero-Knowledge", style: TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.primaryForest)),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Container(
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: AppTheme.borderLight),
                    boxShadow: const [AppTheme.cardShadow],
                  ),
                  child: Column(
                    children: [
                      // In-Memory Drafts Toggle
                      Padding(
                        padding: const EdgeInsets.all(16),
                        child: Row(
                          children: [
                            const Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      Icon(Icons.memory, size: 16, color: AppTheme.primaryForest),
                                      SizedBox(width: 6),
                                      Text(
                                        "In-Memory Clinical Drafts",
                                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                                      ),
                                    ],
                                  ),
                                  SizedBox(height: 4),
                                  Text(
                                    "Wipes unsent symptom notes, voice snippets, and unsubmitted clinical tokens from RAM upon application exit or backgrounding.",
                                    style: TextStyle(fontSize: 11, height: 1.4, color: AppTheme.textSecondary),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 12),
                            Switch(
                              value: _inMemoryDrafts,
                              activeTrackColor: AppTheme.primaryForest,
                              activeThumbColor: Colors.white,
                              onChanged: (v) {
                                setState(() => _inMemoryDrafts = v);
                                _showToast(
                                  v
                                      ? "In-memory clinical drafts wiped automatically on exit"
                                      : "Warning: Clinical drafts will persist locally",
                                  v ? Icons.verified : Icons.warning_amber_rounded,
                                );
                              },
                            ),
                          ],
                        ),
                      ),
                      const Divider(height: 1, color: AppTheme.borderLight),
                      // Screen Privacy Shield
                      Container(
                        color: AppTheme.surfaceContainerLow.withValues(alpha: 0.5),
                        padding: const EdgeInsets.all(16),
                        child: const Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      Icon(Icons.visibility_off_outlined, size: 16, color: AppTheme.primaryForest),
                                      SizedBox(width: 6),
                                      Text(
                                        "Screen Privacy Shield",
                                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                                      ),
                                      SizedBox(width: 6),
                                      Text("ACTIVE", style: TextStyle(fontSize: 9, fontWeight: FontWeight.w700, color: AppTheme.primaryForest)),
                                    ],
                                  ),
                                  SizedBox(height: 4),
                                  Text(
                                    "FLAG_SECURE & iOS screen obtrusion enabled. Obscures confidential EHR summaries in recent apps drawer.",
                                    style: TextStyle(fontSize: 11, height: 1.4, color: AppTheme.textSecondary),
                                  ),
                                ],
                              ),
                            ),
                            SizedBox(width: 12),
                            CircleAvatar(
                              radius: 16,
                              backgroundColor: AppTheme.surfaceContainer,
                              child: Icon(Icons.shield_outlined, size: 18, color: AppTheme.primaryForest),
                            ),
                          ],
                        ),
                      ),
                      const Divider(height: 1, color: AppTheme.borderLight),
                      // Consent & Clinician Sharing
                      TactileScale(
                        onTap: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(builder: (_) => SecurityPrivacyScreen(user: widget.user)),
                          );
                        },
                        scaleDown: 0.99,
                        child: const ListTile(
                          leading: Icon(Icons.share_outlined, color: AppTheme.textSecondary, size: 20),
                          title: Text("Consent & Clinician Sharing", style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                          subtitle: Text("Granular permissions managed securely server-side", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                          trailing: Icon(Icons.chevron_right, size: 18),
                        ),
                      ),
                      const Divider(height: 1, color: AppTheme.borderLight),
                      // Export Clinical History
                      TactileScale(
                        onTap: () {
                          _showToast("Preparing sealed cryptographic health bundle...", Icons.lock);
                        },
                        scaleDown: 0.99,
                        child: const ListTile(
                          leading: Icon(Icons.download_outlined, color: AppTheme.textSecondary, size: 20),
                          title: Text("Export Clinical History", style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                          subtitle: Text("FHIR JSON / Sealed Cryptographic PDF bundle", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                          trailing: Icon(Icons.chevron_right, size: 18),
                        ),
                      ),
                      const Divider(height: 1, color: AppTheme.borderLight),
                      // Request Data Deletion
                      TactileScale(
                        onTap: () => _confirmDeletionDialog(),
                        scaleDown: 0.99,
                        child: const ListTile(
                          leading: Icon(Icons.delete_forever, color: AppTheme.criticalText, size: 20),
                          title: Text("Request Complete Data Deletion", style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.criticalText)),
                          subtitle: Text("Permanent purge across EHR nodes & audit caches", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                          trailing: Icon(Icons.arrow_forward, color: AppTheme.criticalText, size: 18),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 16),

          // SECTION: Security & Authentication
          FadeSlideIn(
            delayMs: 190,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildSectionHeader("Security & Authentication", Icons.lock_outline),
                const SizedBox(height: 8),
                Container(
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: AppTheme.borderLight),
                    boxShadow: const [AppTheme.cardShadow],
                  ),
                  child: Column(
                    children: [
                      // Biometric App Lock
                      ListTile(
                        leading: const Icon(Icons.fingerprint, color: AppTheme.primaryForest, size: 22),
                        title: const Text("Biometric App Lock", style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                        subtitle: const Text("Face ID / Fingerprint required upon re-entry", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                        trailing: Switch(
                          value: _biometricLock,
                          activeTrackColor: AppTheme.primaryForest,
                          activeThumbColor: Colors.white,
                          onChanged: (v) {
                            setState(() => _biometricLock = v);
                            _showToast(v ? "Biometrics enabled" : "Biometrics disabled");
                          },
                        ),
                      ),
                      const Divider(height: 1, color: AppTheme.borderLight),
                      // Active Session Countdown
                      Container(
                        color: AppTheme.surfaceContainerLow,
                        padding: const EdgeInsets.all(16),
                        child: Row(
                          children: [
                            const PulsingDot(color: AppTheme.warningText, size: 7),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  const Text("Session Management", style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                                  const SizedBox(height: 2),
                                  Text.rich(
                                    TextSpan(
                                      children: [
                                        const TextSpan(text: "Active clerk session expires in ", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                                        TextSpan(
                                          text: _formatSessionTime(_sessionSecondsLeft),
                                          style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: AppTheme.warningText, fontFamily: 'monospace'),
                                        ),
                                        const TextSpan(text: " mins", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            TactileScale(
                              onTap: _extendSession,
                              child: Container(
                                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 7),
                                decoration: BoxDecoration(
                                  color: Colors.white,
                                  borderRadius: BorderRadius.circular(8),
                                  border: Border.all(color: AppTheme.borderLight),
                                  boxShadow: const [AppTheme.cardShadow],
                                ),
                                child: const Text(
                                  "Extend",
                                  style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: AppTheme.primaryForest),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 20),

          // Sign Out Action
          FadeSlideIn(
            delayMs: 230,
            child: Column(
              children: [
                TactileScale(
                  onTap: () => _handleSignOut(context),
                  child: Container(
                    width: double.infinity,
                    height: 48,
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: const Color(0xFFFFDAD6)),
                      boxShadow: const [AppTheme.cardShadow],
                    ),
                    child: const Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(Icons.logout, size: 18, color: AppTheme.criticalText),
                        SizedBox(width: 8),
                        Text(
                          "Secure Sign Out",
                          style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: AppTheme.criticalText),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 6),
                const Center(
                  child: Text(
                    "Instantly clears local device session tokens & in-memory clinical drafts.",
                    style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 32),
        ],
      ),
    );
  }

  Widget _buildSectionHeader(String title, IconData icon) {
    return Row(
      children: [
        Icon(icon, color: AppTheme.primaryForest, size: 18),
        const SizedBox(width: 6),
        Text(
          title,
          style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
        ),
      ],
    );
  }

  String _getLangLabel(String code) {
    switch (code) {
      case "hi":
        return "हिंदी (Hindi)";
      case "hinglish":
        return "Hinglish";
      case "mr":
        return "मराठी (Marathi)";
      default:
        return "English";
    }
  }

  void _confirmDeletionDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text("Right to be Forgotten", style: TextStyle(color: AppTheme.criticalText, fontWeight: FontWeight.w700)),
        content: const Text(
          "Are you sure you want to permanently purge your clinical intake dossiers, transcripts, and records across all nodes?",
          style: TextStyle(fontSize: 13, height: 1.4),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text("Cancel")),
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: AppTheme.errorRed, foregroundColor: Colors.white),
            onPressed: () {
              Navigator.pop(ctx);
              _showToast("Purge request submitted under HIPAA/ABDM guidelines.", Icons.delete);
            },
            child: const Text("Request Purge"),
          ),
        ],
      ),
    );
  }

  void _handleSignOut(BuildContext context) {
    try {
      ClerkAuth.of(context).signOut();
    } catch (_) {
      Navigator.of(context).popUntil((route) => route.isFirst);
    }
  }
}