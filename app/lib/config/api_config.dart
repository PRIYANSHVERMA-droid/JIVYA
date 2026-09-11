import 'dart:io' show Platform;
import 'package:flutter/foundation.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

/// Configuration management for Jivyya REST & MongoDB API backend.
class ApiConfig {
  static String get baseUrl {
    // 1. Compiler define
    const fromDefine = String.fromEnvironment('API_BASE_URL', defaultValue: '');
    if (fromDefine.isNotEmpty) {
      return fromDefine;
    }

    // 2. .env file
    final fromDotEnv = dotenv.env['API_BASE_URL'];
    if (fromDotEnv != null && fromDotEnv.isNotEmpty) {
      return fromDotEnv;
    }

    // 3. Platform-aware defaults
    if (!kIsWeb) {
      try {
        if (Platform.isAndroid) {
          return 'http://10.0.2.2:3000';
        }
      } catch (_) {}
    }

    return 'http://localhost:3000';
  }

  static String get documentsUploadUrl => '$baseUrl/api/documents/upload';
  static String get documentsUrl => '$baseUrl/api/documents';
  static String documentUrl(String id) => '$baseUrl/api/documents/$id';
  static String fileStreamUrl(String id) => '$baseUrl/api/files/$id';

  static String get appointmentsUrl => '$baseUrl/api/data/appointments';
  static String get prescriptionsUrl => '$baseUrl/api/data/prescriptions';
  static String get recordsUrl => '$baseUrl/api/data/records';
  static String get reportsUrl => '$baseUrl/api/data/reports';
  static String get intakeUrl => '$baseUrl/api/data/intake';
  static String get seedUrl => '$baseUrl/api/data/seed';
}
