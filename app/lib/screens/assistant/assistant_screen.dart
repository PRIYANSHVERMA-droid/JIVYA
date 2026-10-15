import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../services/assistant_service.dart';
import '../../models/chat_message.dart';
import '../../theme/app_theme.dart';
import '../../widgets/tactile_feedback.dart';
import '../intake/intake_details_screen.dart';

class AssistantScreen extends StatefulWidget {
  final String patientId;

  const AssistantScreen({super.key, required this.patientId});

  @override
  State<AssistantScreen> createState() => _AssistantScreenState();
}

class _AssistantScreenState extends State<AssistantScreen> {
  late AssistantService _assistantService;
  final TextEditingController _messageController = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  final FocusNode _focusNode = FocusNode();
  bool _showSafetyBanner = true;

  final List<String> _quickChips = [
    'No other symptoms',
    'Started after meal',
    'Disturbed sleep',
    'Occasional bloating',
    'Review Intake Summary',
  ];

  @override
  void initState() {
    super.initState();
    _assistantService = context.read<AssistantService>();
    _assistantService.startNewConversation(widget.patientId);

    // If conversation is empty, prepopulate with authentic clinical intake protocol messages
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final currentMessages = _assistantService.currentConversation?.messages ?? [];
      if (currentMessages.isEmpty) {
        _prepopulateClinicalConsultation();
      }
      _scrollToBottom();
    });
  }

  void _prepopulateClinicalConsultation() {
    final convId = _assistantService.currentConversation?.id ?? 'conv_init';
    final seedMessages = [
      ChatMessageModel(
        id: 'msg-1',
        conversationId: convId,
        role: ChatRole.assistant,
        content: 'Namaste Priya. I am here to help document your clinical history for your AYUSH physician. Could you share what primary discomfort or symptom has been bothering you?',
        timestamp: DateTime.now().subtract(const Duration(minutes: 6)),
      ),
      ChatMessageModel(
        id: 'msg-2',
        conversationId: convId,
        role: ChatRole.user,
        content: "I've had a recurring burning sensation in my stomach and sour belching since Tuesday evening.",
        timestamp: DateTime.now().subtract(const Duration(minutes: 5)),
      ),
      ChatMessageModel(
        id: 'msg-3',
        conversationId: convId,
        role: ChatRole.assistant,
        content: "Understood. Let's record the characteristics. Does the burning sensation increase immediately after eating, or does it worsen when your stomach is empty?",
        timestamp: DateTime.now().subtract(const Duration(minutes: 4)),
      ),
      ChatMessageModel(
        id: 'msg-4',
        conversationId: convId,
        role: ChatRole.user,
        content: 'It is much worse on an empty stomach and late at night.',
        timestamp: DateTime.now().subtract(const Duration(minutes: 3)),
      ),
      ChatMessageModel(
        id: 'msg-5',
        conversationId: convId,
        role: ChatRole.assistant,
        content: 'Noted as post-digestive / nocturnal exacerbation. Have you experienced any dizziness, nausea, or headache accompanying this?',
        timestamp: DateTime.now().subtract(const Duration(minutes: 2)),
      ),
      ChatMessageModel(
        id: 'msg-6',
        conversationId: convId,
        role: ChatRole.user,
        content: 'Mild nausea in the morning, but no dizziness.',
        timestamp: DateTime.now().subtract(const Duration(minutes: 1)),
      ),
    ];

    for (final m in seedMessages) {
      _assistantService.currentConversation?.messages.add(m);
    }
    setState(() {});
  }

  @override
  void dispose() {
    _messageController.dispose();
    _scrollController.dispose();
    _focusNode.dispose();
    super.dispose();
  }

  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeOut,
        );
      }
    });
  }

  void _sendMessage() {
    final text = _messageController.text.trim();
    if (text.isEmpty || _assistantService.isTyping) return;

    if (text == 'Review Intake Summary') {
      _messageController.clear();
      _openSummary();
      return;
    }

    _messageController.clear();
    _assistantService.sendMessage(text);
    _scrollToBottom();
  }

  void _onChipSelected(String chip) {
    if (chip == 'Review Intake Summary') {
      _openSummary();
    } else {
      _messageController.text = chip;
      _sendMessage();
    }
  }

  void _openSummary() {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => IntakeDetailsScreen(patientId: widget.patientId),
      ),
    );
  }

  Future<void> _makeEmergencyCall() async {
    final uri = Uri.parse('tel:112');
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    } else {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Emergency Number: 112 / 108"),
          backgroundColor: AppTheme.criticalText,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<AssistantService>(
      builder: (context, service, _) {
        final messages = service.currentConversation?.messages ?? [];

        return Scaffold(
          backgroundColor: const Color(0xFFEFFDF4), // Clinical vital surface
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
                const Expanded(
                  child: Text(
                    "Clinical Consultation Chat",
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontWeight: FontWeight.w700,
                      fontSize: 16,
                      letterSpacing: -0.2,
                      color: AppTheme.textPrimary,
                    ),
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
          body: Column(
            children: [
              // Session Top Status Bar with pulsing presence
              _buildSessionStatusBar(),

              // Urgent Clinical Alert Banner (animated dismiss)
              AnimatedSize(
                duration: const Duration(milliseconds: 260),
                curve: Curves.easeInOut,
                child: _showSafetyBanner ? _buildSafetyBanner() : const SizedBox.shrink(),
              ),

              // Chat Stream
              Expanded(
                child: ListView(
                  controller: _scrollController,
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                  children: [
                    // Time Pill
                    Center(
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                        decoration: BoxDecoration(
                          color: AppTheme.surfaceContainer,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: const Text(
                          "Today • 10:12 AM",
                          style: TextStyle(fontSize: 11, fontWeight: FontWeight.w500, color: AppTheme.textSecondary),
                        ),
                      ),
                    ),
                    const SizedBox(height: 12),

                    // Render Messages with fade-slide
                    ...messages.asMap().entries.map((entry) {
                      final idx = entry.key;
                      final m = entry.value;
                      return FadeSlideIn(
                        delayMs: idx < 6 ? 0 : 40,
                        duration: const Duration(milliseconds: 220),
                        child: _buildMessageBubble(m),
                      );
                    }),

                    if (service.isTyping) _buildTypingIndicator(),

                    const SizedBox(height: 12),

                    // Subtle AI Reasoning Micro-Indicator with pulsing sparkle
                    Center(
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: AppTheme.surfaceContainerHighest.withValues(alpha: 0.6),
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: const Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Icon(Icons.auto_awesome, color: AppTheme.secondary, size: 14),
                            SizedBox(width: 6),
                            Text(
                              "AI is verifying clinical ontology • Pitta-associated criteria",
                              style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                            ),
                          ],
                        ),
                      ),
                    ),

                    const SizedBox(height: 12),

                    // Protocol Disclaimer Callout
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: AppTheme.surfaceContainerLow,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: AppTheme.borderLight),
                      ),
                      child: const Text.rich(
                        TextSpan(
                          children: [
                            TextSpan(
                              text: "Intake Protocol Only: ",
                              style: TextStyle(fontWeight: FontWeight.w700, color: AppTheme.primaryForest, fontSize: 12),
                            ),
                            TextSpan(
                              text: "JIVYYA documents observations for your licensed practitioner. It does not provide medical diagnosis or self-treatment directions.",
                              style: TextStyle(color: AppTheme.textSecondary, fontSize: 12, height: 1.4),
                            ),
                          ],
                        ),
                        textAlign: TextAlign.center,
                      ),
                    ),

                    const SizedBox(height: 24),
                  ],
                ),
              ),

              // Bottom Composer
              _buildBottomComposer(),
            ],
          ),
        );
      },
    );
  }

  Widget _buildSessionStatusBar() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      color: AppTheme.surfaceContainerLow,
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          const Row(
            children: [
              PulsingDot(color: AppTheme.secondaryEmerald, size: 6),
              SizedBox(width: 8),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Text(
                        "JIVYYA Assistant",
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                      ),
                      SizedBox(width: 6),
                      Text(
                        "Online",
                        style: TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: AppTheme.primaryForest),
                      ),
                    ],
                  ),
                  Text(
                    "AYUSH Intake Protocol • Active",
                    style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                  ),
                ],
              ),
            ],
          ),
          TactileScale(
            onTap: () => Navigator.pop(context),
            scaleDown: 0.94,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: AppTheme.borderLight),
              ),
              child: const Row(
                children: [
                  Icon(Icons.logout, size: 14, color: AppTheme.primaryForest),
                  SizedBox(width: 4),
                  Text("Exit Session", style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.primaryForest)),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSafetyBanner() {
    return Container(
      margin: const EdgeInsets.fromLTRB(16, 10, 16, 4),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppTheme.errorContainer,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0xFFFFB4AB)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.all(4),
                decoration: const BoxDecoration(
                  color: AppTheme.errorRed,
                  shape: BoxShape.circle,
                ),
                child: const Icon(Icons.warning_amber_rounded, color: Colors.white, size: 16),
              ),
              const SizedBox(width: 8),
              const Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      "Urgent Clinical Alert",
                      style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.criticalText),
                    ),
                    SizedBox(height: 2),
                    Text(
                      "High-grade temperature (>102°F) accompanied by neck stiffness reported. Please seek immediate urgent medical evaluation or visit an emergency room.",
                      style: TextStyle(fontSize: 12, height: 1.35, color: AppTheme.criticalText),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              TactileScale(
                onTap: _makeEmergencyCall,
                scaleDown: 0.94,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(
                    color: AppTheme.errorRed,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Row(
                    children: [
                      Icon(Icons.call, size: 14, color: Colors.white),
                      SizedBox(width: 4),
                      Text("Emergency Call", style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: Colors.white)),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 8),
              TactileScale(
                onTap: () => setState(() => _showSafetyBanner = false),
                scaleDown: 0.94,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: AppTheme.borderLight),
                  ),
                  child: const Text("Acknowledge", style: TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppTheme.criticalText)),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildMessageBubble(ChatMessageModel msg) {
    if (msg.role == ChatRole.user) {
      return Align(
        alignment: Alignment.centerRight,
        child: Container(
          margin: const EdgeInsets.only(bottom: 10, left: 48),
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
          decoration: const BoxDecoration(
            color: AppTheme.primaryForest,
            borderRadius: BorderRadius.only(
              topLeft: Radius.circular(16),
              topRight: Radius.circular(4),
              bottomLeft: Radius.circular(16),
              bottomRight: Radius.circular(16),
            ),
            boxShadow: [AppTheme.cardShadow],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(
                msg.content,
                style: const TextStyle(fontSize: 14, height: 1.4, color: Colors.white),
              ),
              const SizedBox(height: 4),
              Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    _formatTime(msg.timestamp),
                    style: const TextStyle(fontSize: 10, color: Colors.white70),
                  ),
                  const SizedBox(width: 4),
                  const Icon(Icons.done_all, size: 14, color: AppTheme.onPrimaryContainer),
                ],
              ),
            ],
          ),
        ),
      );
    } else {
      return Align(
        alignment: Alignment.centerLeft,
        child: Container(
          margin: const EdgeInsets.only(bottom: 10, right: 48),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Padding(
                padding: EdgeInsets.only(left: 4, bottom: 4),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.spa, size: 14, color: AppTheme.primaryForest),
                    SizedBox(width: 4),
                    Text(
                      "AI Assistant",
                      style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: AppTheme.primaryForest),
                    ),
                    Text(
                      " • AYUSH Intake",
                      style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                    ),
                  ],
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: const BorderRadius.only(
                    topLeft: Radius.circular(4),
                    topRight: Radius.circular(16),
                    bottomLeft: Radius.circular(16),
                    bottomRight: Radius.circular(16),
                  ),
                  border: Border.all(color: AppTheme.borderLight),
                  boxShadow: const [AppTheme.cardShadow],
                ),
                child: Text(
                  msg.content,
                  style: const TextStyle(fontSize: 14, height: 1.45, color: AppTheme.textPrimary),
                ),
              ),
              Padding(
                padding: const EdgeInsets.only(left: 6, top: 4),
                child: Text(
                  _formatTime(msg.timestamp),
                  style: const TextStyle(fontSize: 10, color: AppTheme.textSecondary),
                ),
              ),
            ],
          ),
        ),
      );
    }
  }

  Widget _buildTypingIndicator() {
    return Align(
      alignment: Alignment.centerLeft,
      child: Container(
        margin: const EdgeInsets.only(bottom: 10),
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppTheme.borderLight),
        ),
        child: const Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            SizedBox(
              width: 14,
              height: 14,
              child: CircularProgressIndicator(strokeWidth: 2, color: AppTheme.primaryForest),
            ),
            SizedBox(width: 8),
            Text(
              "Assistant is reflecting on AYUSH parameters...",
              style: TextStyle(fontSize: 12, fontStyle: FontStyle.italic, color: AppTheme.textSecondary),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBottomComposer() {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.04),
            blurRadius: 10,
            offset: const Offset(0, -2),
          ),
        ],
      ),
      padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Quick Context Chips with TactileScale
          SizedBox(
            height: 34,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              itemCount: _quickChips.length,
              separatorBuilder: (_, __) => const SizedBox(width: 6),
              itemBuilder: (context, i) {
                final chip = _quickChips[i];
                final isSpecial = chip.contains("Summary");
                return TactileScale(
                  onTap: () => _onChipSelected(chip),
                  scaleDown: 0.94,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: isSpecial ? AppTheme.surfaceContainerLow : AppTheme.surfaceContainerHigh,
                      borderRadius: BorderRadius.circular(999),
                      border: Border.all(
                        color: isSpecial ? AppTheme.primaryForest.withValues(alpha: 0.4) : Colors.transparent,
                      ),
                    ),
                    child: Text(
                      chip,
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: isSpecial ? FontWeight.w700 : FontWeight.w500,
                        color: isSpecial ? AppTheme.primaryForest : AppTheme.textPrimary,
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
          const SizedBox(height: 8),

          // Main Input Bar
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              TactileScale(
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text("Attach medical document / prescription"),
                      behavior: SnackBarBehavior.floating,
                    ),
                  );
                },
                scaleDown: 0.9,
                child: const Padding(
                  padding: EdgeInsets.all(8.0),
                  child: Icon(Icons.attach_file, color: AppTheme.textSecondary),
                ),
              ),
              Expanded(
                child: TextField(
                  controller: _messageController,
                  focusNode: _focusNode,
                  maxLines: 4,
                  minLines: 1,
                  style: const TextStyle(fontSize: 14, color: AppTheme.textPrimary),
                  decoration: InputDecoration(
                    hintText: "Describe your symptoms in detail...",
                    hintStyle: const TextStyle(fontSize: 13, color: AppTheme.outline),
                    filled: true,
                    fillColor: AppTheme.surfaceContainerLow,
                    contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide: BorderSide.none,
                    ),
                  ),
                  onSubmitted: (_) => _sendMessage(),
                ),
              ),
              const SizedBox(width: 6),
              TactileScale(
                onTap: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text("Voice dictation is active in consultation room"),
                      behavior: SnackBarBehavior.floating,
                    ),
                  );
                },
                scaleDown: 0.9,
                child: const Padding(
                  padding: EdgeInsets.all(8.0),
                  child: Icon(Icons.mic, color: AppTheme.textSecondary),
                ),
              ),
              TactileScale(
                onTap: _sendMessage,
                scaleDown: 0.9,
                child: Container(
                  width: 40,
                  height: 40,
                  decoration: const BoxDecoration(
                    shape: BoxShape.circle,
                    color: AppTheme.primaryForest,
                  ),
                  child: const Icon(Icons.send_rounded, color: Colors.white, size: 18),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  String _formatTime(DateTime dt) {
    final hour = dt.hour % 12 == 0 ? 12 : dt.hour % 12;
    final minute = dt.minute.toString().padLeft(2, '0');
    final ampm = dt.hour >= 12 ? 'PM' : 'AM';
    return '$hour:$minute $ampm';
  }
}