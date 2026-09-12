"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Users,
  Activity,
  Calendar,
  Clock,
  CheckCircle2,
  FileText,
  Pill,
  Stethoscope,
  ChevronRight,
  AlertCircle,
  Plus,
  Search,
  Check,
  Send,
  Eye,
  Download,
  AlertTriangle,
  ClipboardList,
  XCircle,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { FormField } from "@/components/ui/form-field";
import {
  getStoredAppointments,
  getStoredPrescriptions,
  saveStoredPrescription,
} from "@/data/mock";
import { Appointment, PatientQueueItem, DiagnosticReport } from "@/types/healthcare";
import { IntakeBriefModal } from "@/components/patient/intake-brief-modal";

export function DoctorWorkspace({ doctorName }: { doctorName: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabFromUrl = searchParams.get("tab") || "overview";

  const [activeTab, setActiveTab] = React.useState(
    tabFromUrl === "consultation" ? "overview" : tabFromUrl
  );
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [queue, setQueue] = React.useState<PatientQueueItem[]>([]);
  const [selectedPatient, setSelectedPatient] = React.useState<PatientQueueItem | null>(null);
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  const [viewIntakeModal, setViewIntakeModal] = React.useState<Appointment | null>(null);
  const [chatClinicalSummary, setChatClinicalSummary] = React.useState<string>();

  // Rx Builder State
  const [diagnosis, setDiagnosis] = React.useState("");
  const [clinicalNotes, setClinicalNotes] = React.useState("");
  const [medicationName, setMedicationName] = React.useState("");
  const [dosage, setDosage] = React.useState("");
  const [frequency, setFrequency] = React.useState("");
  const [duration, setDuration] = React.useState("");
  const [rxList, setRxList] = React.useState<{ name: string; dosage: string; frequency: string; duration: string }[]>([]);
  const [rxSuccess, setRxSuccess] = React.useState(false);
  const rxSuccessTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  // Synchronize activeTab with URL search params (sidebar navigation clicks)
  React.useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) {
      setActiveTab(tab === "consultation" ? "overview" : tab);
    } else {
      setActiveTab("overview");
    }
  }, [searchParams]);

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    if (newTab === "overview") {
      router.push("/dashboard/doctor");
    } else {
      router.push(`/dashboard/doctor?tab=${newTab}`);
    }
  };

  const refreshAppointments = React.useCallback(async () => {
    try {
      // 1. Fetch remote appointments from MongoDB database
      const res = await fetch("/api/data/appointments");
      let allApts: Appointment[] = [];

      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.appointments)) {
          const remoteApts: Appointment[] = data.appointments;
          const localApts = getStoredAppointments();
          const map = new Map<string, Appointment>();
          localApts.forEach((a) => map.set(a.id, a));
          remoteApts.forEach((a) => map.set(a.id, a));
          allApts = Array.from(map.values());
        }
      }

      if (allApts.length === 0) {
        allApts = getStoredAppointments();
      }

      // Sort by date and time
      allApts.sort((a, b) => (b.id > a.id ? 1 : -1));
      setAppointments(allApts);

      // All active (non-cancelled) appointments enter the waiting queue for the attending physician
      const activeApts = allApts.filter((a) => a.status !== "cancelled");

      const updatedQueue: PatientQueueItem[] = activeApts.map((apt, index) => ({
        id: `q-${apt.id}`,
        appointmentId: apt.id,
        patientId: apt.patientId,
        patientName: apt.patientName,
        tokenNumber: apt.tokenNumber,
        estimatedWaitMinutes: index * 15,
        department: apt.department,
        doctorName: apt.doctorName,
        status: apt.status === "in_progress" ? "in_consultation" : apt.status === "completed" ? "completed" : index === 0 ? "in_consultation" : "waiting",
        checkInTime: apt.time,
        priority: apt.intakeBrief?.triageCategory === "urgent" ? "urgent" : "normal",
      }));

      setQueue(updatedQueue);
      if (updatedQueue.length > 0) {
        setSelectedPatient((prev) => prev || updatedQueue[0]);
        setSelectedAppointment((prev) => prev || activeApts[0]);
      }
    } catch (err) {
      console.warn("[DoctorWorkspace] Failed to fetch live OPD 102 appointments:", err);
    }
  }, [doctorName]);

  React.useEffect(() => {
    refreshAppointments();
    // Poll every 4 seconds so new patient bookings in OPD 102 appear live!
    const pollTimer = setInterval(refreshAppointments, 4000);
    return () => clearInterval(pollTimer);
  }, [refreshAppointments]);

  React.useEffect(() => {
    let active = true;
    setChatClinicalSummary(undefined);
    if (!selectedPatient?.patientId) return;

    fetch(`/api/assistant/summary?patientId=${encodeURIComponent(selectedPatient.patientId)}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (!active) return;
        const latest = payload?.summaries?.[0];
        setChatClinicalSummary(latest?.aiChatSummary || payload?.summary?.aiChatSummary);
      })
      .catch(() => {
        if (active) setChatClinicalSummary(undefined);
      });

    return () => {
      active = false;
    };
  }, [selectedPatient?.patientId]);

  // Live queue ticker - simulates wait time updates
  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let intervalId: NodeJS.Timeout;
    const startTicker = () => {
      intervalId = setInterval(() => {
        if (document.hidden) return;
        setQueue((prev) =>
          prev.map((item) => {
            if (item.status === "waiting" && Math.random() > 0.6) {
              return { ...item, estimatedWaitMinutes: Math.max(0, item.estimatedWaitMinutes - Math.floor(Math.random() * 3) - 1) };
            }
            return item;
          })
        );
      }, 6000);
    };

    startTicker();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearInterval(intervalId);
      } else {
        startTicker();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const handleAddMedication = () => {
    if (!medicationName || !dosage) return;
    setRxList([
      ...rxList,
      {
        name: medicationName,
        dosage,
        frequency: frequency || "Once daily",
        duration: duration || "7 days",
      },
    ]);
    setMedicationName("");
    setDosage("");
    setFrequency("");
    setDuration("");
  };

  const handleCompleteConsultation = async () => {
    if (!selectedPatient) return;

    const patientId = selectedAppointment?.patientId || selectedPatient.patientId || "pat-current";
    const appointmentId = selectedAppointment?.id || selectedPatient.appointmentId;

    // 1. Store Doctor's Clinical Summary in MongoDB
    try {
      await fetch("/api/data/summaries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          appointmentId,
          source: "doctor",
          diagnosis: diagnosis || "Consultation Completed",
          clinicalNotes,
          doctorSummary: clinicalNotes || `Diagnosis: ${diagnosis}. Consultation concluded by ${doctorName}.`,
          doctorName,
          doctorId: "doc-current",
        }),
      });
    } catch (err) {
      console.warn("[DoctorWorkspace] Failed to store doctor summary in MongoDB:", err);
    }

    // 2. Store Medical Record in MongoDB
    try {
      await fetch("/api/data/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          doctorId: "doc-current",
          doctorName,
          date: new Date().toISOString().split("T")[0],
          diagnosis: diagnosis || "Consultation Completed",
          clinicalNotes: clinicalNotes || "Consultation finished.",
          treatmentPlan: rxList.map((m) => `${m.name} (${m.dosage}, ${m.frequency})`).join("; ") || "Routine follow-up as directed.",
          department: selectedAppointment?.department || selectedPatient.department || "OPD",
        }),
      });
    } catch (err) {
      console.warn("[DoctorWorkspace] Failed to store medical record in MongoDB:", err);
    }

    // 3. Store Prescription in MongoDB & local storage
    if (rxList.length > 0 && selectedAppointment) {
      const rxPayload = {
        id: `rx-${Date.now()}`,
        patientId,
        doctorId: "doc-current",
        doctorName,
        date: new Date().toISOString().split("T")[0],
        medications: rxList,
        notes: clinicalNotes,
        status: "active" as const,
      };

      saveStoredPrescription(rxPayload);

      try {
        await fetch("/api/data/prescriptions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(rxPayload),
        });
      } catch (err) {
        console.warn("[DoctorWorkspace] Failed to store prescription in MongoDB:", err);
      }
    }

    // 4. Update appointment status in MongoDB
    if (appointmentId) {
      try {
        await fetch("/api/data/appointments", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: appointmentId,
            status: "completed",
          }),
        });
      } catch (err) {
        console.warn("[DoctorWorkspace] Failed to update appointment status in MongoDB:", err);
      }
    }

    setQueue((prev) =>
      prev.map((item) =>
        item.id === selectedPatient.id ? { ...item, status: "completed" as const } : item
      )
    );
    setRxSuccess(true);
    if (rxSuccessTimerRef.current) clearTimeout(rxSuccessTimerRef.current);
    rxSuccessTimerRef.current = setTimeout(() => {
      setRxSuccess(false);
      setDiagnosis("");
      setClinicalNotes("");
      setRxList([]);
    }, 3000);
  };

  React.useEffect(() => {
    return () => {
      if (rxSuccessTimerRef.current) clearTimeout(rxSuccessTimerRef.current);
    };
  }, []);

  const handleCallNext = () => {
    const nextInLine = queue.find((q) => q.status === "waiting" || q.status === "triaged");
    if (nextInLine) {
      setQueue((prev) =>
        prev.map((item) =>
          item.id === nextInLine.id ? { ...item, status: "in_consultation" as const } : item
        )
      );
      setSelectedPatient(nextInLine);
      const matchedApt = appointments.find((a) => a.id === nextInLine.appointmentId);
      if (matchedApt) setSelectedAppointment(matchedApt);
    }
  };

  const activeQueueCount = queue.filter((q) => q.status !== "completed").length;
  const completedTodayCount = queue.filter((q) => q.status === "completed").length;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/30 border border-blue-400/30 text-blue-100 text-xs font-semibold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" /> Clinical Session Active &bull; OPD Room 102
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {doctorName}
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-xl">
            Real-time outpatient consultation desk. Review pre-consultation patient assessments before consultations to streamline care delivery.
          </p>
        </div>

        {queue.length > 0 && (
          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="outline"
              size="md"
              className="bg-white/10 hover:bg-white/20 active:bg-white/30 active:scale-[0.98] text-white border-white/20 transition-all"
              onClick={handleCallNext}
              leftIcon={<Activity className="w-4 h-4" />}
            >
              Call Next Patient
            </Button>
          </div>
        )}
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Today's Patients"
          value={appointments.filter((a) => a.status !== "cancelled").length.toString()}
          subtitle={appointments.length === 0 ? "No patient bookings today" : `${activeQueueCount} currently active`}
          icon={<Users className="w-5 h-5 text-blue-600" />}
          iconBgColor="bg-blue-50"
        />
        <StatCard
          title="Active Waiting Queue"
          value={activeQueueCount.toString()}
          subtitle={activeQueueCount === 0 ? "Queue currently clear" : "Waiting for consultation"}
          icon={<Clock className="w-5 h-5 text-emerald-600" />}
          iconBgColor="bg-emerald-50"
        />
        <StatCard
          title="Completed Consults"
          value={completedTodayCount.toString()}
          subtitle="Finalized with digital Rx"
          icon={<CheckCircle2 className="w-5 h-5 text-teal-600" />}
          iconBgColor="bg-teal-50"
        />
        <StatCard
          title="Pre-Consult Briefs"
          value={appointments.filter((a) => a.intakeBrief && a.status !== "cancelled").length.toString()}
          subtitle="Intake summaries submitted"
          icon={<ClipboardList className="w-5 h-5 text-indigo-600" />}
          iconBgColor="bg-indigo-50"
        />
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={handleTabChange}
        tabs={[
          { id: "overview", label: "Consultation Desk", icon: <Stethoscope className="w-4 h-4" /> },
          { id: "queue", label: "OPD Live Queue", count: activeQueueCount, icon: <Activity className="w-4 h-4" /> },
          { id: "appointments", label: "Appointments Schedule", count: appointments.length, icon: <Calendar className="w-4 h-4" /> },
          { id: "reports", label: "Diagnostic Lab Orders", count: 0, icon: <FileText className="w-4 h-4" /> },
        ]}
      />

      {/* TAB 1: CONSULTATION DESK & RX WORKSPACE */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Current Patient Vitals & Pre-Consultation Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Active Consultation</CardTitle>
                  <CardDescription>Patient details &amp; clinical brief</CardDescription>
                </div>
                {selectedPatient && (
                  <Badge variant={selectedPatient.status === "in_consultation" ? "info" : "default"}>
                    Token #{selectedPatient.tokenNumber}
                  </Badge>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedPatient ? (
                  <>
                    <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-100">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 text-base">{selectedPatient.patientName}</h4>
                        <span className="text-xs font-semibold text-blue-700 bg-white px-2 py-0.5 rounded-md border border-blue-200">
                          {selectedPatient.priority.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Appointment Slot: {selectedPatient.checkInTime} &bull; {selectedPatient.department}
                      </p>
                    </div>

                    {/* Pre-Consultation Assessment Card */}
                    {selectedAppointment?.intakeBrief ? (
                      <div className="p-3.5 bg-brand-50/70 border border-brand-200 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-brand-950 flex items-center gap-1.5">
                            <ClipboardList className="w-3.5 h-3.5 text-brand-600" />
                            Pre-Consult Intake Brief
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-brand-700 border border-brand-200 font-bold">
                            Severity: {selectedAppointment.intakeBrief.severityRating}/10
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">
                          Chief Concern: <strong className="text-slate-900">{selectedAppointment.intakeBrief.primaryConcern}</strong> ({selectedAppointment.intakeBrief.duration})
                        </p>
                        <p className="text-[11px] text-slate-600 italic">
                          &ldquo;{selectedAppointment.intakeBrief.symptomDetails}&rdquo;
                        </p>
                        <div className="pt-2 border-t border-brand-200/80 flex items-center justify-between">
                          <span className="text-[10px] text-slate-500">
                            Allergies: <strong className="text-slate-700">{selectedAppointment.intakeBrief.knownAllergies}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => setViewIntakeModal(selectedAppointment)}
                            className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3 h-3" /> Full Brief
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500">
                        No pre-consultation intake submitted for this patient.
                      </div>
                    )}

                    {chatClinicalSummary && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-950">
                          <FileText className="h-3.5 w-3.5 text-amber-700" />
                          Chat Clinical History Summary
                        </div>
                        <pre className="max-h-80 overflow-y-auto whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-slate-700">
                          {chatClinicalSummary}
                        </pre>
                      </div>
                    )}
                  </>
                ) : (
                  <EmptyState
                    title="No Active Patient Selected"
                    description="When patients book consultations or check in at your OPD department, select them to begin review."
                  />
                )}
              </CardContent>
            </Card>

            {/* Quick Queue List */}
            <Card>
              <CardHeader>
                <CardTitle>Queue Quick Select</CardTitle>
                <CardDescription>Click to switch active chart</CardDescription>
              </CardHeader>
              <CardContent>
                {queue.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4 italic">
                    Queue is currently empty.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {queue.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedPatient(item);
                          const matched = appointments.find((a) => a.id === item.appointmentId);
                          if (matched) setSelectedAppointment(matched);
                        }}
                        className={`w-full p-3 text-left flex items-center justify-between transition-colors rounded-xl ${
                          selectedPatient?.id === item.id ? "bg-blue-50/80" : "hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-mono font-bold text-xs flex items-center justify-center">
                            #{item.tokenNumber}
                          </span>
                          <div>
                            <p className="text-xs font-bold text-slate-900">{item.patientName}</p>
                            <p className="text-[10px] text-slate-500">{item.checkInTime}</p>
                          </div>
                        </div>
                        <Badge variant={item.status === "in_consultation" ? "info" : item.status === "completed" ? "success" : "default"}>
                          {item.status}
                        </Badge>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right 2 Columns: Clinical Documentation & Rx Builder */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Consultation Notes &amp; Rx Builder</CardTitle>
                  <CardDescription>Standardized electronic medical documentation</CardDescription>
                </div>
                {rxSuccess && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                    <Check className="w-3.5 h-3.5" />
                    <span>Consultation Finalized &amp; Rx Dispatched</span>
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedPatient ? (
                  <>
                    <FormField label="Clinical Diagnosis" id="diagnosis" required>
                      <input
                        id="diagnosis"
                        type="text"
                        value={diagnosis}
                        onChange={(e) => setDiagnosis(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="e.g. Acute Viral Bronchitis / Stage 1 Essential Hypertension"
                      />
                    </FormField>

                    <FormField label="Clinical Notes &amp; Findings" id="notes" required>
                      <textarea
                        id="notes"
                        rows={3}
                        value={clinicalNotes}
                        onChange={(e) => setClinicalNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="Document observations, physical examination, and treatment recommendation..."
                      />
                    </FormField>

                    {/* Rx Builder */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Prescribed Medications (Rx)
                      </h4>

                      {rxList.length > 0 && (
                        <div className="rounded-xl border border-slate-200 overflow-hidden">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Medication</TableHead>
                                <TableHead>Dosage</TableHead>
                                <TableHead>Frequency</TableHead>
                                <TableHead>Duration</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {rxList.map((med, idx) => (
                                <TableRow key={idx}>
                                  <TableCell className="font-semibold text-slate-900">{med.name}</TableCell>
                                  <TableCell>{med.dosage}</TableCell>
                                  <TableCell>{med.frequency}</TableCell>
                                  <TableCell>{med.duration}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      )}

                      {/* Add Medication Quick Form */}
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
                        <span className="text-xs font-bold text-slate-700">Add Medication</span>
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                          <input
                            type="text"
                            placeholder="Drug name (e.g. Paracetamol)"
                            value={medicationName}
                            onChange={(e) => setMedicationName(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                          <input
                            type="text"
                            placeholder="Dosage (e.g. 650mg)"
                            value={dosage}
                            onChange={(e) => setDosage(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                          <input
                            type="text"
                            placeholder="Frequency (e.g. BD pc)"
                            value={frequency}
                            onChange={(e) => setFrequency(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                          <input
                            type="text"
                            placeholder="Duration (e.g. 5 days)"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                          />
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleAddMedication}
                          leftIcon={<Plus className="w-3.5 h-3.5" />}
                        >
                          Add Medication Item
                        </Button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                      <Button
                        variant="doctor"
                        size="md"
                        onClick={handleCompleteConsultation}
                        leftIcon={<Send className="w-4 h-4" />}
                      >
                        Complete Consultation &amp; Sign Rx
                      </Button>
                    </div>
                  </>
                ) : (
                  <EmptyState
                    title="No Patient in Consultation"
                    description="Select a patient from the waiting queue on the left to begin documenting clinical notes and generating an electronic prescription."
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE OPD QUEUE */}
      {activeTab === "queue" && (
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Live OPD Queue Manager</CardTitle>
              <CardDescription>Department Waiting Queue</CardDescription>
            </div>
            {queue.length > 0 && (
              <Button variant="doctor" size="sm" onClick={handleCallNext}>
                Call Next In Line
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {queue.length === 0 ? (
              <EmptyState
                icon={Activity}
                title="No Patients in Queue"
                description="When patients check in for consultations, their real-time tokens and triage status will appear here."
              />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Token #</TableHead>
                    <TableHead>Patient Name</TableHead>
                    <TableHead>Scheduled Time</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {queue.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono font-bold text-slate-900">#{item.tokenNumber}</TableCell>
                      <TableCell className="font-bold text-slate-900">{item.patientName}</TableCell>
                      <TableCell>{item.checkInTime}</TableCell>
                      <TableCell>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                            item.priority === "urgent" ? "bg-rose-50 text-rose-700" : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {item.priority.toUpperCase()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.status === "in_consultation" ? "info" : item.status === "completed" ? "success" : "default"}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedPatient(item);
                            const matched = appointments.find((a) => a.id === item.appointmentId);
                            if (matched) setSelectedAppointment(matched);
                            handleTabChange("overview");
                          }}
                        >
                          Open Chart
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      {/* TAB 3: APPOINTMENTS SCHEDULE */}
      {activeTab === "appointments" && (
        <Card>
          <CardHeader>
            <CardTitle>Appointments Schedule</CardTitle>
            <CardDescription>All scheduled patient visits, clinical assessment submissions, and cancellations</CardDescription>
          </CardHeader>
          <CardContent>
            {appointments.length === 0 ? (
              <EmptyState
                icon={Calendar}
                title="No Appointments Scheduled Today"
                description="When patients submit their health assessment and select an OPD slot, their booking will appear here."
              />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date &amp; Time</TableHead>
                    <TableHead>Patient Name</TableHead>
                    <TableHead>Token</TableHead>
                    <TableHead>Chief Concern</TableHead>
                    <TableHead>Pre-Consult Brief</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((apt) => (
                    <TableRow key={apt.id}>
                      <TableCell className="font-bold text-slate-900">{apt.date} at {apt.time}</TableCell>
                      <TableCell className="font-bold text-slate-900">{apt.patientName}</TableCell>
                      <TableCell className="font-mono font-bold text-brand-600">#{apt.tokenNumber}</TableCell>
                      <TableCell className="max-w-xs truncate text-xs">{apt.reason}</TableCell>
                      <TableCell>
                        {apt.intakeBrief ? (
                          <button
                            type="button"
                            onClick={() => setViewIntakeModal(apt)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-800 text-xs font-bold border border-brand-200 transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" /> View 15-Q Brief
                          </button>
                        ) : (
                          <span className="text-slate-400 text-xs italic">No brief</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            apt.status === "cancelled"
                              ? "error"
                              : apt.status === "in_progress"
                              ? "info"
                              : "default"
                          }
                        >
                          {apt.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {apt.status === "cancelled" ? (
                          <span className="text-xs text-rose-600 italic">
                            Cancelled: {apt.cancelReason || "By patient"}
                          </span>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const matchedQueue = queue.find((q) => q.appointmentId === apt.id);
                              if (matchedQueue) setSelectedPatient(matchedQueue);
                              setSelectedAppointment(apt);
                              handleTabChange("overview");
                            }}
                          >
                            Review Patient
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      {/* TAB 4: LAB REPORTS */}
      {activeTab === "reports" && (
        <Card>
          <CardHeader>
            <CardTitle>Diagnostic Lab Orders &amp; Results</CardTitle>
            <CardDescription>Pathology, radiology, and biochemical investigations</CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={FileText}
              title="No Pending Lab Reviews"
              description="Diagnostic results ordered during outpatient consultations will appear here for physician verification."
            />
          </CardContent>
        </Card>
      )}

      {/* MODAL: View Clinical Intake Brief */}
      {viewIntakeModal && (
        <IntakeBriefModal
          isOpen={!!viewIntakeModal}
          onClose={() => setViewIntakeModal(null)}
          intake={viewIntakeModal.intakeBrief}
          patientName={viewIntakeModal.patientName}
        />
      )}
    </div>
  );
}


