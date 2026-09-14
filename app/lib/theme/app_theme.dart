import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// JIVYYA Unified Healthcare Design System Tokens for Flutter
class AppTheme {
  // Website-aligned JIVYYA atmosphere: warm ivory, deep petrol, and teal.
  static const Color primarySky = Color(0xFF14A99D);
  static const Color primaryDark = Color(0xFF0B302C);
  static const Color primaryLight = Color(0xFFEDF8F6);

  // Clinical Colors
  static const Color clinicalTeal = Color(0xFF103733);
  static const Color clinicalLight = Color(0xFFD6EFEB);

  // Role Badge Colors
  static const Color doctorBlue = Color(0xFF2563EB);
  static const Color adminViolet = Color(0xFF7C3AED);
  static const Color patientEmerald = Color(0xFF059669);

  // Feedback Colors
  static const Color successGreen = Color(0xFF16A34A);
  static const Color warningAmber = Color(0xFFD97706);
  static const Color errorRed = Color(0xFFDC2626);
  static const Color infoBlue = Color(0xFF0284C7);

  // Neutrals
  static const Color bgPage = Color(0xFFF5F1E8);
  static const Color bgSurface = Color(0xFFFFFFFF);
  static const Color textPrimary = Color(0xFF111715);
  static const Color textSecondary = Color(0xFF53615D);
  static const Color borderLight = Color(0xFFDDE3DF);

  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: bgPage,
      colorScheme: ColorScheme.fromSeed(
        seedColor: primarySky,
        primary: primarySky,
        secondary: clinicalTeal,
        surface: bgSurface,
      ),
      textTheme: GoogleFonts.interTextTheme(
        ThemeData.light().textTheme,
      ).apply(
        bodyColor: textPrimary,
        displayColor: textPrimary,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: bgSurface,
        foregroundColor: textPrimary,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
      ),
      cardTheme: CardThemeData(
        color: bgSurface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: borderLight, width: 1),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primarySky,
          foregroundColor: Colors.white,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(10),
          ),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
          textStyle: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14),
        ),
      ),
    );
  }
}
