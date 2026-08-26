"use client";

import * as React from "react";
import { UserButton } from "@clerk/nextjs";
import { Search, Menu, Calendar as CalendarIcon, Clock } from "lucide-react";
import { NotificationsPopover } from "./notifications-popover";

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
    <header className="h-16 px-4 lg:px-8 bg-white border-b border-slate-200 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition"
          aria-label="Toggle mobile menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Patient & Record Search Bar */}
        <div className="relative hidden md:block w-72 lg:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search patients, token IDs, medical records (e.g. #14, #1042)..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs text-slate-900 placeholder-slate-400 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Realtime Date pill */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl font-medium">
          <CalendarIcon className="w-3.5 h-3.5 text-brand-600" />
          <span>{currentDate || "Today"}</span>
        </div>

        <NotificationsPopover />

        <div className="h-6 w-px bg-slate-200 hidden sm:block" />

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-bold text-slate-900 truncate max-w-[140px]">
              {userEmail}
            </span>
            <span className="text-[10px] uppercase font-bold text-brand-600 tracking-wider">
              {role}
            </span>
          </div>
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: "w-9 h-9 ring-2 ring-slate-200 rounded-full",
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}
