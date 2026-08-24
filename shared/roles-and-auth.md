# JIVYA Roles and Authentication Specification

This document defines the unified authentication and role-based access-control model across the JIVYA website and JIVYA app using the same Clerk instance.

## 1. Unified identity

Both clients use the same Clerk instance. Clerk is responsible for authentication and the identity of the user; JIVYA is responsible for application roles and healthcare-data authorization.

## 2. Current roles

| Role | Platform | Purpose | Website route |
|---|---|---|---|
| `patient` | JIVYA app + web | Patient access | `/dashboard/patient` |
| `doctor` | Web | Clinical portal | `/dashboard/doctor` |
| `admin` | Web | Hospital/system administration | `/dashboard/admin` |

Additional roles such as `triage`, `nurse`, and `ayush_practitioner` can be added later without changing the authentication model.

## 3. No manual role assignment for normal users

The system must never ask a patient to choose a privileged role during registration.

### Patient self-registration

1. User signs up normally.
2. Clerk sends the `user.created` webhook to JIVYA.
3. If the account has no pre-assigned role, the webhook sets:

```json
{
  "role": "patient"
}
```

4. The user is redirected to the patient experience.

### Doctor/admin onboarding

Doctors and admins do not self-select their role.

1. An authorized JIVYA admin opens the Admin Console.
2. The admin enters the staff member's email and selects the permitted role.
3. JIVYA calls Clerk's Backend API to create an invitation with `publicMetadata.role`.
4. The staff member accepts the invitation and completes Clerk sign-up.
5. Clerk carries the invitation metadata into the new user's `publicMetadata`.
6. JIVYA automatically routes the user to the correct dashboard.

This removes the need to manually open Clerk and edit every user's metadata.

## 4. Why `publicMetadata` is used in the current free-tier architecture

JIVYA currently uses Clerk's user `publicMetadata` for the application role. It can be read by the clients but can only be written through Clerk's Backend API or the Clerk Dashboard, so a user cannot safely promote themselves from `patient` to `doctor` from the client.

Example:

```json
{
  "role": "doctor"
}
```

The current implementation therefore does **not require Clerk Organizations** for the MVP role flow.

When JIVYA becomes a multi-hospital SaaS product, organization-level tenancy and permissions can be introduced as a separate layer. The JIVYA backend should still remain the source of truth for access to actual patient records.

## 5. Routing

After authentication, `/dashboard` acts as the role router:

```text
patient -> /dashboard/patient
doctor  -> /dashboard/doctor
admin   -> /dashboard/admin
```

Unknown or missing roles go to an onboarding/pending state rather than granting access.

## 6. Security rules

Frontend routing is only a UX mechanism. Every protected server route/API must also verify authentication and authorization.

A doctor must not gain access to patient records merely because the browser can reach a URL. Future healthcare APIs must additionally enforce the hospital/clinic relationship and patient-record permissions in JIVYA's backend.

## 7. Session claims

For fast Next.js route checks, the Clerk session token can expose the user's public metadata through a custom claim:

```json
{
  "metadata": "{{user.public_metadata}}"
}
```

The middleware reads the role from this claim and blocks unauthorized dashboard routes.
