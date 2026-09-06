"use client";

import * as React from "react";
import { Bell, Check, Clock, AlertTriangle, Info, CheckCircle2 } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "info" | "warning" | "success";
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: "n-1",
    title: "Critical Lab Result Ready",
    description: "Lipid profile flagged for Patient #1042 (Cardiology).",
    time: "5 min ago",
    type: "warning",
    read: false,
  },
  {
    id: "n-2",
    title: "Patient Checked In",
    description: "Patient #1043 token #15 is now waiting in OPD 302 queue.",
    time: "18 min ago",
    type: "info",
    read: false,
  },
  {
    id: "n-3",
    title: "Doctor Invitation Accepted",
    description: "Consultant Physician joined the Internal Medicine department.",
    time: "2 hours ago",
    type: "success",
    read: true,
  },
];

export function NotificationsPopover() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [notifications, setNotifications] = React.useState(INITIAL_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 active:bg-slate-200 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-brand-500 min-w-[44px] min-h-[44px] flex items-center justify-center"
        aria-label="View notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-dropdown border border-slate-200 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900">Notifications</h4>
                {unreadCount > 0 && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-brand-100 text-brand-700">
                    {unreadCount} new
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-brand-600 hover:text-brand-700 active:text-brand-800 active:scale-95 transition-all font-semibold"
                >
                  Mark all read
                </button>
              )}
            </div>

            <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 flex items-start gap-3 transition-all hover:bg-slate-50 active:bg-slate-100 active:scale-[0.99] cursor-pointer ${
                    !item.read ? "bg-brand-50/40" : ""
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {item.type === "warning" && (
                      <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                    )}
                    {item.type === "info" && (
                      <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
                        <Info className="w-4 h-4" />
                      </div>
                    )}
                    {item.type === "success" && (
                      <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900 leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-snug line-clamp-2">
                      {item.description}
                    </p>
                    <span className="text-[10px] text-slate-400 mt-1 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
              <span className="text-xs font-semibold text-slate-500">
                End-to-end encrypted notification stream
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
