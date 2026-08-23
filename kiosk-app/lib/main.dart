import 'package:flutter/material.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:clerk_flutter/clerk_flutter.dart';
import 'config/clerk_config.dart';
import 'screens/auth/login_screen.dart';
import 'screens/home/kiosk_home_screen.dart';

/// Jivyya Patient Kiosk Application Entrypoint
///
/// NOTE ON CLERK FLUTTER SDK MATURITY:
/// Clerk's Flutter SDK (`clerk_flutter` and `clerk_auth`) is community-maintained
/// and currently in beta. Expected behaviors:
/// 1. State changes are managed by `ClerkAuth` and `ClerkAuthBuilder`.
/// 2. User sessions and authentication tokens are synchronized automatically with Clerk.
/// 3. Cross-platform support: Android & Web.
void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Attempt to load .env configuration (if present)
  try {
    await dotenv.load(fileName: ".env");
  } catch (_) {
    // If .env is missing or invalid, fallback safely to --dart-define or defaults
  }

  runApp(const JivyyaKioskApp());
}

class JivyyaKioskApp extends StatelessWidget {
  const JivyyaKioskApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ClerkAuth(
      config: ClerkAuthConfig(
        publishableKey: ClerkConfig.publishableKey,
      ),
      child: MaterialApp(
        title: 'Jivyya Patient Kiosk',
        debugShowCheckedModeBanner: false,
        theme: ThemeData(
          useMaterial3: true,
          colorScheme: ColorScheme.fromSeed(
            seedColor: const Color(0xFF0284C7),
            primary: const Color(0xFF0284C7),
          ),
          textTheme: GoogleFonts.interTextTheme(
            ThemeData.light().textTheme,
          ),
        ),
        home: ClerkAuthBuilder(
          signedInBuilder: (context, authState) =>
              KioskHomeScreen(user: authState.user),
          signedOutBuilder: (context, authState) => const LoginScreen(),
        ),
      ),
    );
  }
}
