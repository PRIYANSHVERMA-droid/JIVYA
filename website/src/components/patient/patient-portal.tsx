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
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { Modal } from "@/components/ui/modal";
import { FormField } from "@/components/ui/form-field";
import {
  MOCK_APPOINTMENTS,
  MOCK_PRESCRIPTIONS,
  MOCK_MEDICAL_RECORDS,
  MOCK_DIAGNOSTIC_REPORTS,
} from "@/data/mock";
import { Appointment, Prescription, DiagnosticReport } from "@/types/healthcare";

export function PatientPortal({ patientName }: { patientName: string }) {
  const [activeTab, setActiveTab] = React.useState("home");
  const [bookModalOpen, setBookModalOpen] = React.useState(false);
  const [checkInModalOpen, setCheckInModalOpen] = React.useState(false);
  const [selectedReport, setSelectedReport] = React.useState<DiagnosticReport | null>(null);

  // New Booking State
  const [bookDoctor, setBookDoctor] = React.useState("Cardiology Consultant (OPD 302)");
  const [bookDate, setBookDate] = React.useState("2026-08-28");
  const [bookTime, setBookTime] = React.useState("10:00 AM");
  const [bookReason, setBookReason] = React.useState("");
  const [bookSuccess, setBookSuccess] = React.useState(false);

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    setBookSuccess(true);
    setTimeout(() => {
      setBookSuccess(false);
      setBookModalOpen(false);
      setBookReason("");
    }, 2000);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-emerald-600 via-teal-700 to-cyan-800 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/30 border border-emerald-400/30 text-emerald-100 text-xs font-semibold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" /> Patient Identity Verified &bull; MRN #PAT-001
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Hello, {patientName}
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl">
            Welcome to your unified JIVYYA personal health portal. Check your live queue status, prescriptions, and lab results.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button
            variant="outline"
            size="md"
            className="bg-white/15 hover:bg-white/25 text-white border-white/20"
            onClick={() => setCheckInModalOpen(true)}
            leftIcon={<QrCode className="w-4 h-4" />}
          >
            Digital Token #14
          </Button>
          <Button
            variant="primary"
            size="md"
            className="bg-white text-emerald-800 hover:bg-emerald-50 shadow-sm"
            onClick={() => setBookModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Book Visit
          </Button>
        </div>
      </div>

      {/* Live Queue & Quick Status Alert */}
      <div className="p-4 sm:p-5 bg-sky-50 border border-sky-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
            #14
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-sky-950">Active Consultation Today</h4>
              <Badge variant="info">In Consultation</Badge>
            </div>
            <p className="text-xs text-sky-800 mt-0.5">
              Cardiology Specialist &bull; OPD Room 302 &bull; Cardiology Wing
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="border-sky-300 text-sky-900 bg-white"
          onClick={() => setCheckInModalOpen(true)}
        >
          View Token QR
        </Button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Active Prescriptions"
          value="2 Medications"
          subtitle="Telmisartan &bull; Atorvastatin"
          icon={<Pill className="w-5 h-5 text-emerald-600" />}
          iconBgColor="bg-emerald-50"
        />
        <StatCard
          title="Upcoming Visits"
          value="1 Scheduled"
          subtitle="Today at 10:30 AM"
          icon={<Calendar className="w-5 h-5 text-sky-600" />}
          iconBgColor="bg-sky-50"
        />
        <StatCard
          title="Diagnostic Tests"
          value="2 Reports"
          subtitle="ECG &amp; Lipid Profile ready"
          icon={<FileText className="w-5 h-5 text-teal-600" />}
          iconBgColor="bg-teal-50"
        />
        <StatCard
          title="Flutter Mobile App"
          value="Connected"
          subtitle="Instant push notifications"
          icon={<Smartphone className="w-5 h-5 text-indigo-600" />}
          iconBgColor="bg-indigo-50"
        />
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: "home", label: "Care Summary", icon: <HeartPulse className="w-4 h-4" /> },
          { id: "appointments", label: "Appointments", count: MOCK_APPOINTMENTS.length, icon: <Calendar className="w-4 h-4" /> },
          { id: "prescriptions", label: "Prescriptions (Rx)", count: MOCK_PRESCRIPTIONS.length, icon: <Pill className="w-4 h-4" /> },
          { id: "reports", label: "Lab & Imaging Reports", count: MOCK_DIAGNOSTIC_REPORTS.length, icon: <FileText className="w-4 h-4" /> },
          { id: "records", label: "Medical History", icon: <ClipboardList className="w-4 h-4" /> },
        ]}
      />

      {/* TAB 1: CARE SUMMARY */}
      {activeTab === "home" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Rx Widget */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex items-center justify-between">
                <div>
                  <CardTitle>Current Daily Medications</CardTitle>
                  <CardDescription>Prescribed by Cardiology Specialist</CardDescription>
                </div>
                <Badge variant="success">Active Regimen</Badge>
              </CardHeader>
              <div className="divide-y divide-slate-100">
                {MOCK_PRESCRIPTIONS[0]?.medications.map((med, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                        <Pill className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{med.name}</p>
                        <p className="text-[11px] text-slate-500">{med.dosage} &bull; {med.frequency}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {med.duration}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Clinical Visit Summary */}
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Latest Clinical Consultation</CardTitle>
                  <CardDescription>Date: 2026-08-10 &bull; Cardiology OPD</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-700">Diagnosis:</span>
                  <p className="text-slate-900 font-semibold mt-0.5">{MOCK_MEDICAL_RECORDS[0]?.diagnosis}</p>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-700">Treatment &amp; Lifestyle Plan:</span>
                  <p className="text-slate-600 mt-0.5">{MOCK_MEDICAL_RECORDS[0]?.treatmentPlan}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Doctor Profile Card */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Assigned Care Team</CardTitle>
                <CardDescription>Primary Specialist</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-base">
                    CS
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Cardiology Specialist</h4>
                    <p className="text-slate-500">Interventional Cardiology</p>
                    <p className="text-[10px] text-blue-600 font-semibold mt-0.5">Cardiology Wing &bull; OPD 302</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-slate-500">Next Slot:</span>
                  <span className="font-bold text-slate-900">Today 10:30 AM</span>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setBookModalOpen(true)}
                >
                  Book Follow-up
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
              <CardDescription>Scheduled and completed clinical consultations</CardDescription>
            </div>
            <Button variant="primary" size="sm" onClick={() => setBookModalOpen(true)} leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Schedule Appointment
            </Button>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date &amp; Time</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Department / Room</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Token</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_APPOINTMENTS.map((apt) => (
                <TableRow key={apt.id}>
                  <TableCell className="font-bold text-slate-900">{apt.date} at {apt.time}</TableCell>
                  <TableCell>{apt.doctorName}</TableCell>
                  <TableCell>{apt.department} &bull; {apt.roomNumber}</TableCell>
                  <TableCell className="max-w-xs truncate">{apt.reason}</TableCell>
                  <TableCell className="font-mono font-bold">#{apt.tokenNumber}</TableCell>
                  <TableCell>
                    <Badge variant={apt.status === "in_progress" ? "info" : apt.status === "completed" ? "success" : "default"}>
                      {apt.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 3: PRESCRIPTIONS */}
      {activeTab === "prescriptions" && (
        <div className="space-y-6">
          {MOCK_PRESCRIPTIONS.map((rx) => (
            <Card key={rx.id}>
              <CardHeader className="flex items-center justify-between">
                <div>
                  <CardTitle>Prescription #{rx.id.toUpperCase()}</CardTitle>
                  <CardDescription>Issued by {rx.doctorName} on {rx.date}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={rx.status === "active" ? "success" : "default"}>
                    {rx.status.toUpperCase()}
                  </Badge>
                  <Button variant="outline" size="sm" leftIcon={<Download className="w-3.5 h-3.5" />}>
                    Download PDF
                  </Button>
                </div>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medication Name</TableHead>
                    <TableHead>Dosage</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Instructions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rx.medications.map((m, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-bold text-slate-900">{m.name}</TableCell>
                      <TableCell>{m.dosage}</TableCell>
                      <TableCell>{m.frequency}</TableCell>
                      <TableCell>{m.duration}</TableCell>
                      <TableCell className="text-xs text-slate-500">{m.instructions || "As advised"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {rx.notes && (
                <div className="p-4 bg-slate-50 text-xs text-slate-600 border-t border-slate-100">
                  <strong className="text-slate-800">Doctor Note:</strong> {rx.notes}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* TAB 4: LAB REPORTS */}
      {activeTab === "reports" && (
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Diagnostic Lab &amp; Imaging Results</CardTitle>
              <CardDescription>Official medical test results and physician interpretations</CardDescription>
            </div>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Test Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Ordered By</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_DIAGNOSTIC_REPORTS.map((rep) => (
                <TableRow key={rep.id}>
                  <TableCell className="font-bold text-slate-900">{rep.testName}</TableCell>
                  <TableCell>{rep.category}</TableCell>
                  <TableCell>{rep.orderedBy}</TableCell>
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
                      onClick={() => setSelectedReport(rep)}
                    >
                      View Report
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* TAB 5: MEDICAL RECORDS */}
      {activeTab === "records" && (
        <div className="space-y-6">
          {MOCK_MEDICAL_RECORDS.map((rec) => (
            <Card key={rec.id}>
              <CardHeader>
                <div>
                  <CardTitle>{rec.diagnosis}</CardTitle>
                  <CardDescription>Clinical Visit on {rec.date} &bull; {rec.doctorName} ({rec.department})</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-700">Doctor Assessment:</span>
                  <p className="text-slate-700 mt-1 leading-relaxed">{rec.clinicalNotes}</p>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-700">Treatment Plan:</span>
                  <p className="text-slate-700 mt-1 leading-relaxed">{rec.treatmentPlan}</p>
                </div>

                {rec.attachments && (
                  <div className="space-y-2">
                    <span className="font-bold text-slate-700">Attached Documents:</span>
                    <div className="flex flex-wrap gap-2">
                      {rec.attachments.map((att) => (
                        <div
                          key={att.id}
                          className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs flex items-center gap-2 text-slate-700"
                        >
                          <FileText className="w-3.5 h-3.5 text-brand-600" />
                          <span>{att.name} ({att.size})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Book Appointment Modal */}
      <Modal
        isOpen={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        title="Schedule Clinic Appointment"
        description="Select physician, preferred date, and clinical reason for consultation."
        maxWidth="md"
      >
        {bookSuccess ? (
          <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-center font-medium">
            Appointment requested successfully! Token details dispatched to your email.
          </div>
        ) : (
          <form onSubmit={handleBookAppointment} className="space-y-4">
            <FormField label="Consultant Physician" id="book-doc" required>
              <select
                id="book-doc"
                value={bookDoctor}
                onChange={(e) => setBookDoctor(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="Cardiology Consultant (OPD 302)">Cardiology Consultant (OPD 302)</option>
                <option value="Internal Medicine Specialist (OPD 104)">Internal Medicine Specialist (OPD 104)</option>
                <option value="Pulmonology Consultant (OPD 208)">Pulmonology Consultant (OPD 208)</option>
              </select>
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Preferred Date" id="book-date" required>
                <input
                  id="book-date"
                  type="date"
                  required
                  value={bookDate}
                  onChange={(e) => setBookDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </FormField>

              <FormField label="Preferred Slot" id="book-time" required>
                <select
                  id="book-time"
                  value={bookTime}
                  onChange={(e) => setBookTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  <option value="09:30 AM">09:30 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:30 PM">03:30 PM</option>
                </select>
              </FormField>
            </div>

            <FormField label="Reason for Visit" id="book-reason" required>
              <textarea
                id="book-reason"
                required
                rows={3}
                value={bookReason}
                onChange={(e) => setBookReason(e.target.value)}
                placeholder="Briefly describe your symptoms or purpose of checkup..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </FormField>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <Button variant="outline" size="sm" type="button" onClick={() => setBookModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit">
                Confirm Booking
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Digital Token Modal */}
      <Modal
        isOpen={checkInModalOpen}
        onClose={() => setCheckInModalOpen(false)}
        title="Digital Check-In Token"
        description="Show this QR code at reception or OPD Room 302 entrance scanner."
        maxWidth="sm"
      >
        <div className="text-center space-y-4">
          <div className="p-6 bg-slate-900 text-white rounded-2xl flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">LIVE QUEUE TOKEN</span>
            <span className="text-5xl font-extrabold tracking-tight mt-2 font-mono">#14</span>
            <span className="text-xs text-slate-300 mt-2">OPD Room 302 &bull; Cardiology</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 text-left space-y-1.5">
            <p><strong>Patient:</strong> {patientName}</p>
            <p><strong>Consultant:</strong> Cardiology Specialist (OPD 302)</p>
            <p><strong>Status:</strong> In Consultation</p>
          </div>

          <Button variant="outline" size="sm" className="w-full" onClick={() => setCheckInModalOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>

      {/* View Lab Report Modal */}
      {selectedReport && (
        <Modal
          isOpen={!!selectedReport}
          onClose={() => setSelectedReport(null)}
          title={selectedReport.testName}
          description={`Ordered by ${selectedReport.orderedBy} • Date: ${selectedReport.date}`}
          maxWidth="lg"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-800">Summary:</span>
              <p className="text-slate-600 mt-1">{selectedReport.summary}</p>
            </div>

            {selectedReport.values && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Parameter</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Reference Range</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selectedReport.values.map((v, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-bold text-slate-900">{v.parameter}</TableCell>
                      <TableCell className={v.isAbnormal ? "font-bold text-rose-600" : "font-medium"}>
                        {v.result} {v.unit}
                      </TableCell>
                      <TableCell className="text-slate-500">{v.referenceRange} {v.unit}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <Button variant="outline" size="sm" onClick={() => setSelectedReport(null)}>
                Close
              </Button>
              <Button variant="primary" size="sm" leftIcon={<Download className="w-3.5 h-3.5" />}>
                Download PDF
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
