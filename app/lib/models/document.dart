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
  });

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
      };

  factory MedicalDocumentModel.fromJson(Map<String, dynamic> json) => MedicalDocumentModel(
        id: json['id'],
        patientId: json['patientId'],
        fileName: json['fileName'],
        filePath: json['filePath'],
        mimeType: json['mimeType'],
        fileSize: json['fileSize'],
        type: DocumentType.values.byName(json['type']),
        status: DocumentStatus.values.byName(json['status']),
        uploadedAt: DateTime.parse(json['uploadedAt']),
        processedAt: json['processedAt'] != null ? DateTime.parse(json['processedAt']) : null,
        extractedData: json['extractedData'],
        thumbnailPath: json['thumbnailPath'],
      );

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