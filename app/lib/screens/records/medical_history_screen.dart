import 'package:flutter/material.dart';
import '../../mock/mock_patient_data.dart';
import '../../theme/app_theme.dart';
import '../../widgets/tactile_feedback.dart';
import 'record_detail_screen.dart';

class MedicalHistoryScreen extends StatefulWidget {
  final String patientId;

  const MedicalHistoryScreen({
    super.key,
    this.patientId = '',
  });

  @override
  State<MedicalHistoryScreen> createState() => _MedicalHistoryScreenState();
}

class _MedicalHistoryScreenState extends State<MedicalHistoryScreen> {
  int _activeSubTab = 0; // 0: Timeline, 1: Lab & Reports, 2: Medications, 3: Vitals & Prakriti

  final List<String> _subTabs = [
    "Timeline",
    "Lab & Reports",
    "Medications",
    "Vitals & Prakriti",
  ];

  @override
  Widget build(BuildContext context) {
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
                  "Medical History",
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
          // Sub-navigation Segmented Control with animated transitions
          FadeSlideIn(
            delayMs: 0,
            child: _buildSubNavTabs(),
          ),

          const SizedBox(height: 14),

          // Clinical Overview Banner (Holistic Health Vault)
          FadeSlideIn(
            delayMs: 60,
            child: _buildHealthVaultBanner(),
          ),

          const SizedBox(height: 14),

          // Verified Clinical Baseline
          FadeSlideIn(
            delayMs: 120,
            child: _buildVerifiedBaseline(),
          ),

          const SizedBox(height: 18),

          // Content with AnimatedSwitcher
          AnimatedSwitcher(
            duration: const Duration(milliseconds: 240),
            transitionBuilder: (child, animation) => FadeTransition(
              opacity: animation,
              child: SlideTransition(
                position: Tween<Offset>(begin: const Offset(0, 0.02), end: Offset.zero).animate(animation),
                child: child,
              ),
            ),
            child: KeyedSubtree(
              key: ValueKey<int>(_activeSubTab),
              child: _buildActiveTabContent(),
            ),
          ),

          const SizedBox(height: 32),
        ],
      ),
    );
  }

  Widget _buildActiveTabContent() {
    if (_activeSubTab == 0) {
      return _buildTimelineSection();
    } else if (_activeSubTab == 1) {
      return _buildReportsSection();
    } else if (_activeSubTab == 2) {
      return _buildMedicationsSection();
    } else {
      return _buildVitalsPrakritiSection();
    }
  }

  Widget _buildSubNavTabs() {
    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color: AppTheme.surfaceContainerHigh,
        borderRadius: BorderRadius.circular(14),
      ),
      child: Row(
        children: List.generate(_subTabs.length, (index) {
          final isSelected = _activeSubTab == index;
          return Expanded(
            child: TactileScale(
              onTap: () => setState(() => _activeSubTab = index),
              scaleDown: 0.94,
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 180),
                padding: const EdgeInsets.symmetric(vertical: 8),
                decoration: BoxDecoration(
                  color: isSelected ? Colors.white : Colors.transparent,
                  borderRadius: BorderRadius.circular(10),
                  boxShadow: isSelected ? const [AppTheme.cardShadow] : null,
                ),
                child: Text(
                  _subTabs[index],
                  textAlign: TextAlign.center,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                    color: isSelected ? AppTheme.primaryForest : AppTheme.textSecondary,
                  ),
                ),
              ),
            ),
          );
        }),
      ),
    );
  }

  Widget _buildHealthVaultBanner() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: const Color(0xFFEFFDF4), // surface-bright
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppTheme.borderLight),
        boxShadow: const [AppTheme.cardShadow],
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          const Row(
            children: [
              CircleAvatar(
                radius: 18,
                backgroundColor: AppTheme.surfaceContainer,
                child: Icon(Icons.eco, color: AppTheme.primaryForest, size: 20),
              ),
              SizedBox(width: 10),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    "Holistic Health Vault",
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                      color: AppTheme.primaryForest,
                      letterSpacing: -0.2,
                    ),
                  ),
                  SizedBox(height: 2),
                  Text(
                    "EHR Dossier #JV-8829 · Active Sync",
                    style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                  ),
                ],
              ),
            ],
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: AppTheme.surfaceContainer,
              borderRadius: BorderRadius.circular(999),
            ),
            child: const Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(Icons.lock, size: 12, color: AppTheme.primaryForest),
                SizedBox(width: 4),
                Text(
                  "HIPAA Tier 4",
                  style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildVerifiedBaseline() {
    return Container(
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
          const Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  Icon(Icons.verified, color: AppTheme.primaryForest, size: 18),
                  SizedBox(width: 6),
                  Text(
                    "Verified Clinical Baseline",
                    style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                  ),
                ],
              ),
              Text(
                "Validated by Dr. Jensen",
                style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              // Critical Allergy
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                decoration: BoxDecoration(
                  color: AppTheme.criticalContainer,
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.warning, size: 14, color: AppTheme.criticalText),
                    SizedBox(width: 4),
                    Text(
                      "Penicillin (Allergy)",
                      style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.criticalText),
                    ),
                  ],
                ),
              ),
              // Sensitivity
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                decoration: BoxDecoration(
                  color: AppTheme.warningContainer,
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.do_not_touch, size: 14, color: AppTheme.warningText),
                    SizedBox(width: 4),
                    Text(
                      "Lactose sensitivity",
                      style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.warningText),
                    ),
                  ],
                ),
              ),
              // AYUSH Constitution
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                decoration: BoxDecoration(
                  color: AppTheme.surfaceContainerLow,
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.spa, size: 14, color: AppTheme.primaryForest),
                    SizedBox(width: 4),
                    Text(
                      "Vata-Pitta Constitution",
                      style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          const Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  Icon(Icons.info_outline, size: 13, color: AppTheme.primaryForest),
                  SizedBox(width: 4),
                  Text(
                    "Flagged across all Ayush consultations & drug checks",
                    style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                  ),
                ],
              ),
              Row(
                children: [
                  Text("Edit", style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest)),
                  Icon(Icons.chevron_right, size: 14, color: AppTheme.primaryForest),
                ],
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildTimelineSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              children: [
                Icon(Icons.timeline, color: AppTheme.primaryForest, size: 20),
                SizedBox(width: 8),
                Text(
                  "Active Health Timeline",
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                ),
              ],
            ),
            Row(
              children: [
                Text("Filter", style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.primaryForest)),
                SizedBox(width: 2),
                Icon(Icons.tune, size: 16, color: AppTheme.primaryForest),
              ],
            ),
          ],
        ),
        const SizedBox(height: 12),

        // Timeline Items with continuous connecting line
        ...MockPatientData.healthTimeline.asMap().entries.map((entry) {
          final index = entry.key;
          final item = entry.value;
          final isLast = index == MockPatientData.healthTimeline.length - 1;

          return IntrinsicHeight(
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Node & Line column
                SizedBox(
                  width: 32,
                  child: Column(
                    children: [
                      Container(
                        width: 22,
                        height: 22,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: index == 0 ? AppTheme.primaryForest : AppTheme.surfaceContainerHigh,
                          border: Border.all(color: Colors.white, width: 2),
                          boxShadow: const [AppTheme.cardShadow],
                        ),
                        child: Icon(
                          item.iconType == 'check'
                              ? Icons.check
                              : item.iconType == 'attach_file'
                                  ? Icons.attach_file
                                  : Icons.spa,
                          size: 12,
                          color: index == 0 ? Colors.white : AppTheme.primaryForest,
                        ),
                      ),
                      if (!isLast)
                        Expanded(
                          child: Container(
                            width: 2,
                            color: AppTheme.outlineVariant.withValues(alpha: 0.5),
                          ),
                        ),
                    ],
                  ),
                ),

                const SizedBox(width: 8),

                // Card Content with TactileScale
                Expanded(
                  child: TactileScale(
                    onTap: () {
                      if (MockPatientData.records.isNotEmpty) {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (_) => RecordDetailScreen(record: MockPatientData.records.first),
                          ),
                        );
                      }
                    },
                    scaleDown: 0.985,
                    child: Container(
                      margin: const EdgeInsets.only(bottom: 14),
                      padding: const EdgeInsets.all(14),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(14),
                        border: Border.all(color: AppTheme.borderLight),
                        boxShadow: const [AppTheme.cardShadow],
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(
                                item.date,
                                style: TextStyle(
                                  fontSize: 11,
                                  fontWeight: FontWeight.w700,
                                  color: index == 0 ? AppTheme.primaryForest : AppTheme.textSecondary,
                                  letterSpacing: 0.3,
                                ),
                              ),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                                decoration: BoxDecoration(
                                  color: AppTheme.surfaceContainerLow,
                                  borderRadius: BorderRadius.circular(999),
                                ),
                                child: Text(
                                  item.statusLabel,
                                  style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 6),
                          Text(
                            item.title,
                            style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            item.description,
                            style: const TextStyle(fontSize: 12, height: 1.4, color: AppTheme.textSecondary),
                          ),
                          const SizedBox(height: 8),
                          if (item.doctorName != null)
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Row(
                                  children: [
                                    const Icon(Icons.medical_services_outlined, size: 14, color: AppTheme.textSecondary),
                                    const SizedBox(width: 4),
                                    Text(
                                      item.doctorName!,
                                      style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                                    ),
                                  ],
                                ),
                                const Row(
                                  children: [
                                    Text("View Notes", style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest)),
                                    Icon(Icons.arrow_forward, size: 12, color: AppTheme.primaryForest),
                                  ],
                                ),
                              ],
                            )
                          else if (item.attachedPdf != null)
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: AppTheme.surfaceContainerLow,
                                    borderRadius: BorderRadius.circular(6),
                                  ),
                                  child: Row(
                                    mainAxisSize: MainAxisSize.min,
                                    children: [
                                      const Icon(Icons.picture_as_pdf, size: 14, color: AppTheme.primaryForest),
                                      const SizedBox(width: 4),
                                      Text(
                                        item.attachedPdf!,
                                        style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                                      ),
                                    ],
                                  ),
                                ),
                                const Row(
                                  children: [
                                    Text("Inspect Lab", style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest)),
                                    Icon(Icons.open_in_new, size: 12, color: AppTheme.primaryForest),
                                  ],
                                ),
                              ],
                            ),
                        ],
                      ),
                    ),
                  ),
                ),
              ],
            ),
          );
        }),
      ],
    );
  }

  Widget _buildReportsSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          "Diagnostic & Pathology Reports",
          style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
        ),
        const SizedBox(height: 10),
        ...MockPatientData.reports.asMap().entries.map((entry) {
          final idx = entry.key;
          final report = entry.value;
          return FadeSlideIn(
            delayMs: idx * 50,
            child: TactileScale(
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text("Viewing report ${report.testName}")),
                );
              },
              scaleDown: 0.985,
              child: Container(
                margin: const EdgeInsets.only(bottom: 10),
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: AppTheme.borderLight),
                  boxShadow: const [AppTheme.cardShadow],
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(report.date, style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                          decoration: BoxDecoration(
                            color: AppTheme.surfaceContainerLow,
                            borderRadius: BorderRadius.circular(999),
                          ),
                          child: Text(
                            report.status,
                            style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Text(
                      report.testName,
                      style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      report.summary,
                      style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                    ),
                  ],
                ),
              ),
            ),
          );
        }),
      ],
    );
  }

  Widget _buildMedicationsSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          "Current AYUSH Regimen",
          style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
        ),
        const SizedBox(height: 10),
        if (MockPatientData.prescriptions.isNotEmpty)
          ...MockPatientData.prescriptions.first.medications.asMap().entries.map((entry) {
            final idx = entry.key;
            final med = entry.value;
            return FadeSlideIn(
              delayMs: idx * 50,
              child: Container(
                margin: const EdgeInsets.only(bottom: 10),
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: AppTheme.borderLight),
                  boxShadow: const [AppTheme.cardShadow],
                ),
                child: Row(
                  children: [
                    const CircleAvatar(
                      radius: 18,
                      backgroundColor: AppTheme.surfaceContainerLow,
                      child: Icon(Icons.medication, color: AppTheme.primaryForest, size: 20),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(med.name, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary)),
                          const SizedBox(height: 2),
                          Text("${med.dosage} • ${med.frequency} • ${med.duration}", style: const TextStyle(fontSize: 12, color: AppTheme.primaryForest)),
                          Text(med.instructions, style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary)),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            );
          }),
      ],
    );
  }

  Widget _buildVitalsPrakritiSection() {
    return Container(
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
            "Ayurvedic Prakriti Constitutional Balance",
            style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
          ),
          const SizedBox(height: 14),
          _buildAnimatedDoshaBar("Vata (Ether & Air)", 0.45, "45%", const Color(0xFF006B54)),
          const SizedBox(height: 12),
          _buildAnimatedDoshaBar("Pitta (Fire & Water)", 0.35, "35%", const Color(0xFFD97706)),
          const SizedBox(height: 12),
          _buildAnimatedDoshaBar("Kapha (Earth & Water)", 0.20, "20%", const Color(0xFF2563EB)),
          const SizedBox(height: 16),
          const Divider(color: AppTheme.borderLight),
          const SizedBox(height: 10),
          const Text(
            "Nadi & Agni Clinical Assessment",
            style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
          ),
          const SizedBox(height: 6),
          const Text(
            "Pulse (Nadi): Manduka-Gati tendency during Pitta aggravation. Agni: Intermittent Vishamagni transitioning to Tikshnagni.",
            style: TextStyle(fontSize: 12, height: 1.4, color: AppTheme.textSecondary),
          ),
        ],
      ),
    );
  }

  Widget _buildAnimatedDoshaBar(String label, double targetValue, String percentage, Color color) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(label, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.textPrimary)),
            Text(percentage, style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: color)),
          ],
        ),
        const SizedBox(height: 6),
        TweenAnimationBuilder<double>(
          tween: Tween<double>(begin: 0.0, end: targetValue),
          duration: const Duration(milliseconds: 900),
          curve: Curves.easeOutCubic,
          builder: (context, value, child) {
            return LinearProgressIndicator(
              value: value,
              backgroundColor: AppTheme.surfaceContainerHigh,
              color: color,
              minHeight: 8,
              borderRadius: BorderRadius.circular(4),
            );
          },
        ),
      ],
    );
  }
}
