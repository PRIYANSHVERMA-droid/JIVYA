"use client";

import * as React from "react";
import Link from "next/link";
import {
  Shield,
  Users,
  Building2,
  Server,
  Key,
  UserPlus,
  Activity,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileCheck,
  Search,
  Filter,
  Plus,
  Send,
  Lock,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { FormField } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import {
  MOCK_CLINIC_METRICS,
  MOCK_STAFF_MEMBERS,
  MOCK_AUDIT_LOGS,
} from "@/data/mock";
import { StaffMember, AuditLog } from "@/types/healthcare";

export function AdminConsole({ adminName }: { adminName: string }) {
  const [activeTab, setActiveTab] = React.useState("staff");
  const [staffList, setStaffList] = React.useState<StaffMember[]>(MOCK_STAFF_MEMBERS);
  const [auditLogs, setAuditLogs] = React.useState<AuditLog[]>(MOCK_AUDIT_LOGS);
  const [searchQuery, setSearchQuery] = React.useState("");

  // Quick Invite Modal
  const [inviteModalOpen, setInviteModalOpen] = React.useState(false);
  const [inviteEmail, setInviteEmail] = React.useState("");
  const [inviteRole, setInviteRole] = React.useState<"doctor" | "admin">("doctor");
  const [inviteDept, setInviteDept] = React.useState("General OPD");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [inviteSuccessMsg, setInviteSuccessMsg] = React.useState("");

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/invite-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inviteEmail, role: inviteRole }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to invite user");

      setStaffList((prev) => [
        ...prev,
        {
          id: `staff-${Date.now()}`,
          name: inviteEmail.split("@")[0],
          email: inviteEmail,
          role: inviteRole,
          department: inviteDept,
          status: "invited",
          joinedDate: new Date().toISOString().split("T")[0],
        },
      ]);

      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          actorEmail: "admin@jivyya.com",
          actorRole: "admin",
          action: "INVITE_SENT",
          target: `${inviteEmail} (${inviteRole})`,
          timestamp: new Date().toLocaleString(),
          status: "success",
        },
        ...prev,
      ]);

      setInviteSuccessMsg(`Invitation dispatched to ${inviteEmail}!`);
      setTimeout(() => {
        setInviteSuccessMsg("");
        setInviteModalOpen(false);
        setInviteEmail("");
      }, 2000);
    } catch (err: any) {
      alert(err.message || "Failed to send invite");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredStaff = staffList.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Admin Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-violet-800 via-purple-800 to-indigo-900 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/30 border border-violet-400/30 text-violet-100 text-xs font-semibold uppercase tracking-wider mb-3">
            <Shield className="w-3.5 h-3.5" /> JIVYYA Hospital Command &amp; RBAC Control
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Administrator Console &bull; {adminName}
          </h1>
          <p className="text-violet-100 text-xs sm:text-sm mt-1 max-w-xl">
            Facility ID: <strong className="text-white">Central Medical Campus #01</strong>. All authentication events guarded via Clerk session tokens.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="admin"
            size="md"
            className="bg-white text-violet-900 hover:bg-slate-100"
            onClick={() => setInviteModalOpen(true)}
            leftIcon={<UserPlus className="w-4 h-4 text-violet-900" />}
          >
            Invite Staff Member
          </Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Clinical Staff"
          value={staffList.length}
          subtitle="Doctors &amp; Administrators"
          icon={<Users className="w-5 h-5 text-violet-600" />}
          iconBgColor="bg-violet-50"
        />
        <StatCard
          title="Facility Occupancy"
          value={`${MOCK_CLINIC_METRICS.occupancyRatePercent}%`}
          subtitle="12 OPD rooms operational"
          trend={{ value: "+4% vs target", isPositive: true }}
          icon={<Activity className="w-5 h-5 text-emerald-600" />}
          iconBgColor="bg-emerald-50"
        />
        <StatCard
          title="Connected Clients"
          value="8 Devices"
          subtitle="Mobile App &amp; Web Portals"
          icon={<Server className="w-5 h-5 text-sky-600" />}
          iconBgColor="bg-sky-50"
        />
        <StatCard
          title="RBAC Guard"
          value="100% Valid"
          subtitle="Zero unauthorized bypasses"
          icon={<Lock className="w-5 h-5 text-indigo-600" />}
          iconBgColor="bg-indigo-50"
        />
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: "staff", label: "Staff & Doctors Directory", count: staffList.length, icon: <Users className="w-4 h-4" /> },
          { id: "analytics", label: "Facility Analytics & Capacity", icon: <Activity className="w-4 h-4" /> },
          { id: "audit", label: "Security & Audit Trail", count: auditLogs.length, icon: <Shield className="w-4 h-4" /> },
        ]}
      />

      {/* TAB 1: STAFF DIRECTORY */}
      {activeTab === "staff" && (
        <Card>
          <CardHeader className="flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Medical &amp; Administrative Personnel</CardTitle>
              <CardDescription>Role assignments and active access status</CardDescription>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by name, department..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200"
                />
              </div>
              <Button
                variant="admin"
                size="sm"
                onClick={() => setInviteModalOpen(true)}
                leftIcon={<Plus className="w-3.5 h-3.5" />}
              >
                Invite
              </Button>
            </div>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Staff Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Specialization</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => (
                <TableRow key={staff.id}>
                  <TableCell>
                    <div>
                      <p className="font-bold text-slate-900">{staff.name}</p>
                      <p className="text-xs text-slate-500 font-mono">{staff.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={staff.role === "doctor" ? "doctor" : "admin"}>
                      {staff.role.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-slate-700">{staff.department}</TableCell>
                  <TableCell className="text-xs text-slate-500">{staff.specialization || "Administrator"}</TableCell>
                  <TableCell>
                    <Badge variant={staff.status === "active" ? "success" : "warning"}>
                      {staff.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-slate-500">{staff.joinedDate}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      Edit Permissions
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 2: FACILITY ANALYTICS */}
      {activeTab === "analytics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Department Patient Distribution</CardTitle>
              <CardDescription>Today throughput across specialties</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Cardiology OPD</span>
                  <span>18 Patients (38%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: "38%" }} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Internal Medicine</span>
                  <span>14 Patients (29%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-600 rounded-full" style={{ width: "29%" }} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Pulmonology &amp; ENT</span>
                  <span>9 Patients (19%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: "19%" }} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Pediatrics</span>
                  <span>7 Patients (14%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: "14%" }} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Facility Queue &amp; Wait Time Metrics</CardTitle>
              <CardDescription>Real-time queue performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 font-semibold uppercase">Total Visits Today</span>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{MOCK_CLINIC_METRICS.totalPatientsToday}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Completed</span>
                  <p className="text-2xl font-extrabold text-emerald-600 mt-1">{MOCK_CLINIC_METRICS.completedConsultations}</p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 font-semibold uppercase">Average Triage Time</span>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">3.5 min</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Average Wait</span>
                  <p className="text-2xl font-extrabold text-blue-600 mt-1">{MOCK_CLINIC_METRICS.avgWaitTimeMinutes} min</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 3: AUDIT TRAIL */}
      {activeTab === "audit" && (
        <Card>
          <CardHeader>
            <div>
              <CardTitle>System Security &amp; RBAC Access Logs</CardTitle>
              <CardDescription>Cryptographic event audit trail</CardDescription>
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
              {auditLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-xs text-slate-500">{log.timestamp}</TableCell>
                  <TableCell className="font-semibold text-slate-900">{log.actorEmail}</TableCell>
                  <TableCell>
                    <Badge variant={log.actorRole === "admin" ? "admin" : log.actorRole === "doctor" ? "doctor" : "patient"}>
                      {log.actorRole}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs font-bold text-slate-700">{log.action}</TableCell>
                  <TableCell className="text-xs text-slate-600 max-w-xs truncate">{log.target}</TableCell>
                  <TableCell>
                    <Badge variant={log.status === "success" ? "success" : "warning"}>
                      {log.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Send Invite Modal */}
      <Modal
        isOpen={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
        title="Invite Medical Staff or Administrator"
        description="Recipient will receive a Clerk invitation email with their role pre-assigned in publicMetadata."
        maxWidth="md"
      >
        {inviteSuccessMsg ? (
          <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-center font-medium">
            {inviteSuccessMsg}
          </div>
        ) : (
          <form onSubmit={handleSendInvite} className="space-y-4">
            <FormField label="Email Address" id="invite-email" required>
              <input
                id="invite-email"
                type="email"
                required
                placeholder="doctor@hospital.org"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-violet-500 focus:outline-none"
              />
            </FormField>

            <FormField label="Assigned Role" id="invite-role" required>
              <select
                id="invite-role"
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as "doctor" | "admin")}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-violet-500 focus:outline-none bg-white cursor-pointer"
              >
                <option value="doctor">Doctor (Clinical Workspace Access)</option>
                <option value="admin">Administrator (Hospital Console Access)</option>
              </select>
            </FormField>

            <FormField label="Department Allocation" id="invite-dept">
              <select
                id="invite-dept"
                value={inviteDept}
                onChange={(e) => setInviteDept(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-violet-500 focus:outline-none bg-white cursor-pointer"
              >
                <option value="Cardiology">Cardiology</option>
                <option value="Internal Medicine">Internal Medicine</option>
                <option value="Pulmonology">Pulmonology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Operations &amp; Admin">Operations &amp; Admin</option>
              </select>
            </FormField>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <Button variant="outline" size="sm" type="button" onClick={() => setInviteModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="admin" size="sm" type="submit" isLoading={isSubmitting} leftIcon={<Send className="w-3.5 h-3.5" />}>
                Send Official Invitation
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
