/// Chat Message Models for JIVYYA Assistant
class ChatMessageModel {
  final String id;
  final String conversationId;
  final ChatRole role;
  final String content;
  final DateTime timestamp;
  final List<ChatAttachment>? attachments;
  final Map<String, dynamic>? metadata;

  const ChatMessageModel({
    required this.id,
    required this.conversationId,
    required this.role,
    required this.content,
    required this.timestamp,
    this.attachments,
    this.metadata,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'conversationId': conversationId,
        'role': role.name,
        'content': content,
        'timestamp': timestamp.toIso8601String(),
        'attachments': attachments?.map((a) => a.toJson()).toList(),
        'metadata': metadata,
      };

  factory ChatMessageModel.fromJson(Map<String, dynamic> json) => ChatMessageModel(
        id: json['id'],
        conversationId: json['conversationId'],
        role: ChatRole.values.byName(json['role']),
        content: json['content'],
        timestamp: DateTime.parse(json['timestamp']),
        attachments: (json['attachments'] as List?)?.map((a) => ChatAttachment.fromJson(a)).toList(),
        metadata: json['metadata'],
      );
}

enum ChatRole {
  user,
  assistant,
  system;
}

class ChatAttachment {
  final String id;
  final String fileName;
  final String filePath;
  final String mimeType;
  final int fileSize;

  const ChatAttachment({
    required this.id,
    required this.fileName,
    required this.filePath,
    required this.mimeType,
    required this.fileSize,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'fileName': fileName,
        'filePath': filePath,
        'mimeType': mimeType,
        'fileSize': fileSize,
      };

  factory ChatAttachment.fromJson(Map<String, dynamic> json) => ChatAttachment(
        id: json['id'],
        fileName: json['fileName'],
        filePath: json['filePath'],
        mimeType: json['mimeType'],
        fileSize: json['fileSize'],
      );
}

class ChatConversationModel {
  final String id;
  final String patientId;
  final String title;
  final DateTime createdAt;
  final DateTime updatedAt;
  final List<ChatMessageModel> messages;

  const ChatConversationModel({
    required this.id,
    required this.patientId,
    required this.title,
    required this.createdAt,
    required this.updatedAt,
    required this.messages,
  });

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

  Map<String, dynamic> toJson() => {
        'id': id,
        'patientId': patientId,
        'title': title,
        'createdAt': createdAt.toIso8601String(),
        'updatedAt': updatedAt.toIso8601String(),
        'messages': messages.map((m) => m.toJson()).toList(),
      };

  factory ChatConversationModel.fromJson(Map<String, dynamic> json) => ChatConversationModel(
        id: json['id'],
        patientId: json['patientId'],
        title: json['title'],
        createdAt: DateTime.parse(json['createdAt']),
        updatedAt: DateTime.parse(json['updatedAt']),
        messages: (json['messages'] as List).map((m) => ChatMessageModel.fromJson(m)).toList(),
      );
}