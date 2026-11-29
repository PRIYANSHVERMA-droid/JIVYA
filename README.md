# JIVYYA Healthcare Platform Monorepo

Unified digital healthcare ecosystem connecting patients, doctors, and hospital administrators across web, mobile, and clinical AI services:

1. **`website/`**: Next.js 16 (React 19, App Router, TypeScript, Tailwind CSS) web portal with role-based workspaces (`patient`, `doctor`, `admin`, `super_admin`) and REST API routes.
2. **`app/`**: Flutter 3.16+ patient application (Android, iOS & Web) featuring Clerk SSO, ABHA (ABDM) linking, AI clinical assistant, digital intake, appointments, prescriptions, and lab reports.
3. **`backend/`**: FastAPI clinical backend & medical OCR/structuring service powered by PostgreSQL (SQLAlchemy 2.0 + Alembic), Clerk JWT verification, PaddleOCR, and pluggable storage (`local` / AWS S3).
4. **`shared/`**: Cross-platform API contracts, RBAC specifications, and design system tokens.
5. **`scripts/` & `docs/`**: PostgreSQL provisioning, automated AWS S3 backup/restore scripts, and disaster recovery documentation.

---

## 📁 Repository Structure

```text
JIVYA/
├── website/                              # Next.js 16 Web Portal & API Gateway
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/                   # Clerk sign-in & sign-up routes
│   │   │   ├── api/                      # REST endpoints (assistant, clinical-summary, data, documents, files, ocr, abdm, platform, webhooks)
│   │   │   ├── dashboard/
│   │   │   │   ├── page.tsx              # Dynamic role router
│   │   │   │   ├── patient/              # Patient portal (appointments, assistant, documents, prescriptions, records, reports, security)
│   │   │   │   ├── doctor/               # Doctor clinical workspace
│   │   │   │   ├── admin/                # Hospital admin console & staff invitations (/invite)
│   │   │   │   └── platform-admin/       # Super-admin hospital onboarding & approvals
│   │   │   └── unauthorized/             # 403 / RBAC access denied handler
│   │   ├── lib/
│   │   │   ├── db/                       # PostgreSQL connection pool & repositories
│   │   │   └── storage/                  # Local & S3 document storage adapters
│   │   └── middleware.ts                 # Clerk authentication & RBAC route protection
│   ├── scripts/                          # Cross-app PostgreSQL verification scripts
│   └── package.json
│
├── app/                                  # Flutter Patient App (Android, iOS & Web)
│   ├── lib/
│   │   ├── config/                       # Clerk, API, and ABHA configuration
│   │   ├── models/                       # Domain models (patient, intake, document, ABHA, chat, roles)
│   │   ├── screens/                      # Auth, Home, Assistant, Intake, Appointments, Consultations, Documents, Prescriptions, Records, Reports, Profile
│   │   ├── services/                     # Auth, Assistant, Document, Intake, Patient Data, OAuth & ABHA services
│   │   ├── widgets/                      # Reusable UI components & ABHA/QR dialogs
│   │   └── main.dart                     # App entry point & ClerkAuth provider
│   ├── test/                             # Widget & assistant safety unit tests
│   └── pubspec.yaml
│
├── backend/                              # FastAPI Clinical & Medical OCR Service
│   ├── alembic/                          # Database schema migrations (001_initial_schema, etc.)
│   ├── app/
│   │   ├── core/                         # Settings (Pydantic) & Clerk JWT/RBAC verification
│   │   ├── db/                           # SQLAlchemy 2.0 models, session pool & clinical repositories
│   │   └── storage/                      # Pluggable binary storage adapters (Local & AWS S3)
│   ├── tests/                            # Pytest suite (auth/JWT, RBAC, DB persistence, OCR, S3/local storage)
│   ├── ocr_server.py                     # FastAPI application & PaddleOCR / heuristic structuring engine
│   ├── alembic.ini
│   └── requirements.txt
│
├── shared/                               # Cross-platform specifications
│   ├── api-contract.md                   # Shared REST contracts & payload schemas
│   ├── design-tokens.json                # Color palette, typography, spacing & radius tokens
│   └── roles-and-auth.md                 # Unified Clerk identity & RBAC architecture
│
├── scripts/                              # Database operations & disaster recovery
│   ├── setup_permanent_postgres.sql      # PostgreSQL database/role bootstrap script
│   ├── backup_postgres_to_s3.py          # Automated pg_dump logical snapshot + S3 upload
│   └── restore_postgres_from_s3.py       # Automated S3/local restore & verification drill
│
├── docs/
│   └── backup_and_recovery.md            # Backup tiers, S3 IAM hardening & PITR guide
│
├── .env.example                          # Root platform environment variable template
└── README.md
```

---

## 🔐 Unified Authentication & RBAC (Clerk)

Both `website/`, `app/`, and `backend/` share a single **Clerk** identity instance. Roles are stored in `user.publicMetadata.role` (read-only on clients, writable only via Clerk Backend API or Webhooks).

### Supported Roles

| Role | Access Scope | Web Route | Onboarding Flow |
|---|---|---|---|
| `patient` | Flutter App + Patient Web Portal | `/dashboard/patient` | Automatic on self-signup via `user.created` Clerk webhook |
| `doctor` | Doctor Clinical Portal | `/dashboard/doctor` | Controlled email invitation from Admin Console (`/dashboard/admin/invite`) |
| `admin` | Hospital Admin Console | `/dashboard/admin` | Controlled email invitation or hospital approval |
| `super_admin` | Platform Governance Console | `/dashboard/platform-admin` | Provisioned at platform level to review/approve hospital applications |

### Clerk Dashboard Setup
1. **API Keys**: In [Clerk Dashboard](https://dashboard.clerk.com) → **Configure → API Keys**, copy your **Publishable Key** (`pk_test_...`) and **Secret Key** (`sk_test_...`).
2. **Session Token Claims**: Navigate to **Configure → Sessions → Customize session token** and add:
   ```json
   {
     "metadata": "{{user.public_metadata}}"
   }
   ```
3. **Webhook Registration**: Navigate to **Configure → Webhooks → Add Endpoint**:
   - **URL**: `https://<your-domain>/api/webhooks/clerk` (use ngrok for local testing)
   - **Events**: `user.created`
   - Copy the **Signing Secret** (`whsec_...`) into `CLERK_WEBHOOK_SIGNING_SECRET`.

---

## 🗄️ Database & Storage Architecture

- **Authoritative Database (PostgreSQL)**: Single source of truth shared across the Next.js server (`pg`) and FastAPI backend (`SQLAlchemy 2.0` + `psycopg` v3). Core entities include `organizations`, `app_users`, `memberships`, `patients`, consultations, clinical summaries, structured findings, appointments, prescriptions, medical records, diagnostic reports, clinical intakes, and documents.
- **Document & Media Storage**: Configurable via `STORAGE_TYPE`:
  - `local` (default for dev): Streams binary uploads (JPG, PNG, HEIC, PDF) to `./storage/uploads`.
  - `s3` (production): Stores encrypted clinical documents in private AWS S3 buckets (`AWS_S3_BUCKET`).
- **ABDM / ABHA Integration**: Supports Ayushman Bharat Health Account (ABHA) M1 workflows via Eka Care SDK (`EKA_CLIENT_ID`).

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 20+ & `npm`
- **Python** 3.11+
- **PostgreSQL** 15+
- **Flutter SDK** 3.16+ (Dart >= 3.2.0)

### 1. Database Setup (PostgreSQL)

Create the local database user and schema, then run Alembic migrations:

```bash
# Optional: bootstrap role & database via psql
psql -U postgres -f scripts/setup_permanent_postgres.sql

# Run schema migrations from backend/
cd backend
python -m venv ../.venv
# Windows PowerShell:
..\.venv\Scripts\Activate.ps1
# macOS/Linux: source ../.venv/bin/activate

pip install -r requirements.txt
alembic upgrade head
```

### 2. Run the FastAPI Clinical & OCR Backend (`backend/`)

1. Copy `backend/.env.example` to `backend/.env` and set `DATABASE_URL` and Clerk keys:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Start the FastAPI server on port `8000`:
   ```bash
   uvicorn backend.ocr_server:app --host 127.0.0.1 --port 8000 --reload
   ```
   > **Note**: If `paddleocr` / `paddlepaddle` are not installed, `ocr_server.py` automatically falls back to deterministic medical extraction heuristics so local development works out of the box.

### 3. Run the Next.js Web Portal (`website/`)

1. Configure environment variables (copy from root `.env.example` or `website/.env.example` into `website/.env.local`):
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   CLERK_WEBHOOK_SIGNING_SECRET=whsec_...

   DATABASE_URL=postgresql://jivyya_app:your_secure_password_here@localhost:5432/jivyya
   STORAGE_TYPE=local
   LOCAL_STORAGE_DIR=../storage/uploads

   OCR_API_URL=http://127.0.0.1:8000/ocr
   NEXT_PUBLIC_OCR_API_URL=http://127.0.0.1:8000/ocr
   SPEECH_API_URL=http://127.0.0.1:8000/api/speech/transcribe
   ```
2. Install dependencies and start the dev server:
   ```bash
   cd website
   npm install
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

### 4. Run the Flutter Patient App (`app/`)

1. Copy `app/.env.example` to `app/.env`:
   ```env
   CLERK_PUBLISHABLE_KEY=pk_test_...
   # Use http://10.0.2.2:3000 for Android Emulator, or http://localhost:3000 for Web/iOS Simulator
   API_BASE_URL=http://localhost:3000
   ```
2. Fetch packages and launch:
   ```bash
   cd app
   flutter pub get

   # Run on Chrome (Web)
   flutter run -d chrome

   # Run on Android Emulator / Device
   flutter run -d android
   ```
   *(Alternatively pass `--dart-define=CLERK_PUBLISHABLE_KEY=pk_test_...` at build time.)*

---

## 🧪 Testing & Verification

### Backend Automated Tests (`pytest`)
Covers Clerk JWT authentication, RBAC enforcement, PostgreSQL persistence across restarts, document storage, clinical summaries, and structured findings:
```bash
pytest backend/tests
```

### Flutter Tests
```bash
cd app
flutter test
```

### Cross-Platform Verification Flow
1. Sign up as a new user at `http://localhost:3000/sign-up` (automatically receives `role: "patient"` via Clerk webhook, or defaults to patient view).
2. Upload a lab report or prescription from either the **Web Patient Portal** (`/dashboard/patient/documents`) or the **Flutter App**; verify OCR extraction and unified PostgreSQL persistence across both clients.
3. Log in as an `admin` at `/dashboard/admin/invite` to invite a `doctor`, then verify clinical summaries, intakes, and patient records in `/dashboard/doctor`.

---

## 🛡️ Backups & Disaster Recovery

Logical PostgreSQL snapshots (`pg_dump -Fc`) with SHA-256 checksums and AWS S3 retention are built into `scripts/`:

```bash
# Create compressed backup (saves locally to ./storage/backups/ or uploads to S3 if configured)
python scripts/backup_postgres_to_s3.py

# Verify & restore latest backup
python scripts/restore_postgres_from_s3.py
```

See [docs/backup_and_recovery.md](./docs/backup_and_recovery.md) for S3 bucket hardening, IAM policies, and Point-In-Time Recovery (PITR) setup.

---

## ⚠️ Technical Notes

- **Clerk Flutter SDK (`clerk_flutter: ^0.0.18-beta`)**: Currently in beta. All Clerk interactions in Flutter are isolated inside `app/lib/services/auth_service.dart` and `app/lib/config/clerk_config.dart` to insulate UI screens from upstream SDK changes.
- **Secrets Hygiene**: Never commit real `.env`, `.env.local`, `backend/.env`, or unmasked ABDM client secrets to version control.
