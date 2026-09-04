import "package:flutter/material.dart";
import "package:clerk_auth/clerk_auth.dart";
import "package:clerk_flutter/clerk_flutter.dart";
import "../../services/auth_service.dart";
import "../../theme/app_theme.dart";
import "security_privacy_screen.dart";

class ProfileScreen extends StatelessWidget {
  final User? user;

  const ProfileScreen({super.key, this.user});

  @override
  Widget build(BuildContext context) {
    final role = AuthService.getUserRole(user);
    final email = AuthService.getUserEmail(user);
    final name = AuthService.getUserDisplayName(user);

    return Scaffold(
      appBar: AppBar(
        title: const Text(
          "My Profile & Account",
          style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            Center(
              child: Column(
                children: [
                  CircleAvatar(
                    radius: 36,
                    backgroundColor: AppTheme.primaryLight,
                    child: Text(
                      name.isNotEmpty ? name[0].toUpperCase() : "P",
                      style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: AppTheme.primarySky),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    name,
                    style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    email,
                    style: const TextStyle(fontSize: 13, color: AppTheme.textSecondary),
                  ),
                  const SizedBox(height: 8),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                    decoration: BoxDecoration(
                      color: const Color(0xFFECFDF5),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      "ROLE: ${role.displayName.toUpperCase()}",
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                        color: AppTheme.patientEmerald,
                      ),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 28),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppTheme.borderLight),
              ),
              child: Column(
                children: [
                  _buildProfileRow("User ID", user?.id ?? "N/A"),
                  const Divider(height: 20, color: Color(0xFFF1F5F9)),
                  _buildProfileRow("Authentication", "Clerk JWT Verified"),
                  const Divider(height: 20, color: Color(0xFFF1F5F9)),
                  _buildProfileRow("Medical Record #", "MRN-PAT-001"),
                ],
              ),
            ),
            const SizedBox(height: 16),
            Card(
              child: ListTile(
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (context) => const SecurityPrivacyScreen(),
                    ),
                  );
                },
                leading: Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: const Color(0xFFECFDF5),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: const Icon(
                    Icons.shield_outlined,
                    color: AppTheme.patientEmerald,
                    size: 20,
                  ),
                ),
                title: const Text(
                  "Security, Privacy & Consent",
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700),
                ),
                subtitle: const Text(
                  "Consent, ABHA ID, doctor sharing & sessions",
                  style: TextStyle(fontSize: 11, color: AppTheme.textSecondary),
                ),
                trailing: const Icon(
                  Icons.arrow_forward_ios_rounded,
                  size: 14,
                  color: AppTheme.textSecondary,
                ),
              ),
            ),
            const SizedBox(height: 20),
            SizedBox(
              width: double.infinity,
              height: 48,
              child: OutlinedButton.icon(
                onPressed: () async {
                  final auth = ClerkAuth.of(context);
                  try {
                    await auth.signOut();
                  } catch (e) {
                    if (context.mounted) {
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(content: Text("Error logging out: $e")),
                      );
                    }
                  }
                },
                icon: const Icon(Icons.logout_rounded, color: AppTheme.errorRed, size: 18),
                label: const Text(
                  "Sign Out",
                  style: TextStyle(color: AppTheme.errorRed, fontWeight: FontWeight.w600),
                ),
                style: OutlinedButton.styleFrom(
                  side: const BorderSide(color: Color(0xFFFCA5A5)),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildProfileRow(String label, String value) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(label, style: const TextStyle(fontSize: 13, color: AppTheme.textSecondary)),
        Flexible(
          child: Text(
            value,
            textAlign: TextAlign.right,
            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.textPrimary),
          ),
        ),
      ],
    );
  }
}
