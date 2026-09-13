"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Stethoscope,
  Shield,
  User,
  LayoutDashboard,
  Users,
  Calendar,
  ClipboardList,
  FileText,
  Settings,
  Activity,
  UserPlus,
  HeartPulse,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Pill,
  Building2,
  Lock,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
}

interface SidebarProps {
  role: "doctor" | "admin" | "super_admin" | "patient";
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ role, isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "";

  const doctorNavItems: NavItem[] = [
    { label: "Clinical Overview", href: "/dashboard/doctor", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Today Queue", href: "/dashboard/doctor?tab=queue", icon: <Activity className="w-4 h-4" /> },
    { label: "Appointments", href: "/dashboard/doctor?tab=appointments", icon: <Calendar className="w-4 h-4" /> },
    { label: "Consultation Desk", href: "/dashboard/doctor?tab=overview", icon: <Stethoscope className="w-4 h-4" /> },
    { label: "Diagnostic Reports", href: "/dashboard/doctor?tab=reports", icon: <FileText className="w-4 h-4" /> },
  ];

  const hospitalAdminNavItems: NavItem[] = [
    { label: "Hospital Overview", href: "/dashboard/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Hospital Approvals", href: "/dashboard/platform-admin?tab=applications", icon: <Building2 className="w-4 h-4" /> },
    { label: "Staff & Doctors", href: "/dashboard/admin?tab=doctors", icon: <Users className="w-4 h-4" /> },
    { label: "Departments", href: "/dashboard/admin?tab=departments", icon: <Building2 className="w-4 h-4" /> },
    { label: "Facility Metrics", href: "/dashboard/admin?tab=analytics", icon: <Activity className="w-4 h-4" /> },
    { label: "Audit & Security", href: "/dashboard/admin?tab=audit", icon: <Lock className="w-4 h-4" /> },
    { label: "Settings & Profile", href: "/dashboard/admin?tab=settings", icon: <Settings className="w-4 h-4" /> },
  ];

  const platformAdminNavItems: NavItem[] = [
    { label: "Platform Overview", href: "/dashboard/platform-admin", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Hospital Approvals", href: "/dashboard/platform-admin?tab=applications", icon: <Building2 className="w-4 h-4" /> },
    { label: "Active Tenants", href: "/dashboard/platform-admin?tab=tenants", icon: <Shield className="w-4 h-4" /> },
    { label: "Audit & RBAC", href: "/dashboard/platform-admin?tab=audit", icon: <Lock className="w-4 h-4" /> },
    { label: "Platform Config", href: "/dashboard/platform-admin?tab=system", icon: <Settings className="w-4 h-4" /> },
  ];

const patientNavItems: NavItem[] = [
    { label: "My Health Home", href: "/dashboard/patient", icon: <HeartPulse className="w-4 h-4" /> },
    { label: "My Appointments", href: "/dashboard/patient/appointments", icon: <Calendar className="w-4 h-4" /> },
    { label: "Medical Records", href: "/dashboard/patient/records", icon: <ClipboardList className="w-4 h-4" /> },
    { label: "My Documents", href: "/dashboard/patient/documents", icon: <FileText className="w-4 h-4" /> },
    { label: "JIVYYA Assistant", href: "/dashboard/patient/assistant", icon: <Sparkles className="w-4 h-4" /> },
    { label: "Prescriptions", href: "/dashboard/patient/prescriptions", icon: <Pill className="w-4 h-4" /> },
    { label: "Lab Reports", href: "/dashboard/patient/reports", icon: <FileText className="w-4 h-4" /> },
    { label: "Security & Privacy", href: "/dashboard/patient/security", icon: <Shield className="w-4 h-4" /> },
  ];

  const navItems =
    role === "doctor"
      ? doctorNavItems
      : role === "super_admin"
      ? platformAdminNavItems
      : role === "admin"
      ? hospitalAdminNavItems
      : patientNavItems;

  const roleMeta = {
    doctor: { label: "Doctor Portal", badge: "Doctor", badgeVariant: "doctor" as const, color: "text-[#14a99d] dark:text-[#38c9ba]" },
    admin: { label: "Hospital Admin", badge: "Hospital Admin", badgeVariant: "admin" as const, color: "text-[#14a99d] dark:text-[#38c9ba]" },
    super_admin: { label: "Platform Admin", badge: "Super Admin", badgeVariant: "admin" as const, color: "text-[#14a99d] dark:text-[#38c9ba]" },
    patient: { label: "Patient Care", badge: "Patient", badgeVariant: "patient" as const, color: "text-[#14a99d] dark:text-[#38c9ba]" },
  }[role];

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-30 flex flex-col bg-white/80 dark:bg-[#111a17]/85 backdrop-blur-xl border-r border-black/[0.06] dark:border-white/[0.08] transition-all duration-200 shadow-xl shadow-black/5 dark:shadow-black/40 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.08]">
        <Link href="/" className="flex items-center gap-3 overflow-hidden">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={34}
            height={34}
            className="rounded-lg object-contain shrink-0"
          sizes="34px" />
          {isOpen && (
            <div className="flex flex-col">
              <span className="font-extrabold text-lg text-[#0b302c] dark:text-[#ecf3f0] tracking-tight leading-none">
                JIVYYA
              </span>
              <span className="text-[10px] font-semibold text-[#71817c] dark:text-[#94a8a2] tracking-widest uppercase mt-0.5">
                HEALTHCARE
              </span>
            </div>
          )}
        </Link>
        <button
          onClick={onToggle}
          className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#71817c] hover:text-[#0b302c] dark:hover:text-[#ecf3f0] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-all cursor-pointer"
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Role Badge Indicator */}
      {isOpen && (
        <div className="px-4 py-2.5 bg-black/[0.02] dark:bg-white/[0.02] border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
          <span className="text-xs font-semibold text-[#53615d] dark:text-[#94a8a2]">Active Workspace</span>
          <Badge variant={roleMeta.badgeVariant}>{roleMeta.badge}</Badge>
        </div>
      )}

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const [itemPath, itemQuery] = item.href.split("?");
          const isSamePath = pathname === itemPath;
          const targetTab = itemQuery ? new URLSearchParams(itemQuery).get("tab") : null;
          const isActive =
            isSamePath &&
            (targetTab
              ? currentTab === targetTab
              : !currentTab || currentTab === "home" || currentTab === "overview");
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-all group active:scale-[0.98] ${
                isActive
                  ? "bg-[#14a99d]/10 text-[#0b302c] dark:bg-[#202e2a] dark:text-[#38c9ba] font-bold shadow-sm"
                  : "text-[#53615d] dark:text-[#94a8a2] hover:bg-[#e9efec] dark:hover:bg-[#17221f] hover:text-[#111715] dark:hover:text-[#ecf3f0]"
              }`}
              title={!isOpen ? item.label : undefined}
            >
              <div
                className={`shrink-0 ${
                  isActive ? "text-[#14a99d] dark:text-[#38c9ba]" : "text-[#71817c] group-hover:text-[#53615d] dark:group-hover:text-[#ecf3f0]"
                }`}
              >
                {item.icon}
              </div>
              {isOpen && (
                <div className="flex-1 flex items-center justify-between truncate">
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#14a99d]/15 text-[#14a99d] dark:text-[#38c9ba]">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Safety & Support */}
      {isOpen && (
        <div className="p-4 border-t border-border-primary bg-bg-tertiary/40">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="truncate">HIPAA &amp; RBAC Protected</span>
          </div>
        </div>
      )}
    </aside>
  );
}
