/// User role classification across the Jivyya ecosystem.
enum UserRole {
  patient,
  doctor,
  admin,
  unknown;

  /// Parse a string role (from Clerk publicMetadata) into a [UserRole].
  static UserRole fromString(String? roleString) {
    if (roleString == null) return UserRole.patient; // Default for patient users
    switch (roleString.trim().toLowerCase()) {
      case 'doctor':
        return UserRole.doctor;
      case 'admin':
        return UserRole.admin;
      case 'patient':
        return UserRole.patient;
      default:
        return UserRole.unknown;
    }
  }

  /// Human-readable display label
  String get displayName {
    switch (this) {
      case UserRole.patient:
        return 'Patient';
      case UserRole.doctor:
        return 'Doctor';
      case UserRole.admin:
        return 'Administrator';
      case UserRole.unknown:
        return 'Unassigned Role';
    }
  }

  /// Color hex representation for UI badges
  int get colorValue {
    switch (this) {
      case UserRole.patient:
        return 0xFF059669; // Emerald 600
      case UserRole.doctor:
        return 0xFF2563EB; // Blue 600
      case UserRole.admin:
        return 0xFF7C3AED; // Violet 600
      case UserRole.unknown:
        return 0xFFD97706; // Amber 600
    }
  }
}
