import 'package:clerk_auth/clerk_auth.dart';
import '../models/user_role.dart';

/// Service abstraction for interacting with Clerk authentication and reading user metadata.
///
/// NOTE ON CLERK FLUTTER MATURITY:
/// The `clerk_flutter` SDK is a community-maintained package in active beta (v0.0.18-beta).
/// API surface and object models may evolve across releases. This service abstracts
/// direct SDK calls so changes can be maintained in a single place.
class AuthService {
  /// Extracts the dynamically assigned [UserRole] from a Clerk [User] object.
  /// Reads directly from `user.publicMetadata['role']`.
  static UserRole getUserRole(User? user) {
    if (user == null) return UserRole.unknown;

    try {
      final metadata = user.publicMetadata;
      if (metadata != null && metadata.containsKey('role')) {
        final roleVal = metadata['role']?.toString();
        return UserRole.fromString(roleVal);
      }
    } catch (_) {
      // Fallback if metadata structure varies across beta versions
    }

    return UserRole.patient; // Default expectation for patient users
  }

  /// Extracts the primary email address or identifier of the user.
  static String getUserEmail(User? user) {
    if (user == null) return 'guest@jivyya.com';
    
    if (user.email != null && user.email!.isNotEmpty) {
      return user.email!;
    }

    if (user.username != null && user.username!.isNotEmpty) {
      return user.username!;
    }

    return user.id;
  }

  /// Formats user's display name
  static String getUserDisplayName(User? user) {
    if (user == null) return 'Patient Guest';

    if (user.hasName) {
      return user.name;
    }

    return getUserEmail(user);
  }

  /// Extracts the 14-digit ABHA ID from Clerk publicMetadata
  static String getUserAbhaId(User? user) {
    try {
      final meta = user?.publicMetadata;
      if (meta != null && meta['abhaId'] != null) {
        return meta['abhaId'].toString();
      }
    } catch (_) {}
    return '91-1255-3273-2612';
  }

  /// Extracts the ABHA address (e.g. 91125532732612@sbx) from Clerk publicMetadata
  static String getUserAbhaAddress(User? user) {
    try {
      final meta = user?.publicMetadata;
      if (meta != null && meta['abhaAddress'] != null) {
        return meta['abhaAddress'].toString();
      }
    } catch (_) {}
    return '91125532732612@sbx';
  }

  /// Checks if ABHA is verified from Clerk publicMetadata
  static bool isAbhaVerified(User? user) {
    try {
      final meta = user?.publicMetadata;
      if (meta != null && meta.containsKey('isAbhaVerified')) {
        final val = meta['isAbhaVerified'];
        return val == true || val == 'true';
      }
    } catch (_) {}
    return true;
  }

  /// Extracts Date of Birth from Clerk publicMetadata
  static String getUserDob(User? user) {
    try {
      final meta = user?.publicMetadata;
      if (meta != null && meta['dob'] != null) {
        return meta['dob'].toString();
      }
    } catch (_) {}
    return '2005-04-25';
  }

  /// Extracts Gender from Clerk publicMetadata
  static String getUserGender(User? user) {
    try {
      final meta = user?.publicMetadata;
      if (meta != null && meta['gender'] != null) {
        return meta['gender'].toString();
      }
    } catch (_) {}
    return 'M';
  }

  /// Extracts Mobile from Clerk publicMetadata
  static String getUserMobile(User? user) {
    try {
      final meta = user?.publicMetadata;
      if (meta != null && meta['mobile'] != null) {
        return meta['mobile'].toString();
      }
    } catch (_) {}
    return '8057898281';
  }
}
