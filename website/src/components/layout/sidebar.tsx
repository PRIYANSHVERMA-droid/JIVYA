"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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

  const doctorNavItems: NavItem[] = [
    { label: "Clinical Overview", href: "/dashboard/doctor", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Today Queue", href: "/dashboard/doctor?tab=queue", icon: <Activity className="w-4 h-4" />, badge: "4 Active" },
    { label: "Appointments", href: "/dashboard/doctor?tab=appointments", icon: <Calendar className="w-4 h-4" /> },
    { label: "Consultation & Rx", href: "/dashboard/doctor?tab=consultation", icon: <Pill className="w-4 h-4" /> },
    { label: "Diagnostic Reports", href: "/dashboard/doctor?tab=reports", icon: <FileText className="w-4 h-4" /> },
  ];

  const hospitalAdminNavItems: NavItem[] = [
    { label: "Hospital Overview", href: "/dashboard/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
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
    { label: "My Appointments", href: "/dashboard/patient?tab=appointments", icon: <Calendar className="w-4 h-4" />, badge: "1 Today" },
    { label: "Medical Records", href: "/dashboard/patient?tab=records", icon: <ClipboardList className="w-4 h-4" /> },
    { label: "Prescriptions", href: "/dashboard/patient?tab=prescriptions", icon: <Pill className="w-4 h-4" /> },
    { label: "Lab Reports", href: "/dashboard/patient?tab=reports", icon: <FileText className="w-4 h-4" /> },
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
    doctor: { label: "Doctor Portal", badge: "Doctor", badgeVariant: "doctor" as const, color: "text-blue-600" },
    admin: { label: "Hospital Admin", badge: "Hospital Admin", badgeVariant: "admin" as const, color: "text-violet-600" },
    super_admin: { label: "Platform Admin", badge: "Super Admin", badgeVariant: "admin" as const, color: "text-indigo-600" },
    patient: { label: "Patient Care", badge: "Patient", badgeVariant: "patient" as const, color: "text-emerald-600" },
  }[role];

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-30 flex flex-col bg-white border-r border-slate-200 transition-all duration-200 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100">
        <Link href="/" className="flex items-center gap-3 overflow-hidden">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={34}
            height={34}
            className="rounded-lg object-contain shrink-0"
          />
          {isOpen && (
            <div className="flex flex-col">
              <span className="font-extrabold text-lg text-slate-900 tracking-tight leading-none">
                JIVYYA
              </span>
              <span className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase mt-0.5">
                HEALTHCARE
              </span>
            </div>
          )}
        </Link>
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Role Badge Indicator */}
      {isOpen && (
        <div className="px-4 py-3 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-600">Active Workspace</span>
          <Badge variant={roleMeta.badgeVariant}>{roleMeta.badge}</Badge>
        </div>
      )}

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href.includes("?") && pathname === item.href.split("?")[0]);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                isActive
                  ? "bg-brand-50 text-brand-700 font-semibold"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              title={!isOpen ? item.label : undefined}
            >
              <div
                className={`shrink-0 ${
                  isActive ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600"
                }`}
              >
                {item.icon}
              </div>
              {isOpen && (
                <div className="flex-1 flex items-center justify-between truncate">
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-100 text-brand-700">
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
        <div className="p-4 border-t border-slate-100 bg-slate-50/60">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Shield className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">HIPAA &amp; RBAC Protected</span>
          </div>
        </div>
      )}
    </aside>
  );
}
