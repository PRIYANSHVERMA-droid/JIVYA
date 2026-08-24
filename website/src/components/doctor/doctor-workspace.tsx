"use client";

import * as React from "react";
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
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Modal } from "@/components/ui/modal";
import { FormField } from "@/components/ui/form-field";
import { Tabs } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import {
  MOCK_CLINIC_METRICS,
  MOCK_APPOINTMENTS,
  MOCK_QUEUE_ITEMS,
  MOCK_MEDICAL_RECORDS,
  MOCK_PRESCRIPTIONS,
  MOCK_DIAGNOSTIC_REPORTS,
} from "@/data/mock";
import { Appointment, PatientQueueItem, DiagnosticReport } from "@/types/healthcare";

export function DoctorWorkspace({ doctorName }: { doctorName: string }) {
  const [activeTab, setActiveTab] = React.useState("overview");
  const [queue, setQueue] = React.useState<PatientQueueItem[]>(MOCK_QUEUE_ITEMS);
  const [selectedPatient, setSelectedPatient] = React.useState<PatientQueueItem | null>(queue[0] || null);

  // Rx Builder State
  const [diagnosis, setDiagnosis] = React.useState("Stage 1 Essential Hypertension (ICD-10 I10)");
  const [clinicalNotes, setClinicalNotes] = React.useState(
    "Patient reports mild intermittent palpitations. Vitals stable. Advised 24-hr ambulatory BP monitoring."
  );
  const [medicationName, setMedicationName] = React.useState("");
  const [dosage, setDosage] = React.useState("");
  const [frequency, setFrequency] = React.useState("");
  const [duration, setDuration] = React.useState("");
  const [rxList, setRxList] = React.useState([
    { name: "Telmisartan 40mg Tablets", dosage: "40 mg", frequency: "Once daily in morning", duration: "30 days" },
    { name: "Atorvastatin 10mg Tablets", dosage: "10 mg", frequency: "Once daily at night", duration: "30 days" },
  ]);
  const [rxSuccess, setRxSuccess] = React.useState(false);

  // Selected Report Modal
  const [viewReport, setViewReport] = React.useState<DiagnosticReport | null>(null);

  const handleAddMedication = () => {
    if (!medicationName || !dosage) return;
    setRxList([...rxList, { name: medicationName, dosage, frequency: frequency || "Once daily", duration: duration || "7 days" }]);
    setMedicationName("");
    setDosage("");
    setFrequency("");
    setDuration("");
  };

  const handleCompleteConsultation = () => {
    if (!selectedPatient) return;
    setQueue((prev) =>
      prev.map((item) => (item.id === selectedPatient.id ? { ...item, status: "completed" as const } : item))
    );
    setRxSuccess(true);
    setTimeout(() => setRxSuccess(false), 4000);
  };

  const handleCallNext = () => {
    const nextInLine = queue.find((q) => q.status === "waiting" || q.status === "triaged");
    if (nextInLine) {
      setQueue((prev) =>
        prev.map((item) => (item.id === nextInLine.id ? { ...item, status: "in_consultation" as const } : item))
      );
      setSelectedPatient(nextInLine);
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/30 border border-blue-400/30 text-blue-100 text-xs font-semibold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" /> Clinical Session Live &bull; OPD Room 302
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {doctorName}
          </h1>
          <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-xl">
            Active Department: <strong className="text-white">Cardiology &bull; OPD Wing B</strong>. Real-time patient queue is synchronized.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="outline"
            size="md"
            className="bg-white/10 hover:bg-white/20 text-white border-white/20"
            onClick={handleCallNext}
            leftIcon={<Activity className="w-4 h-4" />}
          >
            Call Next Patient
          </Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Today's Patients"
          value="12"
          subtitle="4 in waiting queue"
          trend={{ value: "+15% vs yesterday", isPositive: true }}
          icon={<Users className="w-5 h-5 text-blue-600" />}
          iconBgColor="bg-blue-50"
        />
        <StatCard
          title="Avg Wait Time"
          value="11 min"
          subtitle="Optimal clinical pace"
          trend={{ value: "-4 min faster", isPositive: true }}
          icon={<Clock className="w-5 h-5 text-emerald-600" />}
          iconBgColor="bg-emerald-50"
        />
        <StatCard
          title="Completed Today"
          value="8"
          subtitle="6 prescriptions issued"
          icon={<CheckCircle2 className="w-5 h-5 text-teal-600" />}
          iconBgColor="bg-teal-50"
        />
        <StatCard
          title="Pending Lab Reviews"
          value="2"
          subtitle="1 flagged abnormal"
          icon={<AlertCircle className="w-5 h-5 text-amber-600" />}
          iconBgColor="bg-amber-50"
        />
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: "overview", label: "Consultation Desk", icon: <Stethoscope className="w-4 h-4" /> },
          { id: "queue", label: "OPD Live Queue", count: queue.filter((q) => q.status !== "completed").length, icon: <Activity className="w-4 h-4" /> },
          { id: "appointments", label: "Appointments Schedule", count: MOCK_APPOINTMENTS.length, icon: <Calendar className="w-4 h-4" /> },
          { id: "reports", label: "Diagnostic Lab Reports", count: MOCK_DIAGNOSTIC_REPORTS.length, icon: <FileText className="w-4 h-4" /> },
        ]}
      />

      {/* TAB 1: CONSULTATION DESK & RX WORKSPACE */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Current Patient Vitals & Queue Switcher */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Active Consultation</CardTitle>
                  <CardDescription>Patient details &amp; vital signs</CardDescription>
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
                        Checked in at {selectedPatient.checkInTime} &bull; Cardiology OPD
                      </p>
                    </div>

                    {/* Vitals Grid */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-slate-500 font-medium">Blood Pressure</span>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">128/84 mmHg</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-slate-500 font-medium">Pulse Rate</span>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">74 bpm</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-slate-500 font-medium">SpO2</span>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">99% Room Air</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-slate-500 font-medium">Body Weight</span>
                        <p className="text-sm font-bold text-slate-900 mt-0.5">72.5 kg</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <EmptyState title="No Patient Selected" description="Select a patient from the queue or click Call Next." />
                )}
              </CardContent>
            </Card>

            {/* Quick Queue List */}
            <Card>
              <CardHeader>
                <CardTitle>Queue Quick Select</CardTitle>
                <CardDescription>Click to switch active chart</CardDescription>
              </CardHeader>
              <div className="divide-y divide-slate-100">
                {queue.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedPatient(item)}
                    className={`w-full p-3.5 text-left flex items-center justify-between transition-colors ${
                      selectedPatient?.id === item.id ? "bg-blue-50/70" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 font-mono font-bold text-xs flex items-center justify-center">
                        #{item.tokenNumber}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{item.patientName}</p>
                        <p className="text-[10px] text-slate-500">Wait: ~{item.estimatedWaitMinutes} min</p>
                      </div>
                    </div>
                    <Badge variant={item.status === "in_consultation" ? "info" : item.status === "completed" ? "success" : "default"}>
                      {item.status}
                    </Badge>
                  </button>
                ))}
              </div>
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
                {/* Diagnosis field */}
                <FormField label="Clinical Diagnosis (ICD-10 Aligned)" id="diagnosis" required>
                  <input
                    id="diagnosis"
                    type="text"
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="e.g. Stage 1 Essential Hypertension (ICD-10 I10)"
                  />
                </FormField>

                {/* Clinical Notes */}
                <FormField label="Clinical Assessment &amp; Examination Notes" id="notes" required>
                  <textarea
                    id="notes"
                    rows={3}
                    value={clinicalNotes}
                    onChange={(e) => setClinicalNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Document symptoms, auscultation, clinical reasoning..."
                  />
                </FormField>

                {/* Medication Prescriptions Table */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Prescribed Medications (Rx)
                    </h4>
                  </div>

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

                  {/* Add Medication Quick Form */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-slate-700">Add Medication to Rx</span>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <input
                        type="text"
                        placeholder="Drug name (e.g. Metoprolol)"
                        value={medicationName}
                        onChange={(e) => setMedicationName(e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Dosage (e.g. 25 mg)"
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
                        placeholder="Duration (e.g. 14 days)"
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
                      Add Item
                    </Button>
                  </div>
                </div>

                {/* Finalize Buttons */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <Button variant="outline" size="md">
                    Save Draft
                  </Button>
                  <Button
                    variant="doctor"
                    size="md"
                    onClick={handleCompleteConsultation}
                    leftIcon={<Send className="w-4 h-4" />}
                  >
                    Complete Consultation &amp; Sign Rx
                  </Button>
                </div>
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
              <CardDescription>Cardiology Department &bull; Room 302</CardDescription>
            </div>
            <Button variant="doctor" size="sm" onClick={handleCallNext}>
              Call Next In Line
            </Button>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Token #</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Check-In Time</TableHead>
                <TableHead>Est. Wait</TableHead>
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
                  <TableCell>{item.estimatedWaitMinutes} min</TableCell>
                  <TableCell>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                        item.priority === "urgent"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-slate-100 text-slate-700"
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
                        setActiveTab("overview");
                      }}
                    >
                      Open Chart
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 3: APPOINTMENTS */}
      {activeTab === "appointments" && (
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Doctor Appointment Roster</CardTitle>
              <CardDescription>Scheduled visits for Dr. {doctorName}</CardDescription>
            </div>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Age / Gender</TableHead>
                <TableHead>Reason for Visit</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_APPOINTMENTS.map((apt) => (
                <TableRow key={apt.id}>
                  <TableCell className="font-semibold text-slate-900">{apt.time}</TableCell>
                  <TableCell className="font-bold text-slate-900">{apt.patientName}</TableCell>
                  <TableCell>{apt.patientAge} yrs / {apt.patientGender}</TableCell>
                  <TableCell className="max-w-xs truncate">{apt.reason}</TableCell>
                  <TableCell>
                    <Badge variant={apt.status === "in_progress" ? "info" : apt.status === "completed" ? "success" : "default"}>
                      {apt.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const queueMatch = queue.find((q) => q.patientId === apt.patientId);
                        if (queueMatch) setSelectedPatient(queueMatch);
                        setActiveTab("overview");
                      }}
                    >
                      Open Consultation
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 4: DIAGNOSTIC REPORTS */}
      {activeTab === "reports" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Diagnostic Lab &amp; Imaging Results</CardTitle>
                <CardDescription>Reviewed and pending reports</CardDescription>
              </div>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Test Name</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_DIAGNOSTIC_REPORTS.map((rep) => (
                  <TableRow key={rep.id}>
                    <TableCell className="font-bold text-slate-900">{rep.testName}</TableCell>
                    <TableCell>{rep.patientName}</TableCell>
                    <TableCell>{rep.category}</TableCell>
                    <TableCell>{rep.date}</TableCell>
                    <TableCell>
                      <Badge variant={rep.status === "reviewed" ? "success" : "warning"}>
                        {rep.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<Eye className="w-3.5 h-3.5" />}
                        onClick={() => setViewReport(rep)}
                      >
                        Inspect Values
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      )}

      {/* View Report Modal */}
      {viewReport && (
        <Modal
          isOpen={!!viewReport}
          onClose={() => setViewReport(null)}
          title={viewReport.testName}
          description={`Patient: ${viewReport.patientName} • Date: ${viewReport.date}`}
          maxWidth="lg"
        >
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-700">Clinical Summary</span>
              <p className="text-xs text-slate-600 mt-1">{viewReport.summary}</p>
            </div>

            {viewReport.values && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Parameter</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Reference Range</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {viewReport.values.map((v, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium text-slate-900">{v.parameter}</TableCell>
                      <TableCell className={v.isAbnormal ? "font-bold text-rose-600" : "font-medium"}>
                        {v.result} {v.unit} {v.isAbnormal && "(High)"}
                      </TableCell>
                      <TableCell className="text-xs text-slate-500">{v.referenceRange} {v.unit}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <Button variant="outline" size="sm" onClick={() => setViewReport(null)}>
                Close
              </Button>
              <Button variant="primary" size="sm" leftIcon={<Download className="w-3.5 h-3.5" />}>
                Export PDF
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
