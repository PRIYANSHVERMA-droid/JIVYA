"use client";

import * as React from "react";
import {
  HeartPulse,
  Calendar,
  ClipboardList,
  Pill,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Download,
  QrCode,
  Smartphone,
  ChevronRight,
  ShieldCheck,
  Building2,
  Stethoscope,
  Eye,
  Info,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { Modal } from "@/components/ui/modal";
import { EmptyState } from "@/components/ui/empty-state";
import {
  getStoredAppointments,
  getStoredPrescriptions,
} from "@/data/mock";
import { Appointment, Prescription, DiagnosticReport, MedicalRecord } from "@/types/healthcare";
import { ClinicalIntakeForm } from "@/components/patient/clinical-intake-form";
import { IntakeBriefModal } from "@/components/patient/intake-brief-modal";

export function PatientPortal({ patientName }: { patientName: string }) {
  const [activeTab, setActiveTab] = React.useState("home");
  const [intakeModalOpen, setIntakeModalOpen] = React.useState(false);
  const [checkInModalOpen, setCheckInModalOpen] = React.useState(false);
  const [selectedIntakeApt, setSelectedIntakeApt] = React.useState<Appointment | null>(null);

  // Real, persistent appointments & medical records
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = React.useState<Prescription[]>([]);
  const [diagnosticReports, setDiagnosticReports] = React.useState<DiagnosticReport[]>([]);
  const [medicalRecords, setMedicalRecords] = React.useState<MedicalRecord[]>([]);

  React.useEffect(() => {
    setAppointments(getStoredAppointments());
    setPrescriptions(getStoredPrescriptions());
  }, []);

  const handleBookingSuccess = (newApt: Appointment) => {
    setAppointments((prev) => [newApt, ...prev]);
    setIntakeModalOpen(false);
    setActiveTab("appointments");
  };

  const activeAppointment = appointments[0] || null;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-emerald-600 via-teal-700 to-cyan-800 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/30 border border-emerald-400/30 text-emerald-100 text-xs font-semibold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" /> Patient Identity Verified &bull; MRN #PAT-NEW
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Hello, {patientName}
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl">
            Welcome to your personal JIVYYA health portal. Complete your clinical health assessment, view your appointment schedule, and access electronic prescriptions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {activeAppointment && (
            <Button
              variant="outline"
              size="md"
              className="bg-white/15 hover:bg-white/25 text-white border-white/20"
              onClick={() => setCheckInModalOpen(true)}
              leftIcon={<QrCode className="w-4 h-4" />}
            >
              Digital Token #{activeAppointment.tokenNumber}
            </Button>
          )}
          <button
            type="button"
            onClick={() => setIntakeModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 font-extrabold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer border border-emerald-100"
          >
            <Plus className="w-4 h-4 text-emerald-700 stroke-[2.5]" />
            <span className="text-emerald-950 font-extrabold">Start Health Intake &amp; Book Visit</span>
          </button>
        </div>
      </div>

      {/* Active Consultation Status Alert */}
      {activeAppointment ? (
        <div className="p-4 sm:p-5 bg-sky-50 border border-sky-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              #{activeAppointment.tokenNumber}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-sky-950">Upcoming Consultation</h4>
                <Badge variant="info">{activeAppointment.status.toUpperCase()}</Badge>
              </div>
              <p className="text-xs text-sky-800 mt-0.5">
                {activeAppointment.doctorName} &bull; {activeAppointment.roomNumber} &bull; Date: {activeAppointment.date} at {activeAppointment.time}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {activeAppointment.intakeBrief && (
              <Button
                variant="outline"
                size="sm"
                className="border-sky-300 text-sky-900 bg-white"
                onClick={() => setSelectedIntakeApt(activeAppointment)}
                leftIcon={<Eye className="w-3.5 h-3.5" />}
              >
                View Intake Brief
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="border-sky-300 text-sky-900 bg-white"
              onClick={() => setCheckInModalOpen(true)}
              leftIcon={<QrCode className="w-3.5 h-3.5" />}
            >
              Token QR
            </Button>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-200 text-slate-600 flex items-center justify-center">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">No Consultation in Progress</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Before booking your appointment, please complete our 15-question pre-consultation health assessment.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIntakeModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Start Pre-Consultation Assessment
          </Button>
        </div>
      )}

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Active Prescriptions"
          value={prescriptions.length.toString()}
          subtitle={prescriptions.length === 0 ? "No active medications" : "Issued by doctor"}
          icon={<Pill className="w-5 h-5 text-emerald-600" />}
          iconBgColor="bg-emerald-50"
        />
        <StatCard
          title="Scheduled Visits"
          value={appointments.length.toString()}
          subtitle={appointments.length === 0 ? "No visits scheduled" : "Booked consultation"}
          icon={<Calendar className="w-5 h-5 text-sky-600" />}
          iconBgColor="bg-sky-50"
        />
        <StatCard
          title="Diagnostic Tests"
          value={diagnosticReports.length.toString()}
          subtitle={diagnosticReports.length === 0 ? "No lab orders" : "Reports available"}
          icon={<FileText className="w-5 h-5 text-teal-600" />}
          iconBgColor="bg-teal-50"
        />
        <StatCard
          title="JIVYYA Health ID"
          value="Active"
          subtitle="ABDM Level-2 Protected"
          icon={<ShieldCheck className="w-5 h-5 text-indigo-600" />}
          iconBgColor="bg-indigo-50"
        />
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: "home", label: "Care Summary", icon: <HeartPulse className="w-4 h-4" /> },
          { id: "appointments", label: "Appointments", count: appointments.length, icon: <Calendar className="w-4 h-4" /> },
          { id: "prescriptions", label: "Prescriptions (Rx)", count: prescriptions.length, icon: <Pill className="w-4 h-4" /> },
          { id: "reports", label: "Lab & Imaging Reports", count: diagnosticReports.length, icon: <FileText className="w-4 h-4" /> },
          { id: "records", label: "Medical History", icon: <ClipboardList className="w-4 h-4" /> },
        ]}
      />

      {/* TAB 1: CARE SUMMARY */}
      {activeTab === "home" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Current Medication Regimen */}
            <Card>
              <CardHeader className="flex items-center justify-between">
                <div>
                  <CardTitle>Current Daily Medications</CardTitle>
                  <CardDescription>Prescribed medications and ongoing regimens</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                {prescriptions.length === 0 ? (
                  <EmptyState
                    icon={Pill}
                    title="No Prescriptions on File"
                    description="When your clinician completes your consultation, digital prescriptions with dosages and durations will be listed here."
                  />
                ) : (
                  <div className="divide-y divide-slate-100">
                    {prescriptions[0]?.medications.map((med, idx) => (
                      <div key={idx} className="py-3 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-slate-900">{med.name}</p>
                          <p className="text-[11px] text-slate-500">{med.dosage} &bull; {med.frequency}</p>
                        </div>
                        <span className="text-xs text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          {med.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Consultation Notes */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Clinical Consultations</CardTitle>
                <CardDescription>Physician findings and longitudinal records</CardDescription>
              </CardHeader>
              <CardContent>
                {appointments.length === 0 ? (
                  <EmptyState
                    icon={Stethoscope}
                    title="No Consultation History"
                    description="You have no prior medical records in the system. Start a health intake to schedule your first visit."
                    actionLabel="Start Pre-Consultation Assessment"
                    onAction={() => setIntakeModalOpen(true)}
                  />
                ) : (
                  <div className="space-y-3 text-xs">
                    {appointments.map((apt) => (
                      <div key={apt.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="flex items-center justify-between">
                          <strong className="text-slate-900">{apt.reason}</strong>
                          <span className="text-slate-500">{apt.date} at {apt.time}</span>
                        </div>
                        <p className="text-slate-600 mt-1">
                          Consultant: {apt.doctorName} &bull; {apt.department} ({apt.roomNumber})
                        </p>
                        {apt.intakeBrief && (
                          <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between">
                            <span className="text-brand-700 font-semibold text-[11px]">
                              Clinical Assessment Brief Attached &bull; Priority: {apt.intakeBrief.triageCategory.toUpperCase()}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSelectedIntakeApt(apt)}
                              className="text-brand-600 font-bold hover:underline flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" /> View Brief
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Action Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pre-Consultation Intake</CardTitle>
                <CardDescription>Clinical preparation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs text-slate-600">
                <p>
                  Before seeing any doctor or hospital department, JIVYYA collects 15 structured clinical indicators so your physician reviews your case beforehand.
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-500">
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
          </div>
        </div>
      )}

      {/* TAB 2: APPOINTMENTS */}
      {activeTab === "appointments" && (
        <Card>
          <CardHeader className="flex items-center justify-between">
            <div>
              <CardTitle>My Appointments Roster</CardTitle>
              <CardDescription>Scheduled consultations and attached clinical briefs</CardDescription>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIntakeModalOpen(true)}
              leftIcon={<Plus className="w-3.5 h-3.5" />}
            >
              Start Intake &amp; Book Visit
            </Button>
          </CardHeader>
          <CardContent>
            {appointments.length === 0 ? (
              <EmptyState
                icon={Calendar}
                title="No Appointments Scheduled"
                description="You haven't scheduled any doctor consultations yet. Answer our 15 health questions to match with a specialist."
                actionLabel="Start Pre-Consultation Assessment"
                onAction={() => setIntakeModalOpen(true)}
              />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date &amp; Time</TableHead>
                    <TableHead>Doctor &amp; Specialty</TableHead>
                    <TableHead>Room &amp; Token</TableHead>
                    <TableHead>Chief Concern</TableHead>
                    <TableHead>Clinical Intake Brief</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((apt) => (
                    <TableRow key={apt.id}>
                      <TableCell className="font-bold text-slate-900">
                        {apt.date} at {apt.time}
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold block text-slate-900">{apt.doctorName}</span>
                        <span className="text-[11px] text-slate-500">{apt.department}</span>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono font-bold text-brand-600 block">Token #{apt.tokenNumber}</span>
                        <span className="text-[11px] text-slate-500">{apt.roomNumber}</span>
                      </TableCell>
                      <TableCell className="max-w-xs truncate text-xs text-slate-700">
                        {apt.reason}
                      </TableCell>
                      <TableCell>
                        {apt.intakeBrief ? (
                          <button
                            type="button"
                            onClick={() => setSelectedIntakeApt(apt)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-800 text-xs font-bold border border-brand-200 transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Brief</span>
                          </button>
                        ) : (
                          <span className="text-slate-400 text-xs italic">No brief</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant={apt.status === "in_progress" ? "info" : "default"}>
                          {apt.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      {/* TAB 3: PRESCRIPTIONS */}
      {activeTab === "prescriptions" && (
        <Card>
          <CardHeader>
            <CardTitle>Digital Prescriptions (Rx)</CardTitle>
            <CardDescription>Verified medication orders issued by treating clinicians</CardDescription>
          </CardHeader>
          <CardContent>
            {prescriptions.length === 0 ? (
              <EmptyState
                icon={Pill}
                title="No Prescriptions Issued"
                description="Your electronic prescriptions will appear here once your physician completes your consultation and issues your prescription."
              />
            ) : (
              <div className="space-y-6">
                {prescriptions.map((rx) => (
                  <div key={rx.id} className="p-4 border rounded-2xl bg-white space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">Prescription #{rx.id}</h4>
                        <p className="text-xs text-slate-500">Doctor: {rx.doctorName} &bull; {rx.date}</p>
                      </div>
                      <Badge variant="success">ACTIVE</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* TAB 4: DIAGNOSTIC LAB REPORTS */}
      {activeTab === "reports" && (
        <Card>
          <CardHeader>
            <CardTitle>Diagnostic Lab &amp; Imaging Reports</CardTitle>
            <CardDescription>Pathology, biochemistry, and radiology reports</CardDescription>
          </CardHeader>
          <CardContent>
            {diagnosticReports.length === 0 ? (
              <EmptyState
                icon={FileText}
                title="No Lab Reports Available"
                description="Any diagnostic pathology, radiology, or blood tests ordered during your clinical consult will be automatically delivered here."
              />
            ) : (
              <div>Reports list</div>
            )}
          </CardContent>
        </Card>
      )}

      {/* TAB 5: MEDICAL HISTORY */}
      {activeTab === "records" && (
        <Card>
          <CardHeader>
            <CardTitle>Longitudinal Medical History</CardTitle>
            <CardDescription>Permanent health records and clinical discharge summaries</CardDescription>
          </CardHeader>
          <CardContent>
            {medicalRecords.length === 0 ? (
              <EmptyState
                icon={ClipboardList}
                title="No Historical Medical Records"
                description="As you consult with hospitals and clinics on the JIVYYA network, clinical notes and diagnoses will build your unified longitudinal record."
              />
            ) : (
              <div>Records list</div>
            )}
          </CardContent>
        </Card>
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
    </div>
  );
}