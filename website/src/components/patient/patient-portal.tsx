"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Calendar,
  ClipboardList,
  Pill,
  FileText,
  Plus,
  QrCode,
  ChevronRight,
  ShieldCheck,
  Eye,
  Info,
  XCircle,
  ArrowRight,
  ExternalLink,
  Brain,
  Sparkles,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { EmptyState } from "@/components/ui/empty-state";
import { Odometer } from "@/components/ui/odometer";
import { CardSkeleton, TableSkeleton } from "@/components/ui/skeleton";
import {
  getStoredAppointments,
  getStoredPrescriptions,
  getStoredDiagnosticReports,
  getStoredMedicalRecords,
  getStoredPatientDocuments,
  cancelStoredAppointment,
} from "@/data/mock";
import { Appointment, Prescription, DiagnosticReport, MedicalRecord, PatientDocument } from "@/types/healthcare";
import { ClinicalIntakeForm } from "@/components/patient/clinical-intake-form";
import { IntakeBriefModal } from "@/components/patient/intake-brief-modal";
import { SecurityPrivacyHub } from "@/components/patient/security-privacy-hub";
import { MedicalDocumentUploader } from "@/components/patient/documents/MedicalDocumentUploader";
import { RecentDocuments } from "@/components/patient/documents/RecentDocuments";
import { JivyyaAssistant } from "@/components/patient/documents/JivyyaAssistant";
import { fetchPatientDocuments } from "@/services/documentService";

export interface PatientPortalProps {
  patientName: string;
  abhaId?: string;
  abhaAddress?: string;
  isAbhaVerified?: boolean;
  gender?: string;
  dob?: string;
  mobile?: string;
}

export function PatientPortal({
  patientName,
  abhaId = "",
  abhaAddress = "",
  isAbhaVerified = false,
  gender = "",
  dob = "",
  mobile = "",
}: PatientPortalProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabFromUrl = searchParams.get("tab");

  const [intakeModalOpen, setIntakeModalOpen] = React.useState(false);
  const [checkInModalOpen, setCheckInModalOpen] = React.useState(false);
  const [selectedIntakeApt, setSelectedIntakeApt] = React.useState<Appointment | null>(null);

  // Cancellation State
  const [cancelModalApt, setCancelModalApt] = React.useState<Appointment | null>(null);
  const [cancelReason, setCancelReason] = React.useState("Personal scheduling conflict");
  const [customCancelNote, setCustomCancelNote] = React.useState("");
  const [cancelNotice, setCancelNotice] = React.useState<string | null>(null);
  const cancelTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  // Loading State
  const [isLoading, setIsLoading] = React.useState(true);

// Real, persistent appointments & medical records
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = React.useState<Prescription[]>([]);
  const [diagnosticReports, setDiagnosticReports] = React.useState<DiagnosticReport[]>([]);
  const [medicalRecords, setMedicalRecords] = React.useState<MedicalRecord[]>([]);
  const [patientDocuments, setPatientDocuments] = React.useState<PatientDocument[]>([]);

  React.useEffect(() => {
    return () => {
      if (cancelTimerRef.current) clearTimeout(cancelTimerRef.current);
    };
  }, []);

  // Automatically redirect old query tabs to dedicated pages
  React.useEffect(() => {
    if (tabFromUrl === "appointments") {
      router.replace("/dashboard/patient/appointments");
    } else if (tabFromUrl === "prescriptions") {
      router.replace("/dashboard/patient/prescriptions");
    } else if (tabFromUrl === "reports") {
      router.replace("/dashboard/patient/reports");
    } else if (tabFromUrl === "records") {
      router.replace("/dashboard/patient/records");
    } else if (tabFromUrl === "security-privacy" || tabFromUrl === "security") {
      router.replace("/dashboard/patient/security");
    }
  }, [tabFromUrl, router]);

  React.useEffect(() => {
    setAppointments(getStoredAppointments());
    setPrescriptions(getStoredPrescriptions());
    setDiagnosticReports(getStoredDiagnosticReports());
    setMedicalRecords(getStoredMedicalRecords());
    setPatientDocuments(getStoredPatientDocuments());

    // Fetch documents with auto-synced prescriptions
    fetchPatientDocuments().then((docs) => {
      if (docs && docs.length > 0) {
        setPatientDocuments(docs);
      }
    });

    fetch("/api/data/appointments")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.appointments) && data.appointments.length > 0) {
          const localApts = getStoredAppointments();
          const map = new Map<string, Appointment>();
          localApts.forEach((a) => map.set(a.id, a));
          data.appointments.forEach((a: Appointment) => map.set(a.id, a));
          setAppointments(Array.from(map.values()));
        }
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));

    const handleDocUpdate = () => {
      fetchPatientDocuments().then((docs) => {
        if (docs && docs.length > 0) {
          setPatientDocuments(docs);
        } else {
          setPatientDocuments(getStoredPatientDocuments());
        }
      });
      setPrescriptions(getStoredPrescriptions());
    };

    window.addEventListener("jivyya_document_created", handleDocUpdate);
    window.addEventListener("jivyya_prescription_created", handleDocUpdate);
    window.addEventListener("storage", handleDocUpdate);

    return () => {
      window.removeEventListener("jivyya_document_created", handleDocUpdate);
      window.removeEventListener("jivyya_prescription_created", handleDocUpdate);
      window.removeEventListener("storage", handleDocUpdate);
    };
  }, []);

  const handleBookingSuccess = (newApt: Appointment) => {
    setAppointments((prev) => [newApt, ...prev.filter((a) => a.id !== newApt.id)]);
    setIntakeModalOpen(false);
    router.push("/dashboard/patient/appointments");
  };

  const handleConfirmCancel = () => {
    if (!cancelModalApt) return;
    const finalReason =
      cancelReason === "Other" && customCancelNote.trim()
        ? customCancelNote.trim()
        : cancelReason;

    const updated = cancelStoredAppointment(cancelModalApt.id, finalReason);
    setAppointments(updated);
    setCancelNotice(
      `Consultation with ${cancelModalApt.doctorName} (Token #${cancelModalApt.tokenNumber}) has been cancelled.`
    );
    setCancelModalApt(null);
    setCustomCancelNote("");
    if (cancelTimerRef.current) clearTimeout(cancelTimerRef.current);
    cancelTimerRef.current = setTimeout(() => {
      setCancelNotice(null);
    }, 5000);
  };

  // Check if viewing security & privacy hub tab
  if (tabFromUrl === "security-privacy") {
    return <SecurityPrivacyHub patientName={patientName} />;
  }

  // Only consider active if scheduled or in_progress (not cancelled)
  const activeAppointment =
    appointments.find((a) => a.status === "scheduled" || a.status === "in_progress") || null;

  // Recent items (showing only the single most recent activity for each feature)
  const mostRecentAppointment = appointments[0] || null;
  const mostRecentPrescription = prescriptions[0] || null;
  const mostRecentReport = diagnosticReports[0] || null;
  const mostRecentRecord = medicalRecords[0] || null;

  const scheduledVisitsCount = appointments.filter(
    (a) => a.status === "scheduled" || a.status === "in_progress"
  ).length;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <CardSkeleton />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
        <TableSkeleton rows={5} columns={4} />
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Cancellation Notice Banner */}
      {cancelNotice && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center justify-between text-xs text-rose-950 animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span className="font-semibold">{cancelNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setCancelNotice(null)}
            className="text-rose-500 hover:text-rose-800 font-bold px-2 py-0.5 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Personal health home header */}
      <div className="relative pt-1 pb-1 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#14a99d]/15 border border-[#14a99d]/30 text-[10px] font-bold text-[#14a99d] dark:text-[#38c9ba] mb-1.5 backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-[#14a99d] dark:text-[#38c9ba]" />
            <span>{abhaId ? `ABHA ID: ${abhaId}` : "ABHA ID: Not Linked"}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#ecf3f0]">
            Good morning, {patientName}.
          </h1>
          <p className="mt-0.5 max-w-lg text-xs font-medium text-slate-600 dark:text-[#94a8a2] leading-relaxed">
            Your personal health operating system—every care moment, held in context.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {activeAppointment && (
            <Button
              variant="glass"
              size="md"
              onClick={() => setCheckInModalOpen(true)}
              leftIcon={<QrCode className="h-4 w-4" />}
            >
              Token <Odometer value={activeAppointment.tokenNumber} className="font-mono text-white" />
            </Button>
          )}
          <Button
            variant="white"
            size="md"
            onClick={() => setIntakeModalOpen(true)}
            leftIcon={<Plus className="h-4 w-4 text-white" />}
            className="font-bold bg-[#14a99d] hover:bg-[#0f8b81] text-white transition-all shadow-md cursor-pointer rounded-xl px-4 py-2 text-xs border border-[#14a99d]/30"
          >
            Book Appointment
          </Button>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid gap-2.5 pt-1 sm:grid-cols-3">
        <div className="p-3 rounded-2xl bg-white/50 dark:bg-[#111a17]/50 border border-slate-200/50 dark:border-white/[0.08] backdrop-blur-md shadow-sm">
          <p className="text-[9px] uppercase font-bold tracking-[0.18em] text-slate-500 dark:text-[#71817c]">What&apos;s happening</p>
          <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-[#ecf3f0]">{activeAppointment ? "You have a visit in progress" : "No active consultation"}</p>
        </div>
        <div className="p-3 rounded-2xl bg-white/50 dark:bg-[#111a17]/50 border border-slate-200/50 dark:border-white/[0.08] backdrop-blur-md shadow-sm">
          <p className="text-[9px] uppercase font-bold tracking-[0.18em] text-slate-500 dark:text-[#71817c]">What changed</p>
          <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-[#ecf3f0]">{diagnosticReports.length} lab signals on file</p>
        </div>
        <div className="p-3 rounded-2xl bg-white/50 dark:bg-[#111a17]/50 border border-slate-200/50 dark:border-white/[0.08] backdrop-blur-md shadow-sm">
          <p className="text-[9px] uppercase font-bold tracking-[0.18em] text-slate-500 dark:text-[#71817c]">JIVYYA understands</p>
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14a99d] dark:text-[#38c9ba]">Your health context</p>
        </div>
      </div>

      {/* Active Consultation Status Alert */}
      {activeAppointment ? (
        <div className="p-5 bg-bg-secondary border-l-4 border-clinical-600 rounded-lg shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center font-bold text-sm shrink-0 border border-border-primary">
              <Odometer value={activeAppointment.tokenNumber} className="font-mono text-brand-700 dark:text-brand-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-text-primary">Next Appointment</h4>
                <Badge variant="info">{activeAppointment.status === "in_progress" ? "IN PROGRESS" : "SCHEDULED"}</Badge>
              </div>
              <p className="text-xs text-text-secondary mt-1">
                <strong>{activeAppointment.doctorName}</strong> • {activeAppointment.department || "General Medicine"}
              </p>
              <p className="text-xs text-text-secondary">
                {activeAppointment.date} at {activeAppointment.time} • Room {activeAppointment.roomNumber}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {activeAppointment.intakeBrief && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedIntakeApt(activeAppointment)}
                leftIcon={<Eye className="w-3.5 h-3.5" />}
              >
                View Brief
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCheckInModalOpen(true)}
              leftIcon={<QrCode className="w-3.5 h-3.5" />}
            >
              QR Code
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-danger text-danger hover:bg-danger/5"
              onClick={() => setCancelModalApt(activeAppointment)}
              leftIcon={<XCircle className="w-3.5 h-3.5" />}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-border-primary bg-bg-secondary p-4 shadow-subtle sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-info-light text-info">
              <Info className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-text-primary">No consultation in progress</h4>
              <p className="mt-0.5 text-xs text-text-muted">
                Complete your pre-consultation assessment before booking your visit.
              </p>
            </div>
          </div>
          <Button
            variant="tertiary"
            size="sm"
            onClick={() => setIntakeModalOpen(true)}
            leftIcon={<Plus className="h-3.5 w-3.5" />}
          >
            Start Pre-Consultation Assessment
          </Button>
        </div>
      )}

      {/* Health pulse: visual context first, counts second */}
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-clinical-200/70 bg-gradient-to-br from-clinical-50 via-bg-secondary to-white p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clinical-700">JIVYYA intelligence</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary">Your health thread is active.</h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-text-secondary">New information becomes useful when it connects to what came before—and what you should do next.</p>
            </div>
            <div className="rounded-2xl bg-clinical-600 p-3 text-white shadow-lg shadow-clinical-600/20"><Brain className="h-5 w-5" /></div>
          </div>
          <div className="mt-7 flex items-center gap-3 text-xs text-text-secondary">
            <span className="h-2 w-2 rounded-full bg-clinical-500 shadow-[0_0_12px_rgba(15,159,154,0.8)]" />
            <span>Latest signal connected to your timeline</span>
            <ArrowRight className="h-3.5 w-3.5 text-clinical-600" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
        <Link href="/dashboard/patient/prescriptions" className="group block transition-transform hover:shadow-card">
          <StatCard
            title="Active Prescriptions"
            value={prescriptions.length.toString()}
            subtitle={prescriptions.length === 0 ? "None" : "View →"}
            icon={<Pill className="w-5 h-5 text-clinical-600" />}
            iconBgColor="bg-clinical-50 dark:bg-clinical-950/40"
          />
        </Link>
        <Link href="/dashboard/patient/appointments" className="group block transition-transform hover:shadow-card">
          <StatCard
            title="Scheduled Visits"
            value={scheduledVisitsCount.toString()}
            subtitle={scheduledVisitsCount === 0 ? "None" : "View →"}
            icon={<Calendar className="w-5 h-5 text-brand-700" />}
            iconBgColor="bg-brand-50 dark:bg-brand-950/40"
          />
        </Link>
        <Link href="/dashboard/patient/reports" className="group block transition-transform hover:shadow-card">
          <StatCard
            title="Lab Reports"
            value={diagnosticReports.length.toString()}
            subtitle={diagnosticReports.length === 0 ? "None" : "View →"}
            icon={<FileText className="w-5 h-5 text-clinical-600" />}
            iconBgColor="bg-clinical-50 dark:bg-clinical-950/40"
          />
        </Link>
        <Link href="/dashboard/patient/security" className="group block transition-transform hover:shadow-card">
          <StatCard
            title="ABHA Health ID"
            value={isAbhaVerified ? "Verified" : abhaId ? "Linked" : "Not Linked"}
            subtitle={isAbhaVerified ? "Connected" : "Setup →"}
            icon={<ShieldCheck className="w-5 h-5 text-success" />}
            iconBgColor="bg-success/10 dark:bg-success/5"
          />
        </Link>
        </div>
      </div>

      {/* Medical Records Upload Section */}
      <Card className="border-border-primary bg-bg-secondary shadow-card rounded-lg">
        <CardHeader className="pb-4 border-b border-border-primary">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-text-primary">Medical Records</h2>
              <p className="mt-1 text-sm text-text-secondary max-w-2xl">
                Upload and organize your prescriptions, lab reports, medical documents, and health records.
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <MedicalDocumentUploader showHeader={false}
            initialFiles={[]}
            onUploadComplete={() => {
              setPatientDocuments(getStoredPatientDocuments());
            }}
          />
          <RecentDocuments
            documents={patientDocuments}
            onViewAll={() => router.push("/dashboard/patient/documents")}
            onDocumentClick={(doc) => router.push(`/dashboard/patient/documents/${doc.id}`)}
            maxItems={4}
          />
        </CardContent>
      </Card>

      {/* Two-column layout: main content + persistent assistant rail */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1 space-y-6">
          {/* Header for Recent Activity */}
          <div className="flex items-center justify-between pb-2 border-b border-border-primary">
            <div>
              <h2 className="text-lg font-bold text-text-primary">Health Timeline</h2>
              <p className="text-sm text-text-secondary">
                Recent activity and medical events
              </p>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
              Live Patient Feed
            </span>
          </div>

          {/* FEATURE 1: Most Recent Appointment */}
          <Card className="border-border-primary bg-bg-secondary overflow-hidden rounded-lg">
            <CardHeader className="flex flex-row items-center justify-between p-5 border-b border-border-primary bg-bg-tertiary">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <CardTitle className="text-sm font-bold text-text-primary">Next Appointment</CardTitle>
                  <CardDescription className="text-xs text-text-secondary">Upcoming or recent consultation</CardDescription>
                </div>
              </div>
              <Link
                href="/dashboard/patient/appointments"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 cursor-pointer group"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </CardHeader>
            <CardContent className="p-5">
              {mostRecentAppointment ? (
                <div className="p-4 rounded-lg border border-border-primary bg-bg-tertiary space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-text-primary">
                          {mostRecentAppointment.doctorName}
                        </span>
                        <Badge
                          variant={
                            mostRecentAppointment.status === "scheduled" ||
                            mostRecentAppointment.status === "in_progress"
                              ? "info"
                              : mostRecentAppointment.status === "completed"
                              ? "success"
                              : "error"
                          }
                        >
                          {mostRecentAppointment.status === "in_progress" ? "IN PROGRESS" : mostRecentAppointment.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-text-secondary mt-1">
                        {mostRecentAppointment.department || "General Medicine"} • Room {mostRecentAppointment.roomNumber}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-sm font-bold text-brand-700 dark:text-brand-300 block">
                        Token #{mostRecentAppointment.tokenNumber}
                      </span>
                      <span className="text-xs text-text-muted">
                        {mostRecentAppointment.date} at {mostRecentAppointment.time}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-text-secondary">
                    <span className="font-semibold text-text-primary">Concern: </span>
                    {mostRecentAppointment.reason}
                  </p>

                  <div className="pt-2 border-t border-border-primary flex items-center justify-between">
                    {mostRecentAppointment.intakeBrief ? (
                      <button
                        type="button"
                        onClick={() => setSelectedIntakeApt(mostRecentAppointment)}
                        className="text-brand-700 dark:text-brand-400 font-semibold hover:text-brand-800 dark:hover:text-brand-300 text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Brief
                      </button>
                    ) : (
                      <span className="text-xs text-text-muted">Consultation scheduled</span>
                    )}

                    <Link
                      href="/dashboard/patient/appointments"
                      className="text-xs font-semibold text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 flex items-center gap-1"
                    >
                      <span>All appointments</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ) : (
                <EmptyState
                  icon={Calendar}
                  title="No Appointments"
                  description="Schedule a consultation to get started."
                  actionLabel="Book Appointment"
                  onAction={() => setIntakeModalOpen(true)}
                />
              )}
            </CardContent>
          </Card>

          {/* FEATURE 2: Most Recent Prescription */}
          <Card className="border-border-primary bg-bg-secondary overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between p-5 border-b border-border-primary bg-bg-tertiary/20">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                  <Pill className="w-4 h-4" />
                </div>
                <div>
                  <CardTitle className="text-sm font-bold">Most Recent Prescription (Rx)</CardTitle>
                  <CardDescription className="text-xs">Active medications and dosage instructions</CardDescription>
                </div>
              </div>
              <Link
                href="/dashboard/patient/prescriptions"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer group"
              >
                <span>See Full Activity</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </CardHeader>
            <CardContent className="p-5">
              {mostRecentPrescription ? (
                <div className="p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-text-primary">
                          Prescription #{mostRecentPrescription.id}
                        </span>
                        <Badge variant="success">ACTIVE</Badge>
                      </div>
                      <p className="text-xs text-text-secondary mt-0.5">
                        Issued by: {mostRecentPrescription.doctorName} &bull; {mostRecentPrescription.date}
                      </p>
                    </div>

                    <Link
                      href="/dashboard/patient/prescriptions"
                      className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline flex items-center gap-1"
                    >
                      <span>Full e-Rx</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>

                  {/* Medications list preview */}
                  <div className="divide-y divide-emerald-100 dark:divide-emerald-900/50 bg-white dark:bg-slate-900/60 rounded-lg p-3 border border-emerald-100 dark:border-emerald-900/50">
                    {mostRecentPrescription.medications.slice(0, 2).map((med, idx) => (
                      <div key={idx} className="py-2 first:pt-0 last:pb-0 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-text-primary">{med.name}</p>
                          <p className="text-[11px] text-text-muted">
                            {med.dosage} &bull; {med.frequency}
                          </p>
                        </div>
                        <span className="text-[11px] font-semibold text-text-secondary bg-bg-tertiary px-2 py-0.5 rounded">
                          {med.duration}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <p className="text-[11px] text-text-muted">
                      {mostRecentPrescription.medications.length} medication{mostRecentPrescription.medications.length === 1 ? "" : "s"} prescribed
                    </p>
                    <Link
                      href="/dashboard/patient/prescriptions"
                      className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
                    >
                      <span>View full prescription &amp; instructions</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ) : (
                <EmptyState
                  icon={Pill}
                  title="No Prescriptions on File"
                  description="When your clinician completes your consultation, digital prescriptions with dosages and durations will be listed here."
                />
              )}
            </CardContent>
          </Card>

          {/* FEATURE 3: Most Recent Lab Report */}
          <Card className="border-border-primary bg-bg-secondary overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between p-5 border-b border-border-primary bg-bg-tertiary/20">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <CardTitle className="text-sm font-bold">Most Recent Diagnostic Lab Report</CardTitle>
                  <CardDescription className="text-xs">Pathology, biochemistry, and imaging findings</CardDescription>
                </div>
              </div>
              <Link
                href="/dashboard/patient/reports"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline cursor-pointer group"
              >
                <span>See Full Activity</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </CardHeader>
            <CardContent className="p-5">
              {mostRecentReport ? (
                <div className="p-4 rounded-xl border border-teal-100 dark:border-teal-900/50 bg-teal-50/40 dark:bg-teal-950/20 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-text-primary">
                          {mostRecentReport.testName}
                        </span>
                        <Badge variant="secondary">{mostRecentReport.category}</Badge>
                        <Badge
                          variant={
                            mostRecentReport.status === "normal"
                              ? "success"
                              : mostRecentReport.status === "critical"
                              ? "error"
                              : "info"
                          }
                        >
                          {mostRecentReport.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-text-secondary mt-0.5">
                        Ordered by: {mostRecentReport.orderedBy} &bull; Date: {mostRecentReport.date}
                      </p>
                    </div>

                    <Link
                      href="/dashboard/patient/reports"
                      className="text-xs font-bold text-teal-700 dark:text-teal-300 hover:underline flex items-center gap-1"
                    >
                      <span>Full Report</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>

                  <p className="text-xs text-text-secondary bg-white dark:bg-slate-900/60 p-3 rounded-lg border border-teal-100 dark:border-teal-900/50 leading-relaxed">
                    <span className="font-semibold text-text-primary">Summary: </span>
                    {mostRecentReport.summary}
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-text-muted">
                      {mostRecentReport.values?.length || 0} investigated clinical parameter{mostRecentReport.values?.length === 1 ? "" : "s"}
                    </span>
                    <Link
                      href="/dashboard/patient/reports"
                      className="text-xs font-bold text-teal-600 hover:underline flex items-center gap-1"
                    >
                      <span>View all {diagnosticReports.length} lab reports</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ) : (
                <EmptyState
                  icon={FileText}
                  title="No Lab Reports Available"
                  description="Any diagnostic pathology, radiology, or blood tests ordered during your clinical consult will be automatically delivered here."
                />
              )}
            </CardContent>
          </Card>

          {/* FEATURE 4: Most Recent Medical Record */}
          <Card className="border-border-primary bg-bg-secondary overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between p-5 border-b border-border-primary bg-bg-tertiary/20">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 text-violet-600 flex items-center justify-center">
                  <ClipboardList className="w-4 h-4" />
                </div>
                <div>
                  <CardTitle className="text-sm font-bold">Most Recent Medical Record</CardTitle>
                  <CardDescription className="text-xs">Longitudinal diagnosis and doctor notes</CardDescription>
                </div>
              </div>
              <Link
                href="/dashboard/patient/records"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-600 hover:text-violet-700 hover:underline cursor-pointer group"
              >
                <span>See Full Activity</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </CardHeader>
            <CardContent className="p-5">
              {mostRecentRecord ? (
                <div className="p-4 rounded-xl border border-violet-100 dark:border-violet-900/50 bg-violet-50/40 dark:bg-violet-950/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-text-primary">
                        {mostRecentRecord.diagnosis}
                      </h4>
                      <p className="text-xs text-text-secondary mt-0.5">
                        Consultant: {mostRecentRecord.doctorName} &bull; {mostRecentRecord.department} ({mostRecentRecord.date})
                      </p>
                    </div>

                    <Link
                      href="/dashboard/patient/records"
                      className="text-xs font-bold text-violet-700 dark:text-violet-300 hover:underline flex items-center gap-1"
                    >
                      <span>EHR Details</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>

                  <p className="text-xs text-text-secondary bg-white dark:bg-slate-900/60 p-3 rounded-lg border border-violet-100 dark:border-violet-900/50 line-clamp-2">
                    <span className="font-semibold text-text-primary">Clinical Observation: </span>
                    {mostRecentRecord.clinicalNotes}
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-text-muted">
                      Permanent longitudinal record #{mostRecentRecord.id}
                    </span>
                    <Link
                      href="/dashboard/patient/records"
                      className="text-xs font-bold text-violet-600 hover:underline flex items-center gap-1"
                    >
                      <span>Explore complete EHR history</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ) : (
                <EmptyState
                  icon={ClipboardList}
                  title="No Historical Medical Records"
                  description="As you consult with hospitals and clinics on the JIVYYA network, clinical notes and diagnoses will build your unified longitudinal record."
                />
              )}
            </CardContent>
          </Card>

          {/* Pre-Consultation Intake */}
          <Card className="border-border-primary bg-bg-secondary">
            <CardHeader>
              <CardTitle className="text-sm font-bold">Pre-Consultation Intake</CardTitle>
              <CardDescription className="text-xs">Clinical preparation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-text-secondary">
              <p>
                Before seeing any doctor or hospital department, JIVYYA collects 15 structured clinical indicators so your physician reviews your case beforehand.
              </p>
              <ul className="list-disc list-inside space-y-1 text-text-muted">
                <li>Chief complaint &amp; duration</li>
                <li>Pain rating &amp; triggers</li>
                <li>Chronic conditions &amp; daily meds</li>
                <li>Known drug allergies &amp; red flags</li>
              </ul>
              <Button
                variant="primary"
                size="sm"
                className="w-full mt-2"
                onClick={() => setIntakeModalOpen(true)}
                leftIcon={<Plus className="w-3.5 h-3.5" />}
              >
                Start Assessment &amp; Book
              </Button>
            </CardContent>
          </Card>

          {/* Feature portals & compliance */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="border-border-primary bg-bg-secondary shadow-sm">
              <CardHeader className="p-3.5 pb-2">
                <CardTitle className="text-xs font-bold text-text-primary">Dedicated Feature Portals</CardTitle>
                <CardDescription className="text-[11px] text-text-muted">Explore standalone views</CardDescription>
              </CardHeader>
              <CardContent className="p-3.5 pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Link
                    href="/dashboard/patient/appointments"
                    className="flex items-center gap-2.5 p-2 rounded-xl border border-border-primary bg-bg-primary hover:bg-bg-tertiary active:scale-[0.98] transition group"
                  >
                    <div className="w-6 h-6 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center shrink-0">
                      <Calendar className="w-3 h-3" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-text-primary truncate">Appointments</p>
                      <p className="text-[10px] text-text-muted truncate">{appointments.length} visits</p>
                    </div>
                  </Link>

                  <Link
                    href="/dashboard/patient/prescriptions"
                    className="flex items-center gap-2.5 p-2 rounded-xl border border-border-primary bg-bg-primary hover:bg-bg-tertiary active:scale-[0.98] transition group"
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                      <Pill className="w-3 h-3" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-text-primary truncate">Prescriptions</p>
                      <p className="text-[10px] text-text-muted truncate">{prescriptions.length} orders</p>
                    </div>
                  </Link>

                  <Link
                    href="/dashboard/patient/reports"
                    className="flex items-center gap-2.5 p-2 rounded-xl border border-border-primary bg-bg-primary hover:bg-bg-tertiary active:scale-[0.98] transition group"
                  >
                    <div className="w-6 h-6 rounded-lg bg-teal-500/10 text-teal-600 flex items-center justify-center shrink-0">
                      <FileText className="w-3 h-3" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-text-primary truncate">Lab Reports</p>
                      <p className="text-[10px] text-text-muted truncate">{diagnosticReports.length} reports</p>
                    </div>
                  </Link>

                  <Link
                    href="/dashboard/patient/records"
                    className="flex items-center gap-2.5 p-2 rounded-xl border border-border-primary bg-bg-primary hover:bg-bg-tertiary active:scale-[0.98] transition group"
                  >
                    <div className="w-6 h-6 rounded-lg bg-violet-500/10 text-violet-600 flex items-center justify-center shrink-0">
                      <ClipboardList className="w-3 h-3" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-text-primary truncate">EHR History</p>
                      <p className="text-[10px] text-text-muted truncate">{medicalRecords.length} records</p>
                    </div>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <div className="p-4 rounded-2xl border border-border-primary bg-bg-secondary text-xs text-text-muted space-y-2">
              <div className="flex items-center gap-2 font-bold text-text-primary">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>JIVYYA Care Standards</span>
              </div>
              <p className="text-[11px] text-text-secondary leading-relaxed">
                All digital tokens, triage indicators, and prescriptions are end-to-end encrypted in accordance with ABDM Level-2 and HIPAA RBAC security guidelines.
              </p>
            </div>
          </div>
        </div>

        {/* Persistent assistant rail */}
        <aside className="hidden w-[380px] shrink-0 lg:block">
          <div className="sticky top-24 h-[calc(100dvh-7rem)]">
            <JivyyaAssistant
              availableDocuments={patientDocuments}
              patientName={patientName}
              activeAppointment={appointments.find((a) => a.status !== "cancelled") || appointments[0] || null}
              onContinueIntake={() => setIntakeModalOpen(true)}
            />
          </div>
        </aside>
      </div>

      {/* MODAL: 15-Question Clinical Health Intake Assessment Form */}
      <Modal
        isOpen={intakeModalOpen}
        onClose={() => setIntakeModalOpen(false)}
        title=""
        maxWidth="2xl"
      >
        <ClinicalIntakeForm
          patientName={patientName}
          onCancel={() => setIntakeModalOpen(false)}
          onSuccess={handleBookingSuccess}
        />
      </Modal>

      {/* MODAL: Clinical Intake Assessment Brief Inspector */}
      {selectedIntakeApt && (
        <IntakeBriefModal
          isOpen={!!selectedIntakeApt}
          onClose={() => setSelectedIntakeApt(null)}
          intake={selectedIntakeApt.intakeBrief}
          patientName={selectedIntakeApt.patientName}
        />
      )}

      {/* MODAL: Cancel Appointment Confirmation */}
      <Modal
        isOpen={!!cancelModalApt}
        onClose={() => setCancelModalApt(null)}
        title="Cancel Consultation Appointment"
        maxWidth="md"
      >
        {cancelModalApt && (
          <div className="space-y-4 pt-1">
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-950">
                  {cancelModalApt.doctorName}
                </span>
                <span className="font-mono font-bold text-rose-700">
                  Token #{cancelModalApt.tokenNumber}
                </span>
              </div>
              <p className="text-rose-800">
                {cancelModalApt.department} &bull; {cancelModalApt.date} at {cancelModalApt.time}
              </p>
              <p className="text-[11px] text-rose-700 pt-1">
                Cancelling will release your slot back to the clinic and remove your live token from the doctor queue.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Reason for Cancellation
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="Personal scheduling conflict">Personal scheduling conflict</option>
                <option value="Health condition improved / feeling better">Health condition improved / feeling better</option>
                <option value="Booked wrong doctor or department">Booked wrong doctor or department</option>
                <option value="Consulted another doctor elsewhere">Consulted another doctor elsewhere</option>
                <option value="Transportation / distance difficulty">Transportation / distance difficulty</option>
                <option value="Other">Other reason</option>
              </select>

              {cancelReason === "Other" && (
                <textarea
                  rows={2}
                  placeholder="Please provide a brief reason..."
                  value={customCancelNote}
                  onChange={(e) => setCustomCancelNote(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                  required
                />
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-200">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCancelModalApt(null)}
              >
                Keep Appointment
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleConfirmCancel}
                leftIcon={<XCircle className="w-4 h-4" />}
              >
                Confirm Cancellation
              </Button>
            </div>
          </div>
        )}
      </Modal>

{/* MODAL: QR Token */}
      {activeAppointment && (
        <Modal
          isOpen={checkInModalOpen}
          onClose={() => setCheckInModalOpen(false)}
          title="Digital OPD Arrival Pass"
          maxWidth="sm"
        >
          <div className="p-4 text-center space-y-4">
            <div className="p-4 bg-slate-50 border rounded-2xl inline-block">
              <div className="w-36 h-36 bg-slate-900 rounded-xl flex flex-col items-center justify-center text-white font-mono text-center p-2 mx-auto">
                <QrCode className="w-20 h-20 text-white mb-1" />
                <span className="text-[10px]">TOKEN #{activeAppointment.tokenNumber}</span>
              </div>
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-lg">
                Token #{activeAppointment.tokenNumber}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {activeAppointment.doctorName} &bull; {activeAppointment.roomNumber}
              </p>
              <p className="text-xs font-semibold text-brand-600 mt-1">
                Scheduled for {activeAppointment.date} at {activeAppointment.time}
              </p>
            </div>
            <Button variant="outline" size="sm" className="w-full" onClick={() => setCheckInModalOpen(false)}>
              Dismiss Pass
            </Button>
          </div>
        </Modal>
      )}

      {/* JIVYAA Assistant - Mobile Floating Button */}
      <div className="lg:hidden">
        <JivyyaAssistant
          availableDocuments={patientDocuments}
          patientName={patientName}
          activeAppointment={appointments.find((a) => a.status !== "cancelled") || appointments[0] || null}
          onContinueIntake={() => setIntakeModalOpen(true)}
        />
      </div>
    </div>
  );
}



