"use client";

import * as React from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

interface DashboardShellProps {
  role: "doctor" | "admin" | "super_admin" | "patient";
  userEmail: string;
  children: React.ReactNode;
}

export function DashboardShell({ role, userEmail, children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="jivya-workspace min-h-screen bg-bg-primary text-text-primary flex">
      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:block">
        <React.Suspense fallback={<aside className="w-64 fixed top-0 left-0 bottom-0 bg-bg-secondary border-r border-border-primary" />}>
          <Sidebar
            role={role}
            isOpen={sidebarOpen}
            onToggle={() => setSidebarOpen(!sidebarOpen)}
          />
        </React.Suspense>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm drawer-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-64">
            <React.Suspense fallback={<aside className="w-64 bg-bg-secondary" />}>
              <Sidebar
                role={role}
                isOpen={true}
                onToggle={() => setMobileMenuOpen(false)}
              />
            </React.Suspense>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          sidebarOpen ? "lg:pl-64" : "lg:pl-20"
        }`}
      >
        <Topbar
          userEmail={userEmail}
          role={role}
          onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
