// Document Service for Medical Document Management
import 'dart:io';
import 'package:flutter/foundation.dart';
import '../models/document.dart';

class DocumentService extends ChangeNotifier {
  static final DocumentService _instance = DocumentService._internal();
  factory DocumentService() => _instance;
  DocumentService._internal();

  final List<MedicalDocumentModel> _documents = [];
  bool _isUploading = false;
  String? _errorMessage;

  List<MedicalDocumentModel> get documents => List.unmodifiable(_documents);
  bool get isUploading => _isUploading;
  String? get errorMessage => _errorMessage;

  List<MedicalDocumentModel> getDocumentsByType(DocumentType type) {
    return _documents.where((d) => d.type == type).toList();
  }

  List<MedicalDocumentModel> getRecentDocuments({int limit = 5}) {
    final sorted = List<MedicalDocumentModel>.from(_documents)
      ..sort((a, b) => b.uploadedAt.compareTo(a.uploadedAt));
    return sorted.take(limit).toList();
  }

  Future<void> uploadDocument({
    required String patientId,
    required File file,
    required DocumentType type,
    Function(double progress)? onProgress,
  }) async {
    _isUploading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      final fileName = file.path.split('/').last;
      final fileSize = await file.length();
      final mimeType = _getMimeType(fileName);

      final document = MedicalDocumentModel(
        id: 'doc_${DateTime.now().millisecondsSinceEpoch}',
        patientId: patientId,
        fileName: fileName,
        filePath: file.path,
        mimeType: mimeType,
        fileSize: fileSize,
        type: type,
        status: DocumentStatus.uploading,
        uploadedAt: DateTime.now(),
      );

      _documents.insert(0, document);
      notifyListeners();

      if (onProgress != null) {
        for (double p = 0.1; p <= 0.9; p += 0.1) {
          await Future.delayed(const Duration(milliseconds: 200));
          onProgress(p);
        }
      }

      await Future.delayed(const Duration(milliseconds: 500));

      final updatedDoc = document.copyWith(
        status: DocumentStatus.uploaded,
      );
      _updateDocument(updatedDoc);

      await _processDocument(updatedDoc);
    } catch (e) {
      _errorMessage = 'Upload failed: $e';
      notifyListeners();
      rethrow;
    } finally {
      _isUploading = false;
      notifyListeners();
    }
  }

  Future<void> _processDocument(MedicalDocumentModel document) async {
    final processingDoc = document.copyWith(status: DocumentStatus.processing);
    _updateDocument(processingDoc);

    await Future.delayed(const Duration(seconds: 2));

    final extractedData = await _extractDataFromDocument(document);
    final completedDoc = document.copyWith(
      status: DocumentStatus.completed,
      processedAt: DateTime.now(),
      extractedData: extractedData,
    );
    _updateDocument(completedDoc);
  }

  Future<Map<String, dynamic>> _extractDataFromDocument(MedicalDocumentModel document) async {
    await Future.delayed(const Duration(milliseconds: 500));

    switch (document.type) {
      case DocumentType.prescription:
        return {
          'medications': [
            {'name': 'Telmisartan 40mg', 'dosage': '40mg', 'frequency': 'Once daily'},
            {'name': 'Atorvastatin 10mg', 'dosage': '10mg', 'frequency': 'Once daily at night'},
          ],
          'doctorName': 'Cardiology Specialist',
          'dateIssued': DateTime.now().toIso8601String().split('T')[0],
        };
      case DocumentType.labReport:
        return {
          'testName': 'Lipid Profile',
          'category': 'Biochemistry',
          'results': {
            'Total Cholesterol': '215 mg/dL',
            'LDL': '140 mg/dL',
            'HDL': '42 mg/dL',
            'Triglycerides': '165 mg/dL',
          },
          'status': 'Reviewed',
        };
      case DocumentType.imaging:
        return {
          'studyType': 'Chest X-Ray',
          'findings': 'Clear lung fields. No consolidation or effusion.',
          'impression': 'Normal study.',
        };
      default:
        return {'note': 'Document processed successfully'};
    }
  }

  void _updateDocument(MedicalDocumentModel document) {
    final index = _documents.indexWhere((d) => d.id == document.id);
    if (index != -1) {
      _documents[index] = document;
      notifyListeners();
    }
  }

  void deleteDocument(String documentId) {
    _documents.removeWhere((d) => d.id == documentId);
    notifyListeners();
  }

  void clearError() {
    _errorMessage = null;
    notifyListeners();
  }

  String _getMimeType(String fileName) {
    final ext = fileName.split('.').last.toLowerCase();
    switch (ext) {
      case 'pdf':
        return 'application/pdf';
      case 'jpg':
      case 'jpeg':
        return 'image/jpeg';
      case 'png':
        return 'image/png';
      case 'dicom':
      case 'dcm':
        return 'application/dicom';
      default:
        return 'application/octet-stream';
    }
  }
}

extension MedicalDocumentModelExtension on MedicalDocumentModel {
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
    );
  }
}