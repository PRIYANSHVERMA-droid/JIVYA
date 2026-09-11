# Jivyya Healthcare Monorepo

Unified healthcare ecosystem monorepo powering:
1. **`website/`**: Next.js 14+ clinical and administrative web portal with role-based dashboards (`doctor`, `admin`, `patient`).
2. **`app/`**: Flutter patient application (Android, iOS & Web).
3. **`shared/`**: Shared API contracts, role/RBAC specifications, and design system tokens.

---

## 📁 Repository Structure

```
jivyya/
├── website/                     # Next.js 14+ (App Router, TypeScript, Tailwind CSS, Clerk)
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── sign-in/[[...sign-in]]/page.tsx
│   │   │   │   └── sign-up/[[...sign-up]]/page.tsx
│   │   │   ├── dashboard/
│   │   │   │   ├── page.tsx               # Dynamic role redirector
│   │   │   │   ├── doctor/page.tsx        # Doctor clinical portal
│   │   │   │   ├── admin/page.tsx         # Admin console
│   │   │   │   └── patient/page.tsx       # Patient web portal
│   │   │   ├── unauthorized/page.tsx      # Role access denied / 403 handler
│   │   │   ├── layout.tsx                 # Root layout with ClerkProvider
│   │   │   └── page.tsx                   # Landing page
│   │   ├── middleware.ts                  # Clerk route matcher & RBAC enforcement
│   │   └── types/globals.d.ts             # CustomJwtSessionClaims typing
│   ├── .env.example                       # Web environment variables
│   └── package.json
│
├── app/                         # Flutter Patient App (Android, iOS & Web)
│   ├── lib/
│   │   ├── config/
│   │   │   └── clerk_config.dart          # Publishable key resolver (.env / --dart-define)
│   │   ├── models/
│   │   │   └── user_role.dart             # Role enum & metadata parser
│   │   ├── screens/
│   │   │   ├── auth/login_screen.dart     # Patient sign-in UI (Clerk authentication)
│   │   │   └── home/home_screen.dart      # Patient home with dynamic role & sign out
│   │   ├── services/
│   │   │   └── auth_service.dart          # Clerk metadata extraction & user parsing
│   │   ├── widgets/
│   │   │   └── custom_app_bar.dart        # Reusable app header
│   │   └── main.dart                      # ClerkAuth root provider
│   ├── .env.example                       # App environment variables
│   └── pubspec.yaml
│
├── shared/                      # Shared contracts and design tokens
│   ├── api-contract.md          # Data models, headers, and API specifications
│   ├── design-tokens.json       # Color palette, spacing, radii tokens
│   └── roles-and-auth.md        # Detailed RBAC and publicMetadata guide
│
└── README.md                    # This document
```

---

## 🔑 Clerk Authentication Setup (Manual Setup)

Both the Next.js web application and the Flutter application connect to the **SAME Clerk instance**. An account created or updated on one platform is instantly recognized by the other.

### 1. Get Your Clerk API Keys (Manual Setup)
1. Log in to your [Clerk Dashboard](https://dashboard.clerk.com).
2. Select your application (`JIVYYA`).
3. In the sidebar, navigate to **Configure > API Keys** (Manual Setup).
4. Copy:
   - **Publishable Key**: starts with `pk_test_...` (or `pk_live_...`)
   - **Secret Key**: starts with `sk_test_...` (or `sk_live_...`)

### 2. Configure Clerk Session Token (Recommended for High Performance)
To allow Next.js middleware to inspect roles without making additional backend queries:
1. In Clerk Dashboard, navigate to **Configure > Sessions**.
2. Click **Customize session token**.
3. Add the `metadata` claim template:
   ```json
   {
     "metadata": "{{user.public_metadata}}"
   }
   ```
4. Click **Save Changes**.

### 3. Role Assignment Architecture

JIVYYA uses an automated and controlled role assignment architecture via Clerk `publicMetadata.role`:

- **Automatic Patient Role Assignment (Self-Registration):**
  - When a patient registers via the normal sign-up flow (`/sign-up`), a Clerk webhook fires the `user.created` event to `/api/webhooks/clerk`.
  - The webhook handler uses Svix signature verification and updates the user's metadata to `{ publicMetadata: { role: "patient" } }`.
  - This ensures all self-registered accounts default to the `"patient"` role without manual admin intervention.

- **Controlled Doctor & Admin Role Assignment (Admin Invitations):**
  - Doctors and administrators **cannot self-assign** elevated roles.
  - An existing administrator must invite them through the Admin Portal at `/dashboard/admin/invite`.
  - The invitation endpoint (`/api/admin/invite-user`) verifies on the server side that the requester has `role === "admin"`, then creates a Clerk invitation via `clerkClient.invitations.createInvitation` with `publicMetadata: { role: <doctor | admin> }`.
  - When the invitee accepts the email invitation and creates their account, they immediately receive their pre-configured role—never defaulting to `"patient"`.

### 4. Clerk Webhook Registration (Required Setup)

To enable automatic role assignment:
1. Go to your [Clerk Dashboard](https://dashboard.clerk.com) -> **Configure** -> **Webhooks**.
2. Click **Add Endpoint**.
3. **Endpoint URL**:
   - Deployed: `https://<your-domain>/api/webhooks/clerk`
   - Local Testing: Use a tunnel tool such as ngrok (`https://<ngrok-id>.ngrok-free.app/api/webhooks/clerk`)
4. **Subscribe to events**: Select `user.created`.
5. Click **Create**.
6. Copy the **Signing Secret** (starts with `whsec_`) and set it in your `.env.local` / deployment environment as `CLERK_WEBHOOK_SIGNING_SECRET`.

---

## 🚀 Running the Next.js Website

### 1. Configure Environment Variables
In the `website/` directory, create `.env.local`:
```bash
cd website
cp .env.example .env.local
```
Edit `website/.env.local`:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_actual_publishable_key
CLERK_SECRET_KEY=sk_test_your_actual_secret_key

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/jivya
MONGODB_DB_NAME=jivya
```

### 2. Install & Start Development Server
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📱 Running the Flutter App

### 1. Configure Environment Variables
In the `app/` directory, copy `.env.example` to `.env`:
```bash
cd app
cp .env.example .env
```
Edit `app/.env`:
```env
CLERK_PUBLISHABLE_KEY=pk_test_your_actual_publishable_key
CLERK_SECRET_KEY=sk_test_your_actual_secret_key

# Backend REST & MongoDB API (http://10.0.2.2:3000 for Android emulator)
API_BASE_URL=http://localhost:3000
```

### 2. Install Packages & Run
```bash
flutter pub get

# Run on Chrome (Web)
flutter run -d chrome

# Run on Android Device / Emulator
flutter run -d android
```

---

## 🍃 MongoDB & GridFS Architecture (Images, Data & Documents)

Both the Next.js web portal and the Flutter app use MongoDB as their shared data store:
- **Binary File Storage (Images & Documents)**: Stored in the MongoDB GridFS `medical_files` bucket (`medical_files.files` and `medical_files.chunks`). Supports files of any size (JPG, PNG, HEIC, PDF) with chunk streaming.
- **File Upload Endpoint**: `POST /api/documents/upload` (multipart streaming directly to GridFS).
- **File Retrieval & Image Serving**: `GET /api/files/:id` (streams directly from GridFS with proper MIME type and caching).
- **Core Clinical Collections**:
  - `documents`: Document metadata with GridFS pointer and extracted clinical insights.
  - `appointments`: Patient appointment schedule and status.
  - `prescriptions`: Active & historic prescriptions with structured medication lists.
  - `medical_records`: Diagnoses, clinical notes, and treatment plans.
  - `diagnostic_reports`: Lab results with abnormal flag parameters.
  - `clinical_intakes`: Digital triage questionnaire submissions.

Alternatively, pass the publishable key directly at compile time:
```bash
flutter run -d chrome --dart-define=CLERK_PUBLISHABLE_KEY=pk_test_your_actual_publishable_key
```

---

## ⚠️ Known Limitations & Flutter Integration Notes

1. **Package Status (`clerk_flutter` and `clerk_auth`)**:
   - Package chosen: `clerk_flutter: ^0.0.18-beta` (with `clerk_auth: ^0.0.18-beta`).
   - Publisher: `clerk.com` / `clerk-community` on pub.dev.
   - Status: Active **Beta**. Breaking API changes may occur prior to v1.0. All Clerk calls are abstracted in `lib/services/auth_service.dart` and `lib/config/clerk_config.dart` to minimize upstream churn.

2. **Cross-Platform Account Recognition (Website & App)**:
   - **Confirmed**: A user registered via the Next.js website signs into the Flutter app using the exact same credentials because both frontends communicate with the same Clerk instance.
   - User creation can happen directly via the website sign-up flow (`/sign-up`), or via Clerk's prebuilt authentication widgets.

3. **Role Retrieval from `publicMetadata`**:
   - The Flutter SDK retrieves `user.publicMetadata['role']` upon session synchronization.
   - Because `publicMetadata` is read-only on client SDKs, role edits must be performed via the Clerk Dashboard or via Clerk's Backend API (`CLERK_SECRET_KEY`).

4. **Direct REST API Fallback Architecture**:
   If the team ever needs to bypass the community Flutter SDK in favor of direct HTTP calls, Clerk exposes the Frontend API (FAPI):
   - **Sign In Initiation**:
     ```http
     POST https://<your-clerk-frontend-api>/v1/client/sign_ins
     Content-Type: application/x-www-form-urlencoded

     identifier=patient@example.com&password=yourpassword
     ```
   - **Session Token & User Profile Retrieval**:
     ```http
     GET https://<your-clerk-frontend-api>/v1/client
     Authorization: Bearer <session_token>
     ```
   - The user's `public_metadata` is returned in the `response.user.public_metadata` payload.

---

## 🧪 Verification Walkthrough

1. **Sign Up on Website**:
   - Navigate to `http://localhost:3000/sign-up` and create an account (e.g., `patient1@example.com`).
   - Set the role to `"patient"` in the Clerk Dashboard.
2. **Log In on Flutter App**:
   - Run `flutter run -d chrome` in `app/`.
   - Sign in with `patient1@example.com`.
   - The Home Screen reads `user.publicMetadata['role']` and displays `Role: PATIENT` with an active session indicator and a single-click "Log Out" button.
