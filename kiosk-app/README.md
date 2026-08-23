# Jivyya Patient Kiosk App (Flutter)

Patient-facing kiosk application built with Flutter, targeting Android tablets and Web. Integrated with Clerk for authentication and user identification.

---

## ⚠️ Clerk Flutter SDK Maturity Notice
The Clerk Flutter SDK (`clerk_flutter` and `clerk_auth`) is community-maintained and currently in **beta**.
- Repository: [clerk-community/clerk-sdk-flutter](https://github.com/clerk-community/clerk-sdk-flutter)
- Note: Minor API signatures may change in future updates prior to v1.0. All interactions in this project are wrapped under `lib/services/auth_service.dart` and `lib/config/clerk_config.dart`.

---

## Project Structure

```
kiosk-app/
├── lib/
│   ├── config/
│   │   └── clerk_config.dart       # Publishable key resolver (.env and --dart-define)
│   ├── models/
│   │   └── user_role.dart          # Role enum & metadata parser
│   ├── screens/
│   │   ├── auth/
│   │   │   └── login_screen.dart   # Patient sign-in screen
│   │   └── home/
│   │       └── kiosk_home_screen.dart # Kiosk dashboard & dynamic role badge
│   ├── services/
│   │   └── auth_service.dart       # Metadata & user extraction helpers
│   ├── widgets/
│   │   └── custom_app_bar.dart     # Kiosk header & brand
│   └── main.dart                   # App entrypoint & ClerkAuth provider
├── .env.example
├── pubspec.yaml
└── README.md
```

---

## Prerequisites
- Flutter SDK (3.16+)
- Chrome (for web testing) or Android device / emulator

---

## Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Replace `pk_test_placeholder_key_here` with your actual Clerk Publishable Key:
   ```env
   CLERK_PUBLISHABLE_KEY=pk_test_your_actual_key
   ```

---

## Running the Kiosk App

### Run on Web (Chrome)
```bash
flutter run -d chrome
```

### Run on Android
```bash
flutter run -d android
```

### Run with Compile-time Key Override
```bash
flutter run -d chrome --dart-define=CLERK_PUBLISHABLE_KEY=pk_test_your_actual_key
```
