import 'package:flutter/material.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:provider/provider.dart';
import 'config/clerk_config.dart';
import 'screens/auth/login_screen.dart';
import 'screens/home/home_screen.dart';
import 'services/document_service.dart';
import 'services/patient_data_service.dart';
import 'services/intake_service.dart';
import 'services/assistant_service.dart';
import 'theme/app_theme.dart';

/// JIVYYA Mobile & Web Patient Application Entrypoint
void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  try {
    await dotenv.load(fileName: ".env");
  } catch (_) {
    // If .env is missing or invalid, fallback safely to --dart-define or defaults
  }

  runApp(const JivyyaApp());
}

class JivyyaApp extends StatelessWidget {
  const JivyyaApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => DocumentService()),
        ChangeNotifierProvider(create: (_) => PatientDataService()),
        ChangeNotifierProvider(create: (_) => IntakeService()),
        ChangeNotifierProvider(create: (_) => AssistantService()),
      ],
      child: ClerkAuth(
        config: ClerkAuthConfig(
          publishableKey: ClerkConfig.publishableKey,
        ),
        child: MaterialApp(
          title: "JIVYYA Health",
          debugShowCheckedModeBanner: false,
          theme: AppTheme.lightTheme,
          home: ClerkAuthBuilder(
            signedInBuilder: (context, authState) =>
                HomeScreen(user: authState.client.user ?? authState.user),
            signedOutBuilder: (context, authState) => const LoginScreen(),
            signingInBuilder: (context, authState) => const _AuthLoadingScreen(),
            signingUpBuilder: (context, authState) => const _AuthLoadingScreen(),
            builder: (context, authState) => const _AuthLoadingScreen(),
          ),
        ),
      ),
    );
  }
}

class _AuthLoadingScreen extends StatelessWidget {
  const _AuthLoadingScreen();

  @override
  Widget build(BuildContext context) {
    return const Scaffold(
      backgroundColor: AppTheme.bgPage,
      body: Center(
        child: CircularProgressIndicator(
          color: AppTheme.primarySky,
        ),
      ),
    );
  }
}