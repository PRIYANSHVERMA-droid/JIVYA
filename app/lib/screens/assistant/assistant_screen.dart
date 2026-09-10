import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/assistant_service.dart';
import '../../models/chat_message.dart';
import '../../theme/app_theme.dart';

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
  bool _showSuggestions = true;

  final List<String> _suggestions = [
    'Show my appointments',
    'List my prescriptions',
    'View lab reports',
    'Check my token status',
    'Sync ABHA records',
    'Upload a document',
  ];

  @override
  void initState() {
    super.initState();
    _assistantService = context.read<AssistantService>();
    _assistantService.startNewConversation(widget.patientId);
    _scrollToBottom();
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

    _messageController.clear();
    _assistantService.sendMessage(text);
    setState(() => _showSuggestions = false);
    _scrollToBottom();
  }

  void _sendSuggestion(String suggestion) {
    _messageController.text = suggestion;
    _sendMessage();
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<AssistantService>(
      builder: (context, service, _) {
        final messages = service.currentConversation?.messages ?? [];

        return Scaffold(
          backgroundColor: AppTheme.bgPage,
          appBar: AppBar(
            title: const Text('JIVYYA Assistant', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18)),
            actions: [
              if (service.currentConversation != null)
                PopupMenuButton<String>(
                  onSelected: (value) {
                    if (value == 'new') {
                      _assistantService.startNewConversation(widget.patientId);
                    } else if (value == 'clear') {
                      _showClearDialog();
                    }
                  },
                  itemBuilder: (ctx) => [
                    const PopupMenuItem(value: 'new', child: Text('New Conversation')),
                    const PopupMenuItem(value: 'clear', child: Text('Clear History')),
                  ],
                ),
            ],
          ),
          body: Column(
            children: [
              // Messages
              Expanded(
                child: messages.isEmpty
                    ? _buildWelcomeScreen()
                    : ListView.builder(
                        controller: _scrollController,
                        padding: const EdgeInsets.all(16),
                        itemCount: messages.length + (_showSuggestions ? 1 : 0) + (service.isTyping ? 1 : 0),
                        itemBuilder: (context, index) {
                          if (index == messages.length && _showSuggestions) {
                            return _buildSuggestions();
                          }
                          if (index == messages.length + (_showSuggestions ? 1 : 0) && service.isTyping) {
                            return _buildTypingIndicator();
                          }
                          final msgIndex = index < messages.length ? index : index - (_showSuggestions ? 1 : 0) - (service.isTyping ? 1 : 0);
                          if (msgIndex >= 0 && msgIndex < messages.length) {
                            return _buildMessageBubble(messages[msgIndex]);
                          }
                          return const SizedBox();
                        },
                      ),
              ),

              // Input Area
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: AppTheme.bgSurface,
                  border: Border(top: BorderSide(color: AppTheme.borderLight)),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.03),
                      blurRadius: 10,
                      offset: const Offset(0, -2),
                    ),
                  ],
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _messageController,
                        focusNode: _focusNode,
                        decoration: InputDecoration(
                          hintText: 'Ask about appointments, prescriptions, reports...',
                          hintStyle: const TextStyle(color: AppTheme.textSecondary, fontSize: 14),
                          filled: true,
                          fillColor: AppTheme.bgPage,
                          contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(24),
                            borderSide: BorderSide(color: AppTheme.borderLight),
                          ),
                          enabledBorder: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(24),
                            borderSide: BorderSide(color: AppTheme.borderLight),
                          ),
                          focusedBorder: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(24),
                            borderSide: const BorderSide(color: AppTheme.primarySky, width: 2),
                          ),
                        ),
                        style: const TextStyle(fontSize: 15, color: AppTheme.textPrimary),
                        maxLines: null,
                        textInputAction: TextInputAction.send,
                        onSubmitted: (_) => _sendMessage(),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Container(
                      decoration: BoxDecoration(
                        color: _assistantService.isTyping ? AppTheme.borderLight : AppTheme.primarySky,
                        shape: BoxShape.circle,
                      ),
                      child: IconButton(
                        onPressed: _assistantService.isTyping ? null : _sendMessage,
                        icon: _assistantService.isTyping
                            ? const SizedBox(
                                width: 20,
                                height: 20,
                                child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2),
                              )
                            : const Icon(Icons.send_rounded, color: Colors.white, size: 20),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildWelcomeScreen() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: Column(
        children: [
          const SizedBox(height: 40),
          Container(
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [AppTheme.primarySky, AppTheme.clinicalTeal],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              shape: BoxShape.circle,
            ),
            child: const Icon(Icons.smart_toy_rounded, color: Colors.white, size: 48),
          ),
          const SizedBox(height: 24),
          const Text(
            'Hello! I\'m your JIVYYA Health Assistant',
            textAlign: TextAlign.center,
            style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
          ),
          const SizedBox(height: 12),
          const Text(
            'I can help you with appointments, prescriptions, lab reports, medical records, document uploads, and more. Just ask me anything!',
            textAlign: TextAlign.center,
            style: TextStyle(fontSize: 15, color: AppTheme.textSecondary, height: 1.5),
          ),
          const SizedBox(height: 32),
          const Text(
            'Try asking me:',
            style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
          ),
          const SizedBox(height: 16),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            alignment: WrapAlignment.center,
            children: _suggestions.map((s) => ActionChip(
              label: Text(s, style: const TextStyle(fontSize: 12)),
              onPressed: () => _sendSuggestion(s),
              backgroundColor: AppTheme.primaryLight,
              side: BorderSide(color: AppTheme.primarySky.withValues(alpha: 0.3)),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
            )).toList(),
          ),
        ],
      ),
    );
  }

  Widget _buildSuggestions() {
    return Padding(
      padding: const EdgeInsets.only(top: 16, bottom: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Padding(
            padding: EdgeInsets.symmetric(horizontal: 4),
            child: Text(
              'Suggestions',
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.textSecondary),
            ),
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: _suggestions.map((s) => ActionChip(
              label: Text(s, style: const TextStyle(fontSize: 12)),
              onPressed: () => _sendSuggestion(s),
              backgroundColor: AppTheme.primaryLight,
              side: BorderSide(color: AppTheme.primarySky.withValues(alpha: 0.3)),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
            )).toList(),
          ),
        ],
      ),
    );
  }

  Widget _buildTypingIndicator() {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 32,
            height: 32,
            decoration: BoxDecoration(
              color: AppTheme.primaryLight,
              shape: BoxShape.circle,
            ),
            child: const Center(
              child: Icon(Icons.smart_toy_rounded, color: AppTheme.primarySky, size: 18),
            ),
          ),
          const SizedBox(width: 10),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: AppTheme.bgSurface,
              borderRadius: BorderRadius.circular(18).copyWith(bottomLeft: Radius.zero),
              border: Border.all(color: AppTheme.borderLight),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: List.generate(3, (i) {
                return AnimatedContainer(
                  duration: Duration(milliseconds: 300 + i * 100),
                  margin: const EdgeInsets.symmetric(horizontal: 2),
                  width: 8,
                  height: 8,
                  decoration: BoxDecoration(
                    color: AppTheme.primarySky.withValues(alpha: 0.6),
                    shape: BoxShape.circle,
                  ),
                );
              }),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMessageBubble(ChatMessageModel message) {
    final isUser = message.role == ChatRole.user;

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Row(
        mainAxisAlignment: isUser ? MainAxisAlignment.end : MainAxisAlignment.start,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (!isUser) ...[
            Container(
              width: 32,
              height: 32,
              decoration: BoxDecoration(
                color: AppTheme.primaryLight,
                shape: BoxShape.circle,
              ),
              child: const Center(
                child: Icon(Icons.smart_toy_rounded, color: AppTheme.primarySky, size: 18),
              ),
            ),
            const SizedBox(width: 10),
          ],
          Flexible(
            child: Container(
              constraints: BoxConstraints(maxWidth: MediaQuery.of(context).size.width * 0.75),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              decoration: BoxDecoration(
                color: isUser ? AppTheme.primarySky : AppTheme.bgSurface,
                borderRadius: BorderRadius.only(
                  topLeft: const Radius.circular(18),
                  topRight: const Radius.circular(18),
                  bottomLeft: Radius.circular(isUser ? 18 : 4),
                  bottomRight: Radius.circular(isUser ? 4 : 18),
                ),
                border: isUser ? null : Border.all(color: AppTheme.borderLight),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (message.attachments != null && message.attachments!.isNotEmpty) ...[
                    Wrap(
                      spacing: 8,
                      children: message.attachments!.map((a) => Chip(
                        label: Text(a.fileName, style: const TextStyle(fontSize: 11)),
                        avatar: Icon(_getAttachmentIcon(a.mimeType), size: 14),
                        backgroundColor: isUser ? Colors.white.withValues(alpha: 0.2) : AppTheme.primaryLight,
                      )).toList(),
                    ),
                    const SizedBox(height: 8),
                  ],
                  Text(
                    message.content,
                    style: TextStyle(
                      fontSize: 14,
                      color: isUser ? Colors.white : AppTheme.textPrimary,
                      height: 1.5,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    _formatTime(message.timestamp),
                    style: TextStyle(
                      fontSize: 10,
                      color: isUser ? Colors.white.withValues(alpha: 0.7) : AppTheme.textSecondary,
                    ),
                  ),
                ],
              ),
            ),
          ),
          if (isUser) ...[
            const SizedBox(width: 10),
            CircleAvatar(
              radius: 16,
              backgroundColor: AppTheme.primarySky.withValues(alpha: 0.2),
              child: const Icon(Icons.person_rounded, color: AppTheme.primarySky, size: 18),
            ),
          ],
        ],
      ),
    );
  }

  IconData _getAttachmentIcon(String mimeType) {
    if (mimeType.startsWith('image/')) return Icons.image_rounded;
    if (mimeType == 'application/pdf') return Icons.picture_as_pdf_rounded;
    return Icons.insert_drive_file_rounded;
  }

  String _formatTime(DateTime date) {
    return '${date.hour.toString().padLeft(2, '0')}:${date.minute.toString().padLeft(2, '0')}';
  }

  void _showClearDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: const Text('Clear Conversation?', style: TextStyle(fontWeight: FontWeight.w700)),
        content: const Text('This will delete all messages in this conversation.'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Cancel')),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(ctx);
              if (_assistantService.currentConversation != null) {
                _assistantService.deleteConversation(_assistantService.currentConversation!.id);
              }
            },
            style: ElevatedButton.styleFrom(backgroundColor: AppTheme.errorRed, foregroundColor: Colors.white),
            child: const Text('Clear'),
          ),
        ],
      ),
    );
  }
}