import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// JIVYYA Clinical Vitality Design System Tokens for Flutter
/// Harmonizes organic holistic AYUSH medicine with exacting clinical clarity.
class AppTheme {
  // Clinical Vitality Primary Palette
  static const Color primary = Color(0xFF00513C);
  static const Color primaryForest = Color(0xFF176B52);
  static const Color primaryContainer = Color(0xFF176B52);
  static const Color onPrimaryContainer = Color(0xFF9BE9C9);
  static const Color primaryLight = Color(0xFFDDEDE5); // Soft Sage
  static const Color primaryFixed = Color(0xFFA4F2D2);

  // Secondary & Accent Palette
  static const Color secondary = Color(0xFF006B54);
  static const Color secondaryEmerald = Color(0xFF45A98B);
  static const Color secondaryContainer = Color(0xFFD6E6DE);
  static const Color onSecondaryContainer = Color(0xFF007058);

  // Tertiary
  static const Color tertiary = Color(0xFF00513F);
  static const Color tertiaryFixed = Color(0xFF93F5D3);
  static const Color tertiaryContainer = Color(0xFF53625C);

  // Surfaces & Containers
  static const Color bgPage = Color(0xFFF7F8F5); // Warm paper-white canvas
  static const Color bgSurface = Color(0xFFFFFFFF); // Card surface
  static const Color surfaceContainerLowest = Color(0xFFFFFFFF);
  static const Color surfaceContainerLow = Color(0xFFE9F7EF);
  static const Color surfaceContainer = Color(0xFFE3F1E9);
  static const Color surfaceContainerHigh = Color(0xFFDDEBE3);
  static const Color surfaceContainerHighest = Color(0xFFD8E6DE);
  static const Color surfaceDim = Color(0xFFCFDDD5);
  static const Color aiContentFill = Color(0xFFEEF4F1);

  // Typography Colors
  static const Color textPrimary = Color(0xFF121E19); // High contrast botanical slate
  static const Color textSecondary = Color(0xFF53625B); // Muted clinical subheaders
  static const Color textVariant = Color(0xFF3F4944);
  static const Color outline = Color(0xFF6F7974);
  static const Color borderLight = Color(0xFFE3E8E2);
  static const Color outlineVariant = Color(0xFFBEC9C2);

  // Status & Feedback Tokens
  static const Color warningContainer = Color(0xFFFFF4E0);
  static const Color warningText = Color(0xFFB26A00);
  static const Color warningAmber = Color(0xFFD97706);
  static const Color criticalContainer = Color(0xFFFDECEA);
  static const Color errorContainer = Color(0xFFFFDAD6);
  static const Color criticalText = Color(0xFFB3261E);
  static const Color errorRed = Color(0xFFBA1A1A);
  static const Color successGreen = Color(0xFF16A34A);
  static const Color infoBlue = Color(0xFF0284C7);

  // Legacy mappings for existing components
  static const Color primarySky = primaryForest;
  static const Color primaryDark = primary;
  static const Color clinicalTeal = primary;
  static const Color clinicalLight = primaryLight;
  static const Color doctorBlue = Color(0xFF2563EB);
  static const Color adminViolet = Color(0xFF7C3AED);
  static const Color patientEmerald = Color(0xFF059669);

  // Gradients
  static const LinearGradient heroGradient = LinearGradient(
    colors: [primary, primaryContainer, tertiary],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient cardAccentGradient = LinearGradient(
    colors: [Color(0xFFEFFDF4), Color(0xFFFFFFFF)],
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
  );

  // Shadows
  static const BoxShadow cardShadow = BoxShadow(
    color: Color(0x0A17231E),
    blurRadius: 8,
    offset: Offset(0, 1),
  );

  static const BoxShadow elevationShadow = BoxShadow(
    color: Color(0x1217231E),
    blurRadius: 16,
    offset: Offset(0, 4),
  );

  static ThemeData get lightTheme {
    final baseTextTheme = GoogleFonts.interTextTheme();

    return ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: bgPage,
      colorScheme: const ColorScheme(
        brightness: Brightness.light,
        primary: primaryForest,
        onPrimary: Colors.white,
        primaryContainer: primaryContainer,
        onPrimaryContainer: onPrimaryContainer,
        secondary: secondary,
        onSecondary: Colors.white,
        secondaryContainer: secondaryContainer,
        onSecondaryContainer: onSecondaryContainer,
        tertiary: tertiary,
        onTertiary: Colors.white,
        error: errorRed,
        onError: Colors.white,
        errorContainer: errorContainer,
        onErrorContainer: criticalText,
        surface: bgSurface,
        onSurface: textPrimary,
        surfaceContainerLow: surfaceContainerLow,
        surfaceContainer: surfaceContainer,
        surfaceContainerHigh: surfaceContainerHigh,
        surfaceContainerHighest: surfaceContainerHighest,
        outline: outline,
        outlineVariant: borderLight,
      ),
      textTheme: baseTextTheme.copyWith(
        displayLarge: baseTextTheme.displayLarge?.copyWith(
          fontSize: 32,
          fontWeight: FontWeight.w700,
          color: textPrimary,
          letterSpacing: -0.5,
        ),
        headlineLarge: baseTextTheme.headlineLarge?.copyWith(
          fontSize: 26,
          fontWeight: FontWeight.w600,
          color: textPrimary,
          letterSpacing: -0.3,
        ),
        headlineMedium: baseTextTheme.headlineMedium?.copyWith(
          fontSize: 22,
          fontWeight: FontWeight.w600,
          color: textPrimary,
          letterSpacing: -0.2,
        ),
        headlineSmall: baseTextTheme.headlineSmall?.copyWith(
          fontSize: 18,
          fontWeight: FontWeight.w600,
          color: textPrimary,
          letterSpacing: -0.1,
        ),
        titleMedium: baseTextTheme.titleMedium?.copyWith(
          fontSize: 16,
          fontWeight: FontWeight.w600,
          color: textPrimary,
        ),
        bodyLarge: baseTextTheme.bodyLarge?.copyWith(
          fontSize: 16,
          fontWeight: FontWeight.w400,
          color: textPrimary,
        ),
        bodyMedium: baseTextTheme.bodyMedium?.copyWith(
          fontSize: 14,
          fontWeight: FontWeight.w400,
          color: textPrimary,
        ),
        bodySmall: baseTextTheme.bodySmall?.copyWith(
          fontSize: 13,
          fontWeight: FontWeight.w400,
          color: textSecondary,
        ),
        labelLarge: baseTextTheme.labelLarge?.copyWith(
          fontSize: 14,
          fontWeight: FontWeight.w600,
          color: textPrimary,
        ),
        labelMedium: baseTextTheme.labelMedium?.copyWith(
          fontSize: 12,
          fontWeight: FontWeight.w500,
          color: textSecondary,
        ),
        labelSmall: baseTextTheme.labelSmall?.copyWith(
          fontSize: 11,
          fontWeight: FontWeight.w600,
          color: textSecondary,
        ),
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
          borderRadius: BorderRadius.circular(16),
          side: const BorderSide(color: borderLight, width: 1),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primaryForest,
          foregroundColor: Colors.white,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
          textStyle: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: bgSurface,
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: borderLight, width: 1),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: borderLight, width: 1),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: primaryForest, width: 1.5),
        ),
      ),
    );
  }
}
