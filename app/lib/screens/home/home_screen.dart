import 'package:flutter/material.dart';
import 'package:clerk_auth/clerk_auth.dart';
import 'package:provider/provider.dart';
import '../../services/auth_service.dart';
import '../../services/document_service.dart';
import '../../services/intake_service.dart';
import '../../services/assistant_service.dart';
import '../../theme/app_theme.dart';
import '../appointments/appointments_screen.dart';
import '../prescriptions/prescriptions_screen.dart';
import '../records/medical_records_screen.dart';
import '../profile/profile_screen.dart';
import '../documents/upload_screen.dart';
import '../intake/intake_screen.dart';
import '../assistant/assistant_screen.dart';
import '../../widgets/token_qr_dialog.dart';
import '../../mock/mock_patient_data.dart';
import '../../models/patient_domain.dart';
import '../../models/document.dart';
import '../../models/user_role.dart';

class HomeScreen extends StatefulWidget {
  final User? user;

  const HomeScreen({super.key, this.user});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _selectedIndex = 0;
  late DocumentService _documentService;
  late IntakeService _intakeService;
  late AssistantService _assistantService;

  @override
  void initState() {
    super.initState();
    _documentService = context.read<DocumentService>();
    _intakeService = context.read<IntakeService>();
    _assistantService = context.read<AssistantService>();
  }

  @override
  Widget build(BuildContext context) {
    final patientId = widget.user?.id ?? 'patient_current';
    final screens = [
      _buildHomeView(),
      const AppointmentsScreen(),
      const PrescriptionsScreen(),
      const MedicalRecordsScreen(),
      DocumentListScreen(patientId: patientId),
      ProfileScreen(user: widget.user),
    ];

    return MultiProvider(
      providers: [
        ChangeNotifierProvider.value(value: _documentService),
        ChangeNotifierProvider.value(value: _intakeService),
        ChangeNotifierProvider.value(value: _assistantService),
      ],
      child: Scaffold(
        body: screens[_selectedIndex],
        bottomNavigationBar: NavigationBar(
          selectedIndex: _selectedIndex,
          onDestinationSelected: (index) => setState(() => _selectedIndex = index),
          backgroundColor: AppTheme.bgSurface,
          elevation: 0,
          indicatorColor: AppTheme.primaryLight,
          destinations: const [
            NavigationDestination(
              icon: Icon(Icons.home_outlined),
              selectedIcon: Icon(Icons.home_rounded, color: AppTheme.primarySky),
              label: "Home",
            ),
            NavigationDestination(
              icon: Icon(Icons.calendar_today_outlined),
              selectedIcon: Icon(Icons.calendar_today_rounded, color: AppTheme.primarySky),
              label: "Visits",
            ),
            NavigationDestination(
              icon: Icon(Icons.medication_outlined),
              selectedIcon: Icon(Icons.medication_rounded, color: AppTheme.primarySky),
              label: "Rx",
            ),
            NavigationDestination(
              icon: Icon(Icons.folder_outlined),
              selectedIcon: Icon(Icons.folder_rounded, color: AppTheme.primarySky),
              label: "Records",
            ),
            NavigationDestination(
              icon: Icon(Icons.description_outlined),
              selectedIcon: Icon(Icons.description_rounded, color: AppTheme.primarySky),
              label: "Documents",
            ),
            NavigationDestination(
              icon: Icon(Icons.person_outline),
              selectedIcon: Icon(Icons.person_rounded, color: AppTheme.primarySky),
              label: "Profile",
            ),
          ],
        ),
        floatingActionButton: _selectedIndex == 0
            ? FloatingActionButton.extended(
                onPressed: _openAssistant,
                backgroundColor: AppTheme.primarySky,
                foregroundColor: Colors.white,
                elevation: 4,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                icon: const Icon(Icons.smart_toy_rounded, size: 20),
                label: const Text('JIVYYA Assistant', style: TextStyle(fontWeight: FontWeight.w600)),
              )
            : null,
        floatingActionButtonLocation: FloatingActionButtonLocation.endFloat,
      ),
    );
  }

  void _openAssistant() {
    final patientId = widget.user?.id ?? 'patient_current';
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => AssistantScreen(patientId: patientId)),
    );
  }

  Widget _buildHomeView() {
    final role = AuthService.getUserRole(widget.user);
    final displayName = AuthService.getUserDisplayName(widget.user);
    final matchingApts = MockPatientData.appointments.where(
      (a) => a.status == 'In Progress' || a.status == 'Scheduled',
    );
    final activeAppointment = matchingApts.isNotEmpty ? matchingApts.first : null;

    return Scaffold(
      backgroundColor: AppTheme.bgPage,
      appBar: AppBar(
        backgroundColor: AppTheme.bgSurface,
        titleSpacing: 20,
        title: Row(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.asset(
                "assets/images/icon.png",
                width: 28,
                height: 28,
                fit: BoxFit.contain,
                errorBuilder: (_, __, ___) => Container(
                  padding: const EdgeInsets.all(6),
                  decoration: BoxDecoration(
                    color: AppTheme.primarySky,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Icon(Icons.local_hospital_rounded, color: Colors.white, size: 20),
                ),
              ),
            ),
            const SizedBox(width: 10),
            const Text(
              "JIVYYA",
              style: TextStyle(fontWeight: FontWeight.w800, fontSize: 18, letterSpacing: -0.3),
            ),
          ],
        ),
        actions: [
          IconButton(
            onPressed: _openAssistant,
            icon: const Icon(Icons.smart_toy_rounded, color: AppTheme.primarySky),
            tooltip: "JIVYYA Assistant",
          ),
          IconButton(
            onPressed: () => setState(() => _selectedIndex = 5),
            icon: const Icon(Icons.account_circle_outlined, color: AppTheme.textSecondary),
          ),
        ],
      ),
      body: RefreshIndicator(
        onRefresh: _refreshData,
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          physics: const AlwaysScrollableScrollPhysics(),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Welcome Header Card
              _buildWelcomeCard(role, displayName),

              const SizedBox(height: 20),

              // Live Queue Banner with QR
              _buildLiveQueueBanner(activeAppointment),

              const SizedBox(height: 24),

              // Start Health Intake CTA
              _buildIntakeCTA(),

              const SizedBox(height: 24),

              // Quick Actions Grid (6 items now)
              _buildQuickActionsGrid(),

              const SizedBox(height: 24),

              // Document Upload Section
              _buildDocumentUploadSection(),

              const SizedBox(height: 24),

              // Recent Documents
              if (_documentService.documents.isNotEmpty) ...[
                _buildRecentDocumentsSection(),
                const SizedBox(height: 24),
              ],

              // JIVYYA Assistant Promo
              _buildAssistantPromo(),
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _refreshData() async {
    // Refresh logic here
    await Future.delayed(const Duration(milliseconds: 500));
  }

  Widget _buildWelcomeCard(UserRole role, String displayName) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFF047857), Color(0xFF0F766E)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(20),
        boxShadow: const [
          BoxShadow(
            color: Color(0x33047857),
            blurRadius: 14,
            offset: Offset(0, 6),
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
                  color: const Color(0x33FFFFFF),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: const Text(
                  "PATIENT CARE PORTAL",
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 10,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.5,
                  ),
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  role.displayName.toUpperCase(),
                  style: TextStyle(
                    color: Color(role.colorValue),
                    fontSize: 10,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),
          Text(
            "Hello, $displayName",
            style: const TextStyle(
              color: Colors.white,
              fontSize: 22,
              fontWeight: FontWeight.w800,
              letterSpacing: -0.3,
            ),
          ),
          const SizedBox(height: 4),
          const Text(
            "Your health records and queue status are live",
            style: TextStyle(color: Color(0xE6FFFFFF), fontSize: 12),
          ),
        ],
      ),
    );
  }

  Widget _buildLiveQueueBanner(AppointmentModel? appointment) {
    if (appointment == null) {
      return Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppTheme.borderLight),
        ),
        child: Row(
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: AppTheme.bgPage,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: AppTheme.borderLight),
              ),
              child: const Center(
                child: Icon(Icons.confirmation_number_outlined, color: AppTheme.textSecondary, size: 24),
              ),
            ),
            const SizedBox(width: 14),
            const Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    "No Active OPD Token",
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                      color: AppTheme.textPrimary,
                    ),
                  ),
                  SizedBox(height: 2),
                  Text(
                    "Complete pre-intake to book your OPD consultation slot",
                    style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                  ),
                ],
              ),
            ),
          ],
        ),
      );
    }

    return GestureDetector(
      onTap: () => _showTokenQR(appointment),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppTheme.borderLight),
          boxShadow: const [
            BoxShadow(
              color: Color(0x05000000),
              blurRadius: 8,
              offset: Offset(0, 2),
            ),
          ],
        ),
        child: Row(
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: AppTheme.primarySky,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Center(
                child: Text(
                  "#${appointment.tokenNumber}",
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                    fontSize: 16,
                    fontFamily: "monospace",
                  ),
                ),
              ),
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    "Active Token: ${appointment.roomNumber}",
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                      color: AppTheme.textPrimary,
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    "${appointment.doctorName} • ${appointment.department}",
                    style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                  ),
                ],
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
              decoration: BoxDecoration(
                color: const Color(0xFFECFDF5),
                borderRadius: BorderRadius.circular(6),
              ),
              child: Text(
                appointment.status == 'In Progress' ? "In Progress" : "Scheduled",
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  color: appointment.status == 'In Progress' ? AppTheme.patientEmerald : AppTheme.primarySky,
                ),
              ),
            ),
            const SizedBox(width: 8),
            const Icon(Icons.chevron_right_rounded, color: AppTheme.textSecondary),
          ],
        ),
      ),
    );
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

  Widget _buildIntakeCTA() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [AppTheme.primarySky, AppTheme.clinicalTeal],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: AppTheme.primarySky.withValues(alpha: 0.3),
            blurRadius: 14,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: Colors.white.withValues(alpha: 0.2),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: const Icon(Icons.assignment_turned_in_rounded, color: Colors.white, size: 20),
                    ),
                    const SizedBox(width: 10),
                    const Text(
                      "Pre-Consultation Intake",
                      style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.w700),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                const Text(
                  "Complete 15-question clinical assessment before your visit. Your doctor reviews it beforehand.",
                  style: TextStyle(color: Color(0xE6FFFFFF), fontSize: 12, height: 1.4),
                ),
              ],
            ),
          ),
          ElevatedButton(
            onPressed: _startIntake,
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.white,
              foregroundColor: AppTheme.primarySky,
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              elevation: 0,
            ),
            child: const Text(
              "Start Assessment",
              style: TextStyle(fontWeight: FontWeight.w700, fontSize: 14),
            ),
          ),
        ],
      ),
    );
  }

  void _startIntake() {
    final matchingApts = MockPatientData.appointments.where(
      (a) => a.status == 'In Progress' || a.status == 'Scheduled',
    );
    final activeId = matchingApts.isNotEmpty ? matchingApts.first.id : 'apt_${DateTime.now().millisecondsSinceEpoch}';
    final patientId = widget.user?.id ?? 'patient_current';

    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => IntakeScreen(
          patientId: patientId,
          patientName: AuthService.getUserDisplayName(widget.user),
          appointmentId: activeId,
        ),
      ),
    ).then((_) => setState(() {}));
  }

  Widget _buildQuickActionsGrid() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          "Health Services",
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w700,
            color: AppTheme.textPrimary,
          ),
        ),
        const SizedBox(height: 12),
        GridView.count(
          crossAxisCount: 2,
          crossAxisSpacing: 14,
          mainAxisSpacing: 14,
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          childAspectRatio: 1.4,
          children: [
            _buildActionCard(
              icon: Icons.calendar_today_rounded,
              title: "Appointments",
              subtitle: "${MockPatientData.appointments.length} visits",
              color: AppTheme.primarySky,
              onTap: () => setState(() => _selectedIndex = 1),
            ),
            _buildActionCard(
              icon: Icons.medication_rounded,
              title: "Prescriptions",
              subtitle: "${MockPatientData.prescriptions.length} active",
              color: AppTheme.patientEmerald,
              onTap: () => setState(() => _selectedIndex = 2),
            ),
            _buildActionCard(
              icon: Icons.folder_shared_rounded,
              title: "Medical Records",
              subtitle: "${MockPatientData.records.length} encounters",
              color: AppTheme.adminViolet,
              onTap: () => setState(() => _selectedIndex = 3),
            ),
            _buildActionCard(
              icon: Icons.science_rounded,
              title: "Lab Reports",
              subtitle: "${MockPatientData.reports.length} reports",
              color: AppTheme.clinicalTeal,
              onTap: () => setState(() => _selectedIndex = 1),
            ),
            _buildActionCard(
              icon: Icons.description_rounded,
              title: "Documents",
              subtitle: "${_documentService.documents.length} uploaded",
              color: AppTheme.doctorBlue,
              onTap: () => setState(() => _selectedIndex = 4),
            ),
            _buildActionCard(
              icon: Icons.smart_toy_rounded,
              title: "AI Assistant",
              subtitle: "Ask health questions",
              color: AppTheme.warningAmber,
              onTap: _openAssistant,
            ),
          ],
        ),
      ],
    );
  }

  Widget _buildActionCard({
    required IconData icon,
    required String title,
    required String subtitle,
    required Color color,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppTheme.borderLight),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                color: color.withValues(alpha: 0.12),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Icon(icon, color: color, size: 20),
            ),
            const Spacer(),
            Text(
              title,
              style: const TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: AppTheme.textPrimary,
              ),
            ),
            const SizedBox(height: 2),
            Text(
              subtitle,
              style: const TextStyle(
                fontSize: 11,
                color: AppTheme.textSecondary,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildDocumentUploadSection() {
    return Consumer<DocumentService>(
      builder: (context, service, _) {
        return Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: AppTheme.borderLight),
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
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: AppTheme.primaryLight,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(Icons.cloud_upload_rounded, color: AppTheme.primarySky, size: 22),
                      ),
                      const SizedBox(width: 12),
                      const Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            "Add Medical Records",
                            style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                          ),
                          Text(
                            "Upload prescriptions, scans, reports",
                            style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                          ),
                        ],
                      ),
                    ],
                  ),
                  TextButton.icon(
                    onPressed: () => setState(() => _selectedIndex = 4),
                    icon: const Icon(Icons.arrow_forward_rounded, size: 16),
                    label: const Text("View All", style: TextStyle(fontWeight: FontWeight.w600)),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton.icon(
                  onPressed: () => Navigator.push(
                    context,
                    MaterialPageRoute(builder: (_) => DocumentUploadScreen(patientId: widget.user?.id ?? 'patient_current')),
                  ),
                  icon: const Icon(Icons.add_rounded, size: 18),
                  label: const Text('Upload Document', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
                  style: OutlinedButton.styleFrom(
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    side: BorderSide(color: AppTheme.primarySky),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    foregroundColor: AppTheme.primarySky,
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildRecentDocumentsSection() {
    return Consumer<DocumentService>(
      builder: (context, service, _) {
        final recentDocs = service.getRecentDocuments(limit: 3);
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text(
                  "Recent Documents",
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                ),
                TextButton(
                  onPressed: () => setState(() => _selectedIndex = 4),
                  child: const Text("View All", style: TextStyle(fontWeight: FontWeight.w600)),
                ),
              ],
            ),
            const SizedBox(height: 12),
            ...recentDocs.map((doc) => _buildRecentDocumentCard(doc)),
          ],
        );
      },
    );
  }

  Widget _buildRecentDocumentCard(MedicalDocumentModel doc) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: AppTheme.borderLight),
      ),
      child: ListTile(
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        leading: Container(
          width: 44,
          height: 44,
          decoration: BoxDecoration(
            color: _getTypeColor(doc.type).withValues(alpha: 0.1),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Icon(_getTypeIcon(doc.type), color: _getTypeColor(doc.type), size: 20),
        ),
        title: Text(
          doc.fileName,
          style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
        ),
        subtitle: Text(
          '${doc.type.displayName} • ${doc.formattedSize} • ${_formatDate(doc.uploadedAt)}',
          style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
        ),
        trailing: _buildStatusChip(doc.status),
        onTap: () => Navigator.push(
          context,
          MaterialPageRoute(builder: (_) => DocumentDetailScreen(document: doc)),
        ),
      ),
    );
  }

  Widget _buildStatusChip(DocumentStatus status) {
    late Color color;
    late String label;
    switch (status) {
      case DocumentStatus.uploading:
        color = AppTheme.warningAmber;
        label = 'Uploading';
        break;
      case DocumentStatus.processing:
        color = AppTheme.warningAmber;
        label = 'Processing';
        break;
      case DocumentStatus.uploaded:
        color = AppTheme.infoBlue;
        label = 'Uploaded';
        break;
      case DocumentStatus.completed:
        color = AppTheme.patientEmerald;
        label = 'Ready';
        break;
      case DocumentStatus.failed:
        color = AppTheme.errorRed;
        label = 'Failed';
        break;
    }
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(6),
      ),
      child: Text(
        label,
        style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700, color: color),
      ),
    );
  }

  Widget _buildAssistantPromo() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: AppTheme.borderLight),
        boxShadow: const [
          BoxShadow(
            color: Color(0x05000000),
            blurRadius: 8,
            offset: Offset(0, 2),
          ),
        ],
      ),
      child: Column(
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: AppTheme.warningAmber.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Icon(Icons.smart_toy_rounded, color: AppTheme.warningAmber, size: 24),
              ),
              const SizedBox(width: 12),
              const Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      "JIVYYA Health Assistant",
                      style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                    ),
                    Text(
                      "Ask about appointments, medications, reports & more",
                      style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            child: OutlinedButton.icon(
              onPressed: _openAssistant,
              icon: const Icon(Icons.chat_bubble_outline_rounded, size: 18),
              label: const Text('Open Assistant', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
              style: OutlinedButton.styleFrom(
                padding: const EdgeInsets.symmetric(vertical: 14),
                side: BorderSide(color: AppTheme.warningAmber),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                foregroundColor: AppTheme.warningAmber,
              ),
            ),
          ),
        ],
      ),
    );
  }

  IconData _getTypeIcon(DocumentType type) {
    switch (type) {
      case DocumentType.prescription:
        return Icons.description_rounded;
      case DocumentType.labReport:
        return Icons.science_rounded;
      case DocumentType.imaging:
        return Icons.image_rounded;
      case DocumentType.dischargeSummary:
        return Icons.summarize_rounded;
      case DocumentType.insuranceCard:
        return Icons.credit_card_rounded;
      case DocumentType.idDocument:
        return Icons.badge_rounded;
      case DocumentType.referralLetter:
        return Icons.mail_outline_rounded;
      case DocumentType.vaccinationRecord:
        return Icons.vaccines_rounded;
      case DocumentType.other:
        return Icons.insert_drive_file_rounded;
    }
  }

  Color _getTypeColor(DocumentType type) {
    switch (type) {
      case DocumentType.prescription:
        return AppTheme.patientEmerald;
      case DocumentType.labReport:
        return AppTheme.clinicalTeal;
      case DocumentType.imaging:
        return AppTheme.adminViolet;
      case DocumentType.dischargeSummary:
        return AppTheme.doctorBlue;
      default:
        return AppTheme.primarySky;
    }
  }

  String _formatDate(DateTime date) {
    final now = DateTime.now();
    final diff = now.difference(date);
    if (diff.inDays == 0) return 'Today';
    if (diff.inDays == 1) return 'Yesterday';
    if (diff.inDays < 7) return '${diff.inDays}d ago';
    return '${date.day}/${date.month}/${date.year}';
  }
}