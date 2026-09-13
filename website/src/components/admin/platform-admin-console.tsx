"use client";

import * as React from "react";
import Link from "next/link";
import {
  Shield,
  Building2,
  CheckCircle2,
  Clock,
  Search,
  Lock,
  Copy,
  Check,
  AlertCircle,
  RefreshCw,
  Activity,
  Layers,
  Hospital,
  Users,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { Modal } from "@/components/ui/modal";
import { MOCK_AUDIT_LOGS } from "@/data/mock";
import {
  MOCK_HOSPITAL_APPLICATIONS,
  HospitalOnboardingService,
} from "@/services/hospitalOnboardingService";
import {
  AuditLog,
  HospitalApplication,
} from "@/types/healthcare";
import { useSearchParams, useRouter } from "next/navigation";

export function PlatformAdminConsole({ adminName }: { adminName: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentTabFromUrl = searchParams.get("tab") || "applications";

  const [activeTab, setActiveTab] = React.useState(currentTabFromUrl);
  const [applicationsList, setApplicationsList] = React.useState<HospitalApplication[]>([]);
  const [auditLogs, setAuditLogs] = React.useState<AuditLog[]>([]);
  const [isRefreshingApps, setIsRefreshingApps] = React.useState(false);

  const loadApplications = React.useCallback(async () => {
    try {
      setIsRefreshingApps(true);
      const apps = await HospitalOnboardingService.getApplications();
      setApplicationsList(apps || []);
    } finally {
      setIsRefreshingApps(false);
    }
  }, []);

  const handleClearAllApplications = async () => {
    if (!confirm("Are you sure you want to clear all hospital applications and reset the platform data?")) return;
    await HospitalOnboardingService.clearAllApplications();
    setApplicationsList([]);
    setAuditLogs([]);
  };

  // Sync tab from URL query params
  React.useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  // Fetch live applications on mount, tab change, polling interval, and storage events
  React.useEffect(() => {
    loadApplications();

    const interval = setInterval(() => {
      loadApplications();
    }, 4000);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "jivyya_hospital_applications") {
        loadApplications();
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", handleStorage);
    };
  }, [activeTab, loadApplications]);

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", newTab);
    router.replace(`/dashboard/platform-admin?${params.toString()}`, { scroll: false });
  };

  // Search & Filter for Applications
  const [appSearchQuery, setAppSearchQuery] = React.useState("");
  const [appStatusFilter, setAppStatusFilter] = React.useState<"all" | "pending_review" | "approved" | "rejected">("all");
  const [selectedAppForReview, setSelectedAppForReview] = React.useState<HospitalApplication | null>(null);
  const [isApprovingApp, setIsApprovingApp] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState(false);
  const copiedIdTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    return () => {
      if (copiedIdTimerRef.current) clearTimeout(copiedIdTimerRef.current);
    };
  }, []);
  const [approvalResult, setApprovalResult] = React.useState<{
    hospitalId: string;
    adminEmail: string;
    invitationStatus: string;
    invitationId: string;
    invitationError?: string | null;
  } | null>(null);

  const handleApproveApplication = async (app: HospitalApplication) => {
    setIsApprovingApp(true);
    try {
      const res = await HospitalOnboardingService.approveApplication(app);

      // Update application in list
      setApplicationsList((prev) =>
        prev.map((item) =>
          item.id === app.id
            ? {
                ...item,
                status: "approved",
                approvedAt: res.approvedAt,
                assignedHospitalId: res.hospitalId,
                invitationStatus: "dispatched",
                clerkInvitationId: res.invitationId,
              }
            : item
        )
      );

      setApprovalResult({
        hospitalId: res.hospitalId,
        adminEmail: app.adminContact.email,
        invitationStatus: res.invitationStatus,
        invitationId: res.invitationId,
      });

      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          actorEmail: "platform.superadmin@jivyya.com",
          actorRole: "super_admin",
          action: "HOSPITAL_TENANT_APPROVED",
          target: `${app.hospitalName} (${res.hospitalId})`,
          timestamp: new Date().toLocaleString(),
          status: "success",
        },
        ...prev,
      ]);
    } catch (err: any) {
      alert(err.message || "Failed to approve hospital application.");
    } finally {
      setIsApprovingApp(false);
    }
  };

  const handleRejectApplication = async (appId: string) => {
    if (!confirm("Are you sure you want to reject this hospital onboarding application?")) return;

    await HospitalOnboardingService.rejectApplication(appId);
    setApplicationsList((prev) =>
      prev.map((item) =>
        item.id === appId ? { ...item, status: "rejected" } : item
      )
    );
    setSelectedAppForReview(null);
  };

  const handleCopyHospitalId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    if (copiedIdTimerRef.current) clearTimeout(copiedIdTimerRef.current);
    copiedIdTimerRef.current = setTimeout(() => setCopiedId(false), 2000);
  };

  const pendingApps = applicationsList.filter((a) => a.status === "pending_review");
  const approvedApps = applicationsList.filter((a) => a.status === "approved");
  const totalBeds = applicationsList.reduce((sum, a) => sum + (a.facility?.bedsCount || 0), 0);

  const filteredApps = applicationsList.filter((app) => {
    const q = (appSearchQuery || "").toLowerCase();
    const matchesSearch =
      !q ||
      (app.hospitalName || "").toLowerCase().includes(q) ||
      (app.referenceId || "").toLowerCase().includes(q) ||
      (app.adminContact?.email || "").toLowerCase().includes(q) ||
      (app.adminContact?.fullName || "").toLowerCase().includes(q) ||
      (app.registrationNumber || "").toLowerCase().includes(q);
    const matchesStatus =
      appStatusFilter === "all" || app.status === appStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* 1. Platform Admin Header Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-violet-950 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6 border border-indigo-900/50">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/30 border border-violet-400/30 text-violet-200 text-xs font-bold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5 text-violet-400" />
              <span>Project Super Admin</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold">
              <Layers className="w-3 h-3" />
              <span>Multi-Tenant Platform Master</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            JIVYYA Platform Control Plane
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
            Logged in as <strong className="text-white">{adminName}</strong> (Platform Super Administrator). Manage incoming hospital onboarding applications, review compliance, provision isolated hospital tenants, and monitor platform-wide telemetry.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleClearAllApplications}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-200 font-bold text-xs transition-all cursor-pointer border border-rose-400/30"
            title="Clear all application data"
          >
            <span>Reset Data</span>
          </button>

          <button
            type="button"
            onClick={loadApplications}
            disabled={isRefreshingApps}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 active:bg-white/30 active:scale-[0.98] text-white font-bold text-xs transition-all shadow-subtle cursor-pointer border border-white/20 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 text-violet-300 ${isRefreshingApps ? "animate-spin" : ""}`} />
            <span>Sync Applications</span>
          </button>
        </div>
      </div>

      {/* 2. Platform KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Pending Applications"
          value={pendingApps.length}
          subtitle="Awaiting Verification & Tenant Setup"
          icon={<Clock className="w-5 h-5 text-amber-600" />}
          iconBgColor="bg-amber-50"
        />
        <StatCard
          title="Active Hospital Tenants"
          value={approvedApps.length}
          subtitle="Approved & Operating Facilities"
          icon={<Hospital className="w-5 h-5 text-emerald-600" />}
          iconBgColor="bg-emerald-50"
        />
        <StatCard
          title="Total Registered Beds"
          value={totalBeds}
          subtitle="Across All Onboarded Facilities"
          icon={<Building2 className="w-5 h-5 text-sky-600" />}
          iconBgColor="bg-sky-50"
        />
        <StatCard
          title="Platform Isolation"
          value="Zero-Trust"
          subtitle="Isolated Schemas & Clerk RBAC"
          icon={<Lock className="w-5 h-5 text-indigo-600" />}
          iconBgColor="bg-indigo-50"
        />
      </div>

      {/* 3. Navigation Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={handleTabChange}
        tabs={[
          {
            id: "applications",
            label: "Hospital Approvals",
            count: pendingApps.length,
            icon: <Building2 className="w-4 h-4" />,
          },
          {
            id: "tenants",
            label: "Provisioned Hospital Tenants",
            count: approvedApps.length,
            icon: <Hospital className="w-4 h-4" />,
          },
          {
            id: "audit",
            label: "Platform Security & Audit Trail",
            count: auditLogs.length,
            icon: <Shield className="w-4 h-4" />,
          },
          {
            id: "system",
            label: "Platform Configuration",
            icon: <Lock className="w-4 h-4" />,
          },
        ]}
      />

      {/* TAB 1: HOSPITAL APPLICATIONS & APPROVALS */}
      {activeTab === "applications" && (
        <Card>
          <CardHeader className="flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <span>Hospital Applications &amp; Tenancy Approvals</span>
                <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 text-xs font-bold font-mono">
                  {applicationsList.length} Total
                </span>
              </CardTitle>
              <CardDescription>
                Review incoming healthcare facility requests, provision isolated tenant workspaces, and dispatch official Clerk administrator invitations.
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search Hospital, Ref ID, Email..."
                  value={appSearchQuery}
                  onChange={(e) => setAppSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                />
              </div>

              <select
                value={appStatusFilter}
                onChange={(e) => setAppStatusFilter(e.target.value as any)}
                className="h-9 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
              >
                <option value="all">All Applications</option>
                <option value="pending_review">Pending Review</option>
                <option value="approved">Approved &amp; Provisioned</option>
                <option value="rejected">Rejected</option>
              </select>

              <button
                type="button"
                onClick={loadApplications}
                disabled={isRefreshingApps}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:bg-slate-100 active:scale-[0.98] text-xs font-medium text-slate-700 transition-all cursor-pointer disabled:opacity-50"
                title="Reload Latest Applications"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-violet-600 ${isRefreshingApps ? "animate-spin" : ""}`} />
                <span>Refresh</span>
              </button>
            </div>
          </CardHeader>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Application Ref &amp; Date</TableHead>
                <TableHead>Hospital / Healthcare Entity</TableHead>
                <TableHead>Facility &amp; Capacity</TableHead>
                <TableHead>Admin / Superintendent Contact</TableHead>
                <TableHead>Status &amp; Tenant ID</TableHead>
                <TableHead className="text-right">Review Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApps.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Building2 className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        No hospital applications found
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {appSearchQuery || appStatusFilter !== "all"
                          ? "No applications match the current search filter criteria."
                          : "New hospital onboarding requests will appear here for review and tenant provisioning."}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredApps.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell>
                      <div>
                        <p className="font-mono font-bold text-xs text-brand-700">{app.referenceId || "JIV-REQ"}</p>
                        <p className="text-[11px] text-slate-400">{app.submittedAt || "Recently"}</p>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div>
                        <p className="font-bold text-slate-900">{app.hospitalName}</p>
                        <p className="text-[11px] text-slate-500">
                          {app.hospitalType || "Hospital"} &bull; Reg: {app.registrationNumber || "N/A"}
                        </p>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div>
                        <p className="text-xs font-medium text-slate-800">
                          {app.facility?.city || "City"}, {app.facility?.state || "State"}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {app.facility?.bedsCount ?? 0} Beds &bull; {app.facility?.consultationRoomsCount ?? 1} OPD Rooms
                        </p>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{app.adminContact?.fullName || "Administrator"}</p>
                        <p className="text-[11px] text-slate-500">{app.adminContact?.designation || "Medical Superintendent"}</p>
                        <p className="text-[11px] font-mono text-slate-400">{app.adminContact?.email || ""}</p>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="space-y-1">
                        <Badge
                          variant={
                            app.status === "approved"
                              ? "success"
                              : app.status === "pending_review"
                              ? "warning"
                              : "default"
                          }
                        >
                          {app.status === "pending_review"
                            ? "Pending Review"
                            : app.status === "approved"
                            ? "Approved & Provisioned"
                            : "Rejected"}
                        </Badge>
                        {app.assignedHospitalId && (
                          <p className="text-[11px] font-mono font-semibold text-violet-700">
                            {app.assignedHospitalId}
                          </p>
                        )}
                      </div>
                    </TableCell>

                    <TableCell className="text-right">
                      <Button
                        variant={app.status === "pending_review" ? "admin" : "outline"}
                        size="sm"
                        onClick={() => {
                          setSelectedAppForReview(app);
                          setApprovalResult(null);
                        }}
                      >
                        {app.status === "pending_review" ? "Review & Approve" : "View Details"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 2: PROVISIONED HOSPITAL TENANTS */}
      {activeTab === "tenants" && (
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Provisioned Hospital Tenants</CardTitle>
              <CardDescription>
                Healthcare facilities operating with isolated cryptographic data boundaries on the JIVYYA network.
              </CardDescription>
            </div>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tenant ID</TableHead>
                <TableHead>Hospital Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Admin Email</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {approvedApps.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Hospital className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        No provisioned hospital tenants yet
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Healthcare facilities will appear here once their onboarding applications are approved.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                approvedApps.map((tenant) => (
                  <TableRow key={tenant.id}>
                    <TableCell className="font-mono font-bold text-xs text-brand-700">
                      {tenant.assignedHospitalId || "JIV-HOSP-0142"}
                    </TableCell>
                    <TableCell className="font-bold text-slate-900">
                      {tenant.hospitalName}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600">
                      {tenant.facility?.city}, {tenant.facility?.state}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-slate-600">
                      {tenant.adminContact?.email}
                    </TableCell>
                    <TableCell>
                      <Badge variant="success">ACTIVE TENANT</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 3: PLATFORM AUDIT TRAIL */}
      {activeTab === "audit" && (
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Platform Security &amp; RBAC Access Logs</CardTitle>
              <CardDescription>
                Global audit log spanning all administrative tenant activations and privilege assignments.
              </CardDescription>
            </div>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Actor</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target Entity</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditLogs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Shield className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        No platform audit logs recorded
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Administrative tenant activations, role provisioning, and privilege changes will be logged here.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                auditLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-xs text-slate-500">{log.timestamp}</TableCell>
                    <TableCell className="font-semibold text-slate-900">{log.actorEmail}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          log.actorRole === "super_admin" || log.actorRole === "admin"
                            ? "admin"
                            : log.actorRole === "doctor"
                            ? "doctor"
                            : "patient"
                        }
                      >
                        {log.actorRole.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs font-bold text-slate-700">
                      {log.action}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600 max-w-xs truncate">
                      {log.target}
                    </TableCell>
                    <TableCell>
                      <Badge variant={log.status === "success" ? "success" : "warning"}>
                        {log.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 4: PLATFORM CONFIG */}
      {activeTab === "system" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Platform Architecture Controls</CardTitle>
              <CardDescription>Core multi-tenancy parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="flex items-center justify-between p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl">
                <div>
                  <p className="font-bold text-emerald-900">Tenant Isolation Guard</p>
                  <p className="text-slate-500 text-[11px]">Strict hospital-scoped authorization via Clerk metadata</p>
                </div>
                <Badge variant="success">ACTIVE</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <p className="font-bold text-slate-900">Clerk Role Provisioning</p>
                  <p className="text-slate-500 text-[11px]">Automated single-use invitations with predefined roles</p>
                </div>
                <Badge variant="success">ENABLED</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <p className="font-bold text-slate-900">Cross-Tenant Separation Guard</p>
                  <p className="text-slate-500 text-[11px]">Hospital admins can never approve external hospital requests</p>
                </div>
                <Badge variant="success">ENFORCED</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Onboarding Pipeline Status</CardTitle>
              <CardDescription>Live onboarding health</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-700">Total Applications Received</span>
                  <span className="font-bold text-slate-900">{applicationsList.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-700">Approved Hospitals</span>
                  <span className="font-bold text-emerald-600">{approvedApps.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-700">Pending Review</span>
                  <span className="font-bold text-amber-600">{pendingApps.length}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Review & Approve Hospital Modal */}
      <Modal
        isOpen={Boolean(selectedAppForReview)}
        onClose={() => {
          setSelectedAppForReview(null);
          setApprovalResult(null);
        }}
        title={
          approvalResult
            ? "Hospital Tenant Provisioned Successfully"
            : `Review Application: ${selectedAppForReview?.referenceId || ""}`
        }
        description={
          approvalResult
            ? `Official Clerk invitation dispatched to ${approvalResult.adminEmail}.`
            : `Inspect credentials for ${selectedAppForReview?.hospitalName || ""} before provisioning.`
        }
        maxWidth="lg"
      >
        {selectedAppForReview && (
          approvalResult ? (
            <div className="space-y-6">
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-emerald-950">
                  Hospital Tenant Activated &bull; {approvalResult.hospitalId}
                </h3>
                <p className="text-xs text-emerald-700 mt-1">
                  Official Clerk cryptographic invitation link dispatched to <strong>{approvalResult.adminEmail}</strong>.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">
                    Assigned Hospital Tenant ID
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm text-brand-700">
                      {approvalResult.hospitalId}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyHospitalId(approvalResult.hospitalId)}
                      className="p-2.5 rounded-xl hover:bg-slate-200 active:bg-slate-300 active:scale-95 text-slate-600 min-w-[44px] min-h-[44px] flex items-center justify-center transition-all cursor-pointer"
                      title="Copy Hospital ID"
                      aria-label="Copy Hospital ID"
                    >
                      {copiedId ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200/60 pt-2">
                  <span className="text-slate-400 font-semibold">Hospital Name</span>
                  <span className="font-bold text-slate-900">{selectedAppForReview.hospitalName}</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200/60 pt-2">
                  <span className="text-slate-400 font-semibold">Administrator Email</span>
                  <span className="font-mono text-slate-900">{approvalResult.adminEmail}</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200/60 pt-2">
                  <span className="text-slate-400 font-semibold">Clerk Invitation Status</span>
                  <Badge variant={approvalResult.invitationStatus === "dispatched" ? "success" : "warning"}>
                    {approvalResult.invitationStatus === "dispatched" ? "Dispatched (Free Delivery)" : "Simulated / Upgraded"}
                  </Badge>
                </div>
              </div>

              {approvalResult.invitationError && (
                <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Clerk API Note:</strong> {approvalResult.invitationError}
                  </div>
                </div>
              )}

              <div className="p-4 bg-violet-50 rounded-2xl border border-violet-200 text-xs text-violet-900 flex items-start gap-3">
                <Shield className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Secure Account Activation:</strong> The hospital administrator receives an official email with a single-use cryptographic token to set their password. No plaintext credentials are ever stored or transmitted.
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setSelectedAppForReview(null);
                    setApprovalResult(null);
                  }}
                >
                  Done &bull; Return to Applications
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 text-xs">
              {/* Card 1: Org Details */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-900 text-sm">{selectedAppForReview.hospitalName}</span>
                  <Badge variant={selectedAppForReview.status === "approved" ? "success" : "warning"}>
                    {selectedAppForReview.status === "approved" ? "APPROVED" : "PENDING REVIEW"}
                  </Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                  <div><strong>Legal Entity:</strong> {selectedAppForReview.legalName || "N/A"}</div>
                  <div><strong>Facility Type:</strong> {selectedAppForReview.hospitalType}</div>
                  <div><strong>Registration Number:</strong> {selectedAppForReview.registrationNumber}</div>
                  <div><strong>Submitted At:</strong> {selectedAppForReview.submittedAt}</div>
                </div>
              </div>

              {/* Card 2: Facility & Location */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Facility &amp; Physical Infrastructure</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                  <div><strong>Address:</strong> {selectedAppForReview.facility.address}</div>
                  <div><strong>City / State:</strong> {selectedAppForReview.facility.city}, {selectedAppForReview.facility.state} - {selectedAppForReview.facility.pinCode}</div>
                  <div><strong>Beds Capacity:</strong> {selectedAppForReview.facility.bedsCount} Beds</div>
                  <div><strong>Consultation Rooms:</strong> {selectedAppForReview.facility.consultationRoomsCount} Rooms</div>
                </div>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {selectedAppForReview.facility.hasEmergency247 && <Badge variant="default">24/7 Emergency</Badge>}
                  {selectedAppForReview.facility.hasInpatient && <Badge variant="default">IPD Wards</Badge>}
                  {selectedAppForReview.facility.hasOutpatient && <Badge variant="default">OPD Clinics</Badge>}
                  {selectedAppForReview.facility.hasDiagnostic && <Badge variant="default">Diagnostics</Badge>}
                </div>
              </div>

              {/* Card 3: Departments */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Requested Clinical Departments ({selectedAppForReview.departments.length})</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedAppForReview.departments.map((dept) => (
                    <span key={dept} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-semibold text-slate-800">
                      {dept}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card 4: Privileged Admin Contact */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Privileged Administrator / Authority</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                  <div><strong>Full Name:</strong> {selectedAppForReview.adminContact.fullName}</div>
                  <div><strong>Designation:</strong> {selectedAppForReview.adminContact.designation}</div>
                  <div><strong>Official Email:</strong> {selectedAppForReview.adminContact.email}</div>
                  <div><strong>Mobile Phone:</strong> {selectedAppForReview.adminContact.phone}</div>
                </div>
              </div>

              {/* Notice */}
              <div className="p-3.5 bg-violet-50 rounded-xl border border-violet-200 text-violet-900 text-xs flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-violet-600 shrink-0" />
                <span>
                  Approving this hospital will provision an isolated Tenant ID and dispatch a free Clerk invitation to <strong>{selectedAppForReview.adminContact.email}</strong>.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={() => setSelectedAppForReview(null)}
                >
                  Close
                </Button>

                <div className="flex items-center gap-2">
                  {selectedAppForReview.status === "pending_review" && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        type="button"
                        className="text-rose-600 hover:bg-rose-50 active:bg-rose-100 active:scale-95 border-rose-200 transition-all min-h-[44px]"
                        onClick={() => handleRejectApplication(selectedAppForReview.id)}
                      >
                        Reject Application
                      </Button>
                      <Button
                        variant="admin"
                        size="md"
                        type="button"
                        isLoading={isApprovingApp}
                        onClick={() => handleApproveApplication(selectedAppForReview)}
                        leftIcon={<CheckCircle2 className="w-4 h-4" />}
                      >
                        Approve &bull; Provision Tenant &amp; Send Clerk Invite
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )
        )}
      </Modal>
    </div>
  );
}
