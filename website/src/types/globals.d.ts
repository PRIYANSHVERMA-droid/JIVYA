export type UserRole = "patient" | "doctor" | "admin" | "super_admin";

declare global {
  interface CustomJwtSessionClaims {
    metadata?: {
      role?: UserRole;
      abhaId?: string;
      abhaAddress?: string;
      isAbhaVerified?: boolean;
      gender?: string;
      dob?: string;
    };
  }
}

