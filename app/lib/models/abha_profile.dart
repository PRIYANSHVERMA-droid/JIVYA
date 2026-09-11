/// Parsed profile details returned by the Eka Care ABHA login widget.
///
/// Mirrors the ABHA metadata written into Clerk `publicMetadata` by the
/// website's `/api/auth/abdm/complete-login` endpoint.
class AbhaProfile {
  final String abhaAddress;
  final String abhaNumber;
  final String fullName;
  final String gender;
  final String dob;
  final String mobile;

  const AbhaProfile({
    this.abhaAddress = '',
    this.abhaNumber = '',
    this.fullName = '',
    this.gender = '',
    this.dob = '',
    this.mobile = '',
  });

  /// Primary identifier (prefers ABHA Address over ABHA Number).
  String get identifier => abhaAddress.isNotEmpty ? abhaAddress : abhaNumber;

  /// Whether a usable ABHA identifier was captured.
  bool get hasIdentifier => identifier.isNotEmpty;

  Map<String, dynamic> toJson() => {
        'abhaAddress': abhaAddress,
        'abhaNumber': abhaNumber,
        'fullName': fullName,
        'gender': gender,
        'dob': dob,
        'mobile': mobile,
      };
}