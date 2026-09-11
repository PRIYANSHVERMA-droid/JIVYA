import * as React from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline"
  | "ghost"
  | "danger"
  | "doctor"
  | "admin"
  | "white"
  | "glass";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-sm focus-visible:ring-brand-500",
  secondary:
    "bg-clinical-700 text-white hover:bg-clinical-800 active:bg-clinical-900 shadow-sm focus-visible:ring-clinical-600",
  tertiary:
    "bg-bg-secondary text-text-primary border border-border-primary hover:bg-bg-tertiary active:bg-bg-primary shadow-subtle focus-visible:ring-brand-500",
  outline:
    "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800 active:bg-slate-100 dark:active:bg-slate-700 shadow-subtle focus-visible:ring-brand-500",
  ghost:
    "bg-transparent text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 active:bg-slate-200 dark:active:bg-slate-700 focus-visible:ring-brand-500",
  danger:
    "bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800 shadow-sm focus-visible:ring-rose-500",
  doctor:
    "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm focus-visible:ring-blue-500",
  admin:
    "bg-violet-600 text-white hover:bg-violet-700 active:bg-violet-800 shadow-sm focus-visible:ring-violet-500",
  white:
    "bg-white text-brand-700 hover:bg-brand-50 active:bg-slate-100 shadow-sm font-semibold focus-visible:ring-white border border-transparent select-none",
  glass:
    "border border-white/25 bg-white/10 text-white hover:bg-white/20 active:bg-white/30 shadow-subtle focus-visible:ring-white select-none",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs font-medium rounded-lg gap-1.5",
  md: "px-4 py-2.5 text-sm font-medium rounded-xl gap-2",
  lg: "px-6 py-3 text-base font-semibold rounded-xl gap-2.5",
  icon: "p-2 rounded-xl gap-0",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  className = "",
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}
