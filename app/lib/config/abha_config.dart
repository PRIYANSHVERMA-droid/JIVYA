import 'package:flutter_dotenv/flutter_dotenv.dart';

/// Configuration management for ABHA (Ayushman Bharat Health Account) login
/// via the Eka Care ABDM SDK and the JIVYYA backend Clerk ticket endpoint.
///
/// Values are obtained from .env or --dart-define for parity with `ClerkConfig`.
class AbhaConfig {
  /// Default Eka Care ABDM client id (from client-config.md).
  static const String _defaultClientId = 'EC_1789067028716';

  /// Default ABDM environment (`production` for live patient login).
  static const String _defaultEnv = 'production';

  /// Eka Care ABDM client id used when mounting the ABHA login widget.
  static String get clientId {
    const fromEnv = String.fromEnvironment('EKA_CLIENT_ID', defaultValue: '');
    if (fromEnv.isNotEmpty) return fromEnv;

    final fromDotEnv = dotenv.env['EKA_CLIENT_ID'];
    if (fromDotEnv != null && fromDotEnv.isNotEmpty) return fromDotEnv;

    return _defaultClientId;
  }

  /// ABDM environment: `production` or `sandbox`.
  static String get env {
    const fromEnv = String.fromEnvironment('EKA_ENV', defaultValue: '');
    if (fromEnv.isNotEmpty) return fromEnv;

    final fromDotEnv = dotenv.env['EKA_ENV'];
    if (fromDotEnv != null && fromDotEnv.isNotEmpty) return fromDotEnv;

    return _defaultEnv;
  }

  /// Base URL of the Next.js website exposing `/api/auth/abdm/complete-login`.
  ///
  /// e.g. `https://your-domain.com` (no trailing slash).
  static String get apiBaseUrl {
    const fromEnv = String.fromEnvironment('API_BASE_URL', defaultValue: '');
    if (fromEnv.isNotEmpty) return fromEnv;

    final fromDotEnv = dotenv.env['API_BASE_URL'];
    if (fromDotEnv != null && fromDotEnv.isNotEmpty) return fromDotEnv;

    return '';
  }

  /// True when no backend base URL is configured.
  static bool get isApiConfigured => apiBaseUrl.isNotEmpty;
}