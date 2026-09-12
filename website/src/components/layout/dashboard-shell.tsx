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
    <div className="relative min-h-screen bg-[#faf8f5] dark:bg-[#090e0c] text-[#0b302c] dark:text-[#ecf3f0] flex transition-colors overflow-x-hidden">
      {/* 4K Luxury Clinical Sanctuary Background Image */}
      <img
        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=85&w=3840&auto=format&fit=crop"
        alt="Clinical Sanctuary Background"
        className="fixed inset-0 w-full h-full object-cover z-0 opacity-70 dark:opacity-55 pointer-events-none scale-105 transform motion-safe:transition-transform duration-1000"
      />

      {/* Multi-Stop Atmospheric Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#faf8f5]/40 via-[#faf8f5]/25 to-[#f5f1e8]/55 dark:from-[#090e0c]/55 dark:via-[#090e0c]/40 dark:to-[#090e0c]/65 z-0 pointer-events-none" />

      {/* Ambient Aurora Glow Orbs */}
      <div className="fixed top-1/4 left-1/3 w-[700px] h-[500px] bg-[#14a99d]/15 dark:bg-[#38c9ba]/12 blur-[160px] pointer-events-none rounded-full z-0" />
      <div className="fixed bottom-1/4 right-1/4 w-[550px] h-[450px] bg-[#0b302c]/15 dark:bg-[#14a99d]/10 blur-[150px] pointer-events-none rounded-full z-0" />

      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:block relative z-30">
        <React.Suspense fallback={<aside className="w-64 fixed top-0 left-0 bottom-0 bg-white/80 dark:bg-[#111a17]/80 backdrop-blur-xl border-r border-black/[0.06] dark:border-white/[0.08]" />}>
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm drawer-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-64">
            <React.Suspense fallback={<aside className="w-64 bg-white dark:bg-[#111a17]" />}>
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
        className={`flex-1 flex flex-col min-w-0 relative z-10 transition-all duration-200 ${
          sidebarOpen ? "lg:pl-64" : "lg:pl-20"
        }`}
      >
        <Topbar
          userEmail={userEmail}
          role={role}
          onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
        <main className="flex-1 p-3 sm:p-5 lg:p-6 pt-2 sm:pt-3 lg:pt-3.5 max-w-7xl w-full mx-auto relative z-10">
          {children}
        </main>
      </div>
    </div>
  );
}
