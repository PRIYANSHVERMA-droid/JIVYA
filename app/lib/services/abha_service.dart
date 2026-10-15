import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:clerk_auth/clerk_auth.dart' as clerk;
import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:http/http.dart' as http;
import 'package:url_launcher/url_launcher.dart';

import '../config/abha_config.dart';
import '../models/abha_profile.dart';
import '../widgets/abha_webview_dialog.dart';

/// Service orchestrating the ABHA (Ayushman Bharat Health Account) login flow.
///
/// 1. Opens the Eka Care ABHA widget in a WebView and captures the profile.
/// 2. Exchanges the profile for a single-use Clerk sign-in ticket via the
///    website's `/api/auth/abdm/complete-login` endpoint.
/// 3. Consumes the ticket through Clerk's `ticket` strategy to activate a
///    patient session.
class AbhaService {
  /// Recursively extracts ABHA identifiers from an arbitrary decoded JSON
  /// payload (mirrors the website's `extractAbhaDetails` helper).
  static AbhaProfile extractAbhaDetails(dynamic input) {
    dynamic parsed = input;
    if (parsed is String) {
      try {
        parsed = jsonDecode(parsed);
      } catch (_) {
        // Not JSON, leave as-is.
      }
    }

    String abhaAddress = '';
    String abhaNumber = '';
    String fullName = '';
    String gender = '';
    String dob = '';
    String mobile = '';

    void scan(dynamic obj) {
      if (obj is! Map && obj is! List) return;

      if (obj is List) {
        for (final item in obj) {
          if (item is String &&
              item.contains('@') &&
              abhaAddress.isEmpty) {
            abhaAddress = item;
          } else if (item is Map || item is List) {
            scan(item);
          }
        }
        return;
      }

      final map = obj as Map;
      String? get(List<String> keys) {
        for (final k in keys) {
          final v = map[k];
          if (v != null && v.toString().isNotEmpty) return v.toString();
        }
        return null;
      }

      if (abhaAddress.isEmpty) {
        abhaAddress = get(<String>[
              'abhaAddress',
              'abha_address',
              'phrAddress',
              'phr_address',
              'healthId',
              'health_id',
              'preferredAbhaAddress',
            ]) ??
            '';

        if (abhaAddress.isEmpty) {
          final healthIds = map['health-ids'] ?? map['health_ids'];
          if (healthIds is List && healthIds.isNotEmpty) {
            abhaAddress = healthIds.first.toString();
          }
        }
      }

      if (abhaNumber.isEmpty) {
        abhaNumber = get(<String>[
              'abhaNumber',
              'abha_number',
              'healthIdNumber',
              'health_id_number',
              'abhaId',
              'abha_id',
            ]) ??
            '';
      }

      if (fullName.isEmpty) {
        fullName = get(<String>['fln', 'name', 'fullName', 'full_name']) ?? '';
        if (fullName.isEmpty) {
          final fn = get(<String>['fn', 'first_name']);
          final ln = get(<String>['ln', 'last_name']);
          if (fn != null) fullName = ln != null ? '$fn $ln' : fn;
        }
      }

      if (gender.isEmpty) {
        gender = get(<String>['gen', 'gender']) ?? '';
      }

      if (dob.isEmpty) {
        dob = get(<String>['dob', 'date_of_birth']) ?? '';
      }

      if (mobile.isEmpty) {
        mobile = get(<String>['mobile']) ?? '';
      }

      for (final val in map.values) {
        if (val is Map || val is List) {
          scan(val);
        } else if (val is String) {
          if (abhaAddress.isEmpty && val.contains('@') && !val.contains(' ')) {
            abhaAddress = val;
          }
          if (abhaNumber.isEmpty &&
              RegExp(r'^\d{2}-\d{4}-\d{4}-\d{4}$').hasMatch(val)) {
            abhaNumber = val;
          }
        }
      }
    }

    scan(parsed);

    return AbhaProfile(
      abhaAddress: abhaAddress,
      abhaNumber: abhaNumber,
      fullName: fullName,
      gender: gender,
      dob: dob,
      mobile: mobile,
    );
  }

  /// Exchanges an ABHA profile for a single-use Clerk sign-in ticket.
  static Future<String> requestClerkTicket(Map<String, dynamic> payload) async {
    final base = AbhaConfig.apiBaseUrl;
    if (base.isEmpty) {
      throw 'API_BASE_URL is not configured. Set it in .env to your JIVYYA website URL.';
    }

    final uri = Uri.parse('$base/api/auth/abdm/complete-login');
    final response = await http.post(
      uri,
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'profile': payload}),
    );

    final Map<String, dynamic> data = jsonDecode(response.body);
    if (response.statusCode == 200 && data['token'] is String) {
      return data['token'] as String;
    }

    final error = data['error'];
    throw (error is String && error.isNotEmpty)
        ? error
        : 'Failed to issue ABHA login ticket (${response.statusCode}).';
  }

  /// Completes the Clerk sign-in using the ABHA sign-in ticket strategy.
  static Future<void> _completeTicketSignIn(
    ClerkAuthState authState,
    String ticket,
  ) async {
    await authState.fetchApiResponse(
      '/client/sign_ins',
      method: clerk.HttpMethod.post,
      params: {
        'strategy': 'ticket',
        'ticket': ticket,
      },
    );
    await authState.refreshClient();

    // If an active session is present but user not populated, activate the session
    final session = authState.client.activeSession ??
        (authState.client.sessions.isNotEmpty ? authState.client.sessions.first : null);
    if (session != null && authState.client.user == null) {
      await authState.activate(session);
      await authState.refreshClient();
    }

    authState.update();
  }

  /// Runs the full ABHA login flow for a patient.
  static Future<bool> signInWithAbha(
    BuildContext context,
    ClerkAuthState authState, {
    void Function(String errorMessage)? onError,
  }) async {
    try {
      if (kIsWeb) {
        final base = AbhaConfig.apiBaseUrl;
        final fallback = base.isEmpty ? 'https://jivyya.app' : base;
        await launchUrl(
          Uri.parse('$fallback/sign-in?method=abha'),
          mode: LaunchMode.platformDefault,
        );
        return false;
      }

      if (!context.mounted) return false;

      final rawJson = await showDialog<String>(
        context: context,
        useSafeArea: false,
        useRootNavigator: true,
        builder: (_) => const AbhaWebViewDialog(),
      );

      if (rawJson == null || rawJson.isEmpty) return false;

      final dynamic raw = jsonDecode(rawJson);
      final profile = extractAbhaDetails(raw);
      if (!profile.hasIdentifier) {
        throw 'ABHA verification did not return a valid ABHA Number or Address.';
      }

      final payload = <String, dynamic>{
        ...profile.toJson(),
        'raw': raw,
      };

      final ticket = await requestClerkTicket(payload);
      await _completeTicketSignIn(authState, ticket);
      return true;
    } catch (e) {
      final message = e.toString().replaceAll('Exception:', '').trim();
      onError?.call(message);
      return false;
    }
  }
}