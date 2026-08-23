# Jivyya Roles and Authentication Specification

This document defines the unified authentication and role-based access control (RBAC) model across all Jivyya platforms (Next.js Website and Flutter Kiosk App) using **Clerk**.

---

## 1. Unified Identity Strategy

Both the **Next.js Website** and the **Flutter Kiosk App** connect to the same Clerk instance (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` / `CLERK_SECRET_KEY`).
This ensures:
- Single source of truth for user identities, credentials, and session tokens.
- Cross-platform account recognition (an account created on the kiosk can sign in to the web, and vice-versa).
- Centralized role and permission management.

---

## 2. User Roles

Jivyya supports three distinct user roles:

| Role | Target Platform | Primary Description | Access Route (Website) |
|---|---|---|---|
| `patient` | Flutter Kiosk & Web | Registered patients undergoing check-in, appointments, triage | `/dashboard/patient` |
| `doctor` | Next.js Web | Clinicians, medical staff, consultants | `/dashboard/doctor` |
| `admin` | Next.js Web | Clinic administrators, system supervisors | `/dashboard/admin` |

---

## 3. Role Storage in Clerk (`publicMetadata`)

Roles are stored in Clerk's `publicMetadata` JSON object attached to the `User` resource:

```json
{
  "role": "doctor"
}
```

### Why `publicMetadata`?
- **Read Access**: Frontend clients (Next.js App & Flutter Kiosk) can read `publicMetadata` to dynamically render role-specific views and perform navigation.
- **Write Security**: `publicMetadata` cannot be modified by frontend clients. It can only be written via the Clerk Dashboard or via Clerk's Backend API using the `CLERK_SECRET_KEY`.

---

## 4. Session Claims Configuration (JWT Custom Claims)

To ensure high-performance middleware checks in Next.js without making extra API calls on every request, configure Clerk to include `metadata` in the JWT Session Token:

1. Navigate to **Clerk Dashboard** > **Configure** > **Sessions** > **Customize session token**.
2. Add the following claim template:
```json
{
  "metadata": "{{user.public_metadata}}"
}
```
3. Save the changes. Now `auth().sessionClaims?.metadata?.role` will be available directly in Next.js middleware and server components.

---

## 5. Setting User Roles via Clerk Dashboard

1. Open your [Clerk Dashboard](https://dashboard.clerk.com).
2. Go to **Users**.
3. Select or search for the user.
4. Scroll down to **Metadata** > **Public metadata**.
5. Click **Edit** and enter:
   ```json
   {
     "role": "doctor"
   }
   ```
   *(Options: `"doctor"`, `"admin"`, or `"patient"`)*
6. Click **Save**.
