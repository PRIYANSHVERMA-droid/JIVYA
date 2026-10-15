// Service for patient healthcare records integrated with Server REST endpoints
import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import '../config/api_config.dart';
import '../mock/mock_patient_data.dart';
import '../models/patient_domain.dart';

class PatientDataService extends ChangeNotifier {
  static final PatientDataService _instance = PatientDataService._internal();
  factory PatientDataService() => _instance;
  PatientDataService._internal();

  List<AppointmentModel> _appointments = List.from(MockPatientData.appointments);
  List<PrescriptionModel> _prescriptions = List.from(MockPatientData.prescriptions);
  List<MedicalRecordModel> _records = List.from(MockPatientData.records);
  List<DiagnosticReportModel> _reports = List.from(MockPatientData.reports);

  bool _isLoading = false;
  String? _errorMessage;

  List<AppointmentModel> get appointments => List.unmodifiable(_appointments);
  List<PrescriptionModel> get prescriptions => List.unmodifiable(_prescriptions);
  List<MedicalRecordModel> get records => List.unmodifiable(_records);
  List<DiagnosticReportModel> get reports => List.unmodifiable(_reports);

  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;

  /// Fetches all clinical data from the server backend for the current patient
  Future<void> fetchAllData({String? patientId}) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    await Future.wait([
      fetchAppointments(patientId: patientId),
      fetchPrescriptions(patientId: patientId),
      fetchRecords(patientId: patientId),
      fetchReports(patientId: patientId),
    ]);

    _isLoading = false;
    notifyListeners();
  }

  Future<void> fetchAppointments({String? patientId}) async {
    try {
      final uri = (patientId != null && patientId.isNotEmpty)
          ? Uri.parse('${ApiConfig.appointmentsUrl}?patientId=$patientId')
          : Uri.parse(ApiConfig.appointmentsUrl);
      final res = await http.get(uri).timeout(const Duration(seconds: 4));

      if (res.statusCode == 200) {
        final data = json.decode(res.body);
        if (data['success'] == true && data['appointments'] is List) {
          final List list = data['appointments'];
          if (list.isNotEmpty) {
            _appointments = list.map((item) {
              return AppointmentModel(
                id: item['id'] ?? '',
                doctorName: item['doctorName'] ?? 'Physician',
                doctorSpecialty: item['doctorSpecialty'] ?? 'General Medicine',
                department: item['department'] ?? 'OPD',
                date: item['date'] ?? '',
                time: item['time'] ?? '',
                status: item['status'] ?? 'scheduled',
                reason: item['reason'] ?? 'Consultation',
                tokenNumber: (item['tokenNumber'] as num?)?.toInt() ?? 1,
                roomNumber: item['roomNumber'] ?? 'OPD Room 102',
              );
            }).toList();
            notifyListeners();
          }
        }
      }
    } catch (e) {
      debugPrint('[PatientDataService] Failed to load appointments from server: $e');
    }
  }

  Future<void> fetchPrescriptions({String? patientId}) async {
    try {
      final uri = (patientId != null && patientId.isNotEmpty)
          ? Uri.parse('${ApiConfig.prescriptionsUrl}?patientId=$patientId')
          : Uri.parse(ApiConfig.prescriptionsUrl);
      final res = await http.get(uri).timeout(const Duration(seconds: 4));

      if (res.statusCode == 200) {
        final data = json.decode(res.body);
        if (data['success'] == true && data['prescriptions'] is List) {
          final List list = data['prescriptions'];
          if (list.isNotEmpty) {
            _prescriptions = list.map((item) {
              final medsRaw = (item['medications'] as List?) ?? [];
              final meds = medsRaw.map((m) {
                return MedicationItem(
                  name: m['name'] ?? 'Medication',
                  dosage: m['dosage'] ?? '',
                  frequency: m['frequency'] ?? '',
                  duration: m['duration'] ?? '',
                  instructions: m['instructions'] ?? 'Take as prescribed',
                );
              }).toList();

              return PrescriptionModel(
                id: item['id'] ?? '',
                doctorName: item['doctorName'] ?? 'Doctor',
                date: item['date'] ?? '',
                status: item['status'] ?? 'Active',
                notes: item['notes'],
                medications: meds,
              );
            }).toList();
            notifyListeners();
          }
        }
      }
    } catch (e) {
      debugPrint('[PatientDataService] Failed to load prescriptions from server: $e');
    }
  }

  Future<void> fetchRecords({String? patientId}) async {
    try {
      final uri = (patientId != null && patientId.isNotEmpty)
          ? Uri.parse('${ApiConfig.recordsUrl}?patientId=$patientId')
          : Uri.parse(ApiConfig.recordsUrl);
      final res = await http.get(uri).timeout(const Duration(seconds: 4));

      if (res.statusCode == 200) {
        final data = json.decode(res.body);
        if (data['success'] == true && data['records'] is List) {
          final List list = data['records'];
          if (list.isNotEmpty) {
            _records = list.map((item) {
              return MedicalRecordModel(
                id: item['id'] ?? '',
                doctorName: item['doctorName'] ?? 'Doctor',
                department: item['department'] ?? 'General Medicine',
                date: item['date'] ?? '',
                diagnosis: item['diagnosis'] ?? 'Diagnosis',
                clinicalNotes: item['clinicalNotes'] ?? '',
                treatmentPlan: item['treatmentPlan'] ?? '',
              );
            }).toList();
            notifyListeners();
          }
        }
      }
    } catch (e) {
      debugPrint('[PatientDataService] Failed to load records from server: $e');
    }
  }

  Future<void> fetchReports({String? patientId}) async {
    try {
      final uri = (patientId != null && patientId.isNotEmpty)
          ? Uri.parse('${ApiConfig.reportsUrl}?patientId=$patientId')
          : Uri.parse(ApiConfig.reportsUrl);
      final res = await http.get(uri).timeout(const Duration(seconds: 4));

      if (res.statusCode == 200) {
        final data = json.decode(res.body);
        if (data['success'] == true && data['reports'] is List) {
          final List list = data['reports'];
          if (list.isNotEmpty) {
            _reports = list.map((item) {
              return DiagnosticReportModel(
                id: item['id'] ?? '',
                testName: item['testName'] ?? 'Diagnostic Test',
                category: item['category'] ?? 'General',
                date: item['date'] ?? '',
                status: item['status'] ?? 'Reviewed',
                summary: item['summary'] ?? '',
              );
            }).toList();
            notifyListeners();
          }
        }
      }
    } catch (e) {
      debugPrint('[PatientDataService] Failed to load reports from server: $e');
    }
  }
}
