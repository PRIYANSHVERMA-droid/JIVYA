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
  Sparkles,
  Copy,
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
  saveStoredAppointment,
  saveStoredPrescription,
  saveStoredPatientDocument,
} from "@/data/mock";
import { Appointment, PatientQueueItem, DiagnosticReport, Prescription, PatientDocument } from "@/types/healthcare";
import { IntakeBriefModal } from "@/components/patient/intake-brief-modal";

export function DoctorWorkspace({ doctorName, doctorId }: { doctorName: string; doctorId?: string }) {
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

  // AI Chatbot Clinical Summary State
  const [summariesMap, setSummariesMap] = React.useState<Record<string, string>>({});
  const [latestAiSummary, setLatestAiSummary] = React.useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = React.useState(false);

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

  // Follow-Up Plan State
  const [followUpRequired, setFollowUpRequired] = React.useState<boolean>(false);
  const [followUpDays, setFollowUpDays] = React.useState<number>(7);
  const [followUpInstructions, setFollowUpInstructions] = React.useState<string>("");
  const [consultationCompletedToast, setConsultationCompletedToast] = React.useState<string | null>(null);
  const completedToastTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  const getCalculatedFollowUpDate = React.useCallback((days: number): string => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  }, []);

  const formatFollowUpDateDisplay = (dateStr: string): string => {
    try {
      const parts = dateStr.split("-");
      if (parts.length === 3) {
        const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
        return d.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        });
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  };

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
      // 1. Fetch remote appointments from database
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

      // 2. Fetch AI summaries from database
      try {
        const sumRes = await fetch("/api/data/summaries");
        if (sumRes.ok) {
          const sumData = await sumRes.json();
          if (sumData.success && Array.isArray(sumData.summaries)) {
            const sMap: Record<string, string> = {};
            let mostRecentSummary: string | null = null;
            for (const s of sumData.summaries) {
              const text = s.aiChatSummary || s.clinicalNotes || s.doctorSummary;
              if (text) {
                if (s.appointmentId) sMap[s.appointmentId] = text;
                if (s.patientId) sMap[s.patientId] = text;
                if (!mostRecentSummary) mostRecentSummary = text;
              }
            }
            setSummariesMap(sMap);
            if (mostRecentSummary) {
              setLatestAiSummary(mostRecentSummary);
            }
          }
        }
      } catch (sumErr) {
        console.warn("[DoctorWorkspace] Failed to fetch live summaries:", sumErr);
      }

      // Check localStorage for offline / newly generated AI summary
      if (typeof window !== "undefined") {
        const storedAi = localStorage.getItem("jivyya_latest_ai_summary");
        if (storedAi) {
          setLatestAiSummary((prev) => prev || storedAi);
        }
      }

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

  // Live listener for AI chatbot clinical summary generations
  React.useEffect(() => {
    const handleAiSummaryUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setLatestAiSummary(customEvent.detail);
      }
      refreshAppointments();
    };
    window.addEventListener("jivyya_clinical_summary_updated", handleAiSummaryUpdate);
    return () => {
      window.removeEventListener("jivyya_clinical_summary_updated", handleAiSummaryUpdate);
    };
  }, [refreshAppointments]);

  // Active AI Clinical Summary for currently selected patient consultation
  const activeAiSummary =
    selectedAppointment?.clinicalSummary ||
    selectedAppointment?.intakeBrief?.clinicalSummary ||
    (selectedAppointment?.id ? summariesMap[selectedAppointment.id] : undefined) ||
    (selectedAppointment?.patientId ? summariesMap[selectedAppointment.patientId] : undefined) ||
    latestAiSummary ||
    (typeof window !== "undefined" ? localStorage.getItem("jivyya_latest_ai_summary") : null);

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

    const patientId = selectedAppointment?.patientId || selectedPatient.patientId || "";
    const appointmentId = selectedAppointment?.id || selectedPatient.appointmentId;
    const resolvedDoctorId = doctorId || selectedAppointment?.doctorId || "";

    // 1. Store Doctor's Clinical Summary in database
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
          doctorId: resolvedDoctorId,
        }),
      });
    } catch (err) {
      console.warn("[DoctorWorkspace] Failed to store doctor summary in database:", err);
    }

    // 2. Store Medical Record in database
    try {
      await fetch("/api/data/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          doctorId: resolvedDoctorId,
          doctorName,
          date: new Date().toISOString().split("T")[0],
          diagnosis: diagnosis || "Consultation Completed",
          clinicalNotes: clinicalNotes || "Consultation finished.",
          treatmentPlan: rxList.map((m) => `${m.name} (${m.dosage}, ${m.frequency})`).join("; ") || "Routine follow-up as directed.",
          department: selectedAppointment?.department || selectedPatient.department || "OPD",
        }),
      });
    } catch (err) {
      console.warn("[DoctorWorkspace] Failed to store medical record in database:", err);
    }

    // 3. Store Prescription in database & local storage (always issued on consultation completion)
    const effectiveMedications =
      rxList.length > 0
        ? rxList
        : [
            {
              name: diagnosis ? `Clinical Regimen for ${diagnosis}` : "Prescribed OPD Clinical Medication",
              dosage: "As directed",
              frequency: "Twice daily after meals",
              duration: "5-7 days",
            },
          ];

    const calculatedFollowUpDate = followUpRequired
      ? getCalculatedFollowUpDate(followUpDays)
      : undefined;

    const rxPayload: Prescription = {
      id: `rx-${Date.now()}`,
      appointmentId,
      patientId,
      doctorId: resolvedDoctorId,
      doctorName: selectedAppointment?.doctorName || doctorName,
      date: new Date().toISOString().split("T")[0],
      medications: effectiveMedications,
      notes: clinicalNotes || (diagnosis ? `Confirmed Diagnosis: ${diagnosis}` : "Follow advised treatment protocol."),
      status: "active" as const,
      followUpRequired,
      followUpDays: followUpRequired ? followUpDays : undefined,
      followUpDate: calculatedFollowUpDate,
      followUpInstructions: followUpRequired && followUpInstructions ? followUpInstructions : undefined,
    };

    saveStoredPrescription(rxPayload);

    try {
      await fetch("/api/data/prescriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rxPayload),
      });
    } catch (err) {
      console.warn("[DoctorWorkspace] Failed to store prescription in database:", err);
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("jivyya_prescription_created", { detail: rxPayload }));
    }

    // 3b. Save doctor's prescription in the "My Docs" section on patient dashboard
    // Labeled prescription_date_doc name
    const effectiveDoctorName = selectedAppointment?.doctorName || doctorName;
    const cleanDocForFile = effectiveDoctorName
      .replace(/^dr\.?\s+/i, "dr_")
      .replace(/[^a-zA-Z0-9_]/g, "_")
      .replace(/_+/g, "_")
      .replace(/^_|_$/g, "")
      .toLowerCase();
    const prescriptionDocName = `prescription_${rxPayload.date}_${cleanDocForFile}.pdf`;

    const prescriptionDoc: PatientDocument = {
      id: `doc-rx-${rxPayload.id}`,
      name: prescriptionDocName,
      kind: "pdf",
      mimeType: "application/pdf",
      sizeBytes: 1024 * 48,
      pageCount: 1,
      documentType: "prescription",
      documentTypeSource: "auto",
      status: "processed",
      uploadedAt: new Date().toISOString(),
      documentDate: rxPayload.date,
      patientId,
      hospitalId: (selectedAppointment as any)?.hospitalId || undefined,
      storageUrl: "/dashboard/patient/prescriptions",
      extractedData: {
        documentTitle: `Prescription - ${effectiveDoctorName}`,
        documentDate: rxPayload.date,
        summary: `Prescription issued by ${effectiveDoctorName}. Regimen: ${effectiveMedications.map((m) => `${m.name} (${m.dosage}, ${m.frequency})`).join(", ")}.${followUpRequired ? ` Follow-up advised in ${followUpDays} days (${calculatedFollowUpDate}).` : ""}`,
        parameters: [],
        structuredMedicalInfo: {
          doctor: effectiveDoctorName,
          diagnosis: diagnosis || selectedAppointment?.diagnosis || "Clinical OPD Consultation",
          medications: effectiveMedications.map((m: any) => ({
            medicine: m.name,
            dose: m.dosage,
            frequency: m.frequency,
            duration: m.duration,
            instructions: m.instructions || undefined,
          })),
          notes: clinicalNotes || diagnosis || "Clinical consultation completed.",
          instructions: followUpRequired
            ? [`Follow-up advised in ${followUpDays} days (${calculatedFollowUpDate})`]
            : undefined,
        },
        extractedAt: new Date().toISOString(),
        source: "jivyya_summary",
      },
    };

    saveStoredPatientDocument(prescriptionDoc);

    try {
      await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prescriptionDoc),
      });
    } catch (docErr) {
      console.warn("[DoctorWorkspace] Failed to store prescription document in database:", docErr);
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("jivyya_document_created", { detail: prescriptionDoc }));
      window.dispatchEvent(new Event("storage"));
    }

    // 4. Update appointment status in database & local storage
    if (selectedAppointment) {
      const updatedApt: Appointment = {
        ...selectedAppointment,
        status: "completed" as const,
        diagnosis: diagnosis || selectedAppointment.diagnosis,
        clinicalNotes: clinicalNotes || selectedAppointment.clinicalNotes,
        followUpRequired,
        followUpDays: followUpRequired ? followUpDays : undefined,
        followUpDate: calculatedFollowUpDate,
        followUpInstructions: followUpRequired && followUpInstructions ? followUpInstructions : undefined,
      };
      saveStoredAppointment(updatedApt);
    }

    if (appointmentId) {
      try {
        await fetch("/api/data/appointments", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: appointmentId,
            status: "completed",
            diagnosis: diagnosis || undefined,
            clinicalNotes: clinicalNotes || undefined,
            followUpRequired,
            followUpDays: followUpRequired ? followUpDays : undefined,
            followUpDate: calculatedFollowUpDate,
            followUpInstructions: followUpRequired && followUpInstructions ? followUpInstructions : undefined,
          }),
        });
      } catch (err) {
        console.warn("[DoctorWorkspace] Failed to update appointment status in database:", err);
      }
    }

    // Update local appointments list immediately
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId
          ? {
              ...apt,
              status: "completed" as const,
              diagnosis: diagnosis || apt.diagnosis,
              clinicalNotes: clinicalNotes || apt.clinicalNotes,
              followUpRequired,
              followUpDays: followUpRequired ? followUpDays : undefined,
              followUpDate: calculatedFollowUpDate,
              followUpInstructions: followUpRequired && followUpInstructions ? followUpInstructions : undefined,
            }
          : apt
      )
    );

    setQueue((prev) =>
      prev.map((item) =>
        item.id === selectedPatient.id ? { ...item, status: "completed" as const } : item
      )
    );

    const patientDisplayName = selectedAppointment?.patientName || selectedPatient.patientName;
    const followUpNote = followUpRequired
      ? `Follow-up advised in ${followUpDays} days (${formatFollowUpDateDisplay(calculatedFollowUpDate!)}).`
      : `No follow-up required.`;

    setConsultationCompletedToast(
      `Consultation completed for ${patientDisplayName}. Prescription signed. ${followUpNote}`
    );
    if (completedToastTimerRef.current) clearTimeout(completedToastTimerRef.current);
    completedToastTimerRef.current = setTimeout(() => {
      setConsultationCompletedToast(null);
    }, 8000);

    setRxSuccess(true);
    if (rxSuccessTimerRef.current) clearTimeout(rxSuccessTimerRef.current);
    rxSuccessTimerRef.current = setTimeout(() => {
      setRxSuccess(false);
    }, 3000);

    // Reset consultation state
    setDiagnosis("");
    setClinicalNotes("");
    setRxList([]);
    setFollowUpRequired(false);
    setFollowUpDays(7);
    setFollowUpInstructions("");
    setSelectedPatient(null);
    setSelectedAppointment(null);

    // Redirect doctor back to Appointments tab
    handleTabChange("appointments");
  };

  React.useEffect(() => {
    return () => {
      if (rxSuccessTimerRef.current) clearTimeout(rxSuccessTimerRef.current);
      if (completedToastTimerRef.current) clearTimeout(completedToastTimerRef.current);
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
      <div className="jivya-product-banner p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-3 py-1 text-[#91e2d5] text-xs font-semibold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" /> Clinical Session Active &bull; OPD Room 102
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {doctorName}
          </h1>
          <p className="text-[#c1d5cf] text-xs sm:text-sm mt-1 max-w-xl">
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
          icon={<Users className="w-5 h-5 text-[#14a99d] dark:text-[#38c9ba]" />}
          iconBgColor="bg-[#14a99d]/10"
        />
        <StatCard
          title="Active Waiting Queue"
          value={activeQueueCount.toString()}
          subtitle={activeQueueCount === 0 ? "Queue currently clear" : "Waiting for consultation"}
          icon={<Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
          iconBgColor="bg-emerald-50 dark:bg-emerald-950/40"
        />
        <StatCard
          title="Completed Consults"
          value={completedTodayCount.toString()}
          subtitle="Finalized with digital Rx"
          icon={<CheckCircle2 className="w-5 h-5 text-[#14a99d] dark:text-[#38c9ba]" />}
          iconBgColor="bg-[#14a99d]/10"
        />
        <StatCard
          title="Pre-Consult Briefs"
          value={appointments.filter((a) => a.intakeBrief && a.status !== "cancelled").length.toString()}
          subtitle="Intake summaries submitted"
          icon={<ClipboardList className="w-5 h-5 text-[#14a99d] dark:text-[#38c9ba]" />}
          iconBgColor="bg-[#14a99d]/10"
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
                    <div className="p-4 bg-[#14a99d]/10 dark:bg-[#17221f] rounded-xl border border-[#14a99d]/20 dark:border-white/[0.08]">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900 dark:text-[#ecf3f0] text-base">{selectedPatient.patientName}</h4>
                        <span className="text-xs font-semibold text-[#14a99d] dark:text-[#38c9ba] bg-white dark:bg-[#111a17] px-2 py-0.5 rounded-md border border-[#14a99d]/30">
                          {selectedPatient.priority.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-[#94a8a2] mt-1">
                        Appointment Slot: {selectedPatient.checkInTime} &bull; {selectedPatient.department}
                      </p>
                    </div>

                    {/* Pre-Consultation Assessment Card */}
                    {selectedAppointment?.intakeBrief ? (
                      <div className="p-3.5 bg-brand-50/70 dark:bg-brand-950/20 border border-brand-200 dark:border-brand-800/40 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-brand-950 dark:text-brand-300 flex items-center gap-1.5">
                            <ClipboardList className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
                            Pre-Consult Intake Brief
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 font-bold">
                            Severity: {selectedAppointment.intakeBrief.severityRating}/10
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                          Chief Concern: <strong className="text-slate-900 dark:text-white">{selectedAppointment.intakeBrief.primaryConcern}</strong> ({selectedAppointment.intakeBrief.duration})
                        </p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 italic">
                          &ldquo;{selectedAppointment.intakeBrief.symptomDetails}&rdquo;
                        </p>
                        <div className="pt-2 border-t border-brand-200/80 dark:border-brand-800/40 flex items-center justify-between">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400">
                            Allergies: <strong className="text-slate-700 dark:text-slate-300">{selectedAppointment.intakeBrief.knownAllergies}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => setViewIntakeModal(selectedAppointment)}
                            className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3 h-3" /> Full Brief
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-500 dark:text-slate-400">
                        No pre-consultation intake submitted for this patient.
                      </div>
                    )}

                    {/* AI Chatbot Clinical Summary Card */}
                    {activeAiSummary ? (
                      <div className="p-4 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-cyan-500/10 dark:from-emerald-950/40 dark:via-teal-950/20 dark:to-cyan-950/30 border-2 border-emerald-500/40 dark:border-emerald-500/50 rounded-2xl space-y-3 shadow-sm">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-lg bg-emerald-600 text-white shadow-sm">
                              <Sparkles className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                                AI Chatbot Clinical Summary
                                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-700">
                                  LIVE
                                </span>
                              </h4>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                                Auto-synthesized from patient chat consultation
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(activeAiSummary);
                              setCopiedSummary(true);
                              setTimeout(() => setCopiedSummary(false), 2000);
                            }}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-white/80 dark:hover:bg-slate-800 transition cursor-pointer"
                            title="Copy Summary"
                          >
                            {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>

                        <div className="p-3 bg-white/95 dark:bg-[#111a17] rounded-xl border border-emerald-200/70 dark:border-white/[0.08] text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto font-normal">
                          {activeAiSummary}
                        </div>

                        <div className="pt-1 flex items-center justify-between">
                          <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">
                            Ready for clinical review
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setClinicalNotes((prev) =>
                                prev ? `${prev}\n\n[AI Chatbot Summary]:\n${activeAiSummary}` : activeAiSummary
                              );
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Import into Rx Notes
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-slate-50 dark:bg-[#111a17] border border-dashed border-slate-200 dark:border-white/10 rounded-xl flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Sparkles className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>AI chatbot summary will appear here once synthesized by patient.</span>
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
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#17221f] text-xs text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c] focus:ring-2 focus:ring-[#14a99d] focus:outline-none"
                        placeholder="e.g. Acute Viral Bronchitis / Stage 1 Essential Hypertension"
                      />
                    </FormField>

                    <FormField label="Clinical Notes &amp; Findings" id="notes" required>
                      <textarea
                        id="notes"
                        rows={3}
                        value={clinicalNotes}
                        onChange={(e) => setClinicalNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#17221f] text-xs text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c] focus:ring-2 focus:ring-[#14a99d] focus:outline-none"
                        placeholder="Document observations, physical examination, and treatment recommendation..."
                      />
                    </FormField>

                    {/* Rx Builder */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                        Prescribed Medications (Rx)
                      </h4>

                      {rxList.length > 0 && (
                        <div className="rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden">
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
                                  <TableCell className="font-semibold text-slate-900 dark:text-[#ecf3f0]">{med.name}</TableCell>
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
                      <div className="p-3.5 bg-slate-50 dark:bg-[#17221f] rounded-xl border border-slate-200 dark:border-white/10 space-y-2.5">
                        <span className="text-xs font-bold text-slate-700 dark:text-[#ecf3f0]">Add Medication</span>
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                          <input
                            type="text"
                            placeholder="Drug name (e.g. Paracetamol)"
                            value={medicationName}
                            onChange={(e) => setMedicationName(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs bg-white dark:bg-[#111a17] text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c]"
                          />
                          <input
                            type="text"
                            placeholder="Dosage (e.g. 650mg)"
                            value={dosage}
                            onChange={(e) => setDosage(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs bg-white dark:bg-[#111a17] text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c]"
                          />
                          <input
                            type="text"
                            placeholder="Frequency (e.g. BD pc)"
                            value={frequency}
                            onChange={(e) => setFrequency(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs bg-white dark:bg-[#111a17] text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c]"
                          />
                          <input
                            type="text"
                            placeholder="Duration (e.g. 5 days)"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs bg-white dark:bg-[#111a17] text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c]"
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

                    {/* Follow-Up Consultation Plan */}
                    <div className="p-4 bg-slate-50 dark:bg-[#17221f] rounded-xl border border-slate-200 dark:border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-brand-600 dark:text-[#38c9ba]" />
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                            Follow-Up Consultation Plan
                          </h4>
                        </div>
                        <span className="text-[11px] text-slate-500 dark:text-[#71817c]">
                          Specify if follow-up is required
                        </span>
                      </div>

                      {/* Follow-Up Toggle Buttons */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setFollowUpRequired(false)}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold border transition cursor-pointer flex items-center justify-center gap-2 ${
                            !followUpRequired
                              ? "bg-white dark:bg-[#111a17] border-brand-500 text-brand-700 dark:text-[#38c9ba] shadow-sm ring-1 ring-brand-500/20 font-bold"
                              : "bg-slate-100/70 dark:bg-white/5 border-transparent text-slate-600 dark:text-[#94a8a2] hover:bg-slate-200/60 dark:hover:bg-white/10"
                          }`}
                        >
                          <CheckCircle2 className={`w-3.5 h-3.5 ${!followUpRequired ? "text-brand-600 dark:text-[#38c9ba]" : "text-transparent"}`} />
                          No Follow-Up Needed
                        </button>
                        <button
                          type="button"
                          onClick={() => setFollowUpRequired(true)}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold border transition cursor-pointer flex items-center justify-center gap-2 ${
                            followUpRequired
                              ? "bg-white dark:bg-[#111a17] border-amber-500 text-amber-700 dark:text-amber-400 shadow-sm ring-1 ring-amber-500/20 font-bold"
                              : "bg-slate-100/70 dark:bg-white/5 border-transparent text-slate-600 dark:text-[#94a8a2] hover:bg-slate-200/60 dark:hover:bg-white/10"
                          }`}
                        >
                          <Clock className={`w-3.5 h-3.5 ${followUpRequired ? "text-amber-600 dark:text-amber-400" : "text-transparent"}`} />
                          Follow-Up Required
                        </button>
                      </div>

                      {/* If Follow-Up Required: Days selector and details */}
                      {followUpRequired && (
                        <div className="pt-2.5 border-t border-slate-200/80 dark:border-white/10 space-y-3 animate-in fade-in">
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <label className="text-xs font-medium text-slate-700 dark:text-[#ecf3f0]">
                                Return visit in how many days?
                              </label>
                              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                                Target Date: {formatFollowUpDateDisplay(getCalculatedFollowUpDate(followUpDays))}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {[3, 5, 7, 14, 30].map((d) => (
                                <button
                                  key={d}
                                  type="button"
                                  onClick={() => setFollowUpDays(d)}
                                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                                    followUpDays === d
                                      ? "bg-amber-500 text-white border-amber-500 shadow-sm font-bold"
                                      : "bg-white dark:bg-[#111a17] border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#ecf3f0] hover:border-amber-300"
                                  }`}
                                >
                                  {d === 7 ? "7 Days (1 Week)" : d === 14 ? "14 Days (2 Weeks)" : d === 30 ? "30 Days (1 Month)" : `${d} Days`}
                                </button>
                              ))}

                              <div className="flex items-center gap-1.5 ml-auto">
                                <span className="text-[11px] text-slate-500">Custom:</span>
                                <input
                                  type="number"
                                  min={1}
                                  max={365}
                                  value={followUpDays}
                                  onChange={(e) => setFollowUpDays(Math.max(1, parseInt(e.target.value) || 1))}
                                  className="w-16 px-2 py-1 text-xs text-center rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111a17] text-slate-900 dark:text-[#ecf3f0]"
                                />
                                <span className="text-xs text-slate-500">days</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className="text-xs font-medium text-slate-700 dark:text-[#ecf3f0] block mb-1">
                              Follow-Up Clinical Instructions (Optional)
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. Review blood pressure, check response to antibiotics, repeat lab tests"
                              value={followUpInstructions}
                              onChange={(e) => setFollowUpInstructions(e.target.value)}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs bg-white dark:bg-[#111a17] text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c]"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-end gap-3">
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
            {consultationCompletedToast && (
              <div className="mb-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-850 flex items-center justify-between text-xs text-emerald-900 dark:text-emerald-200 animate-in fade-in">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="font-semibold">{consultationCompletedToast}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setConsultationCompletedToast(null)}
                  className="text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 font-bold px-2 py-0.5 cursor-pointer transition"
                >
                  Dismiss
                </button>
              </div>
            )}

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
                      <TableCell className="font-bold text-slate-900 dark:text-[#ecf3f0]">{apt.date} at {apt.time}</TableCell>
                      <TableCell className="font-bold text-slate-900 dark:text-[#ecf3f0]">{apt.patientName}</TableCell>
                      <TableCell className="font-mono font-bold text-brand-600 dark:text-[#38c9ba]">#{apt.tokenNumber}</TableCell>
                      <TableCell className="max-w-xs truncate text-xs">{apt.reason}</TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1.5 items-start">
                          {apt.intakeBrief ? (
                            <button
                              type="button"
                              onClick={() => setViewIntakeModal(apt)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-800 dark:bg-brand-950/40 dark:hover:bg-brand-900/60 dark:text-brand-300 text-xs font-bold border border-brand-200 dark:border-brand-800 transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" /> View Brief
                            </button>
                          ) : (
                            <span className="text-slate-400 text-xs italic">No brief</span>
                          )}
                          {(apt.clinicalSummary || apt.intakeBrief?.clinicalSummary || summariesMap[apt.id] || summariesMap[apt.patientId] || latestAiSummary) && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-850 text-[10px] font-bold">
                              <Sparkles className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> AI Summary Ready
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1 items-start">
                          <Badge
                            variant={
                              apt.status === "cancelled"
                                ? "error"
                                : apt.status === "completed"
                                ? "success"
                                : apt.status === "in_progress"
                                ? "info"
                                : "default"
                            }
                          >
                            {apt.status.toUpperCase()}
                          </Badge>
                          {apt.status === "completed" && apt.followUpRequired && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-850">
                              <Clock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                              Follow-up in {apt.followUpDays || 7}d {apt.followUpDate ? `(${apt.followUpDate})` : ""}
                            </span>
                          )}
                          {apt.status === "completed" && apt.followUpRequired === false && (
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                              No follow-up needed
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        {apt.status === "cancelled" ? (
                          <span className="text-xs text-rose-600 italic">
                            Cancelled: {apt.cancelReason || "By patient"}
                          </span>
                        ) : apt.status === "completed" ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setViewIntakeModal(apt);
                              }}
                              leftIcon={<Eye className="w-3.5 h-3.5" />}
                            >
                              View Summary
                            </Button>
                          </div>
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
          intake={
            viewIntakeModal.intakeBrief
              ? {
                  ...viewIntakeModal.intakeBrief,
                  clinicalSummary:
                    viewIntakeModal.intakeBrief.clinicalSummary ||
                    viewIntakeModal.clinicalSummary ||
                    summariesMap[viewIntakeModal.id] ||
                    summariesMap[viewIntakeModal.patientId] ||
                    latestAiSummary ||
                    undefined,
                }
              : undefined
          }
          patientName={viewIntakeModal.patientName}
        />
      )}
    </div>
  );
}

