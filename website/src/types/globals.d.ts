export type UserRole = "patient" | "doctor" | "admin" | "super_admin";

declare global {
  interface CustomJwtSessionClaims {
    metadata?: {
      role?: UserRole;
    };
  }
}

