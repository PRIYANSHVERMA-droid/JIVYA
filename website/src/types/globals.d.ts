export type UserRole = "patient" | "doctor" | "admin";

declare global {
  interface CustomJwtSessionClaims {
    metadata?: {
      role?: UserRole;
    };
  }
}
