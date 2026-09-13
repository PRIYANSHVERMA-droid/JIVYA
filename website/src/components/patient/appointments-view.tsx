"use client";

import * as React from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Plus,
  QrCode,
  Eye,
  XCircle,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Search,
  Building2,
  Stethoscope,
  Filter,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { EmptyState } from "@/components/ui/empty-state";
import { getStoredAppointments, cancelStoredAppointment } from "@/data/mock";
import { Appointment } from "@/types/healthcare";
import { ClinicalIntakeForm } from "@/components/patient/clinical-intake-form";
import { IntakeBriefModal } from "@/components/patient/intake-brief-modal";
import { CardSkeleton, TableSkeleton } from "@/components/ui/skeleton";

interface AppointmentsViewProps {
  patientName: string;
}

export function AppointmentsView({ patientName }: AppointmentsViewProps) {
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [filter, setFilter] = React.useState<"all" | "scheduled" | "completed" | "cancelled">("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(true);
  const cancelTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  // Modal States
  const [intakeModalOpen, setIntakeModalOpen] = React.useState(false);
  const [checkInModalApt, setCheckInModalApt] = React.useState<Appointment | null>(null);
  const [selectedIntakeApt, setSelectedIntakeApt] = React.useState<Appointment | null>(null);
  const [cancelModalApt, setCancelModalApt] = React.useState<Appointment | null>(null);
  const [cancelReason, setCancelReason] = React.useState("Personal scheduling conflict");
  const [customCancelNote, setCustomCancelNote] = React.useState("");
  const [cancelNotice, setCancelNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    setAppointments(getStoredAppointments());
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
  }, []);

  React.useEffect(() => {
    return () => {
      if (cancelTimerRef.current) clearTimeout(cancelTimerRef.current);
    };
  }, []);

  const handleBookingSuccess = (newApt: Appointment) => {
    setAppointments((prev) => [newApt, ...prev.filter((a) => a.id !== newApt.id)]);
    setIntakeModalOpen(false);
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

  const filteredAppointments = appointments.filter((apt) => {
    if (filter === "scheduled" && apt.status !== "scheduled" && apt.status !== "in_progress") {
      return false;
    }
    if (filter === "completed" && apt.status !== "completed") {
      return false;
    }
    if (filter === "cancelled" && apt.status !== "cancelled") {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        apt.doctorName.toLowerCase().includes(q) ||
        apt.department.toLowerCase().includes(q) ||
        apt.reason.toLowerCase().includes(q) ||
        apt.tokenNumber.toString().includes(q) ||
        apt.roomNumber.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const scheduledCount = appointments.filter(
    (a) => a.status === "scheduled" || a.status === "in_progress"
  ).length;
  const completedCount = appointments.filter((a) => a.status === "completed").length;
  const cancelledCount = appointments.filter((a) => a.status === "cancelled").length;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <CardSkeleton />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
    <div className="space-y-6">
      {/* Top Breadcrumb navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/patient"
          className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary hover:text-brand-600 active:text-brand-700 active:scale-[0.98] transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to My Health Home</span>
        </Link>
        <span className="text-xs text-text-muted">
          MRN #PAT-NEW &bull; {patientName}
        </span>
      </div>

      {/* Cancellation Notice Banner */}
      {cancelNotice && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-between text-xs text-rose-950 animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span className="font-semibold">{cancelNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setCancelNotice(null)}
            className="text-rose-500 hover:text-rose-800 active:text-rose-950 active:scale-95 font-bold px-2 py-0.5 cursor-pointer transition-all"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Page Header Banner */}
      <div className="jivya-product-banner p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5" /> Patient Visit Management
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            My Appointments
          </h1>
          <p className="text-sky-100 text-xs sm:text-sm mt-1 max-w-xl">
            View upcoming doctor consultations, digital queue arrival passes, pre-visit intake briefs, and complete historical records.
          </p>
        </div>

        <Button
          variant="white"
          size="md"
          onClick={() => setIntakeModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4 text-brand-600" />}
          className="!text-slate-900 hover:!bg-slate-100 active:!bg-slate-200 active:scale-[0.98] font-bold shadow-md shrink-0 transition-all cursor-pointer"
        >
          Start Intake &amp; Book Visit
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
              filter === "all"
                ? "bg-brand-600 text-white shadow-sm active:bg-brand-700"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary"
            }`}
          >
            All Visits ({appointments.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("scheduled")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
              filter === "scheduled"
                ? "bg-sky-600 text-white shadow-sm active:bg-sky-700"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary"
            }`}
          >
            Scheduled ({scheduledCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("completed")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
              filter === "completed"
                ? "bg-emerald-600 text-white shadow-sm active:bg-emerald-700"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary"
            }`}
          >
            Completed ({completedCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("cancelled")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
              filter === "cancelled"
                ? "bg-rose-600 text-white shadow-sm active:bg-rose-700"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary"
            }`}
          >
            Cancelled ({cancelledCount})
          </button>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search doctor, token, reason..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Appointments List */}
      {filteredAppointments.length === 0 ? (
        <Card>
          <CardContent className="p-8">
            <EmptyState
              icon={Calendar}
              title={
                searchQuery
                  ? "No matching appointments found"
                  : filter !== "all"
                  ? `No ${filter} appointments`
                  : "No Appointments Scheduled"
              }
              description={
                searchQuery
                  ? "Try searching for a different doctor name or keyword."
                  : "You currently have no visits matching this criteria. Start a quick 15-question clinical intake to book your consultation."
              }
              actionLabel="Start Pre-Consultation Assessment"
              onAction={() => setIntakeModalOpen(true)}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map((apt) => {
            const isScheduled = apt.status === "scheduled" || apt.status === "in_progress";
            return (
              <div
                key={apt.id}
                className={`p-5 rounded-2xl border transition-all bg-bg-secondary ${
                  isScheduled
                    ? "border-sky-200 dark:border-sky-900 shadow-sm"
                    : apt.status === "cancelled"
                    ? "border-rose-100 dark:border-rose-950 opacity-80"
                    : "border-border-primary"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Token & Doctor Info */}
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center font-bold text-white shrink-0 shadow-sm ${
                        isScheduled
                          ? "bg-sky-600"
                          : apt.status === "cancelled"
                          ? "bg-slate-400"
                          : "bg-emerald-600"
                      }`}
                    >
                      <span className="text-[10px] tracking-wider uppercase font-medium">Token</span>
                      <span className="text-base leading-none font-mono font-extrabold">#{apt.tokenNumber}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-text-primary">{apt.doctorName}</h3>
                        <Badge
                          variant={
                            apt.status === "scheduled" || apt.status === "in_progress"
                              ? "info"
                              : apt.status === "completed"
                              ? "success"
                              : "error"
                          }
                        >
                          {apt.status.toUpperCase()}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-secondary">
                        <span className="flex items-center gap-1">
                          <Stethoscope className="w-3.5 h-3.5 text-brand-600" />
                          {apt.department} ({apt.doctorSpecialty})
                        </span>
                        <span className="flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5 text-text-muted" />
                          {apt.roomNumber}
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-text-primary">
                          <Calendar className="w-3.5 h-3.5 text-text-muted" />
                          {apt.date} at {apt.time}
                        </span>
                      </div>

                      <p className="text-xs text-text-secondary pt-1">
                        <span className="font-semibold text-text-primary">Chief Concern: </span>
                        {apt.reason}
                      </p>

                      {apt.status === "completed" && (
                        <div className="space-y-1.5 pt-1.5">
                          {apt.diagnosis && (
                            <div className="text-xs text-text-secondary">
                              <span className="font-semibold text-text-primary">Clinical Diagnosis: </span>
                              <span className="text-brand-700 dark:text-brand-300 font-medium">{apt.diagnosis}</span>
                            </div>
                          )}
                          {apt.followUpRequired ? (
                            <div className="p-2.5 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2">
                              <Clock className="w-3.5 h-3.5 shrink-0 text-amber-600 mt-0.5" />
                              <div>
                                <span className="font-bold">Follow-Up Advised: </span>
                                <span>In {apt.followUpDays || 7} days {apt.followUpDate ? `(by ${apt.followUpDate})` : ""}</span>
                                {apt.followUpInstructions && (
                                  <p className="text-[11px] text-amber-800 dark:text-amber-300 mt-0.5">{apt.followUpInstructions}</p>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Consultation completed &bull; No follow-up required
                            </div>
                          )}
                        </div>
                      )}

                      {apt.status === "cancelled" && (
                        <div className="mt-2 p-2 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-lg text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                          <XCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                          <span>Cancellation note: {apt.cancelReason || "Cancelled by patient"}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0 md:self-center">
                    {apt.intakeBrief && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedIntakeApt(apt)}
                        leftIcon={<Eye className="w-3.5 h-3.5" />}
                      >
                        Clinical Brief
                      </Button>
                    )}

                    {isScheduled && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCheckInModalApt(apt)}
                        leftIcon={<QrCode className="w-3.5 h-3.5" />}
                      >
                        Digital Pass
                      </Button>
                    )}

                    {apt.status === "completed" && (
                      <Link href="/dashboard/patient/prescriptions">
                        <Button
                          variant="primary"
                          size="sm"
                        >
                          View Prescription
                        </Button>
                      </Link>
                    )}

                    {apt.status === "scheduled" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-rose-200 text-rose-700 hover:bg-rose-50 hover:border-rose-300 active:bg-rose-100 active:scale-95 transition-all"
                        onClick={() => setCancelModalApt(apt)}
                        leftIcon={<XCircle className="w-3.5 h-3.5 text-rose-600" />}
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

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
      {checkInModalApt && (
        <Modal
          isOpen={!!checkInModalApt}
          onClose={() => setCheckInModalApt(null)}
          title="Digital OPD Arrival Pass"
          maxWidth="sm"
        >
          <div className="p-4 text-center space-y-4">
            <div className="p-4 bg-slate-50 border rounded-2xl inline-block">
              <div className="w-36 h-36 bg-slate-900 rounded-xl flex flex-col items-center justify-center text-white font-mono text-center p-2 mx-auto">
                <QrCode className="w-20 h-20 text-white mb-1" />
                <span className="text-[10px]">TOKEN #{checkInModalApt.tokenNumber}</span>
              </div>
            </div>
            <div>
              <h4 className="font-extrabold text-slate-900 text-lg">
                Token #{checkInModalApt.tokenNumber}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {checkInModalApt.doctorName} &bull; {checkInModalApt.roomNumber}
              </p>
              <p className="text-xs font-semibold text-brand-600 mt-1">
                Scheduled for {checkInModalApt.date} at {checkInModalApt.time}
              </p>
            </div>
            <Button variant="outline" size="sm" className="w-full" onClick={() => setCheckInModalApt(null)}>
              Dismiss Pass
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
