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
    <header className="h-16 px-4 lg:px-8 bg-white/80 dark:bg-[#111a17]/85 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#71817c] hover:text-[#0b302c] dark:hover:text-[#ecf3f0] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-all"
          aria-label="Toggle mobile menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Patient & Record Search Bar */}
        <div className="relative hidden md:block w-72 lg:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71817c] dark:text-[#94a8a2] pointer-events-none" />
          <input
            type="text"
            placeholder="Search patients, token IDs, medical records (e.g. #14, #1042)..."
            className="w-full pl-10 pr-4 py-2 bg-white/60 dark:bg-[#17221f]/80 backdrop-blur-md text-xs text-[#0b302c] dark:text-[#ecf3f0] placeholder-[#71817c] dark:placeholder-[#94a8a2]/70 rounded-xl border border-black/[0.06] dark:border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#14a99d] dark:focus:ring-[#38c9ba] transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3.5">
        {/* Realtime Date pill */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#53615d] dark:text-[#94a8a2] bg-white/60 dark:bg-[#17221f]/80 backdrop-blur-md border border-black/[0.06] dark:border-white/[0.08] px-3 py-1.5 rounded-xl font-semibold">
          <CalendarIcon className="w-3.5 h-3.5 text-[#14a99d] dark:text-[#38c9ba]" />
          <span>{currentDate || "Today"}</span>
        </div>

        <NotificationsPopover />

        {/* Language Selector */}
        <LanguageSelector variant="compact" />

        {/* Theme Toggle */}
        <ThemeToggle variant="compact" />

        <div className="h-6 w-px bg-black/[0.06] dark:bg-white/[0.08] hidden sm:block" />

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-bold text-[#0b302c] dark:text-[#ecf3f0] truncate max-w-[140px]">
              {userEmail}
            </span>
            <span className="text-[10px] uppercase font-extrabold text-[#14a99d] dark:text-[#38c9ba] tracking-wider">
              {role}
            </span>
          </div>
          <ThemedUserButton
            appearance={{
              elements: {
                userButtonAvatarBox: "w-9 h-9 ring-2 ring-[#14a99d]/30 rounded-full shadow-sm",
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}
