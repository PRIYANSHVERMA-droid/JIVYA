"use client";

import * as React from "react";
import { ThemedUserButton } from "@/components/common/themed-user-button";
import { Search, Menu, Calendar as CalendarIcon, Clock } from "lucide-react";
import { NotificationsPopover } from "./notifications-popover";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageSelector } from "@/components/common/language-selector";

interface TopbarProps {
  userEmail: string;
  role: string;
  onMobileMenuToggle: () => void;
}

export function Topbar({ userEmail, role, onMobileMenuToggle }: TopbarProps) {
  const [currentDate, setCurrentDate] = React.useState<string>("");

  React.useEffect(() => {
    const today = new Date();
    setCurrentDate(
      today.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    );
  }, []);

  return (
    <header className="jivya-topbar h-16 px-4 lg:px-8 bg-bg-secondary border-b border-border-primary flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md text-text-muted hover:text-text-primary hover:bg-bg-tertiary active:bg-bg-primary active:scale-95 transition-all"
          aria-label="Toggle mobile menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Patient & Record Search Bar */}
        <div className="relative hidden md:block w-72 lg:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
          <input
            type="text"
            placeholder="Search patients, token IDs, medical records (e.g. #14, #1042)..."
            className="w-full pl-10 pr-4 py-2 bg-bg-tertiary hover:bg-bg-tertiary active:bg-bg-secondary focus:bg-bg-secondary text-xs text-text-primary placeholder-text-muted rounded-md border border-border-primary focus:outline-none focus:ring-2 focus:ring-border-focus transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Realtime Date pill */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-text-muted bg-bg-tertiary border border-border-primary px-3 py-1.5 rounded-xl font-medium">
          <CalendarIcon className="w-3.5 h-3.5 text-brand-600" />
          <span>{currentDate || "Today"}</span>
        </div>

        <NotificationsPopover />

        {/* Language Selector */}
        <LanguageSelector variant="compact" />

        {/* Theme Toggle */}
        <ThemeToggle variant="compact" />

        <div className="h-6 w-px bg-border-primary hidden sm:block" />

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-bold text-text-primary truncate max-w-[140px]">
              {userEmail}
            </span>
            <span className="text-[10px] uppercase font-bold text-brand-600 tracking-wider">
              {role}
            </span>
          </div>
          <ThemedUserButton
            appearance={{
              elements: {
                userButtonAvatarBox: "w-9 h-9 ring-2 ring-border-primary rounded-full",
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}
