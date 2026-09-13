"use client";

import * as React from "react";
import Link from "next/link";
import {
  Shield,
  Users,
  Building2,
  UserPlus,
  Activity,
  CheckCircle2,
  Clock,
  Search,
  Plus,
  Lock,
  Copy,
  Check,
  Stethoscope,
  Settings,
  ArrowRight,
  Mail,
  AlertCircle,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { FormField } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import { MOCK_CLINIC_METRICS, MOCK_AUDIT_LOGS } from "@/data/mock";
import {
  MOCK_PRIMARY_HOSPITAL,
  MOCK_HOSPITAL_DOCTORS,
  HospitalOnboardingService,
} from "@/services/hospitalOnboardingService";
import {
  HospitalTenant,
  HospitalDoctor,
  AuditLog,
  CreateDoctorInput,
} from "@/types/healthcare";
import { useSearchParams, useRouter } from "next/navigation";

export function AdminConsole({ adminName }: { adminName: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentTabFromUrl = searchParams.get("tab") || "doctors";

  const [activeTab, setActiveTab] = React.useState(
    currentTabFromUrl === "staff" ? "doctors" : currentTabFromUrl
  );
  const [hospital, setHospital] = React.useState<HospitalTenant>(MOCK_PRIMARY_HOSPITAL);
  const [doctorsList, setDoctorsList] = React.useState<HospitalDoctor[]>(MOCK_HOSPITAL_DOCTORS);
  const [auditLogs, setAuditLogs] = React.useState<AuditLog[]>(MOCK_AUDIT_LOGS);

  // Sync tab from URL query params
  React.useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam) {
      setActiveTab(tabParam === "staff" ? "doctors" : tabParam);
    }
  }, [searchParams]);

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", newTab);
    router.replace(`/dashboard/admin?${params.toString()}`, { scroll: false });
  };

  // Search & Filter for Doctors
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedDeptFilter, setSelectedDeptFilter] = React.useState("all");
  const [selectedStatusFilter, setSelectedStatusFilter] = React.useState("all");

  // Add Doctor Modal & Form
  const [addDoctorModalOpen, setAddDoctorModalOpen] = React.useState(false);
  const [isSubmittingDoctor, setIsSubmittingDoctor] = React.useState(false);
  const [createdDoctorResult, setCreatedDoctorResult] = React.useState<HospitalDoctor | null>(null);
  const [copiedId, setCopiedId] = React.useState(false);
  const [invitationStatus, setInvitationStatus] = React.useState<{
    sent: boolean;
    email: string;
    error?: string;
  } | null>(null);
  const copiedIdTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    return () => {
      if (copiedIdTimerRef.current) clearTimeout(copiedIdTimerRef.current);
    };
  }, []);

  const [doctorForm, setDoctorForm] = React.useState<CreateDoctorInput>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "Female",
    medicalRegistrationNumber: "",
    registrationCouncil: "Delhi Medical Council",
    specialization: "",
    departmentId: "dept-01",
    departmentName: "Cardiology",
    qualification: "MD, DM (Cardiology)",
    experienceYears: 8,
    consultationRoom: "OPD Room 302",
    designation: "Consultant Physician",
    opdSchedule: "Mon - Fri (09:00 AM - 02:00 PM)",
  });

  const handleCreateDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorForm.firstName || !doctorForm.email || !doctorForm.medicalRegistrationNumber) {
      alert("Please fill in all mandatory clinician fields");
      return;
    }

    setIsSubmittingDoctor(true);
    setInvitationStatus(null);
    try {
      const res = await HospitalOnboardingService.createDoctor(
        hospital.id,
        hospital.name,
        doctorForm
      );

      setDoctorsList((prev) => [res.doctor, ...prev]);
      setCreatedDoctorResult(res.doctor);

      // Send Clerk invitation email to the doctor
      try {
        const inviteRes = await fetch("/api/admin/invite-user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: doctorForm.email,
            role: "doctor",
          }),
        });

        const inviteData = await inviteRes.json();

        if (inviteRes.ok && inviteData.success) {
          setInvitationStatus({
            sent: true,
            email: doctorForm.email,
          });
        } else {
          setInvitationStatus({
            sent: false,
            email: doctorForm.email,
            error: inviteData.error || "Failed to send invitation email",
          });
        }
      } catch {
        // Invitation failed but doctor was still created locally
        setInvitationStatus({
          sent: false,
          email: doctorForm.email,
          error: "Network error — invitation email could not be sent. You can resend from the doctor roster.",
        });
      }

      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          actorEmail: "admin.operations@jivyya.com",
          actorRole: "admin",
          action: "DOCTOR_PROVISIONED",
          target: `${res.doctor.fullName} (${res.doctor.doctorId})`,
          timestamp: new Date().toLocaleString(),
          status: "success",
        },
        ...prev,
      ]);
    } catch (err: any) {
      alert(err.message || "Failed to create doctor account");
    } finally {
      setIsSubmittingDoctor(false);
    }
  };

  const handleCopyDoctorId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    if (copiedIdTimerRef.current) clearTimeout(copiedIdTimerRef.current);
    copiedIdTimerRef.current = setTimeout(() => setCopiedId(false), 2000);
  };

  const resetDoctorForm = () => {
    setCreatedDoctorResult(null);
    setInvitationStatus(null);
    setAddDoctorModalOpen(false);
    setDoctorForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      gender: "Female",
      medicalRegistrationNumber: "",
      registrationCouncil: "Delhi Medical Council",
      specialization: "",
      departmentId: hospital.departments[0]?.id || "dept-01",
      departmentName: hospital.departments[0]?.name || "General Medicine",
      qualification: "MD, DM",
      experienceYears: 5,
      consultationRoom: "OPD Room 101",
      designation: "Consultant",
      opdSchedule: "Mon - Sat (09:00 AM - 02:00 PM)",
    });
  };

  // Filtered Doctors
  const filteredDoctors = doctorsList.filter((doc) => {
    const matchesSearch =
      doc.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.doctorId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.medicalRegistrationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept =
      selectedDeptFilter === "all" || doc.departmentName === selectedDeptFilter;
    const matchesStatus =
      selectedStatusFilter === "all" || doc.status === selectedStatusFilter;

    return matchesSearch && matchesDept && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* 1. Tenant Context & Hospital Header */}
      <div className="jivya-product-banner p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-white/20 bg-white/10 text-[#91e2d5] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>{hospital.code}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              <Lock className="w-3 h-3" />
              <span>Hospital Facility Tenant</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {hospital.name}
          </h1>
          <p className="text-[#c1d5cf] text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
            Logged in as <strong className="text-white">{adminName}</strong> ({hospital.adminContact.designation}). All data, queues, and clinician profiles are strictly isolated to this facility.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setAddDoctorModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white text-violet-950 font-bold text-xs hover:bg-slate-100 active:bg-slate-200 active:scale-[0.98] transition-all shadow-subtle cursor-pointer"
          >
            <UserPlus className="w-4 h-4 text-violet-900" />
            <span>Add Doctor</span>
          </button>
        </div>
      </div>

      {/* 2. Facility Setup Checklist Banner */}
      <div className="bg-white rounded-3xl border border-violet-100 shadow-card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 uppercase tracking-wider mb-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Setup Checklist &bull; {hospital.setupProgress}% Complete</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Welcome to JIVYYA &bull; Finish Hospital Facility Setup
            </h2>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setAddDoctorModalOpen(true)}
            rightIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Add Clinician Account
          </Button>
        </div>

        {/* Checklist Steps Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-6 text-xs">
          <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
            <div className="flex items-center gap-1.5 text-emerald-700 font-bold mb-1">
              <Check className="w-3.5 h-3.5" /> Profile
            </div>
            <span className="text-slate-500 text-[11px]">Facility Registered</span>
          </div>

          <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
            <div className="flex items-center gap-1.5 text-emerald-700 font-bold mb-1">
              <Check className="w-3.5 h-3.5" /> Departments
            </div>
            <span className="text-slate-500 text-[11px]">{hospital.departments.length} Configured</span>
          </div>

          <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-2xl">
            <div className="flex items-center gap-1.5 text-amber-800 font-bold mb-1">
              <Clock className="w-3.5 h-3.5" /> Doctors
            </div>
            <span className="text-slate-600 text-[11px]">{doctorsList.length} / {hospital.operations.expectedDoctorCount} Accounts</span>
          </div>

          <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-2xl">
            <div className="flex items-center gap-1.5 text-amber-800 font-bold mb-1">
              <Clock className="w-3.5 h-3.5" /> Support Staff
            </div>
            <span className="text-slate-600 text-[11px]">1 / {hospital.operations.expectedStaffCount} Configured</span>
          </div>

          <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
            <div className="flex items-center gap-1.5 text-emerald-700 font-bold mb-1">
              <Check className="w-3.5 h-3.5" /> OPD Engine
            </div>
            <span className="text-slate-500 text-[11px]">Active (08 AM - 08 PM)</span>
          </div>

          <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
            <div className="flex items-center gap-1.5 text-emerald-700 font-bold mb-1">
              <Check className="w-3.5 h-3.5" /> Queue System
            </div>
            <span className="text-slate-500 text-[11px]">Token Countdown Live</span>
          </div>
        </div>
      </div>

      {/* 3. Stat KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Hospital Doctors"
          value={doctorsList.length}
          subtitle={`Across ${hospital.departments.length} departments`}
          icon={<Stethoscope className="w-5 h-5 text-violet-600" />}
          iconBgColor="bg-violet-50"
        />
        <StatCard
          title="Facility Occupancy"
          value={`${MOCK_CLINIC_METRICS.occupancyRatePercent}%`}
          subtitle={`${hospital.facility.consultationRoomsCount} consultation rooms`}
          trend={{ value: "+4% vs capacity", isPositive: true }}
          icon={<Activity className="w-5 h-5 text-emerald-600" />}
          iconBgColor="bg-emerald-50"
        />
        <StatCard
          title="Inpatient Beds"
          value={hospital.facility.bedsCount}
          subtitle="Registered Facility Capacity"
          icon={<Building2 className="w-5 h-5 text-sky-600" />}
          iconBgColor="bg-sky-50"
        />
        <StatCard
          title="Tenant Isolation"
          value="100% Guarded"
          subtitle="Zero cross-hospital access"
          icon={<Lock className="w-5 h-5 text-indigo-600" />}
          iconBgColor="bg-indigo-50"
        />
      </div>

      {/* 4. Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={handleTabChange}
        tabs={[
          {
            id: "doctors",
            label: "Doctors & Clinicians",
            count: doctorsList.length,
            icon: <Stethoscope className="w-4 h-4" />,
          },
          {
            id: "departments",
            label: "Departments",
            count: hospital.departments.length,
            icon: <Building2 className="w-4 h-4" />,
          },
          {
            id: "analytics",
            label: "Facility Analytics & Capacity",
            icon: <Activity className="w-4 h-4" />,
          },
          {
            id: "audit",
            label: "Security & Audit Trail",
            count: auditLogs.length,
            icon: <Shield className="w-4 h-4" />,
          },
          {
            id: "settings",
            label: "Settings & Tenancy",
            icon: <Settings className="w-4 h-4" />,
          },
        ]}
      />

      {/* TAB 1: DOCTORS & CLINICIANS DIRECTORY */}
      {activeTab === "doctors" && (
        <Card>
          <CardHeader className="flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Hospital Clinicians &amp; Doctor Accounts</CardTitle>
              <CardDescription>
                Authorized medical personnel operating inside {hospital.name}
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-60">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search Doctor ID, Name, Reg #..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                />
              </div>

              {/* Department Filter */}
              <select
                value={selectedDeptFilter}
                onChange={(e) => setSelectedDeptFilter(e.target.value)}
                className="h-9 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-white"
              >
                <option value="all">All Departments</option>
                {hospital.departments.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>

              <Button
                variant="admin"
                size="sm"
                onClick={() => setAddDoctorModalOpen(true)}
                leftIcon={<Plus className="w-3.5 h-3.5" />}
              >
                Add Doctor
              </Button>
            </div>
          </CardHeader>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Clinician / Doctor ID</TableHead>
                <TableHead>Department &amp; Specialization</TableHead>
                <TableHead>Medical Reg # &amp; Council</TableHead>
                <TableHead>Room / Schedule</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDoctors.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>
                    <div>
                      <p className="font-bold text-slate-900">{doc.fullName}</p>
                      <p className="text-[11px] font-mono text-brand-700 font-semibold">
                        {doc.doctorId}
                      </p>
                      <p className="text-[11px] text-slate-400">{doc.email}</p>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div>
                      <Badge variant="doctor" className="mb-1">
                        {doc.departmentName}
                      </Badge>
                      <p className="text-xs text-slate-600">{doc.specialization}</p>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div>
                      <p className="text-xs font-mono font-semibold text-slate-800">
                        {doc.medicalRegistrationNumber}
                      </p>
                      <p className="text-[11px] text-slate-500">{doc.registrationCouncil}</p>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div>
                      <p className="text-xs font-medium text-slate-800">{doc.consultationRoom}</p>
                      <p className="text-[11px] text-slate-500">{doc.opdSchedule}</p>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        doc.status === "active"
                          ? "success"
                          : doc.status === "pending_first_login"
                          ? "warning"
                          : "default"
                      }
                    >
                      {doc.status === "pending_first_login"
                        ? "Pending First Login"
                        : doc.status.toUpperCase()}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopyDoctorId(doc.doctorId)}
                      >
                        Copy ID
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 2: DEPARTMENTS */}
      {activeTab === "departments" && (
        <Card>
          <CardHeader className="flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Hospital Operational Departments</CardTitle>
              <CardDescription>
                Configured clinical specialties for {hospital.name}
              </CardDescription>
            </div>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department Name</TableHead>
                <TableHead>Department Code</TableHead>
                <TableHead>Active Doctors</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hospital.departments.map((dept) => (
                <TableRow key={dept.id}>
                  <TableCell className="font-bold text-slate-900">{dept.name}</TableCell>
                  <TableCell className="font-mono text-xs font-semibold text-brand-700">
                    {dept.code}
                  </TableCell>
                  <TableCell className="text-xs font-medium text-slate-700">
                    {dept.activeDoctorsCount || 2} Doctors Assigned
                  </TableCell>
                  <TableCell>
                    <Badge variant="success">ACTIVE</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 3: FACILITY ANALYTICS */}
      {activeTab === "analytics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Department Patient Load Distribution</CardTitle>
              <CardDescription>Today's throughput across operational specialties</CardDescription>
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
                  <span>Pulmonology &amp; Chest</span>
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
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 font-semibold uppercase">
                    Total Visits Today
                  </span>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">
                    {MOCK_CLINIC_METRICS.totalPatientsToday}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 font-semibold uppercase">Completed</span>
                  <p className="text-2xl font-extrabold text-emerald-600 mt-1">
                    {MOCK_CLINIC_METRICS.completedConsultations}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 font-semibold uppercase">
                    Average Triage Time
                  </span>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">3.5 min</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 font-semibold uppercase">
                    Average Wait
                  </span>
                  <p className="text-2xl font-extrabold text-blue-600 mt-1">
                    {MOCK_CLINIC_METRICS.avgWaitTimeMinutes} min
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 4: AUDIT TRAIL */}
      {activeTab === "audit" && (
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Facility Security &amp; RBAC Access Logs</CardTitle>
              <CardDescription>
                Cryptographic session audit trail scoped strictly to {hospital.name}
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
              {auditLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-xs text-slate-500">{log.timestamp}</TableCell>
                  <TableCell className="font-semibold text-slate-900">{log.actorEmail}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        log.actorRole === "admin"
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
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 5: SETTINGS & TENANCY */}
      {activeTab === "settings" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Hospital Organization Profile</CardTitle>
              <CardDescription>Read-only institutional tenant identifiers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 font-semibold uppercase text-[10px]">
                  Hospital Tenant Code
                </span>
                <p className="font-mono font-bold text-sm text-brand-700 mt-0.5">{hospital.code}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 font-semibold uppercase text-[10px]">
                  Registration Number
                </span>
                <p className="font-mono font-bold text-sm text-slate-900 mt-0.5">
                  {hospital.registrationNumber}
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 font-semibold uppercase text-[10px]">
                  Physical Location
                </span>
                <p className="font-medium text-slate-800 mt-0.5">
                  {hospital.facility.address}, {hospital.facility.city}, {hospital.facility.state} -{" "}
                  {hospital.facility.pinCode}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tenancy &amp; Security Controls</CardTitle>
              <CardDescription>Zero-trust security policy</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl">
                <div>
                  <p className="font-bold text-emerald-900">Tenant Isolation Guard</p>
                  <p className="text-slate-500 text-[11px]">Strict hospital-scoped authorization</p>
                </div>
                <Badge variant="success">ACTIVE</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <p className="font-bold text-slate-900">Cryptographic Session Verification</p>
                  <p className="text-slate-500 text-[11px]">Clerk JWT role validation</p>
                </div>
                <Badge variant="success">ENFORCED</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <p className="font-bold text-slate-900">DPDP Act 2023 Compliance Readiness</p>
                  <p className="text-slate-500 text-[11px]">Patient data consent protection</p>
                </div>
                <Badge variant="success">READY</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 5. Add Doctor Modal */}
      <Modal
        isOpen={addDoctorModalOpen}
        onClose={resetDoctorForm}
        title={createdDoctorResult ? "Doctor Created Successfully" : "Add Hospital Doctor / Clinician"}
        description={
          createdDoctorResult
            ? `Doctor account has been created for ${hospital.name}.`
            : `Create an authorized doctor account scoped to ${hospital.name}.`
        }
        maxWidth="lg"
      >
        {createdDoctorResult ? (
          <div className="space-y-6">
            <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-emerald-950">
                Doctor Account Provisioned
              </h3>
              <p className="text-xs text-emerald-700 mt-1">
                The clinician can sign in using the unified JIVYYA portal with their official credentials.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-semibold uppercase text-[10px]">
                  Hospital Doctor ID
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm text-brand-700">
                    {createdDoctorResult.doctorId}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyDoctorId(createdDoctorResult.doctorId)}
                    className="p-2.5 rounded-xl hover:bg-slate-200 active:bg-slate-300 active:scale-95 text-slate-600 min-w-[44px] min-h-[44px] flex items-center justify-center transition-all cursor-pointer"
                    title="Copy ID"
                    aria-label="Copy Doctor ID"
                  >
                    {copiedId ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/60 pt-2">
                <span className="text-slate-400 font-semibold">Clinician Name</span>
                <span className="font-bold text-slate-900">{createdDoctorResult.fullName}</span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/60 pt-2">
                <span className="text-slate-400 font-semibold">Department</span>
                <span className="font-medium text-slate-900">{createdDoctorResult.departmentName}</span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/60 pt-2">
                <span className="text-slate-400 font-semibold">Medical Reg #</span>
                <span className="font-mono text-slate-900">
                  {createdDoctorResult.medicalRegistrationNumber}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/60 pt-2">
                <span className="text-slate-400 font-semibold">Status</span>
                <Badge variant="warning">Pending First Login</Badge>
              </div>
            </div>

            {/* Invitation Email Status */}
            {invitationStatus && (
              <div
                className={`p-4 rounded-2xl border text-sm flex items-start gap-3 ${
                  invitationStatus.sent
                    ? "bg-blue-50 border-blue-200"
                    : "bg-amber-50 border-amber-200"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    invitationStatus.sent
                      ? "bg-blue-100 text-blue-600"
                      : "bg-amber-100 text-amber-600"
                  }`}
                >
                  {invitationStatus.sent ? (
                    <Mail className="w-4.5 h-4.5" />
                  ) : (
                    <AlertCircle className="w-4.5 h-4.5" />
                  )}
                </div>
                <div>
                  <p
                    className={`font-semibold text-xs ${
                      invitationStatus.sent ? "text-blue-900" : "text-amber-900"
                    }`}
                  >
                    {invitationStatus.sent
                      ? "Invitation Email Sent"
                      : "Invitation Email Failed"}
                  </p>
                  <p
                    className={`text-xs mt-0.5 ${
                      invitationStatus.sent ? "text-blue-700" : "text-amber-700"
                    }`}
                  >
                    {invitationStatus.sent
                      ? `A sign-up invitation has been sent to ${invitationStatus.email}. The doctor can use this email to create their JIVYYA account.`
                      : invitationStatus.error}
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <Button variant="primary" size="md" onClick={resetDoctorForm}>
                Done &bull; View in Doctor Roster
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCreateDoctor} className="space-y-6">
            {/* Section A: Personal */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                1. Personal Information
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <FormField label="First Name" required>
                  <input
                    type="text"
                    required
                    value={doctorForm.firstName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({ ...p, firstName: e.target.value }))
                    }
                    placeholder="e.g. Ananya"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
                <FormField label="Last Name" required>
                  <input
                    type="text"
                    required
                    value={doctorForm.lastName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({ ...p, lastName: e.target.value }))
                    }
                    placeholder="e.g. Roy"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
              </div>
            </div>

            {/* Section B: Professional */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                2. Professional &amp; Medical Registration
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <FormField label="Medical Registration Number" required>
                  <input
                    type="text"
                    required
                    value={doctorForm.medicalRegistrationNumber}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({
                        ...p,
                        medicalRegistrationNumber: e.target.value,
                      }))
                    }
                    placeholder="e.g. MCI-CARD-2018-8842"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
                <FormField label="Medical Council / Authority" required>
                  <input
                    type="text"
                    required
                    value={doctorForm.registrationCouncil}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({ ...p, registrationCouncil: e.target.value }))
                    }
                    placeholder="e.g. Delhi Medical Council"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Department Assignment *
                  </label>
                  <select
                    value={doctorForm.departmentName}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                      const dept = hospital.departments.find((d) => d.name === e.target.value);
                      setDoctorForm((p) => ({
                        ...p,
                        departmentName: e.target.value,
                        departmentId: dept?.id || "dept-01",
                      }));
                    }}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  >
                    {hospital.departments.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>

                <FormField label="Clinical Specialization" required>
                  <input
                    type="text"
                    required
                    value={doctorForm.specialization}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({ ...p, specialization: e.target.value }))
                    }
                    placeholder="e.g. Interventional Cardiology"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
              </div>
            </div>

            {/* Section C: Hospital & Scheduling */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                3. Facility Allocation &amp; Schedule
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                <FormField label="Hospital (Locked)">
                  <input
                    type="text"
                    disabled
                    value={hospital.name}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-xs text-slate-500 bg-slate-100 cursor-not-allowed"
                  />
                </FormField>
                <FormField label="Consultation Room">
                  <input
                    type="text"
                    value={doctorForm.consultationRoom}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({ ...p, consultationRoom: e.target.value }))
                    }
                    placeholder="e.g. OPD Room 302"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
                <FormField label="Designation">
                  <input
                    type="text"
                    value={doctorForm.designation}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({ ...p, designation: e.target.value }))
                    }
                    placeholder="e.g. Senior Consultant"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
              </div>
            </div>

            {/* Section D: Account Contact */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                4. Account &amp; Official Contact
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <FormField label="Official Hospital Email" required>
                  <input
                    type="email"
                    required
                    value={doctorForm.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="doctor@metrohealth.com"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
                <FormField label="Official Phone">
                  <input
                    type="tel"
                    value={doctorForm.phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setDoctorForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+91 98111 22334"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </FormField>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <Button variant="outline" size="sm" type="button" onClick={() => setAddDoctorModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="admin"
                size="md"
                type="submit"
                isLoading={isSubmittingDoctor}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Create Doctor Account
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
