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
    "bg-[#14a99d] text-[#07110f] hover:bg-[#91e2d5] active:bg-[#0e8a80] shadow-sm font-semibold focus-visible:ring-[#14a99d]",
  secondary:
    "bg-[#0b302c] text-[#f5f1e8] hover:bg-[#14423d] dark:bg-[#14a99d] dark:text-[#07110f] dark:hover:bg-[#91e2d5] shadow-sm font-semibold focus-visible:ring-[#0b302c]",
  tertiary:
    "bg-[#faf8f5] dark:bg-[#0b302c] text-[#0b302c] dark:text-[#f5f1e8] border border-[#dde3df] dark:border-white/10 hover:bg-[#ece6db] dark:hover:bg-[#11403b] shadow-subtle focus-visible:ring-[#14a99d]",
  outline:
    "border border-[#0b302c]/20 dark:border-white/20 bg-transparent text-[#0b302c] dark:text-[#f5f1e8] hover:bg-[#0b302c]/5 dark:hover:bg-white/10 active:bg-[#0b302c]/10 dark:active:bg-white/20 shadow-none font-medium focus-visible:ring-[#14a99d]",
  ghost:
    "bg-transparent text-[#0b302c] dark:text-[#f5f1e8] hover:bg-[#0b302c]/5 dark:hover:bg-white/10 active:bg-[#0b302c]/10 dark:active:bg-white/20 focus-visible:ring-[#14a99d] font-medium",
  danger:
    "bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800 shadow-sm focus-visible:ring-rose-500",
  doctor:
    "bg-[#14a99d] text-[#07110f] hover:bg-[#91e2d5] active:bg-[#0e8a80] shadow-sm font-semibold focus-visible:ring-[#14a99d]",
  admin:
    "bg-[#0b302c] text-[#f5f1e8] hover:bg-[#14423d] dark:bg-[#14a99d] dark:text-[#07110f] dark:hover:bg-[#91e2d5] shadow-sm font-semibold focus-visible:ring-[#0b302c]",
  white:
    "bg-[#14a99d] text-[#07110f] hover:bg-[#91e2d5] active:bg-[#0e8a80] shadow-sm font-semibold focus-visible:ring-[#14a99d] border border-transparent select-none",
  glass:
    "border border-[#0b302c]/20 dark:border-white/25 bg-[#0b302c]/5 dark:bg-white/10 text-[#0b302c] dark:text-white hover:bg-[#0b302c]/10 dark:hover:bg-white/20 active:bg-[#0b302c]/15 dark:active:bg-white/30 shadow-subtle focus-visible:ring-[#14a99d] select-none",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs font-medium rounded-md gap-1.5",
  md: "px-4 py-2.5 text-sm font-medium rounded-md gap-2",
  lg: "px-5 py-3 text-base font-semibold rounded-lg gap-2.5",
  icon: "p-2 rounded-md gap-0",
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
