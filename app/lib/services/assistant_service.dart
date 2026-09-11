// Assistant Service for JIVYYA AI Chatbot
import 'dart:async';
import 'package:flutter/foundation.dart';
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
    final conversation = ChatConversationModel(
      id: 'conv_${DateTime.now().millisecondsSinceEpoch}',
      patientId: patientId,
      title: 'New Chat',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
      messages: [],
    );

    _conversations.insert(0, conversation);
    _currentConversation = conversation;
    notifyListeners();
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
      final response = await _generateResponse(content, attachments);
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
    await Future.delayed(Duration(milliseconds: 800 + (userMessage.length * 2)));

    final lowerMessage = userMessage.toLowerCase();
    String response;

    if (lowerMessage.contains('appointment') || lowerMessage.contains('visit') || lowerMessage.contains('book')) {
      response = 'I can help you schedule an appointment. Would you like to start a pre-consultation intake assessment? This helps your doctor prepare for your visit.';
    } else if (lowerMessage.contains('prescription') || lowerMessage.contains('medication') || lowerMessage.contains('rx')) {
      response = 'You currently have no active prescriptions on file. Once your doctor issues a prescription during your OPD visit, it will appear here.';
    } else if (lowerMessage.contains('lab') || lowerMessage.contains('report') || lowerMessage.contains('test') || lowerMessage.contains('result')) {
      response = 'You do not have any lab reports on file yet. Diagnostic lab tests ordered by your physician will automatically sync here.';
    } else if (lowerMessage.contains('record') || lowerMessage.contains('history') || lowerMessage.contains('diagnosis')) {
      response = 'You do not have any medical history or clinical encounters recorded yet.';
    } else if (lowerMessage.contains('document') || lowerMessage.contains('upload') || lowerMessage.contains('scan')) {
      response = 'You can upload medical documents using the "Add Medical Records" section on your home screen. Supported formats: PDF, JPG, PNG. What type of document would you like to upload?';
    } else if (lowerMessage.contains('token') || lowerMessage.contains('queue') || lowerMessage.contains('wait')) {
      response = 'You do not have an active queue token at this time. When you schedule an appointment and check in, your live token and estimated wait time will appear here.';
    } else if (lowerMessage.contains('abha') || lowerMessage.contains('abdm') || lowerMessage.contains('health id')) {
      response = 'You can connect or verify your Ayushman Bharat Health Account (ABHA ID) from the Security & Privacy section in your Profile.';
    } else if (lowerMessage.contains('hello') || lowerMessage.contains('hi') || lowerMessage.contains('hey')) {
      response = 'Hello! I\'m your JIVYYA Health Assistant. I can help you with:\n• Appointments & tokens\n• Prescriptions & medications\n• Lab reports & test results\n• Medical records & history\n• Document uploads\n• ABHA sync\n\nHow can I assist you today?';
    } else {
      response = 'I understand you\'re asking about "$userMessage". Let me help you with that. Could you provide a bit more detail about what you\'d like to know or do?';
    }

    return ChatMessageModel(
      id: 'msg_${DateTime.now().millisecondsSinceEpoch}',
      conversationId: _currentConversation!.id,
      role: ChatRole.assistant,
      content: response,
      timestamp: DateTime.now(),
      metadata: {'source': 'jivyya_assistant'},
    );
  }

  void deleteConversation(String conversationId) {
    _conversations.removeWhere((c) => c.id == conversationId);
    if (_currentConversation?.id == conversationId) {
      _currentConversation = null;
    }
    notifyListeners();
  }

  void clearError() {
    _errorMessage = null;
    notifyListeners();
  }
}

extension ChatConversationModelExtension on ChatConversationModel {
  ChatConversationModel copyWith({
    String? id,
    String? patientId,
    String? title,
    DateTime? createdAt,
    DateTime? updatedAt,
    List<ChatMessageModel>? messages,
  }) {
    return ChatConversationModel(
      id: id ?? this.id,
      patientId: patientId ?? this.patientId,
      title: title ?? this.title,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      messages: messages ?? this.messages,
    );
  }
}