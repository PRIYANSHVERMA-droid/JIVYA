import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:clerk_auth/clerk_auth.dart';
import 'package:provider/provider.dart';
import '../../services/auth_service.dart';
import '../../services/document_service.dart';
import '../../services/intake_service.dart';
import '../../services/assistant_service.dart';
import '../../theme/app_theme.dart';
import '../consultations/consultations_screen.dart';
import '../records/medical_history_screen.dart';
import '../profile/profile_screen.dart';
import '../documents/upload_screen.dart';
import '../assistant/assistant_screen.dart';
import '../intake/intake_details_screen.dart';
import '../../widgets/token_qr_dialog.dart';
import '../../widgets/tactile_feedback.dart';
import '../../mock/mock_patient_data.dart';
import '../../models/patient_domain.dart';

class HomeScreen extends StatefulWidget {
  final User? user;

  const HomeScreen({super.key, this.user});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> with SingleTickerProviderStateMixin {
  int _selectedIndex = 0;
  late DocumentService _documentService;
  late IntakeService _intakeService;
  late AssistantService _assistantService;
  late AnimationController _waveController;

  @override
  void initState() {
    super.initState();
    _documentService = context.read<DocumentService>();
    _intakeService = context.read<IntakeService>();
    _assistantService = context.read<AssistantService>();

    _waveController = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 4),
    )..repeat();
  }

  @override
  void dispose() {
    _waveController.dispose();
    super.dispose();
  }

  void _navigateToTab(int index) {
    setState(() => _selectedIndex = index);
  }

  void _openAssistant() {
    final patientId = widget.user?.id ?? '';
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => AssistantScreen(patientId: patientId)),
    );
  }

  void _openUploadReports() {
    final patientId = widget.user?.id ?? '';
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => DocumentListScreen(patientId: patientId)),
    );
  }

  @override
  Widget build(BuildContext context) {
    final patientId = widget.user?.id ?? '';
    final screens = [
      _buildHomeView(),
      ConsultationsScreen(patientId: patientId),
      MedicalHistoryScreen(patientId: patientId),
      ProfileScreen(user: widget.user),
    ];

    return MultiProvider(
      providers: [
        ChangeNotifierProvider.value(value: _documentService),
        ChangeNotifierProvider.value(value: _intakeService),
        ChangeNotifierProvider.value(value: _assistantService),
      ],
      child: Scaffold(
        body: AnimatedSwitcher(
          duration: const Duration(milliseconds: 260),
          switchInCurve: Curves.easeOutCubic,
          switchOutCurve: Curves.easeInCubic,
          transitionBuilder: (child, animation) {
            return FadeTransition(
              opacity: animation,
              child: SlideTransition(
                position: Tween<Offset>(
                  begin: const Offset(0, 0.02),
                  end: Offset.zero,
                ).animate(animation),
                child: child,
              ),
            );
          },
          child: KeyedSubtree(
            key: ValueKey<int>(_selectedIndex),
            child: screens[_selectedIndex],
          ),
        ),
        bottomNavigationBar: _buildBottomNav(),
      ),
    );
  }

  Widget _buildBottomNav() {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.96),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF17231E).withValues(alpha: 0.05),
            blurRadius: 16,
            offset: const Offset(0, -3),
          ),
        ],
      ),
      child: SafeArea(
        child: SizedBox(
          height: 64,
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              _buildNavItem(0, Icons.home_outlined, Icons.home, "Home"),
              _buildNavItem(1, Icons.forum_outlined, Icons.forum, "Consultations"),
              _buildNavItem(2, Icons.note_alt_outlined, Icons.note_alt, "History"),
              _buildNavItem(3, Icons.account_circle_outlined, Icons.account_circle, "Profile"),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildNavItem(int index, IconData outlineIcon, IconData filledIcon, String label) {
    final isSelected = _selectedIndex == index;
    return TactileScale(
      onTap: () => setState(() => _selectedIndex = index),
      scaleDown: 0.92,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(12),
          color: isSelected ? AppTheme.surfaceContainerLow : Colors.transparent,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            AnimatedScale(
              scale: isSelected ? 1.08 : 1.0,
              duration: const Duration(milliseconds: 180),
              curve: Curves.easeOutBack,
              child: Icon(
                isSelected ? filledIcon : outlineIcon,
                color: isSelected ? AppTheme.primaryForest : AppTheme.textSecondary,
                size: 22,
              ),
            ),
            const SizedBox(height: 2),
            Text(
              label,
              style: TextStyle(
                fontSize: 11,
                fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                color: isSelected ? AppTheme.primaryForest : AppTheme.textSecondary,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildHomeView() {
    final resolvedName = AuthService.getUserDisplayName(widget.user).trim();
    final displayName = resolvedName.isNotEmpty ? resolvedName : "Patient";
    final matchingApts = MockPatientData.appointments.where(
      (a) => a.status == 'In Progress' || a.status == 'Scheduled',
    );
    final activeAppointment = matchingApts.isNotEmpty ? matchingApts.first : null;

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
                  "Home",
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
          TactileScale(
            onTap: () => _navigateToTab(3),
            scaleDown: 0.9,
            child: Container(
              margin: const EdgeInsets.only(right: 16),
              width: 32,
              height: 32,
              decoration: const BoxDecoration(
                shape: BoxShape.circle,
                color: AppTheme.primaryForest,
              ),
              child: const Icon(Icons.person, color: Colors.white, size: 18),
            ),
          ),
        ],
      ),
      body: RefreshIndicator(
        onRefresh: () async => setState(() {}),
        color: AppTheme.primaryForest,
        child: ListView(
          padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
          children: [
            // Personalized Greeting & HIPAA Privacy Badge
            FadeSlideIn(
              delayMs: 0,
              child: _buildGreetingSection(displayName),
            ),

            const SizedBox(height: 16),

            // Hero Intake Card with animated botanical gradient waveform
            FadeSlideIn(
              delayMs: 60,
              child: _buildHeroCard(),
            ),

            const SizedBox(height: 16),

            // Live Queue Banner if active appointment
            if (activeAppointment != null) ...[
              FadeSlideIn(
                delayMs: 120,
                child: _buildLiveQueueCard(activeAppointment),
              ),
              const SizedBox(height: 16),
            ],

            // 2x2 Quick Actions Grid
            FadeSlideIn(
              delayMs: 150,
              child: _buildQuickActionsGrid(),
            ),

            const SizedBox(height: 20),

            // Recent Consultations Section
            FadeSlideIn(
              delayMs: 200,
              child: _buildRecentConsultationsSection(),
            ),

            const SizedBox(height: 16),

            // Urgent Safety Callout
            FadeSlideIn(
              delayMs: 250,
              child: _buildSafetyCallout(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildGreetingSection(String name) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  "PATIENT PORTAL",
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.w700,
                    color: AppTheme.textSecondary,
                    letterSpacing: 0.8,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  "Good morning, $name",
                  style: const TextStyle(
                    fontSize: 22,
                    fontWeight: FontWeight.w700,
                    color: AppTheme.textPrimary,
                    letterSpacing: -0.3,
                  ),
                ),
              ],
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: AppTheme.surfaceContainerLow,
                borderRadius: BorderRadius.circular(999),
                border: Border.all(color: AppTheme.borderLight),
              ),
              child: const Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(Icons.shield, size: 14, color: AppTheme.primaryForest),
                  SizedBox(width: 4),
                  Text(
                    "In-Memory Active",
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.primaryForest,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 4),
        const Text(
          "Your holistic health baseline is synchronized with your care team.",
          style: TextStyle(fontSize: 13, color: AppTheme.textSecondary),
        ),
      ],
    );
  }

  Widget _buildHeroCard() {
    return Container(
      decoration: BoxDecoration(
        gradient: AppTheme.heroGradient,
        borderRadius: BorderRadius.circular(24),
        boxShadow: const [AppTheme.elevationShadow],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(24),
        child: Stack(
          children: [
            // Smoothly animated waveform graphic accent
            Positioned(
              right: -10,
              bottom: -15,
              width: 170,
              height: 150,
              child: AnimatedBuilder(
                animation: _waveController,
                builder: (context, _) => CustomPaint(
                  painter: _AnimatedWaveformPainter(_waveController.value),
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.18),
                      borderRadius: BorderRadius.circular(999),
                    ),
                    child: const Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(Icons.auto_awesome, size: 13, color: AppTheme.tertiaryFixed),
                        SizedBox(width: 5),
                        Text(
                          "AYUSH Conversational Care",
                          style: TextStyle(
                            fontSize: 11,
                            fontWeight: FontWeight.w600,
                            color: Colors.white,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  const Text(
                    "How are you feeling today?",
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                      color: Colors.white,
                      letterSpacing: -0.2,
                    ),
                  ),
                  const SizedBox(height: 4),
                  SizedBox(
                    width: 250,
                    child: Text(
                      "Begin a gentle, guided clinical conversation to record symptoms for your doctor.",
                      style: TextStyle(
                        fontSize: 13,
                        height: 1.4,
                        color: Colors.white.withValues(alpha: 0.88),
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  TactileScale(
                    onTap: _openAssistant,
                    scaleDown: 0.96,
                    child: Container(
                      width: double.infinity,
                      height: 48,
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(14),
                        boxShadow: [
                          BoxShadow(
                            color: Colors.black.withValues(alpha: 0.08),
                            blurRadius: 8,
                            offset: const Offset(0, 2),
                          ),
                        ],
                      ),
                      child: const Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Row(
                            children: [
                              Icon(Icons.forum, size: 18, color: AppTheme.primaryForest),
                              SizedBox(width: 8),
                              Text(
                                "Start Consultation",
                                style: TextStyle(
                                  fontSize: 14,
                                  fontWeight: FontWeight.w700,
                                  color: AppTheme.primaryForest,
                                ),
                              ),
                            ],
                          ),
                          Icon(Icons.arrow_forward, size: 18, color: AppTheme.primaryForest),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildLiveQueueCard(AppointmentModel apt) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppTheme.borderLight),
        boxShadow: const [AppTheme.cardShadow],
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: AppTheme.surfaceContainerLow,
              borderRadius: BorderRadius.circular(12),
            ),
            child: const Icon(Icons.qr_code_2, color: AppTheme.primaryForest, size: 28),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(
                      "Token #${apt.tokenNumber}",
                      style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.primaryForest),
                    ),
                    const SizedBox(width: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
                      decoration: BoxDecoration(
                        color: AppTheme.secondaryContainer,
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: Text(
                        apt.roomNumber,
                        style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                      ),
                    ),
                  ],
                ),
                Text(
                  "${apt.doctorName} • ${apt.time}",
                  style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                ),
              ],
            ),
          ),
          TactileScale(
            onTap: () {
              showDialog(
                context: context,
                builder: (_) => TokenQRDialog(
                  tokenNumber: apt.tokenNumber,
                  doctorName: apt.doctorName,
                  roomNumber: apt.roomNumber,
                  date: apt.date,
                  time: apt.time,
                  department: apt.department,
                ),
              );
            },
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: AppTheme.surfaceContainerLow,
                borderRadius: BorderRadius.circular(8),
              ),
              child: const Text("View Pass", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.primaryForest)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildQuickActionsGrid() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              "Quick Actions",
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: AppTheme.textPrimary,
                letterSpacing: -0.2,
              ),
            ),
            Text(
              "Care Hub",
              style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
            ),
          ],
        ),
        const SizedBox(height: 10),
        GridView.count(
          crossAxisCount: 2,
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          mainAxisSpacing: 10,
          crossAxisSpacing: 10,
          childAspectRatio: 1.35,
          children: [
            // Action 1: Start Intake
            _buildActionCard(
              icon: Icons.chat_bubble_outline,
              badgeText: "Intake",
              title: "Start Intake",
              subtitle: "Symptom intake assistant",
              onTap: _openAssistant,
            ),
            // Action 2: Medical History
            _buildActionCard(
              icon: Icons.history_edu,
              badgeText: "Updated 2d",
              title: "Medical History",
              subtitle: "Chronology & Doshas",
              onTap: () => _navigateToTab(2),
            ),
            // Action 3: Upload Reports
            _buildActionCard(
              icon: Icons.document_scanner_outlined,
              badgeText: "PDF, Images",
              title: "Upload Reports",
              subtitle: "Lab scans & vitals",
              onTap: _openUploadReports,
            ),
            // Action 4: Past Records
            _buildActionCard(
              icon: Icons.assignment_turned_in_outlined,
              badgeText: "3 verified",
              title: "Past Records",
              subtitle: "Verified doctor notes",
              onTap: () => _navigateToTab(1),
            ),
          ],
        ),
      ],
    );
  }

  Widget _buildActionCard({
    required IconData icon,
    required String badgeText,
    required String title,
    required String subtitle,
    required VoidCallback onTap,
  }) {
    return TactileScale(
      onTap: onTap,
      scaleDown: 0.95,
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppTheme.borderLight),
          boxShadow: const [AppTheme.cardShadow],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Container(
                  width: 38,
                  height: 38,
                  decoration: BoxDecoration(
                    color: AppTheme.surfaceContainerLow,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Icon(icon, color: AppTheme.primaryForest, size: 20),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                  decoration: BoxDecoration(
                    color: AppTheme.surfaceContainer,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(
                    badgeText,
                    style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                  ),
                ),
              ],
            ),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                ),
                Text(
                  subtitle,
                  style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildRecentConsultationsSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Row(
              children: [
                Text(
                  "Recent Consultations",
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                    color: AppTheme.textPrimary,
                    letterSpacing: -0.2,
                  ),
                ),
                SizedBox(width: 8),
                PulsingDot(color: AppTheme.secondaryEmerald, size: 6),
              ],
            ),
            TextButton(
              onPressed: () => _navigateToTab(1),
              child: const Row(
                children: [
                  Text(
                    "View all",
                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.primaryForest),
                  ),
                  Icon(Icons.chevron_right, size: 16, color: AppTheme.primaryForest),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),

        // Item 1: Ayurvedic Intake: Chronic Acidity & Bloating
        TactileScale(
          onTap: () {
            Navigator.push(
              context,
              MaterialPageRoute(
                builder: (_) => const IntakeDetailsScreen(sessionNumber: "#JIV-8841"),
              ),
            );
          },
          scaleDown: 0.98,
          child: Container(
            margin: const EdgeInsets.only(bottom: 12),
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
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text("Yesterday, 4:15 PM", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                        SizedBox(height: 2),
                        Text(
                          "Ayurvedic Intake: Chronic Acidity",
                          style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                        ),
                      ],
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(
                        color: AppTheme.warningContainer,
                        borderRadius: BorderRadius.circular(999),
                      ),
                      child: const Row(
                        children: [
                          Icon(Icons.schedule, size: 12, color: AppTheme.warningText),
                          SizedBox(width: 4),
                          Text(
                            "Pending review",
                            style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.warningText),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: AppTheme.surfaceContainerLow,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Row(
                    children: [
                      Icon(Icons.monitor_heart_outlined, size: 16, color: AppTheme.textSecondary),
                      SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          "Digestive tract history logged · 12 questions recorded",
                          style: TextStyle(fontSize: 11, color: AppTheme.textPrimary),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Row(
                      children: [
                        Icon(Icons.lock, size: 13, color: AppTheme.primaryForest),
                        SizedBox(width: 4),
                        Text("Encrypted EHR Record", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                      ],
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                      decoration: BoxDecoration(
                        color: AppTheme.surfaceContainerLow,
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: const Text("View Summary", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.primaryForest)),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),

        // Item 2: Seasonal Joint Stiffness Assessment
        TactileScale(
          onTap: () {
            Navigator.push(
              context,
              MaterialPageRoute(
                builder: (_) => const IntakeDetailsScreen(sessionNumber: "#JIV-8712"),
              ),
            );
          },
          scaleDown: 0.98,
          child: Container(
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
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text("Oct 14, 2024", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                        SizedBox(height: 2),
                        Text(
                          "Seasonal Joint Stiffness Assessment",
                          style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                        ),
                      ],
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(
                        color: AppTheme.secondaryContainer,
                        borderRadius: BorderRadius.circular(999),
                      ),
                      child: const Row(
                        children: [
                          Icon(Icons.verified, size: 12, color: AppTheme.primaryForest),
                          SizedBox(width: 4),
                          Text(
                            "Clinician-reviewed",
                            style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: AppTheme.surfaceContainerLow,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Row(
                    children: [
                      Icon(Icons.note_alt_outlined, size: 16, color: AppTheme.primaryForest),
                      SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          "Reviewed by Dr. Sarah Jensen · Summary verified",
                          style: TextStyle(fontSize: 11, color: AppTheme.textPrimary),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Row(
                      children: [
                        CircleAvatar(
                          radius: 10,
                          backgroundColor: AppTheme.surfaceContainer,
                          child: Text("SJ", style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: AppTheme.primaryForest)),
                        ),
                        SizedBox(width: 6),
                        Text("Follow-up in 14d", style: TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                      ],
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                      decoration: BoxDecoration(
                        color: AppTheme.surfaceContainerLow,
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: const Text("View Care Plan", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.primaryForest)),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSafetyCallout() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppTheme.warningContainer,
        borderRadius: BorderRadius.circular(16),
      ),
      child: const Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          CircleAvatar(
            radius: 14,
            backgroundColor: Colors.white70,
            child: Icon(Icons.medical_information, size: 16, color: AppTheme.warningText),
          ),
          SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  "Clinical Intake Notice",
                  style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.warningText),
                ),
                SizedBox(height: 2),
                Text(
                  "JIVYYA assists clinical intake and does not replace emergency medical care. Call 112 or local emergency services immediately for acute crises.",
                  style: TextStyle(fontSize: 11, height: 1.4, color: AppTheme.textPrimary),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _AnimatedWaveformPainter extends CustomPainter {
  final double progress; // 0.0 to 1.0

  _AnimatedWaveformPainter(this.progress);

  @override
  void paint(Canvas canvas, Size size) {
    final shift = progress * 2 * math.pi;

    final paint1 = Paint()
      ..color = const Color(0xFF93F5D3).withValues(alpha: 0.22)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3.5
      ..strokeCap = StrokeCap.round;

    final paint2 = Paint()
      ..color = const Color(0xFF93F5D3).withValues(alpha: 0.16)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.5
      ..strokeCap = StrokeCap.round;

    final dotPaint = Paint()
      ..color = const Color(0xFF93F5D3).withValues(alpha: 0.35)
      ..style = PaintingStyle.fill;

    final path1 = Path();
    for (double x = 0; x <= size.width; x += 4) {
      final y = size.height * 0.5 + math.sin((x / size.width * 2 * math.pi) + shift) * 18;
      if (x == 0) {
        path1.moveTo(x, y);
      } else {
        path1.lineTo(x, y);
      }
    }
    canvas.drawPath(path1, paint1);

    final path2 = Path();
    for (double x = 0; x <= size.width; x += 4) {
      final y = size.height * 0.65 + math.sin((x / size.width * 2 * math.pi) + shift + 1.2) * 14;
      if (x == 0) {
        path2.moveTo(x, y);
      } else {
        path2.lineTo(x, y);
      }
    }
    canvas.drawPath(path2, paint2);

    final dotX1 = size.width * 0.45;
    final dotY1 = size.height * 0.5 + math.sin((dotX1 / size.width * 2 * math.pi) + shift) * 18;
    canvas.drawCircle(Offset(dotX1, dotY1), 4.5, dotPaint);

    final dotX2 = size.width * 0.78;
    final dotY2 = size.height * 0.65 + math.sin((dotX2 / size.width * 2 * math.pi) + shift + 1.2) * 14;
    canvas.drawCircle(Offset(dotX2, dotY2), 3.5, dotPaint);
  }

  @override
  bool shouldRepaint(covariant _AnimatedWaveformPainter oldDelegate) =>
      oldDelegate.progress != progress;
}