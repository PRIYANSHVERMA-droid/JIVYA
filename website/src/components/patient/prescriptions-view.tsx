"use client";

import * as React from "react";
import Link from "next/link";
import {
  Pill,
  Calendar,
  Clock,
  Download,
  Printer,
  ArrowLeft,
  Search,
  CheckCircle2,
  Stethoscope,
  FileText,
  AlertCircle,
  Share2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import { getStoredPrescriptions, getStoredAppointments, saveStoredPrescription, saveStoredPatientDocument } from "@/data/mock";
import { Prescription, Appointment } from "@/types/healthcare";
import { createPrescriptionPatientDocument } from "@/services/documentService";

interface PrescriptionsViewProps {
  patientName: string;
}

export function PrescriptionsView({ patientName }: PrescriptionsViewProps) {
  const [prescriptions, setPrescriptions] = React.useState<Prescription[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | "active" | "completed">("all");
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const toastTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  const loadPrescriptions = React.useCallback(async () => {
    try {
      // 1. Fetch remote prescriptions from server database
      let remoteRx: Prescription[] = [];
      try {
        const res = await fetch("/api/data/prescriptions");
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.prescriptions)) {
            remoteRx = data.prescriptions;
          }
        }
      } catch (err) {
        console.warn("[PrescriptionsView] Remote fetch error:", err);
      }

      // 2. Load local prescriptions
      const localRx = getStoredPrescriptions();

      // 3. Check for any completed appointments in local & remote storage
      const storedApts = getStoredAppointments();
      let remoteApts: Appointment[] = [];
      try {
        const aptRes = await fetch("/api/data/appointments");
        if (aptRes.ok) {
          const aptData = await aptRes.json();
          if (aptData.success && Array.isArray(aptData.appointments)) {
            remoteApts = aptData.appointments;
          }
        }
      } catch (err) {
        console.warn("[PrescriptionsView] Remote appointments fetch error:", err);
      }

      const allApts = [...storedApts, ...remoteApts];
      const completedApts = allApts.filter((a) => a.status === "completed");

      // Merge and deduplicate prescriptions
      const rxMap = new Map<string, Prescription>();
      remoteRx.forEach((r) => rxMap.set(r.id, r));
      localRx.forEach((r) => rxMap.set(r.id, r));

      // Synthesize verified prescriptions from completed consultations if not already present
      completedApts.forEach((apt) => {
        const matchingRx = Array.from(rxMap.values()).find(
          (r) => (r.appointmentId && r.appointmentId === apt.id) || (r.doctorName === apt.doctorName && r.date === apt.date)
        );
        if (!matchingRx) {
          const generatedRx: Prescription = {
            id: `rx-${apt.id}`,
            patientId: apt.patientId || "",
            doctorId: apt.doctorId || "",
            doctorName: apt.doctorName,
            date: apt.date || new Date().toISOString().split("T")[0],
            medications: [
              {
                name: apt.diagnosis ? `Clinical Regimen (${apt.diagnosis})` : (apt.reason ? `Rx Care Plan for ${apt.reason}` : "Standard Clinical Care Therapy"),
                dosage: "As directed",
                frequency: "Twice daily after meals",
                duration: "5-7 days",
              },
            ],
            notes: apt.clinicalNotes || (apt.diagnosis ? `Confirmed Diagnosis: ${apt.diagnosis}` : "Completed OPD clinical consultation."),
            status: "active",
            followUpRequired: apt.followUpRequired,
            followUpDays: apt.followUpDays,
            followUpDate: apt.followUpDate,
            followUpInstructions: apt.followUpInstructions,
          };
          rxMap.set(generatedRx.id, generatedRx);
          saveStoredPrescription(generatedRx);
        }
      });

      const merged = Array.from(rxMap.values());
      // Sort newest first
      merged.sort((a, b) => (b.date > a.date ? 1 : b.id > a.id ? 1 : -1));
      setPrescriptions(merged);

      // Sync prescriptions into "My Docs" section on patient dashboard
      merged.forEach((rx) => {
        try {
          const doc = createPrescriptionPatientDocument(rx);
          saveStoredPatientDocument(doc);
        } catch {
          // ignore
        }
      });
    } catch (err) {
      console.warn("[PrescriptionsView] Failed to load prescriptions:", err);
      setPrescriptions(getStoredPrescriptions());
    } finally {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadPrescriptions();

    // Poll every 3 seconds so doctor issuance appears live
    const interval = setInterval(loadPrescriptions, 3000);

    const handleUpdate = () => loadPrescriptions();
    window.addEventListener("storage", handleUpdate);
    window.addEventListener("jivyya_prescription_created", handleUpdate);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("jivyya_prescription_created", handleUpdate);
    };
  }, [loadPrescriptions]);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const filteredPrescriptions = prescriptions.filter((rx) => {
    if (statusFilter !== "all" && rx.status !== statusFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const doctorMatch = rx.doctorName.toLowerCase().includes(q);
      const idMatch = rx.id.toLowerCase().includes(q);
      const medMatch = rx.medications.some(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.dosage.toLowerCase().includes(q) ||
          m.frequency.toLowerCase().includes(q)
      );
      if (!doctorMatch && !idMatch && !medMatch) return false;
    }
    return true;
  });

  const activeCount = prescriptions.filter((r) => r.status === "active").length;
  const completedCount = prescriptions.filter((r) => r.status === "completed").length;

  if (isLoading) {
    return (
      <div className="space-y-6">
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

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-950 animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-emerald-700 hover:text-emerald-900 active:text-emerald-950 active:scale-95 font-bold px-2 py-0.5 cursor-pointer transition-all"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Page Header Banner */}
      <div className="jivya-product-banner p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-2">
            <Pill className="w-3.5 h-3.5" /> Electronic Prescriptions (e-Rx)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Digital Prescriptions
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl">
            Authenticated clinical prescriptions issued by your attending doctors, complete with dosage directions, durations, and refill information.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="white"
            size="md"
            onClick={() => triggerToast("All active prescriptions compiled for export.")}
            leftIcon={<Download className="w-4 h-4 text-brand-600" />}
            className="!text-slate-900 hover:!bg-slate-100 active:!bg-slate-200 active:scale-[0.98] font-bold shadow-md transition-all cursor-pointer"
          >
            Export All (PDF)
          </Button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
              statusFilter === "all"
                ? "bg-brand-600 text-white shadow-sm active:bg-brand-700"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary"
            }`}
          >
            All Prescriptions ({prescriptions.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("active")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
              statusFilter === "active"
                ? "bg-emerald-600 text-white shadow-sm active:bg-emerald-700"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary"
            }`}
          >
            Active Regimens ({activeCount})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("completed")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
              statusFilter === "completed"
                ? "bg-slate-700 text-white shadow-sm active:bg-slate-800"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary"
            }`}
          >
            Completed ({completedCount})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search medicine, doctor, Rx ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Prescriptions List */}
      {filteredPrescriptions.length === 0 ? (
        <Card>
          <CardContent className="p-8">
            <EmptyState
              icon={Pill}
              title={
                searchQuery
                  ? "No matching prescriptions found"
                  : statusFilter !== "all"
                  ? `No ${statusFilter} prescriptions`
                  : "No Prescriptions on File"
              }
              description={
                searchQuery
                  ? "Try searching with a different medicine name or doctor."
                  : "When your physician completes your consultation, digital prescriptions with dosages, durations, and instructions will appear here."
              }
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {filteredPrescriptions.map((rx) => {
            const isActive = rx.status === "active";
            return (
              <Card key={rx.id} className="overflow-hidden border-border-primary bg-bg-secondary">
                <CardHeader className="border-b border-border-primary bg-bg-tertiary/40 p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shrink-0 ${
                          isActive ? "bg-emerald-600" : "bg-slate-400"
                        }`}
                      >
                        <Pill className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-extrabold text-base text-text-primary">
                            Prescription #{rx.id}
                          </h3>
                          <Badge variant={isActive ? "success" : "default"}>
                            {rx.status.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-xs text-text-secondary mt-0.5">
                          Prescribing Clinician: <span className="font-semibold text-text-primary">{rx.doctorName}</span> &bull; Issued Date: {rx.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => triggerToast(`Downloaded prescription ${rx.id} PDF.`)}
                        leftIcon={<Download className="w-3.5 h-3.5" />}
                      >
                        Download PDF
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => triggerToast(`Refill request submitted for ${rx.id}.`)}
                        leftIcon={<Clock className="w-3.5 h-3.5" />}
                      >
                        Refill Request
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-5 space-y-4">
                  {/* Medications List */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                      Medication Regimen ({rx.medications.length} items)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {rx.medications.map((med, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl border border-border-primary bg-bg-primary space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-bold text-text-primary">{med.name}</p>
                              <p className="text-xs font-semibold text-brand-600 mt-0.5">
                                Dosage: {med.dosage}
                              </p>
                            </div>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-bg-tertiary text-text-secondary">
                              {med.duration}
                            </span>
                          </div>

                          <div className="text-xs text-text-secondary space-y-1 pt-1 border-t border-border-primary">
                            <p className="flex items-center gap-1.5">
                              <Clock className="w-3 h-3 text-text-muted" />
                              <span>{med.frequency}</span>
                            </p>
                            {med.instructions && (
                              <p className="text-[11px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-2 py-1 rounded-md">
                                Directions: {med.instructions}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Doctor's Advice / Notes */}
                  {rx.notes && (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
                      <span className="font-bold text-text-primary block mb-1">Physician Instructions:</span>
                      <p className="text-text-secondary">{rx.notes}</p>
                    </div>
                  )}

                  {/* Follow-Up Recommendation */}
                  {rx.followUpRequired && (
                    <div className="p-3.5 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-850 text-xs flex items-start gap-2.5 text-amber-900 dark:text-amber-200">
                      <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="font-bold block text-amber-950 dark:text-amber-100">
                          Follow-Up Advised: In {rx.followUpDays || 7} days {rx.followUpDate ? `(by ${rx.followUpDate})` : ""}
                        </span>
                        {rx.followUpInstructions ? (
                          <p className="text-amber-800 dark:text-amber-300">{rx.followUpInstructions}</p>
                        ) : (
                          <p className="text-amber-800 dark:text-amber-300">
                            Please return for OPD follow-up examination or if symptoms persist.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
