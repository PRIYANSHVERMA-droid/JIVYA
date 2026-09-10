import 'dart:io';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:file_picker/file_picker.dart';
import 'package:image_picker/image_picker.dart';
import 'package:permission_handler/permission_handler.dart';
import '../../services/document_service.dart';
import '../../models/document.dart';
import '../../theme/app_theme.dart';

class DocumentUploadScreen extends StatefulWidget {
  final String patientId;

  const DocumentUploadScreen({super.key, required this.patientId});

  @override
  State<DocumentUploadScreen> createState() => _DocumentUploadScreenState();
}

class _DocumentUploadScreenState extends State<DocumentUploadScreen> {
  late DocumentService _documentService;
  DocumentType _selectedType = DocumentType.other;
  bool _isPicking = false;

  @override
  void initState() {
    super.initState();
    _documentService = context.read<DocumentService>();
  }

  Future<void> _pickFile() async {
    if (_isPicking) return;
    setState(() => _isPicking = true);

    try {
      final result = await FilePicker.platform.pickFiles(
        type: FileType.custom,
        allowedExtensions: ['pdf', 'jpg', 'jpeg', 'png', 'dicom', 'dcm'],
        allowMultiple: false,
      );

      if (result != null && result.files.isNotEmpty) {
        final file = File(result.files.first.path!);
        await _documentService.uploadDocument(
          patientId: widget.patientId,
          file: file,
          type: _selectedType,
          onProgress: (progress) {
            // Progress handled by service
          },
        );
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: const Text('Document uploaded successfully!'),
              backgroundColor: AppTheme.patientEmerald,
              behavior: SnackBarBehavior.floating,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
            ),
          );
        }
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Upload failed: $e'),
            backgroundColor: AppTheme.errorRed,
            behavior: SnackBarBehavior.floating,
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _isPicking = false);
    }
  }

  Future<void> _pickImage(ImageSource source) async {
    if (_isPicking) return;
    setState(() => _isPicking = true);

    try {
      Permission permission = source == ImageSource.camera ? Permission.camera : Permission.photos;
      final status = await permission.request();
      if (!status.isGranted) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text('${source == ImageSource.camera ? "Camera" : "Photos"} permission required'),
              backgroundColor: AppTheme.errorRed,
              behavior: SnackBarBehavior.floating,
            ),
          );
        }
        return;
      }

      final picker = ImagePicker();
      final xFile = await picker.pickImage(
        source: source,
        imageQuality: 85,
        maxWidth: 2048,
        maxHeight: 2048,
      );

      if (xFile != null) {
        final file = File(xFile.path);
        await _documentService.uploadDocument(
          patientId: widget.patientId,
          file: file,
          type: _selectedType,
        );
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: const Text('Image uploaded successfully!'),
              backgroundColor: AppTheme.patientEmerald,
              behavior: SnackBarBehavior.floating,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
            ),
          );
        }
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Upload failed: $e'),
            backgroundColor: AppTheme.errorRed,
            behavior: SnackBarBehavior.floating,
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _isPicking = false);
    }
  }

  void _showSourceDialog() {
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('Add Medical Document', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
              const SizedBox(height: 20),
              Row(
                children: [
                  Expanded(
                    child: _buildSourceButton(
                      icon: Icons.photo_camera_rounded,
                      label: 'Camera',
                      onTap: () {
                        Navigator.pop(ctx);
                        _pickImage(ImageSource.camera);
                      },
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: _buildSourceButton(
                      icon: Icons.photo_library_rounded,
                      label: 'Gallery',
                      onTap: () {
                        Navigator.pop(ctx);
                        _pickImage(ImageSource.gallery);
                      },
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: _buildSourceButton(
                      icon: Icons.insert_drive_file_rounded,
                      label: 'Files',
                      onTap: () {
                        Navigator.pop(ctx);
                        _pickFile();
                      },
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSourceButton({
    required IconData icon,
    required String label,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 20),
        decoration: BoxDecoration(
          color: AppTheme.bgSurface,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppTheme.borderLight),
        ),
        child: Column(
          children: [
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: AppTheme.primaryLight,
                borderRadius: BorderRadius.circular(14),
              ),
              child: Icon(icon, color: AppTheme.primarySky, size: 28),
            ),
            const SizedBox(height: 10),
            Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textPrimary)),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<DocumentService>(
      builder: (context, service, _) {
        return Scaffold(
          backgroundColor: AppTheme.bgPage,
          appBar: AppBar(
            title: const Text('Add Medical Records', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18)),
            actions: [
              IconButton(
                icon: const Icon(Icons.folder_open_rounded),
                onPressed: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => DocumentListScreen(patientId: widget.patientId)),
                ),
                tooltip: 'View All Documents',
              ),
            ],
          ),
          body: SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Upload Area
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(32),
                  decoration: BoxDecoration(
                    color: AppTheme.bgSurface,
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(
                      color: _isPicking ? AppTheme.primarySky : AppTheme.borderLight,
                      width: _isPicking ? 2 : 1,
                      style: _isPicking ? BorderStyle.solid : BorderStyle.solid,
                    ),
                  ),
                  child: Column(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(20),
                        decoration: BoxDecoration(
                          color: AppTheme.primaryLight,
                          shape: BoxShape.circle,
                        ),
                        child: _isPicking
                            ? const CircularProgressIndicator(color: AppTheme.primarySky, strokeWidth: 3)
                            : const Icon(Icons.cloud_upload_rounded, color: AppTheme.primarySky, size: 40),
                      ),
                      const SizedBox(height: 16),
                      Text(
                        _isPicking ? 'Uploading...' : 'Tap to Upload Document',
                        style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        'PDF, JPG, PNG, DICOM • Max 50MB',
                        style: const TextStyle(fontSize: 13, color: AppTheme.textSecondary),
                      ),
                      const SizedBox(height: 20),
                      if (!_isPicking)
                        ElevatedButton.icon(
                          onPressed: _showSourceDialog,
                          icon: const Icon(Icons.add_rounded, size: 20),
                          label: const Text('Choose File', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)),
                          style: ElevatedButton.styleFrom(
                            padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 14),
                            backgroundColor: AppTheme.primarySky,
                            foregroundColor: Colors.white,
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                          ),
                        ),
                    ],
                  ),
                ),

                const SizedBox(height: 24),

                // Document Type Selector
                const Text(
                  'Document Type',
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: DocumentType.values.map((type) {
                    final isSelected = _selectedType == type;
                    return FilterChip(
                      label: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(_getTypeIcon(type), size: 16, color: isSelected ? Colors.white : AppTheme.textSecondary),
                          const SizedBox(width: 6),
                          Text(type.displayName, style: const TextStyle(fontSize: 12)),
                        ],
                      ),
                      selected: isSelected,
                      onSelected: (_) => setState(() => _selectedType = type),
                      selectedColor: AppTheme.primarySky,
                      labelStyle: TextStyle(
                        color: isSelected ? Colors.white : AppTheme.textPrimary,
                        fontWeight: isSelected ? FontWeight.w600 : FontWeight.w500,
                      ),
                      side: BorderSide(color: isSelected ? AppTheme.primarySky : AppTheme.borderLight),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                    );
                  }).toList(),
                ),

                const SizedBox(height: 24),

                // Recent Uploads
                if (service.documents.isNotEmpty) ...[
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text(
                        'Recent Uploads',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                      ),
                      TextButton(
                        onPressed: () => Navigator.push(
                          context,
                          MaterialPageRoute(builder: (_) => DocumentListScreen(patientId: widget.patientId)),
                        ),
                        child: const Text('View All', style: TextStyle(fontWeight: FontWeight.w600)),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  ...service.getRecentDocuments(limit: 3).map((doc) => _buildDocumentCard(doc)),
                ],
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildDocumentCard(MedicalDocumentModel doc) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppTheme.bgSurface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppTheme.borderLight),
      ),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: _getTypeColor(doc.type).withValues(alpha: 0.1),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(_getTypeIcon(doc.type), color: _getTypeColor(doc.type), size: 22),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  doc.fileName,
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                const SizedBox(height: 2),
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                      decoration: BoxDecoration(
                        color: _getStatusColor(doc.status).withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: Text(
                        _getStatusLabel(doc.status),
                        style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700, color: _getStatusColor(doc.status)),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      '${doc.type.displayName} • ${doc.formattedSize}',
                      style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                    ),
                  ],
                ),
              ],
            ),
          ),
          IconButton(
            icon: const Icon(Icons.chevron_right_rounded, color: AppTheme.textSecondary),
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => DocumentDetailScreen(document: doc)),
            ),
          ),
        ],
      ),
    );
  }

  IconData _getTypeIcon(DocumentType type) {
    switch (type) {
      case DocumentType.prescription:
        return Icons.description_rounded;
      case DocumentType.labReport:
        return Icons.science_rounded;
      case DocumentType.imaging:
        return Icons.image_rounded;
      case DocumentType.dischargeSummary:
        return Icons.summarize_rounded;
      case DocumentType.insuranceCard:
        return Icons.credit_card_rounded;
      case DocumentType.idDocument:
        return Icons.badge_rounded;
      case DocumentType.referralLetter:
        return Icons.mail_outline_rounded;
      case DocumentType.vaccinationRecord:
        return Icons.vaccines_rounded;
      case DocumentType.other:
        return Icons.insert_drive_file_rounded;
    }
  }

  Color _getTypeColor(DocumentType type) {
    switch (type) {
      case DocumentType.prescription:
        return AppTheme.patientEmerald;
      case DocumentType.labReport:
        return AppTheme.clinicalTeal;
      case DocumentType.imaging:
        return AppTheme.adminViolet;
      case DocumentType.dischargeSummary:
        return AppTheme.doctorBlue;
      default:
        return AppTheme.primarySky;
    }
  }

  Color _getStatusColor(DocumentStatus status) {
    switch (status) {
      case DocumentStatus.uploading:
      case DocumentStatus.processing:
        return AppTheme.warningAmber;
      case DocumentStatus.uploaded:
        return AppTheme.infoBlue;
      case DocumentStatus.completed:
        return AppTheme.patientEmerald;
      case DocumentStatus.failed:
        return AppTheme.errorRed;
    }
  }

  String _getStatusLabel(DocumentStatus status) {
    switch (status) {
      case DocumentStatus.uploading:
        return 'Uploading';
      case DocumentStatus.uploaded:
        return 'Uploaded';
      case DocumentStatus.processing:
        return 'Processing';
      case DocumentStatus.completed:
        return 'Ready';
      case DocumentStatus.failed:
        return 'Failed';
    }
  }
}

class DocumentListScreen extends StatelessWidget {
  final String patientId;

  const DocumentListScreen({super.key, required this.patientId});

  @override
  Widget build(BuildContext context) {
    return Consumer<DocumentService>(
      builder: (context, service, _) {
        return Scaffold(
          backgroundColor: AppTheme.bgPage,
          appBar: AppBar(
            title: const Text('Medical Documents', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18)),
            actions: [
              IconButton(
                icon: const Icon(Icons.add_rounded),
                onPressed: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => DocumentUploadScreen(patientId: patientId)),
                ),
              ),
            ],
          ),
          body: service.documents.isEmpty
              ? _buildEmptyState(context)
              : ListView.separated(
                  padding: const EdgeInsets.all(16),
                  itemCount: service.documents.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 12),
                  itemBuilder: (context, index) {
                    final doc = service.documents[index];
                    return _buildDocumentCard(context, doc, service);
                  },
                ),
        );
      },
    );
  }

  Widget _buildEmptyState(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                color: AppTheme.primaryLight,
                shape: BoxShape.circle,
              ),
              child: const Icon(Icons.folder_open_rounded, color: AppTheme.primarySky, size: 48),
            ),
            const SizedBox(height: 20),
            const Text(
              'No Documents Yet',
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
            ),
            const SizedBox(height: 8),
            const Text(
              'Upload prescriptions, lab reports, scans, or other medical records to keep them organized.',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 14, color: AppTheme.textSecondary),
            ),
            const SizedBox(height: 24),
            ElevatedButton.icon(
              onPressed: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => DocumentUploadScreen(patientId: patientId)),
              ),
              icon: const Icon(Icons.add_rounded),
              label: const Text('Upload First Document', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)),
              style: ElevatedButton.styleFrom(
                padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
                backgroundColor: AppTheme.primarySky,
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildDocumentCard(BuildContext context, MedicalDocumentModel doc, DocumentService service) {
    return Dismissible(
      key: Key(doc.id),
      direction: DismissDirection.endToStart,
      background: Container(
        alignment: Alignment.centerRight,
        padding: const EdgeInsets.only(right: 20),
        decoration: BoxDecoration(
          color: AppTheme.errorRed,
          borderRadius: BorderRadius.circular(16),
        ),
        child: const Icon(Icons.delete_rounded, color: Colors.white, size: 28),
      ),
      onDismissed: (_) => service.deleteDocument(doc.id),
      child: InkWell(
        onTap: () => Navigator.push(
          context,
          MaterialPageRoute(builder: (_) => DocumentDetailScreen(document: doc)),
        ),
        borderRadius: BorderRadius.circular(16),
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: AppTheme.bgSurface,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppTheme.borderLight),
          ),
          child: Row(
            children: [
              Container(
                width: 52,
                height: 52,
                decoration: BoxDecoration(
                  color: _getTypeColor(doc.type).withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: Icon(_getTypeIcon(doc.type), color: _getTypeColor(doc.type), size: 24),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      doc.fileName,
                      style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(height: 4),
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                          decoration: BoxDecoration(
                            color: _getStatusColor(doc.status).withValues(alpha: 0.1),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Text(
                            _getStatusLabel(doc.status),
                            style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700, color: _getStatusColor(doc.status)),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Text(
                          '${doc.type.displayName} • ${doc.formattedSize}',
                          style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                        ),
                      ],
                    ),
                    const SizedBox(height: 2),
                    Text(
                      'Uploaded ${_formatDate(doc.uploadedAt)}',
                      style: const TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                    ),
                  ],
                ),
              ),
              const Icon(Icons.chevron_right_rounded, color: AppTheme.textSecondary),
            ],
          ),
        ),
      ),
    );
  }

  IconData _getTypeIcon(DocumentType type) {
    switch (type) {
      case DocumentType.prescription:
        return Icons.description_rounded;
      case DocumentType.labReport:
        return Icons.science_rounded;
      case DocumentType.imaging:
        return Icons.image_rounded;
      case DocumentType.dischargeSummary:
        return Icons.summarize_rounded;
      case DocumentType.insuranceCard:
        return Icons.credit_card_rounded;
      case DocumentType.idDocument:
        return Icons.badge_rounded;
      case DocumentType.referralLetter:
        return Icons.mail_outline_rounded;
      case DocumentType.vaccinationRecord:
        return Icons.vaccines_rounded;
      case DocumentType.other:
        return Icons.insert_drive_file_rounded;
    }
  }

  Color _getTypeColor(DocumentType type) {
    switch (type) {
      case DocumentType.prescription:
        return AppTheme.patientEmerald;
      case DocumentType.labReport:
        return AppTheme.clinicalTeal;
      case DocumentType.imaging:
        return AppTheme.adminViolet;
      case DocumentType.dischargeSummary:
        return AppTheme.doctorBlue;
      default:
        return AppTheme.primarySky;
    }
  }

  Color _getStatusColor(DocumentStatus status) {
    switch (status) {
      case DocumentStatus.uploading:
      case DocumentStatus.processing:
        return AppTheme.warningAmber;
      case DocumentStatus.uploaded:
        return AppTheme.infoBlue;
      case DocumentStatus.completed:
        return AppTheme.patientEmerald;
      case DocumentStatus.failed:
        return AppTheme.errorRed;
    }
  }

  String _getStatusLabel(DocumentStatus status) {
    switch (status) {
      case DocumentStatus.uploading:
        return 'Uploading';
      case DocumentStatus.uploaded:
        return 'Uploaded';
      case DocumentStatus.processing:
        return 'Processing';
      case DocumentStatus.completed:
        return 'Ready';
      case DocumentStatus.failed:
        return 'Failed';
    }
  }

  String _formatDate(DateTime date) {
    final now = DateTime.now();
    final diff = now.difference(date);
    if (diff.inDays == 0) return 'Today';
    if (diff.inDays == 1) return 'Yesterday';
    if (diff.inDays < 7) return '${diff.inDays}d ago';
    return '${date.day}/${date.month}/${date.year}';
  }
}

class DocumentDetailScreen extends StatelessWidget {
  final MedicalDocumentModel document;

  const DocumentDetailScreen({super.key, required this.document});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.bgPage,
      appBar: AppBar(
        title: Text(document.type.displayName, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 18)),
        actions: [
          IconButton(
            icon: const Icon(Icons.share_rounded),
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Share functionality coming soon')),
              );
            },
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Document Header
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: AppTheme.bgSurface,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: AppTheme.borderLight),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: _getTypeColor(document.type).withValues(alpha: 0.1),
                          borderRadius: BorderRadius.circular(16),
                        ),
                        child: Icon(_getTypeIcon(document.type), color: _getTypeColor(document.type), size: 28),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              document.fileName,
                              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                            ),
                            const SizedBox(height: 4),
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                  decoration: BoxDecoration(
                                    color: _getStatusColor(document.status).withValues(alpha: 0.1),
                                    borderRadius: BorderRadius.circular(6),
                                  ),
                                  child: Text(
                                    _getStatusLabel(document.status),
                                    style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700, color: _getStatusColor(document.status)),
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Text(
                                  document.formattedSize,
                                  style: const TextStyle(fontSize: 12, color: AppTheme.textSecondary),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  _buildInfoRow('Type', document.type.displayName),
                  _buildInfoRow('Uploaded', _formatDateTime(document.uploadedAt)),
                  if (document.processedAt != null)
                    _buildInfoRow('Processed', _formatDateTime(document.processedAt!)),
                  _buildInfoRow('MIME Type', document.mimeType),
                ],
              ),
            ),

            const SizedBox(height: 20),

            // Extracted Data
            if (document.extractedData != null && document.extractedData!.isNotEmpty) ...[
              const Text(
                'Extracted Information',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
              ),
              const SizedBox(height: 12),
              _buildExtractedDataCard(document.extractedData!),
              const SizedBox(height: 20),
            ],

            // Actions
            Row(
              children: [
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('Opening document viewer...')),
                      );
                    },
                    icon: const Icon(Icons.open_in_new_rounded, size: 18),
                    label: const Text('View Document', style: TextStyle(fontWeight: FontWeight.w600)),
                    style: OutlinedButton.styleFrom(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      side: BorderSide(color: AppTheme.borderLight),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: ElevatedButton.icon(
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('Download functionality coming soon')),
                      );
                    },
                    icon: const Icon(Icons.download_rounded, size: 18),
                    label: const Text('Download', style: TextStyle(fontWeight: FontWeight.w600)),
                    style: ElevatedButton.styleFrom(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      backgroundColor: AppTheme.primarySky,
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildInfoRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            width: 90,
            child: Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textSecondary)),
          ),
          Expanded(
            child: Text(value, style: const TextStyle(fontSize: 13, color: AppTheme.textPrimary)),
          ),
        ],
      ),
    );
  }

  Widget _buildExtractedDataCard(Map<String, dynamic> data) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppTheme.bgSurface,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppTheme.borderLight),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: data.entries.map((entry) {
          final value = entry.value;
          String displayValue;
          if (value is Map) {
            displayValue = value.entries.map((e) => '${e.key}: ${e.value}').join('\n');
          } else if (value is List) {
            displayValue = value.map((e) => e.toString()).join(', ');
          } else {
            displayValue = value.toString();
          }
          return Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  entry.key.replaceAllMapped(RegExp(r'([A-Z])'), (m) => ' ${m.group(1)}').trim(),
                  style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: AppTheme.textSecondary),
                ),
                const SizedBox(height: 4),
                Text(displayValue, style: const TextStyle(fontSize: 13, color: AppTheme.textPrimary)),
              ],
            ),
          );
        }).toList(),
      ),
    );
  }

  IconData _getTypeIcon(DocumentType type) {
    switch (type) {
      case DocumentType.prescription:
        return Icons.description_rounded;
      case DocumentType.labReport:
        return Icons.science_rounded;
      case DocumentType.imaging:
        return Icons.image_rounded;
      case DocumentType.dischargeSummary:
        return Icons.summarize_rounded;
      case DocumentType.insuranceCard:
        return Icons.credit_card_rounded;
      case DocumentType.idDocument:
        return Icons.badge_rounded;
      case DocumentType.referralLetter:
        return Icons.mail_outline_rounded;
      case DocumentType.vaccinationRecord:
        return Icons.vaccines_rounded;
      case DocumentType.other:
        return Icons.insert_drive_file_rounded;
    }
  }

  Color _getTypeColor(DocumentType type) {
    switch (type) {
      case DocumentType.prescription:
        return AppTheme.patientEmerald;
      case DocumentType.labReport:
        return AppTheme.clinicalTeal;
      case DocumentType.imaging:
        return AppTheme.adminViolet;
      case DocumentType.dischargeSummary:
        return AppTheme.doctorBlue;
      default:
        return AppTheme.primarySky;
    }
  }

  Color _getStatusColor(DocumentStatus status) {
    switch (status) {
      case DocumentStatus.uploading:
      case DocumentStatus.processing:
        return AppTheme.warningAmber;
      case DocumentStatus.uploaded:
        return AppTheme.infoBlue;
      case DocumentStatus.completed:
        return AppTheme.patientEmerald;
      case DocumentStatus.failed:
        return AppTheme.errorRed;
    }
  }

  String _getStatusLabel(DocumentStatus status) {
    switch (status) {
      case DocumentStatus.uploading:
        return 'Uploading';
      case DocumentStatus.uploaded:
        return 'Uploaded';
      case DocumentStatus.processing:
        return 'Processing';
      case DocumentStatus.completed:
        return 'Ready';
      case DocumentStatus.failed:
        return 'Failed';
    }
  }

  String _formatDateTime(DateTime date) {
    return '${date.day}/${date.month}/${date.year} ${date.hour.toString().padLeft(2, '0')}:${date.minute.toString().padLeft(2, '0')}';
  }
}