import 'package:flutter/material.dart';
import '../../mock/mock_patient_data.dart';
import '../../models/patient_domain.dart';
import '../../theme/app_theme.dart';
import '../../widgets/tactile_feedback.dart';
import '../assistant/assistant_screen.dart';

class IntakeDetailsScreen extends StatelessWidget {
  final String sessionNumber;
  final String patientId;

  const IntakeDetailsScreen({
    super.key,
    this.sessionNumber = '',
    this.patientId = '',
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.bgPage,
      appBar: AppBar(
        backgroundColor: Colors.white.withValues(alpha: 0.95),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: AppTheme.primaryForest),
          onPressed: () => Navigator.pop(context),
        ),
        titleSpacing: 0,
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
            const Text(
              "Patient Intake Details",
              style: TextStyle(
                fontWeight: FontWeight.w700,
                fontSize: 16,
                letterSpacing: -0.2,
                color: AppTheme.textPrimary,
              ),
            ),
          ],
        ),
        actions: [
          Container(
            margin: const EdgeInsets.symmetric(vertical: 12),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
            decoration: BoxDecoration(
              color: AppTheme.secondaryContainer.withValues(alpha: 0.6),
              borderRadius: BorderRadius.circular(999),
            ),
            child: const Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                CircleAvatar(
                  radius: 3,
                  backgroundColor: AppTheme.secondary,
                ),
                SizedBox(width: 4),
                Text(
                  "Clinical",
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                    color: AppTheme.onSecondaryContainer,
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
      body: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Provenance Banner & Regulatory Notice
            FadeSlideIn(
              delayMs: 30,
              child: _buildProvenanceBanner(),
            ),

            const SizedBox(height: 16),

            // Consultation Provenance Metadata Card
            FadeSlideIn(
              delayMs: 70,
              child: _buildMetadataCard(),
            ),

            const SizedBox(height: 16),

            // Chief Complaint Card
            FadeSlideIn(
              delayMs: 110,
              child: _buildChiefComplaintCard(),
            ),

            const SizedBox(height: 16),

            // Verified Findings Matrix
            FadeSlideIn(
              delayMs: 140,
              child: _buildFindingsMatrixHeader(),
            ),
            const SizedBox(height: 8),
            ...MockPatientData.intakeFindings.asMap().entries.map(
              (entry) => FadeSlideIn(
                delayMs: 160 + (entry.key * 35),
                child: _buildFindingCard(entry.value),
              ),
            ),

            const SizedBox(height: 16),

            // Ahara & Vihara Context
            FadeSlideIn(
              delayMs: 380,
              child: _buildAharaViharaCard(),
            ),

            const SizedBox(height: 16),

            // Missing Parameters Attention Card
            FadeSlideIn(
              delayMs: 420,
              child: _buildMissingParametersCard(),
            ),

            const SizedBox(height: 20),

            // Action Deck
            FadeSlideIn(
              delayMs: 460,
              child: _buildActionDeck(context),
            ),

            const SizedBox(height: 32),
          ],
        ),
      ),
    );
  }

  Widget _buildProvenanceBanner() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFBEB), // Amber-50
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFFDE68A)),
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
                  color: const Color(0xFFFEF3C7),
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    PulsingDot(
                      color: Color(0xFFD97706),
                      size: 6,
                    ),
                    SizedBox(width: 6),
                    Text(
                      "AI DRAFT • AWAITING CLINICIAN REVIEW",
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: Color(0xFF78350F),
                        letterSpacing: 0.5,
                      ),
                    ),
                  ],
                ),
              ),
              const Icon(Icons.verified_user, color: Color(0xFFB45309), size: 18),
            ],
          ),
          const SizedBox(height: 8),
          const Text(
            "AI-generated clinical draft. Findings are synthesized directly from verified patient intake dialogue using AYUSH ontology mapping. This is an assistive synthesis, not an autonomous diagnosis.",
            style: TextStyle(
              fontSize: 13,
              height: 1.45,
              color: Color(0xFF78350F),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMetadataCard() {
    return Container(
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
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  Container(
                    width: 36,
                    height: 36,
                    decoration: BoxDecoration(
                      color: AppTheme.surfaceContainerLow,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: const Icon(Icons.folder_shared_outlined, color: AppTheme.primaryForest, size: 20),
                  ),
                  const SizedBox(width: 10),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        "SESSION IDENTIFIER",
                        style: TextStyle(
                          fontSize: 11,
                          fontWeight: FontWeight.w600,
                          color: AppTheme.textSecondary,
                          letterSpacing: 0.5,
                        ),
                      ),
                      Text(
                        sessionNumber,
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                          color: AppTheme.textPrimary,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppTheme.surfaceContainerLow,
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Text(
                  "Taxonomy v2.4",
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w500,
                    color: AppTheme.primaryForest,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: AppTheme.surfaceContainerLow,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: const Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        "Recorded",
                        style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                      ),
                      SizedBox(height: 2),
                      Text(
                        "26 Oct 2024, 10:32 AM",
                        style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: AppTheme.surfaceContainerLow,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: const Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        "Intake Modality",
                        style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                      ),
                      SizedBox(height: 2),
                      Text(
                        "Bilingual (EN / HI)",
                        style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildChiefComplaintCard() {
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
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Row(
                children: [
                  Icon(Icons.medical_services_outlined, color: AppTheme.primaryForest, size: 20),
                  SizedBox(width: 8),
                  Text(
                    "Primary Complaint",
                    style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                  ),
                ],
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppTheme.secondaryContainer,
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Text(
                  "Reported",
                  style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppTheme.surfaceContainerLow,
              borderRadius: BorderRadius.circular(10),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  "Epigastric burning sensation with morning nausea",
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                ),
                SizedBox(height: 4),
                Row(
                  children: [
                    Text(
                      "AYUSH: Amlapitta Pattern",
                      style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                    ),
                    Text(" • ", style: TextStyle(color: AppTheme.outline)),
                    Text(
                      "Duration: 4 days",
                      style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFindingsMatrixHeader() {
    return const Padding(
      padding: EdgeInsets.symmetric(horizontal: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Icon(Icons.fact_check_outlined, color: AppTheme.primaryForest, size: 20),
              SizedBox(width: 8),
              Text(
                "Verified Findings Matrix",
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
              ),
            ],
          ),
          Text(
            "6 Entities Identified",
            style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
          ),
        ],
      ),
    );
  }

  Widget _buildFindingCard(ClinicalFindingModel finding) {
    Color chipBg;
    Color chipText;
    String statusLabel;

    switch (finding.status) {
      case FindingStatus.reported:
        chipBg = AppTheme.secondaryContainer;
        chipText = AppTheme.primaryForest;
        statusLabel = "Reported";
        break;
      case FindingStatus.denied:
        chipBg = AppTheme.surfaceContainerHighest;
        chipText = AppTheme.textSecondary;
        statusLabel = "Denied";
        break;
      case FindingStatus.unclear:
        chipBg = const Color(0xFFFEF3C7);
        chipText = const Color(0xFF92400E);
        statusLabel = "Unclear";
        break;
      case FindingStatus.notYetAsked:
        chipBg = AppTheme.surfaceContainerHigh;
        chipText = AppTheme.textSecondary;
        statusLabel = "Not Yet Asked";
        break;
    }

    return TactileScale(
      onTap: () {},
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
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Flexible(
                            child: Text(
                              finding.title,
                              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                            ),
                          ),
                          const SizedBox(width: 6),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                            decoration: BoxDecoration(
                              color: AppTheme.surfaceContainer,
                              borderRadius: BorderRadius.circular(4),
                            ),
                            child: Text(
                              finding.ayushTerm,
                              style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 4),
                      Text(
                        finding.attributes,
                        style: const TextStyle(fontSize: 12, height: 1.4, color: AppTheme.textSecondary),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: chipBg,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(
                    statusLabel,
                    style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: chipText),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                if (finding.sourceMessageRef != null)
                  Row(
                    children: [
                      const Icon(Icons.chat_bubble_outline, size: 14, color: AppTheme.primaryForest),
                      const SizedBox(width: 4),
                      Text(
                        finding.sourceMessageRef!,
                        style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                      ),
                    ],
                  )
                else if (finding.probeNote != null)
                  Row(
                    children: [
                      const Icon(Icons.help_outline, size: 14, color: Color(0xFF92400E)),
                      const SizedBox(width: 4),
                      Text(
                        finding.probeNote!,
                        style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF92400E)),
                      ),
                    ],
                  )
                else
                  const SizedBox.shrink(),
                if (finding.confidencePercentage > 0)
                  Text(
                    "Confidence: ${finding.confidencePercentage}%",
                    style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                  )
                else
                  const Text(
                    "N/A",
                    style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAharaViharaCard() {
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
            children: [
              Icon(Icons.spa_outlined, color: AppTheme.primaryForest, size: 20),
              SizedBox(width: 8),
              Text(
                "Ahara & Vihara Context",
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
              ),
            ],
          ),
          const SizedBox(height: 12),
          // Agni
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppTheme.surfaceContainerLow,
              borderRadius: BorderRadius.circular(10),
            ),
            child: const Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                CircleAvatar(
                  radius: 14,
                  backgroundColor: AppTheme.surfaceContainer,
                  child: Icon(Icons.local_fire_department, color: AppTheme.primaryForest, size: 16),
                ),
                SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        "AGNI EVALUATION",
                        style: TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.textSecondary, letterSpacing: 0.5),
                      ),
                      SizedBox(height: 2),
                      Text(
                        "Tikshnagni / Mandagni Imbalance Suspected",
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                      ),
                      SizedBox(height: 2),
                      Text(
                        "Intense intermittent appetite coupled with sluggish post-meal digestion.",
                        style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 8),
          // Dietary Triggers
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppTheme.surfaceContainerLow,
              borderRadius: BorderRadius.circular(10),
            ),
            child: const Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                CircleAvatar(
                  radius: 14,
                  backgroundColor: AppTheme.surfaceContainer,
                  child: Icon(Icons.restaurant, color: AppTheme.primaryForest, size: 16),
                ),
                SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        "DIETARY TRIGGERS (NIDANA)",
                        style: TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.textSecondary, letterSpacing: 0.5),
                      ),
                      SizedBox(height: 2),
                      Text(
                        "High Intake of Pungent (Katu) & Fried Items",
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                      ),
                      SizedBox(height: 2),
                      Text(
                        "Frequent late-evening spicy street snacks reported 3 nights during the past week.",
                        style: TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMissingParametersCard() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFBEB),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFFDE68A)),
      ),
      child: const Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(Icons.error_outline, color: Color(0xFFB45309), size: 22),
          SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  "Missing Clinical Parameters",
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF78350F)),
                ),
                SizedBox(height: 4),
                Text(
                  "Hydration volume (water intake per 24 hours) and Bristol stool consistency were not yet established during dialogue.",
                  style: TextStyle(fontSize: 12, height: 1.4, color: Color(0xFF92400E)),
                ),
                SizedBox(height: 6),
                Row(
                  children: [
                    CircleAvatar(radius: 3, backgroundColor: Color(0xFFD97706)),
                    SizedBox(width: 6),
                    Text(
                      "Recommended Action: Probe in clinical consult",
                      style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Color(0xFF78350F)),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildActionDeck(BuildContext context) {
    return Column(
      children: [
        TactileScale(
          onTap: () {
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(
                content: Text("Intake dossier successfully submitted for Clinician Verification."),
                backgroundColor: AppTheme.primaryForest,
                behavior: SnackBarBehavior.floating,
              ),
            );
          },
          child: Container(
            width: double.infinity,
            height: 48,
            decoration: BoxDecoration(
              color: AppTheme.primaryForest,
              borderRadius: BorderRadius.circular(12),
              boxShadow: [
                BoxShadow(
                  color: AppTheme.primaryForest.withValues(alpha: 0.25),
                  blurRadius: 8,
                  offset: const Offset(0, 3),
                ),
              ],
            ),
            child: const Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(Icons.assignment_turned_in, size: 20, color: Colors.white),
                SizedBox(width: 8),
                Text(
                  "Submit to Clinician for Review",
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: Colors.white),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(
              child: TactileScale(
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => AssistantScreen(patientId: patientId),
                    ),
                  );
                },
                child: Container(
                  height: 44,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: AppTheme.borderLight),
                    boxShadow: const [AppTheme.cardShadow],
                  ),
                  child: const Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.forum_outlined, size: 18, color: AppTheme.primaryForest),
                      SizedBox(width: 6),
                      Text(
                        "Continue Intake",
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                      ),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: TactileScale(
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text("Generating encrypted clinical PDF bundle..."),
                      backgroundColor: AppTheme.primaryForest,
                      behavior: SnackBarBehavior.floating,
                    ),
                  );
                },
                child: Container(
                  height: 44,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(color: AppTheme.borderLight),
                    boxShadow: const [AppTheme.cardShadow],
                  ),
                  child: const Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.picture_as_pdf_outlined, size: 18, color: AppTheme.primaryForest),
                      SizedBox(width: 6),
                      Text(
                        "Export PDF",
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ],
    );
  }
}
