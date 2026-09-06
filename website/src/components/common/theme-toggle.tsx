"use client";

import * as React from "react";
import { Sun, Moon, Monitor, Check } from "lucide-react";
import { useTheme } from "@/context/theme-context";

export function ThemeToggle({
  variant = "pill",
  className = "",
}: {
  variant?: "pill" | "compact" | "dropdown";
  className?: string;
}) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : false;

  // Hydration placeholder matching exact dimensions
  if (!mounted) {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700/80 text-xs font-semibold text-transparent select-none ${className}`}
        aria-hidden="true"
      >
        <span className="w-3.5 h-3.5 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
        <span className="opacity-0">Light</span>
      </div>
    );
  }

  // Compact icon-only button (e.g. mobile topbar or dashboard header)
  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 rounded-full border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 active:bg-slate-200 dark:active:bg-slate-700 active:scale-95 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer ${className}`}
        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        title={`Switch to ${isDark ? "light" : "dark"} mode`}
      >
        {isDark ? (
          <Moon className="w-4 h-4 text-brand-400 transition-transform -rotate-12 hover:rotate-0" />
        ) : (
          <Sun className="w-4 h-4 text-amber-500 transition-transform rotate-0 hover:rotate-45" />
        )}
      </button>
    );
  }

  // Dropdown with System / Light / Dark options
  if (variant === "dropdown") {
    const themes: { value: "light" | "dark" | "system"; label: string; icon: React.ReactNode }[] = [
      { value: "light", label: "Light", icon: <Sun className="w-3.5 h-3.5 text-amber-500" /> },
      { value: "dark", label: "Dark", icon: <Moon className="w-3.5 h-3.5 text-brand-400" /> },
      { value: "system", label: "System", icon: <Monitor className="w-3.5 h-3.5 text-slate-500" /> },
    ];

    React.useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
        }
      };
      if (open) {
        window.addEventListener("keydown", handleKeyDown);
      }
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open]);

    return (
      <div className={`relative inline-flex ${className}`}>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 active:bg-slate-200 dark:active:bg-slate-700 active:scale-[0.98] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/80 transition-all cursor-pointer select-none"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-label="Theme settings"
          title={`Theme: ${theme}`}
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-brand-400 shrink-0 transition-transform -rotate-12" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0 transition-transform rotate-0" />
          )}
          <span className="leading-none">{isDark ? "Dark" : "Light"}</span>
        </button>

        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} aria-hidden="true" />
            <div className="absolute right-0 top-full z-50 mt-1.5 w-36 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl py-1 animate-in fade-in-95 zoom-in-95">
              {themes.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => {
                    setTheme(t.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-left transition-colors cursor-pointer active:scale-[0.99] ${
                    theme === t.value
                      ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:bg-slate-200 dark:active:bg-slate-700"
                  }`}
                  role="option"
                  aria-selected={theme === t.value}
                >
                  {t.icon}
                  <span>{t.label}</span>
                  {theme === t.value && <Check className="w-3.5 h-3.5 ml-auto text-brand-600 dark:text-brand-400" />}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  // Default "pill" variant: Direct 1-click toggle with icon + label
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 active:bg-slate-200 dark:active:bg-slate-700 active:scale-[0.98] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/80 transition-all duration-200 cursor-pointer select-none shadow-sm ${className}`}
      title={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
      aria-label={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
    >
      {isDark ? (
        <Moon className="w-3.5 h-3.5 text-brand-400 shrink-0 transition-transform -rotate-12" />
      ) : (
        <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0 transition-transform rotate-0" />
      )}
      <span className="leading-none">{isDark ? "Dark" : "Light"}</span>
    </button>
  );
}