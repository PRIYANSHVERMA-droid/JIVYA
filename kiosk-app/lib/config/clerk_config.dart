import 'package:flutter_dotenv/flutter_dotenv.dart';

/// Configuration management for Clerk authentication in the Jivyya Kiosk App.
///
/// Keys are obtained from Clerk Dashboard > API Keys (Manual Setup).
/// Loaded securely from .env file or --dart-define compiler arguments.
class ClerkConfig {
  static const String _defaultPublishableKey = 'pk_test_placeholder_key_here';
  static const String _defaultSecretKey = 'sk_test_placeholder_key_here';

  /// Returns the configured Clerk Publishable Key (used for client SDK and frontend auth).
  static String get publishableKey {
    const fromEnv = String.fromEnvironment('CLERK_PUBLISHABLE_KEY', defaultValue: '');
    if (fromEnv.isNotEmpty) {
      return fromEnv;
    }

    final fromDotEnv = dotenv.env['CLERK_PUBLISHABLE_KEY'];
    if (fromDotEnv != null && fromDotEnv.isNotEmpty) {
      return fromDotEnv;
    }

    return _defaultPublishableKey;
  }

  /// Returns the optional Clerk Secret Key (used only if making direct server/backend administrative calls).
  static String get secretKey {
    const fromEnv = String.fromEnvironment('CLERK_SECRET_KEY', defaultValue: '');
    if (fromEnv.isNotEmpty) {
      return fromEnv;
    }

    final fromDotEnv = dotenv.env['CLERK_SECRET_KEY'];
    if (fromDotEnv != null && fromDotEnv.isNotEmpty) {
      return fromDotEnv;
    }

    return _defaultSecretKey;
  }

  /// Whether the current publishable key is the unconfigured placeholder
  static bool get isPlaceholder =>
      publishableKey == _defaultPublishableKey || publishableKey.isEmpty;
}
