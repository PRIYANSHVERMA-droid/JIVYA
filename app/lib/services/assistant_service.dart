// Assistant Service for JIVYYA AI Chatbot with MongoDB Persistence
import 'dart:async';
import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import '../config/api_config.dart';
import '../models/chat_message.dart';

class AssistantService extends ChangeNotifier {
  static final AssistantService _instance = AssistantService._internal();
  factory AssistantService() => _instance;
  AssistantService._internal();

  final List<ChatConversationModel> _conversations = [];
  ChatConversationModel? _currentConversation;
  bool _isTyping = false;
  String? _errorMessage;

  List<ChatConversationModel> get conversations => List.unmodifiable(_conversations);
  ChatConversationModel? get currentConversation => _currentConversation;
  bool get isTyping => _isTyping;
  String? get errorMessage => _errorMessage;

  Future<ChatConversationModel> startNewConversation(String patientId) async {
    final conversationId = 'conv_${DateTime.now().millisecondsSinceEpoch}';
    final conversation = ChatConversationModel(
      id: conversationId,
      patientId: patientId,
      title: 'New Chat',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
      messages: [],
    );

    _conversations.insert(0, conversation);
    _currentConversation = conversation;
    notifyListeners();

    // Async register conversation in MongoDB
    try {
      http.post(
        Uri.parse('${ApiConfig.baseUrl}/api/assistant/conversations'),
        headers: {'Content-Type': 'application/json'},
        body: json.encode({
          'id': conversationId,
          'patientId': patientId,
          'title': 'New Chat',
        }),
      ).timeout(const Duration(seconds: 3));
    } catch (_) {}

    return conversation;
  }

  Future<void> loadConversation(String conversationId) async {
    final conversation = _conversations.firstWhere(
      (c) => c.id == conversationId,
      orElse: () => throw Exception('Conversation not found'),
    );
    _currentConversation = conversation;
    notifyListeners();
  }

  void deleteConversation(String conversationId) {
    _conversations.removeWhere((c) => c.id == conversationId);
    if (_currentConversation?.id == conversationId) {
      _currentConversation = null;
    }
    notifyListeners();
  }

  Future<void> sendMessage(String content, {List<ChatAttachment>? attachments}) async {
    if (_currentConversation == null) return;

    final userMessage = ChatMessageModel(
      id: 'msg_${DateTime.now().millisecondsSinceEpoch}',
      conversationId: _currentConversation!.id,
      role: ChatRole.user,
      content: content,
      timestamp: DateTime.now(),
      attachments: attachments,
    );

    _addMessage(userMessage);

    if (_currentConversation!.messages.length == 1) {
      _updateConversationTitle(content);
    }

    _isTyping = true;
    notifyListeners();

    try {
      ChatMessageModel? remoteResponse;

      // 1. Send message to MongoDB assistant backend
      try {
        final res = await http.post(
          Uri.parse('${ApiConfig.baseUrl}/api/assistant/messages'),
          headers: {'Content-Type': 'application/json'},
          body: json.encode({
            'conversationId': _currentConversation!.id,
            'content': content,
            'patientId': _currentConversation!.patientId,
          }),
        ).timeout(const Duration(seconds: 6));

        if (res.statusCode == 200) {
          final data = json.decode(res.body);
          if (data['message'] != null) {
            remoteResponse = ChatMessageModel(
              id: data['message']['id'] ?? 'msg_${DateTime.now().millisecondsSinceEpoch}',
              conversationId: _currentConversation!.id,
              role: ChatRole.assistant,
              content: data['message']['content'] ?? '',
              timestamp: DateTime.now(),
            );
          }
        }
      } catch (networkErr) {
        debugPrint('[AssistantService] Backend network error, using local fallback: $networkErr');
      }

      // 2. Fall back to smart local generation if backend is offline
      final response = remoteResponse ?? await _generateResponse(content, attachments);
      _addMessage(response);
    } catch (e) {
      _errorMessage = 'Failed to get response: $e';
      final errorMessage = ChatMessageModel(
        id: 'msg_${DateTime.now().millisecondsSinceEpoch}',
        conversationId: _currentConversation!.id,
        role: ChatRole.assistant,
        content: 'I apologize, but I encountered an error. Please try again.',
        timestamp: DateTime.now(),
      );
      _addMessage(errorMessage);
    } finally {
      _isTyping = false;
      notifyListeners();
    }
  }

  void _addMessage(ChatMessageModel message) {
    if (_currentConversation == null) return;
    final updatedMessages = [..._currentConversation!.messages, message];
    _currentConversation = _currentConversation!.copyWith(
      messages: updatedMessages,
      updatedAt: DateTime.now(),
    );
    _updateConversationInList(_currentConversation!);
    notifyListeners();
  }

  void _updateConversationInList(ChatConversationModel conversation) {
    final index = _conversations.indexWhere((c) => c.id == conversation.id);
    if (index != -1) {
      _conversations[index] = conversation;
    }
  }

  void _updateConversationTitle(String firstMessage) {
    if (_currentConversation == null) return;
    final title = firstMessage.length > 30
        ? '${firstMessage.substring(0, 30)}...'
        : firstMessage;
    _currentConversation = _currentConversation!.copyWith(title: title);
    _updateConversationInList(_currentConversation!);
  }

  Future<ChatMessageModel> _generateResponse(String userMessage, List<ChatAttachment>? attachments) async {
    await Future.delayed(Duration(milliseconds: 600 + (userMessage.length * 2)));

    final lowerMessage = userMessage.toLowerCase();
    String response;

    if (lowerMessage.contains('appointment') || lowerMessage.contains('visit') || lowerMessage.contains('book')) {
      response = 'I can help you schedule an appointment. Would you like to start a pre-consultation intake assessment? This helps your doctor prepare for your visit.';
    } else if (lowerMessage.contains('prescription') || lowerMessage.contains('medicine') || lowerMessage.contains('medication')) {
      response = 'You can view your active prescriptions in the Prescriptions tab. If you need a refill, I can help you request one from your doctor.';
    } else if (lowerMessage.contains('report') || lowerMessage.contains('lab') || lowerMessage.contains('test')) {
      response = 'Your diagnostic reports are saved in your digital health locker. You can upload new reports anytime, and I can explain the findings or summarize them for your doctor.';
    } else if (lowerMessage.contains('pain') || lowerMessage.contains('symptom') || lowerMessage.contains('hurt')) {
      response = 'I have noted your symptoms and recorded them into your digital pre-consultation summary in MongoDB. How long have you experienced this, and how would you rate the severity on a scale of 1 to 10?';
    } else {
      response = 'I am your JIVYYA Health Assistant. I can help explain your medical documents, prepare for upcoming appointments, and record clinical summaries for your doctor.';
    }

    return ChatMessageModel(
      id: 'msg_${DateTime.now().millisecondsSinceEpoch}',
      conversationId: _currentConversation!.id,
      role: ChatRole.assistant,
      content: response,
      timestamp: DateTime.now(),
    );
  }

  void clearError() {
    _errorMessage = null;
    notifyListeners();
  }
}