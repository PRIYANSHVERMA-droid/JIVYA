import * as React from "react";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "outline"
  | "doctor"
  | "admin"
  | "patient";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-slate-100 text-slate-800 border-slate-200",
  secondary: "bg-teal-50 text-teal-700 border-teal-200",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  error: "bg-rose-50 text-rose-700 border-rose-200",
  info: "bg-sky-50 text-sky-700 border-sky-200",
  outline: "bg-transparent text-slate-700 border-slate-300",
  doctor: "bg-blue-50 text-blue-700 border-blue-200",
  admin: "bg-violet-50 text-violet-700 border-violet-200",
  patient: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export function Badge({ variant = "default", className = "", children, ...props }: BadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
