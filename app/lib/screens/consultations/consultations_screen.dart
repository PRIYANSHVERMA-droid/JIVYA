import 'package:flutter/material.dart';
import '../../mock/mock_patient_data.dart';
import '../../models/patient_domain.dart';
import '../../theme/app_theme.dart';
import '../../widgets/tactile_feedback.dart';
import '../assistant/assistant_screen.dart';
import '../intake/intake_details_screen.dart';

class ConsultationsScreen extends StatefulWidget {
  final String patientId;

  const ConsultationsScreen({
    super.key,
    this.patientId = '',
  });

  @override
  State<ConsultationsScreen> createState() => _ConsultationsScreenState();
}

class _ConsultationsScreenState extends State<ConsultationsScreen> {
  String _selectedFilter = 'all'; // 'all', 'pending', 'verified'
  final TextEditingController _searchController = TextEditingController();
  String _searchQuery = '';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  List<ClinicalConsultationModel> get _filteredConsultations {
    return MockPatientData.consultations.where((item) {
      if (_selectedFilter == 'pending' && !item.isPending) return false;
      if (_selectedFilter == 'verified' && !item.isVerified) return false;

      if (_searchQuery.isNotEmpty) {
        final query = _searchQuery.toLowerCase();
        final matchesTitle = item.title.toLowerCase().contains(query);
        final matchesId = item.id.toLowerCase().contains(query);
        final matchesSummary = item.findingsSummary.toLowerCase().contains(query);
        final matchesDoctor = item.doctorName?.toLowerCase().contains(query) ?? false;
        return matchesTitle || matchesId || matchesSummary || matchesDoctor;
      }
      return true;
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final pendingCount = MockPatientData.consultations.where((c) => c.isPending).length;
    final verifiedCount = MockPatientData.consultations.where((c) => c.isVerified).length;
    final allCount = MockPatientData.consultations.length;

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
                  "Consultations",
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
      body: Stack(
        children: [
          ListView(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 96),
            children: [
              // Screen Header & Badge
              FadeSlideIn(
                delayMs: 0,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          "Clinical Consultations",
                          style: TextStyle(
                            fontSize: 20,
                            fontWeight: FontWeight.w700,
                            color: AppTheme.textPrimary,
                            letterSpacing: -0.3,
                          ),
                        ),
                        SizedBox(height: 2),
                        Text(
                          "Traceable holistic intake records & doctor evaluations",
                          style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                        ),
                      ],
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(
                        color: AppTheme.surfaceContainerHigh,
                        borderRadius: BorderRadius.circular(999),
                      ),
                      child: const Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(Icons.verified, color: AppTheme.primaryForest, size: 14),
                          SizedBox(width: 4),
                          Text(
                            "AYUSH Secure",
                            style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 14),

              // Search Bar
              FadeSlideIn(
                delayMs: 60,
                child: Container(
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: AppTheme.borderLight),
                    boxShadow: const [AppTheme.cardShadow],
                  ),
                  padding: const EdgeInsets.symmetric(horizontal: 12),
                  child: Row(
                    children: [
                      const Icon(Icons.search, color: AppTheme.textSecondary, size: 20),
                      const SizedBox(width: 8),
                      Expanded(
                        child: TextField(
                          controller: _searchController,
                          onChanged: (v) => setState(() => _searchQuery = v),
                          decoration: const InputDecoration(
                            hintText: "Search by symptom, date, or consultation ID...",
                            hintStyle: TextStyle(fontSize: 13, color: AppTheme.outline),
                            border: InputBorder.none,
                            enabledBorder: InputBorder.none,
                            focusedBorder: InputBorder.none,
                            filled: false,
                            contentPadding: EdgeInsets.symmetric(vertical: 12),
                          ),
                          style: const TextStyle(fontSize: 13, color: AppTheme.textPrimary),
                        ),
                      ),
                      if (_searchQuery.isNotEmpty)
                        IconButton(
                          icon: const Icon(Icons.close, size: 16, color: AppTheme.textSecondary),
                          onPressed: () {
                            _searchController.clear();
                            setState(() => _searchQuery = '');
                          },
                        ),
                      IconButton(
                        icon: const Icon(Icons.tune, color: AppTheme.textSecondary, size: 18),
                        onPressed: () {},
                        tooltip: "Filter options",
                      ),
                    ],
                  ),
                ),
              ),

              const SizedBox(height: 12),

              // Filter Tabs
              FadeSlideIn(
                delayMs: 100,
                child: SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: [
                      _buildTabBtn("all", "All ($allCount)"),
                      const SizedBox(width: 8),
                      _buildTabBtn("pending", "Pending Review ($pendingCount)"),
                      const SizedBox(width: 8),
                      _buildTabBtn("verified", "Clinician Verified ($verifiedCount)"),
                    ],
                  ),
                ),
              ),

              const SizedBox(height: 16),

              // List of Consultations with AnimatedSwitcher
              AnimatedSwitcher(
                duration: const Duration(milliseconds: 240),
                transitionBuilder: (child, animation) => FadeTransition(
                  opacity: animation,
                  child: child,
                ),
                child: KeyedSubtree(
                  key: ValueKey<String>("$_selectedFilter-$_searchQuery"),
                  child: _filteredConsultations.isEmpty
                      ? Container(
                          padding: const EdgeInsets.all(32),
                          alignment: Alignment.center,
                          child: const Column(
                            children: [
                              Icon(Icons.folder_open_outlined, size: 48, color: AppTheme.outline),
                              SizedBox(height: 12),
                              Text("No matching consultations found", style: TextStyle(color: AppTheme.textSecondary, fontSize: 14)),
                            ],
                          ),
                        )
                      : Column(
                          children: _filteredConsultations.asMap().entries.map((entry) {
                            final idx = entry.key;
                            final item = entry.value;
                            return FadeSlideIn(
                              delayMs: idx * 40,
                              child: _buildConsultationCard(item),
                            );
                          }).toList(),
                        ),
                ),
              ),
            ],
          ),

          // Sticky Bottom CTA with TactileScale
          Positioned(
            left: 16,
            right: 16,
            bottom: 16,
            child: TactileScale(
              onTap: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(
                    builder: (_) => AssistantScreen(patientId: widget.patientId),
                  ),
                );
              },
              scaleDown: 0.96,
              child: Container(
                height: 48,
                decoration: BoxDecoration(
                  color: AppTheme.primaryForest,
                  borderRadius: BorderRadius.circular(14),
                  boxShadow: [
                    BoxShadow(
                      color: AppTheme.primaryForest.withValues(alpha: 0.25),
                      blurRadius: 12,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
                child: const Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(Icons.add_circle_outline, color: Colors.white, size: 20),
                    SizedBox(width: 8),
                    Text(
                      "Start New Clinical Consultation",
                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: Colors.white),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTabBtn(String filterKey, String label) {
    final isSelected = _selectedFilter == filterKey;
    return TactileScale(
      onTap: () => setState(() => _selectedFilter = filterKey),
      scaleDown: 0.94,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        decoration: BoxDecoration(
          color: isSelected ? AppTheme.primaryForest : Colors.white,
          borderRadius: BorderRadius.circular(999),
          border: Border.all(
            color: isSelected ? AppTheme.primaryForest : AppTheme.borderLight,
          ),
          boxShadow: const [AppTheme.cardShadow],
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 12,
            fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
            color: isSelected ? Colors.white : AppTheme.textVariant,
          ),
        ),
      ),
    );
  }

  Widget _buildConsultationCard(ClinicalConsultationModel item) {
    return TactileScale(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (_) => IntakeDetailsScreen(
              sessionNumber: item.id,
              patientId: widget.patientId,
            ),
          ),
        );
      },
      scaleDown: 0.985,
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
            // Header Row
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          const Icon(Icons.event, size: 14, color: AppTheme.textSecondary),
                          const SizedBox(width: 4),
                          Text(
                            "${item.date} • ${item.time}",
                            style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                          ),
                          const SizedBox(width: 6),
                          Container(
                            width: 4,
                            height: 4,
                            decoration: const BoxDecoration(
                              shape: BoxShape.circle,
                              color: AppTheme.outlineVariant,
                            ),
                          ),
                          const SizedBox(width: 6),
                          Text(
                            item.id,
                            style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.secondary),
                          ),
                        ],
                      ),
                      const SizedBox(height: 4),
                      Text(
                        item.title,
                        style: const TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w700,
                          color: AppTheme.textPrimary,
                          height: 1.3,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                _buildStatusChip(item),
              ],
            ),

            const SizedBox(height: 12),

            // Findings / Doctor box
            if (item.isPending)
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: AppTheme.surfaceContainerLow,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.monitor_heart_outlined, color: AppTheme.primaryForest, size: 18),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            "${item.findingsCount} Clinical Findings Logged",
                            style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            item.findingsSummary,
                            style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              )
            else if (item.doctorName != null)
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: AppTheme.surfaceContainerLow,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Row(
                  children: [
                    CircleAvatar(
                      radius: 16,
                      backgroundColor: AppTheme.surfaceContainer,
                      child: const Icon(Icons.person_outline, color: AppTheme.primaryForest, size: 18),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Text(
                                "${item.doctorName}, ${item.doctorDegree ?? 'BAMS'}",
                                style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                              ),
                              const SizedBox(width: 4),
                              const Icon(Icons.check_circle, color: AppTheme.primaryForest, size: 14),
                            ],
                          ),
                          Text(
                            item.findingsSummary,
                            style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              )
            else
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: AppTheme.surfaceContainerLow,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Text(
                  item.findingsSummary,
                  style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                ),
              ),

            const SizedBox(height: 12),

            // Actions Row
            if (item.isPending)
              Row(
                children: [
                  Expanded(
                    child: SizedBox(
                      height: 42,
                      child: OutlinedButton.icon(
                        style: OutlinedButton.styleFrom(
                          foregroundColor: AppTheme.primaryForest,
                          side: const BorderSide(color: AppTheme.borderLight),
                          backgroundColor: AppTheme.surfaceContainerLow,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                        ),
                        onPressed: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) => IntakeDetailsScreen(
                                sessionNumber: item.id,
                                patientId: widget.patientId,
                              ),
                            ),
                          );
                        },
                        icon: const Icon(Icons.note_alt_outlined, size: 16),
                        label: const Text("Review Summary", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: SizedBox(
                      height: 42,
                      child: ElevatedButton.icon(
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppTheme.primaryForest,
                          foregroundColor: Colors.white,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                        ),
                        onPressed: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) => AssistantScreen(patientId: widget.patientId),
                            ),
                          );
                        },
                        icon: const Icon(Icons.play_circle_outline, size: 16),
                        label: const Text("Continue Intake", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
                      ),
                    ),
                  ),
                ],
              )
            else
              Row(
                children: [
                  Expanded(
                    child: SizedBox(
                      height: 42,
                      child: OutlinedButton.icon(
                        style: OutlinedButton.styleFrom(
                          foregroundColor: AppTheme.textPrimary,
                          side: const BorderSide(color: AppTheme.borderLight),
                          backgroundColor: AppTheme.surfaceContainerLow,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                        ),
                        onPressed: () {
                          ScaffoldMessenger.of(context).showSnackBar(
                            const SnackBar(
                              content: Text("Downloading verified clinical PDF..."),
                              behavior: SnackBarBehavior.floating,
                            ),
                          );
                        },
                        icon: const Icon(Icons.picture_as_pdf_outlined, size: 16),
                        label: const Text("Download PDF", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: SizedBox(
                      height: 42,
                      child: ElevatedButton.icon(
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppTheme.primaryForest,
                          foregroundColor: Colors.white,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                        ),
                        onPressed: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) => IntakeDetailsScreen(
                                sessionNumber: item.id,
                                patientId: widget.patientId,
                              ),
                            ),
                          );
                        },
                        icon: const Icon(Icons.visibility_outlined, size: 16),
                        label: const Text("View Record", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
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

  Widget _buildStatusChip(ClinicalConsultationModel item) {
    if (item.isPending) {
      return Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
        decoration: BoxDecoration(
          color: AppTheme.warningContainer,
          borderRadius: BorderRadius.circular(999),
        ),
        child: const Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(Icons.schedule, size: 12, color: AppTheme.warningText),
            SizedBox(width: 4),
            Text(
              "Pending Review",
              style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.warningText),
            ),
          ],
        ),
      );
    } else {
      return Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
        decoration: BoxDecoration(
          color: AppTheme.secondaryContainer,
          borderRadius: BorderRadius.circular(999),
        ),
        child: const Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(Icons.verified_user, size: 12, color: AppTheme.primaryForest),
            SizedBox(width: 4),
            Text(
              "Clinician-Reviewed",
              style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
            ),
          ],
        ),
      );
    }
  }
}
