"use client";

import * as React from "react";
import { Stethoscope, Clock, AlertCircle, User, FileText, Pill, AlertTriangle } from "lucide-react";

/**
 * Doctor Dashboard - Professional Clinical Software
 * 
 * Designed for actual clinical workflows:
 * - Patient queue management
 * - Pre-consultation context
 * - Medical history at a glance
 * - Quick clinical actions
 * - Real-time updates
 */

interface QueuePatient {
  id: string;
  name: string;
  token: number;
  status: "waiting" | "in_progress" | "completed";
  waitTime: number;
  chief_complaint: string;
  allergies?: string[];
  active_medications?: string[];
  critical_flags?: string[];
}

interface DoctorDashboardProps {
  doctorId: string;
  departmentId?: string;
}

export function DoctorDashboard({ doctorId, departmentId }: DoctorDashboardProps) {
  const [queue, setQueue] = React.useState<QueuePatient[]>([]);
  const [selectedPatient, setSelectedPatient] = React.useState<QueuePatient | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Load queue data
    setIsLoading(true);
    // TODO: Fetch from API
    setTimeout(() => {
      setQueue([
        {
          id: "1",
          name: "Raj Kumar",
          token: 12,
          status: "in_progress",
          waitTime: 0,
          chief_complaint: "Chest discomfort",
          allergies: ["Penicillin"],
          active_medications: ["Aspirin 75mg", "Lisinopril 10mg"],
          critical_flags: ["Hypertension - Uncontrolled"],
        },
        {
          id: "2",
          name: "Priya Sharma",
          token: 13,
          status: "waiting",
          waitTime: 5,
          chief_complaint: "Fever, cough",
          allergies: [],
          active_medications: [],
          critical_flags: [],
        },
        {
          id: "3",
          name: "Amit Patel",
          token: 14,
          status: "waiting",
          waitTime: 12,
          chief_complaint: "Regular checkup",
          allergies: ["NSAIDs"],
          active_medications: ["Metformin 500mg"],
          critical_flags: [],
        },
      ]);
      setIsLoading(false);
    }, 500);
  }, [doctorId, departmentId]);

  const currentPatient = queue.find((p) => p.status === "in_progress");
  const waitingPatients = queue.filter((p) => p.status === "waiting");

  return (
    <div className="min-h-screen bg-bg-primary dark:bg-bg-primary text-text-primary">
      {/* Header */}
      <div className="border-b border-border-primary bg-bg-secondary dark:bg-bg-secondary px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Stethoscope className="w-6 h-6 text-brand-700" />
            <h1 className="text-3xl font-bold tracking-tight">Doctor Console</h1>
          </div>
          <p className="text-text-secondary text-sm">
            Real-time OPD queue and patient consultation interface
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Queue Management */}
          <div className="lg:col-span-1 space-y-6">
            {/* Current Patient - Highlighted */}
            {currentPatient && (
              <div className="p-6 bg-brand-50 dark:bg-brand-900/20 border-2 border-brand-700 rounded-lg">
                <div className="text-xs font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300 mb-3">
                  Currently with you
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-2xl font-bold text-brand-700 dark:text-brand-300">
                      Token #{currentPatient.token}
                    </div>
                    <div className="text-xl font-semibold text-text-primary mt-2">
                      {currentPatient.name}
                    </div>
                  </div>
                  <div className="p-3 bg-bg-primary dark:bg-bg-secondary rounded border border-brand-200 dark:border-brand-800">
                    <div className="text-xs font-semibold text-text-secondary mb-1">CHIEF COMPLAINT</div>
                    <div className="text-sm font-medium text-text-primary">
                      {currentPatient.chief_complaint}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Queue List */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-text-secondary" />
                <h3 className="font-semibold text-text-primary">
                  Waiting Queue ({waitingPatients.length})
                </h3>
              </div>
              <div className="space-y-2">
                {waitingPatients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={`w-full text-left p-4 rounded-lg border-l-4 transition-all ${
                      selectedPatient?.id === patient.id
                        ? "bg-clinical-50 dark:bg-clinical-900/20 border-l-clinical-600 shadow-card"
                        : "bg-bg-secondary dark:bg-bg-secondary border-l-border-primary hover:shadow-card"
                    }`}
                  >
                    <div className="font-mono text-sm font-semibold text-brand-700 dark:text-brand-300 mb-1">
                      Token #{patient.token}
                    </div>
                    <div className="font-medium text-text-primary text-sm mb-2">
                      {patient.name}
                    </div>
                    <div className="text-xs text-text-secondary flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      Wait: {patient.waitTime} min
                    </div>
                  </button>
                ))}
                {waitingPatients.length === 0 && (
                  <div className="text-center py-8 text-text-muted">
                    <p className="text-sm">No patients waiting</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Patient Details & Actions */}
          <div className="lg:col-span-2">
            {selectedPatient || currentPatient ? (
              <div className="space-y-6">
                {/* Patient Header */}
                <div className="p-6 bg-bg-secondary dark:bg-bg-secondary border border-border-primary rounded-lg">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-text-secondary mb-2">
                        Patient Details
                      </div>
                      <h2 className="text-2xl font-bold text-text-primary">
                        {(selectedPatient || currentPatient)?.name}
                      </h2>
                    </div>
                    <div className="font-mono font-bold text-2xl text-brand-700 dark:text-brand-300">
                      #{(selectedPatient || currentPatient)?.token}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border-primary">
                    <div className="text-sm text-text-primary">
                      <span className="font-semibold">Chief Complaint:</span>{" "}
                      {(selectedPatient || currentPatient)?.chief_complaint}
                    </div>
                  </div>
                </div>

                {/* Critical Information */}
                {((selectedPatient || currentPatient)?.critical_flags?.length || 0) > 0 && (
                  <div className="p-4 bg-danger-light dark:bg-danger/10 border-l-4 border-danger rounded-lg">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-danger mb-2">Clinical Alerts</h4>
                        <ul className="space-y-1">
                          {(selectedPatient || currentPatient)?.critical_flags?.map((flag, i) => (
                            <li key={i} className="text-sm text-text-primary">
                              • {flag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* Allergies */}
                {((selectedPatient || currentPatient)?.allergies?.length || 0) > 0 && (
                  <div className="p-4 bg-warning-light dark:bg-warning/10 border border-warning-light dark:border-warning/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-text-primary mb-1">Known Allergies</h4>
                        <div className="flex flex-wrap gap-2">
                          {(selectedPatient || currentPatient)?.allergies?.map((allergy, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 bg-bg-primary dark:bg-bg-secondary rounded text-xs font-medium text-text-primary border border-warning"
                            >
                              {allergy}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Active Medications */}
                {((selectedPatient || currentPatient)?.active_medications?.length || 0) > 0 && (
                  <div className="p-4 bg-bg-secondary dark:bg-bg-secondary border border-border-primary rounded-lg">
                    <div className="flex items-start gap-3">
                      <Pill className="w-5 h-5 text-brand-700 dark:text-brand-300 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-text-primary mb-2">Active Medications</h4>
                        <div className="space-y-1">
                          {(selectedPatient || currentPatient)?.active_medications?.map((med, i) => (
                            <div key={i} className="text-sm text-text-secondary">
                              • {med}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 bg-brand-700 hover:bg-brand-800 text-white font-semibold rounded-lg transition-colors">
                    <FileText className="w-4 h-4 mb-2" />
                    View History
                  </button>
                  <button className="p-3 bg-clinical-600 hover:bg-clinical-700 text-white font-semibold rounded-lg transition-colors">
                    <Pill className="w-4 h-4 mb-2" />
                    E-Prescription
                  </button>
                  <button className="p-3 border border-border-primary hover:bg-bg-secondary rounded-lg transition-colors">
                    <User className="w-4 h-4 mb-2" />
                    Notes
                  </button>
                  <button className="p-3 border border-border-primary hover:bg-bg-secondary rounded-lg transition-colors">
                    <FileText className="w-4 h-4 mb-2" />
                    Records
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-96 flex items-center justify-center text-center">
                <div>
                  <Stethoscope className="w-12 h-12 text-text-muted mx-auto mb-3 opacity-50" />
                  <p className="text-text-secondary">Select a patient from the queue</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
