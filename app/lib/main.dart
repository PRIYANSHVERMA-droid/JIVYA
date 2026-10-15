import 'package:flutter/material.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:clerk_auth/clerk_auth.dart' as clerk;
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
          home: const AuthGate(),
        ),
      ),
    );
  }
}

/// Dynamic Authentication Gate
///
/// Reliably resolves user session state across Clerk SDK beta data models,
/// activates pending sessions upon successful login, and guarantees the app
/// does not get stuck on a persistent loading spinner.
class AuthGate extends StatefulWidget {
  const AuthGate({super.key});

  @override
  State<AuthGate> createState() => _AuthGateState();
}

class _AuthGateState extends State<AuthGate> {
  bool _isActivating = false;

  @override
  Widget build(BuildContext context) {
    final authState = ClerkAuth.of(context);

    // 1. Initial boot: show loading indicator while Clerk initializes from cache/network
    if (authState.isNotAvailable) {
      return const _AuthLoadingScreen();
    }

    // 2. Resolve user across all possible Clerk state locations
    final clerk.User? user = authState.client.user ??
        authState.user ??
        (authState.client.sessions.isNotEmpty
            ? authState.client.sessions.first.user
            : null);

    // 3. If an active session exists in client.sessions but activeSession / client.user is null,
    // ensure the session is touched/activated asynchronously
    if (user != null && authState.client.user == null && !_isActivating) {
      final session = authState.client.activeSession ??
          (authState.client.sessions.isNotEmpty
              ? authState.client.sessions.first
              : null);
      if (session != null) {
        _isActivating = true;
        WidgetsBinding.instance.addPostFrameCallback((_) async {
          try {
            await authState.activate(session);
            await authState.refreshClient();
          } catch (_) {
          } finally {
            if (mounted) {
              setState(() => _isActivating = false);
            }
          }
        });
      }
    }

    // 4. When authenticated, render HomeScreen
    if (user != null) {
      return HomeScreen(user: user);
    }

    // 5. When signed out or in the process of signing in, display LoginScreen
    return const LoginScreen();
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