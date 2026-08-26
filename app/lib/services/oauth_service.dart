import 'dart:async';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:clerk_auth/clerk_auth.dart' as clerk;
import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:url_launcher/url_launcher.dart';
import '../widgets/oauth_webview_dialog.dart';

/// Helper service for executing OAuth SSO flows (such as Google Sign-In)
/// reliably in Flutter with Clerk, including automatic transfer from sign-up
/// to sign-in (or vice versa), session activation, and state propagation.
class OAuthService {
  /// Initiates and completes Google OAuth SSO for the user.
  static Future<bool> signInWithGoogle(
    BuildContext context,
    ClerkAuthState authState, {
    void Function(String errorMessage)? onError,
  }) async {
    try {
      final redirectUri = Uri.parse("clerk://oauth_callback");

      // 1. Initiate OAuth Sign In
      try {
        await authState.oauthSignIn(
          strategy: clerk.Strategy.oauthGoogle,
          redirect: redirectUri,
        );
      } catch (_) {
        // Fallback to oauthSignUp if oauthSignIn indicates user does not exist yet
      }

      var authUrl = authState.client.signIn?.firstFactorVerification?.externalVerificationRedirectUrl;

      // If no verification URL on signIn, attempt signUp
      if (authUrl == null || authUrl.isEmpty) {
        try {
          await authState.attemptSignUp(
            strategy: clerk.Strategy.oauthGoogle,
            redirectUrl: redirectUri.toString(),
          );
          authUrl = authState.client.signUp?.verifications.values
              .map((v) => v.externalVerificationRedirectUrl)
              .whereType<String>()
              .firstOrNull;
        } catch (_) {}
      }

      if (authUrl == null || authUrl.isEmpty) {
        throw "Could not initiate Google authentication. Please check your network and Clerk configuration.";
      }

      final uri = Uri.parse(authUrl);

      String? callbackResult;

      if (kIsWeb) {
        // On web, launch URL externally
        await launchUrl(uri, mode: LaunchMode.platformDefault);
        return true;
      } else {
        if (!context.mounted) return false;
        // On mobile (Android / iOS / desktop), display custom OAuth dialog with custom user-agent
        callbackResult = await showDialog<String>(
          context: context,
          useSafeArea: false,
          useRootNavigator: true,
          builder: (ctx) => OAuthWebViewDialog(
            initialUrl: uri,
            title: "Sign in with Google",
          ),
        );
      }

      if (callbackResult != null && callbackResult.isNotEmpty) {
        final callbackUri = Uri.parse(callbackResult);
        final token = callbackUri.queryParameters["rotating_token_nonce"];

        if (token != null && token.isNotEmpty) {
          await authState.completeOAuthSignIn(token: token);
        }

        // Check if the user needs to be transferred (e.g. from sign-in to sign-up)
        if (authState.client.signIn?.isTransferable == true ||
            authState.client.signUp?.isTransferable == true) {
          await authState.transfer();
        }

        // Refresh client to fetch active sessions and user data
        await authState.refreshClient();

        // If an active session is present but user not populated, activate the session
        final session = authState.client.activeSession ??
            (authState.client.sessions.isNotEmpty ? authState.client.sessions.first : null);
        if (session != null && authState.client.user == null) {
          await authState.activate(session);
          await authState.refreshClient();
        }

        // Trigger update to notify ClerkAuthBuilder
        authState.update();
        return true;
      }

      return false;
    } catch (e) {
      final message = e.toString().replaceAll("Exception:", "").trim();
      onError?.call(message);
      return false;
    }
  }
}
