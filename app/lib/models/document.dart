/// Medical Document Models
class MedicalDocumentModel {
  final String id;
  final String patientId;
  final String fileName;
  final String filePath;
  final String mimeType;
  final int fileSize;
  final DocumentType type;
  final DocumentStatus status;
  final DateTime uploadedAt;
  final DateTime? processedAt;
  final Map<String, dynamic>? extractedData;
  final String? thumbnailPath;
  final String? gridFsFileId;
  final String? storageUrl;

  const MedicalDocumentModel({
    required this.id,
    required this.patientId,
    required this.fileName,
    required this.filePath,
    required this.mimeType,
    required this.fileSize,
    required this.type,
    required this.status,
    required this.uploadedAt,
    this.processedAt,
    this.extractedData,
    this.thumbnailPath,
    this.gridFsFileId,
    this.storageUrl,
  });

  MedicalDocumentModel copyWith({
    String? id,
    String? patientId,
    String? fileName,
    String? filePath,
    String? mimeType,
    int? fileSize,
    DocumentType? type,
    DocumentStatus? status,
    DateTime? uploadedAt,
    DateTime? processedAt,
    Map<String, dynamic>? extractedData,
    String? thumbnailPath,
    String? gridFsFileId,
    String? storageUrl,
  }) {
    return MedicalDocumentModel(
      id: id ?? this.id,
      patientId: patientId ?? this.patientId,
      fileName: fileName ?? this.fileName,
      filePath: filePath ?? this.filePath,
      mimeType: mimeType ?? this.mimeType,
      fileSize: fileSize ?? this.fileSize,
      type: type ?? this.type,
      status: status ?? this.status,
      uploadedAt: uploadedAt ?? this.uploadedAt,
      processedAt: processedAt ?? this.processedAt,
      extractedData: extractedData ?? this.extractedData,
      thumbnailPath: thumbnailPath ?? this.thumbnailPath,
      gridFsFileId: gridFsFileId ?? this.gridFsFileId,
      storageUrl: storageUrl ?? this.storageUrl,
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'patientId': patientId,
        'fileName': fileName,
        'filePath': filePath,
        'mimeType': mimeType,
        'fileSize': fileSize,
        'type': type.name,
        'status': status.name,
        'uploadedAt': uploadedAt.toIso8601String(),
        'processedAt': processedAt?.toIso8601String(),
        'extractedData': extractedData,
        'thumbnailPath': thumbnailPath,
        'gridFsFileId': gridFsFileId,
        'storageUrl': storageUrl,
      };

  factory MedicalDocumentModel.fromJson(Map<String, dynamic> json) {
    // Parse type safely
    final rawType = json['documentType'] ?? json['type'] ?? 'other';
    DocumentType resolvedType = DocumentType.other;
    for (final t in DocumentType.values) {
      if (t.name.toLowerCase() == rawType.toString().toLowerCase().replaceAll('_', '')) {
        resolvedType = t;
        break;
      }
    }

    // Parse status safely
    final rawStatus = json['status'] ?? 'completed';
    DocumentStatus resolvedStatus = DocumentStatus.completed;
    for (final s in DocumentStatus.values) {
      if (s.name.toLowerCase() == rawStatus.toString().toLowerCase().replaceAll('_', '')) {
        resolvedStatus = s;
        break;
      }
    }

    return MedicalDocumentModel(
      id: json['id'] ?? '',
      patientId: json['patientId'] ?? '',
      fileName: json['name'] ?? json['fileName'] ?? 'Document',
      filePath: json['storageUrl'] ?? json['filePath'] ?? '',
      mimeType: json['mimeType'] ?? 'application/pdf',
      fileSize: json['sizeBytes'] ?? json['fileSize'] ?? 0,
      type: resolvedType,
      status: resolvedStatus,
      uploadedAt: json['uploadedAt'] != null
          ? (DateTime.tryParse(json['uploadedAt']) ?? DateTime.now())
          : DateTime.now(),
      processedAt: json['processedAt'] != null
          ? DateTime.tryParse(json['processedAt'])
          : null,
      extractedData: json['extractedData'] != null && json['extractedData'] is Map
          ? Map<String, dynamic>.from(json['extractedData'])
          : null,
      thumbnailPath: json['thumbnailUrl'] ?? json['thumbnailPath'],
      gridFsFileId: json['gridFsFileId'],
      storageUrl: json['storageUrl'],
    );
  }

  String get formattedSize {
    if (fileSize < 1024) return '$fileSize B';
    if (fileSize < 1024 * 1024) return '${(fileSize / 1024).toStringAsFixed(1)} KB';
    return '${(fileSize / (1024 * 1024)).toStringAsFixed(1)} MB';
  }
}

enum DocumentType {
  prescription,
  labReport,
  imaging,
  dischargeSummary,
  insuranceCard,
  idDocument,
  referralLetter,
  vaccinationRecord,
  other;

  String get displayName {
    switch (this) {
      case DocumentType.prescription:
        return 'Prescription';
      case DocumentType.labReport:
        return 'Lab Report';
      case DocumentType.imaging:
        return 'Imaging (X-ray, MRI, CT)';
      case DocumentType.dischargeSummary:
        return 'Discharge Summary';
      case DocumentType.insuranceCard:
        return 'Insurance Card';
      case DocumentType.idDocument:
        return 'ID Document';
      case DocumentType.referralLetter:
        return 'Referral Letter';
      case DocumentType.vaccinationRecord:
        return 'Vaccination Record';
      case DocumentType.other:
        return 'Other';
    }
  }

  String get iconName {
    switch (this) {
      case DocumentType.prescription:
        return 'description_rounded';
      case DocumentType.labReport:
        return 'science_rounded';
      case DocumentType.imaging:
        return 'image_rounded';
      case DocumentType.dischargeSummary:
        return 'summarize_rounded';
      case DocumentType.insuranceCard:
        return 'credit_card_rounded';
      case DocumentType.idDocument:
        return 'badge_rounded';
      case DocumentType.referralLetter:
        return 'mail_outline_rounded';
      case DocumentType.vaccinationRecord:
        return 'vaccines_rounded';
      case DocumentType.other:
        return 'insert_drive_file_rounded';
    }
  }
}

enum DocumentStatus {
  uploading,
  uploaded,
  processing,
  completed,
  failed;
}