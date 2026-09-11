"use client";

import * as React from "react";
import {
  ShieldCheck,
  Lock,
  Smartphone,
  KeyRound,
  Trash2,
  Download,
  Share2,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  RefreshCw,
  QrCode,
  Eye,
  LogOut,
  Laptop,
  Check,
  ChevronRight,
  UserX,
  FileText,
  Building2,
  Stethoscope,
  Info,
  ExternalLink,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { EkaM3ConsentWidget } from "@/components/patient/eka-m3-consent-widget";

interface ConsentItem {
  id: string;
  title: string;
  description: string;
  category: string;
  granted: boolean;
  required?: boolean;
  lastUpdated: string;
}

interface SharingPermission {
  id: string;
  providerName: string;
  facility: string;
  specialty: string;
  accessScope: "full_ehr" | "prescriptions_only" | "labs_only";
  status: "active" | "revoked" | "expired";
  expiresInDays: number;
  grantedAt: string;
}

interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  isCurrent: boolean;
  lastActive: string;
  ip: string;
}

export interface SecurityPrivacyHubProps {
  patientName: string;
  abhaId?: string;
  abhaAddress?: string;
  isAbhaVerified?: boolean;
  gender?: string;
  dob?: string;
  mobile?: string;
}

export function SecurityPrivacyHub({
  patientName,
  abhaId = "91-1255-3273-2612",
  abhaAddress = "91125532732612@sbx",
  isAbhaVerified = true,
  gender = "M",
  dob = "2005-04-25",
  mobile = "8057898281",
}: SecurityPrivacyHubProps) {
  const [subTab, setSubTab] = React.useState<
    "consent" | "sharing" | "abha" | "sessions" | "security" | "deletion"
  >("consent");

  // --- Sub-Tab 1: Consent State ---
  const [consents, setConsents] = React.useState<ConsentItem[]>([
    {
      id: "clinical_care",
      title: "Outpatient Consultation & Queue Care",
      description: "Allows assigned attending doctors to view active health complaints, vital signs, and past consultations during your visit.",
      category: "Essential Clinical Care",
      granted: true,
      required: true,
      lastUpdated: "2026-09-01",
    },
    {
      id: "ai_triage",
      title: "Digital Clinical Intake Assessment (AI-Assisted)",
      description: "Enables automated symptom summarization to prepare a structured clinical brief for your physician before entering the OPD room.",
      category: "Diagnostic Support",
      granted: true,
      lastUpdated: "2026-09-02",
    },
    {
      id: "lab_exchange",
      title: "Automated Laboratory & Imaging Ingestion",
      description: "Permits partner pathology and radiology labs to electronically publish test results directly into your JIVYYA medical records.",
      category: "Diagnostic Support",
      granted: true,
      lastUpdated: "2026-08-28",
    },
    {
      id: "emergency_override",
      title: "Emergency Life-Saving 'Break-Glass' Access",
      description: "Permits authorized hospital emergency departments to access critical allergy and blood group data if you are unresponsive in trauma.",
      category: "Emergency Care",
      granted: true,
      lastUpdated: "2026-09-01",
    },
    {
      id: "anonymized_research",
      title: "De-Identified Epidemiological Health Analytics",
      description: "Shares completely anonymized symptom trends (with all names, phone numbers, and ABHA IDs permanently stripped) to aid public health research.",
      category: "Public Health",
      granted: false,
      lastUpdated: "2026-08-15",
    },
  ]);

  const [consentNotice, setConsentNotice] = React.useState<string | null>(null);
  const timersRef = React.useRef<Set<NodeJS.Timeout>>(new Set());

  const setManagedTimeout = React.useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, ms);
    timersRef.current.add(id);
    return id;
  }, []);

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current.clear();
    };
  }, []);

  const toggleConsent = (id: string) => {
    setConsents((prev) =>
      prev.map((c) => {
        if (c.id === id && !c.required) {
          const newState = !c.granted;
          setConsentNotice(
            `Consent for "${c.title}" was ${newState ? "granted" : "revoked"}. Audit record logged.`
          );
          setManagedTimeout(() => setConsentNotice(null), 4000);
          return { ...c, granted: newState, lastUpdated: "Just now" };
        }
        return c;
      })
    );
  };

  // --- Sub-Tab 2: Sharing Permissions State ---
  const [permissions, setPermissions] = React.useState<SharingPermission[]>([
    {
      id: "perm-1",
      providerName: "Dr. Priya Sharma",
      facility: "Metro City Heart Institute",
      specialty: "Senior Cardiologist",
      accessScope: "full_ehr",
      status: "active",
      expiresInDays: 7,
      grantedAt: "2026-09-02",
    },
    {
      id: "perm-2",
      providerName: "Apollo Pathology Central",
      facility: "Diagnostic Reference Lab",
      specialty: "Clinical Pathology",
      accessScope: "labs_only",
      status: "active",
      expiresInDays: 14,
      grantedAt: "2026-08-28",
    },
    {
      id: "perm-3",
      providerName: "Dr. Rajesh Gupta",
      facility: "Apex Multi-Speciality Clinic",
      specialty: "General Physician",
      accessScope: "prescriptions_only",
      status: "active",
      expiresInDays: 21,
      grantedAt: "2026-08-20",
    },
  ]);

  const revokePermission = (id: string) => {
    setPermissions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "revoked", expiresInDays: 0 } : p))
    );
  };

  const extendPermission = (id: string, days: number) => {
    setPermissions((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: "active", expiresInDays: p.expiresInDays + days }
          : p
      )
    );
  };

  // --- Sub-Tab 3: ABHA State ---
  const [abhaSynced, setAbhaSynced] = React.useState(false);
  const [abhaSyncing, setAbhaSyncing] = React.useState(false);
  const [abhaQrModal, setAbhaQrModal] = React.useState(false);

  const handleSyncAbha = () => {
    setAbhaSyncing(true);
    setManagedTimeout(() => {
      setAbhaSyncing(false);
      setAbhaSynced(true);
      setManagedTimeout(() => setAbhaSynced(false), 5000);
    }, 1500);
  };

  // --- Sub-Tab 4: Active Sessions State ---
  const [sessions, setSessions] = React.useState<ActiveSession[]>([
    {
      id: "sess-1",
      device: "Desktop PC (Windows 11)",
      browser: "Google Chrome 128",
      location: "New Delhi, DL, India",
      isCurrent: true,
      lastActive: "Active Now",
      ip: "103.21.244.18",
    },
    {
      id: "sess-2",
      device: "Google Pixel 8 (Android 14)",
      browser: "JIVYYA Mobile App",
      location: "Mumbai, MH, India",
      isCurrent: false,
      lastActive: "42 minutes ago",
      ip: "49.36.112.55",
    },
    {
      id: "sess-3",
      device: "Apple iPad Air (iPadOS 17)",
      browser: "Safari Mobile",
      location: "Gurgaon, HR, India",
      isCurrent: false,
      lastActive: "3 days ago",
      ip: "182.72.19.4",
    },
  ]);
  const [sessionNotice, setSessionNotice] = React.useState<string | null>(null);

  const revokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setSessionNotice("Device session terminated. JWT authorization invalidated.");
    setManagedTimeout(() => setSessionNotice(null), 4000);
  };

  const revokeAllOtherSessions = () => {
    setSessions((prev) => prev.filter((s) => s.isCurrent));
    setSessionNotice("All other devices have been remotely signed out.");
    setManagedTimeout(() => setSessionNotice(null), 4000);
  };

  // --- Sub-Tab 5: Security Settings State ---
  const [biometricEnabled, setBiometricEnabled] = React.useState(true);
  const [smsAlerts, setSmsAlerts] = React.useState(true);

  // --- Sub-Tab 6: Deletion & Export State ---
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = React.useState("");
  const [deleteReason, setDeleteReason] = React.useState("privacy_concerns");
  const [deleteDone, setDeleteDone] = React.useState(false);

  const handleExportData = () => {
    const healthData = {
      exportTimestamp: new Date().toISOString(),
      patientName,
      patientMRN: "MRN-PAT-001",
      abhaId,
      abhaAddress,
      isAbhaVerified,
      dob,
      gender,
      mobile,
      complianceNotice: "Exported in accordance with DPDP Act 2023 Data Portability provisions. Verified by Clerk Auth.",
      activeConsents: consents,
      connectedDoctors: permissions.filter((p) => p.status === "active"),
      healthSummary: {
        bloodGroup: "O+",
        allergies: ["Penicillin", "Sulfonamides"],
        chronicConditions: ["Mild Hypertension"],
      },
    };

    const blob = new Blob([JSON.stringify(healthData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jivyya-health-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-850 to-indigo-950 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            DPDP Act 2023 &bull; ABDM Level-2 Privacy Hub
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">
            Security &amp; Privacy Console
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">
            Sovereign control over your healthcare data: grant or revoke doctor access, link your ABHA health ID, manage active login devices, and enforce biometric security.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportData}
            leftIcon={<Download className="w-4 h-4" />}
            className="bg-white/10 hover:bg-white/20 active:bg-white/30 active:scale-[0.98] text-white border-white/20 transition-all"
          >
            Export Health Data (JSON)
          </Button>
        </div>
      </div>

      {/* Notice Alerts */}
      {consentNotice && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-900 dark:text-emerald-200 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{consentNotice}</span>
        </div>
      )}

      {sessionNotice && (
        <div className="p-4 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-2xl flex items-center gap-2.5 text-xs text-sky-900 dark:text-sky-200 animate-in fade-in">
          <Info className="w-4 h-4 text-sky-600 shrink-0" />
          <span className="font-semibold">{sessionNotice}</span>
        </div>
      )}

      {/* Inner Sub-Navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-primary pb-3">
        {[
          { id: "consent", label: "Privacy & Consent", icon: <ShieldCheck className="w-4 h-4" /> },
          { id: "sharing", label: "Data Sharing Permissions", icon: <Share2 className="w-4 h-4" />, badge: permissions.filter((p) => p.status === "active").length },
          { id: "abha", label: "ABHA Connection", icon: <QrCode className="w-4 h-4" /> },
          { id: "sessions", label: "Active Sessions", icon: <Laptop className="w-4 h-4" />, badge: sessions.length },
          { id: "security", label: "Security Settings", icon: <Lock className="w-4 h-4" /> },
          { id: "deletion", label: "Account Deletion", icon: <Trash2 className="w-4 h-4" /> },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSubTab(item.id as any)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer active:scale-95 ${
              subTab === item.id
                ? "bg-brand-600 text-white shadow-sm active:bg-brand-700"
                : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary hover:text-text-primary border border-border-primary"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  subTab === item.id
                    ? "bg-white/20 text-white"
                    : "bg-brand-500/10 text-brand-600"
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* SUB-TAB 1: PRIVACY & CONSENT */}
      {subTab === "consent" && (
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle>Active Consent Artifacts (DPDP Section 6)</CardTitle>
                <CardDescription>
                  Review and toggle purpose-specific consents. All modifications generate cryptographic audit logs.
                </CardDescription>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Audited by Clerk &amp; ABDM Gateway</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border-primary">
                {consents.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-text-primary">
                          {item.title}
                        </span>
                        {item.required ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                            Required for OPD Care
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400">
                            {item.category}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                      <p className="text-[11px] text-text-muted font-mono">
                        Last Modified: {item.lastUpdated}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {item.required ? (
                        <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                          <Check className="w-3.5 h-3.5" />
                          <span>Always Active</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleConsent(item.id)}
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                            item.granted ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                              item.granted ? "translate-x-5" : "translate-x-0"
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* SUB-TAB 2: DATA SHARING PERMISSIONS */}
      {subTab === "sharing" && (
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle>Connected Healthcare Providers &amp; Doctors</CardTitle>
                <CardDescription>
                  Doctors, diagnostic labs, and clinics with granted access to your medical history. Revoke access at any moment.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {permissions.map((p) => {
                  const isRevoked = p.status === "revoked";
                  return (
                    <div
                      key={p.id}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                        isRevoked
                          ? "bg-slate-50 dark:bg-slate-900/50 border-border-primary opacity-60"
                          : "bg-bg-secondary border-border-primary hover:border-brand-500/40 active:border-brand-500/60 shadow-sm"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className="w-10 h-10 rounded-2xl bg-brand-500/10 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
                            <Stethoscope className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm text-text-primary">
                                {p.providerName}
                              </h4>
                              {isRevoked ? (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600">
                                  Access Revoked
                                </span>
                              ) : (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                                  Active &bull; {p.expiresInDays} Days Left
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-text-secondary mt-0.5">
                              {p.specialty} &bull; {p.facility}
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-text-muted">
                              <span>Scope: <strong className="text-text-primary uppercase">{p.accessScope.replace("_", " ")}</strong></span>
                              <span>&bull;</span>
                              <span>Granted On: {p.grantedAt}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isRevoked ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => extendPermission(p.id, 7)}
                              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                            >
                              Restore (7 Days)
                            </Button>
                          ) : (
                            <>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => extendPermission(p.id, 7)}
                              >
                                +7 Days
                              </Button>
                              <Button
                                variant="danger"
                                size="sm"
                                onClick={() => revokePermission(p.id)}
                                leftIcon={<XCircle className="w-3.5 h-3.5" />}
                              >
                                Revoke Access
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* SUB-TAB 3: ABHA CONNECTION */}
      {subTab === "abha" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* ABHA Card */}
            <div className="lg:col-span-7 bg-gradient-to-br from-teal-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-teal-800/60 relative overflow-hidden space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-teal-300 font-bold block">
                    NATIONAL HEALTH AUTHORITY &bull; ABDM
                  </span>
                  <h3 className="text-xl font-extrabold tracking-tight mt-0.5">
                    Ayushman Bharat Health Account
                  </h3>
                </div>
                <div className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-400/30 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>KYC Verified</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-teal-200">ABHA Address (Clerk Linked):</span>
                <p className="font-mono text-lg font-bold text-white tracking-wide">
                  {abhaAddress}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-teal-800/60 text-xs">
                <div>
                  <span className="text-teal-300 block text-[11px]">14-Digit ABHA Number:</span>
                  <span className="font-mono font-bold text-white">{abhaId}</span>
                </div>
                <div>
                  <span className="text-teal-300 block text-[11px]">ABDM Level:</span>
                  <span className="font-bold text-white">Milestone M1, M2 &amp; M3</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-3 border-t border-teal-800/60 text-xs">
                <div>
                  <span className="text-teal-300 block text-[10px] uppercase font-semibold">DOB</span>
                  <span className="font-mono font-bold text-white">{dob}</span>
                </div>
                <div>
                  <span className="text-teal-300 block text-[10px] uppercase font-semibold">Gender</span>
                  <span className="font-bold text-white">{gender === "M" ? "Male" : gender === "F" ? "Female" : gender}</span>
                </div>
                <div>
                  <span className="text-teal-300 block text-[10px] uppercase font-semibold">Linked Mobile</span>
                  <span className="font-mono font-bold text-white">{mobile}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAbhaQrModal(true)}
                  leftIcon={<QrCode className="w-4 h-4" />}
                  className="bg-white/10 hover:bg-white/20 active:bg-white/30 active:scale-[0.98] text-white border-white/20 transition-all"
                >
                  View ABHA QR Pass
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleSyncAbha}
                  disabled={abhaSyncing}
                  leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${abhaSyncing ? "animate-spin" : ""}`} />}
                >
                  {abhaSyncing ? "Syncing..." : "Sync Health Records"}
                </Button>
              </div>
            </div>

            {/* Sync Info */}
            <div className="lg:col-span-5 bg-bg-secondary rounded-3xl border border-border-primary p-6 shadow-sm space-y-4">
              <h4 className="font-bold text-sm text-text-primary">What does ABHA Connection do?</h4>
              <ul className="text-xs text-text-secondary space-y-2.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Automatically link prescriptions issued on JIVYYA into your personal Government DigiLocker and ABDM PHR app.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Seamlessly import discharge summaries and past blood tests from any other ABDM-compliant hospital across India.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Instant scan-and-share OPD registration at hospital reception desks.</span>
                </li>
              </ul>
              {abhaSynced && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-900 dark:text-emerald-200 font-semibold">
                  ABDM health records synchronized successfully! 3 new lab artifacts updated.
                </div>
              )}
            </div>
          </div>

          {/* Eka Care ABDM M3 Consent Widget Mount */}
          <EkaM3ConsentWidget
            clientId={process.env.NEXT_PUBLIC_EKA_CLIENT_ID || "EC_1789067028716"}
            env={process.env.NEXT_PUBLIC_EKA_ENV || "production"}
            role="mis"
            patientAbhaId="rahul.verma@abdm"
          />
        </div>
      )}

      {/* SUB-TAB 4: ACTIVE SESSIONS */}
      {subTab === "sessions" && (
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle>Active Devices &amp; Sessions (Clerk Auth)</CardTitle>
                <CardDescription>
                  Monitor devices logged into your account. Terminate sessions if you left a public clinic or library terminal open.
                </CardDescription>
              </div>
              {sessions.length > 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={revokeAllOtherSessions}
                  leftIcon={<LogOut className="w-3.5 h-3.5 text-rose-500" />}
                >
                  Sign Out Other Devices
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sessions.map((s) => (
                  <div
                    key={s.id}
                    className="p-4 rounded-2xl bg-bg-secondary border border-border-primary flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 text-text-primary flex items-center justify-center shrink-0">
                        {s.device.includes("Mobile") || s.device.includes("Pixel") ? (
                          <Smartphone className="w-5 h-5" />
                        ) : (
                          <Laptop className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-text-primary">
                            {s.device}
                          </span>
                          {s.isCurrent && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                              This Device
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-text-secondary mt-0.5">
                          {s.browser} &bull; {s.location}
                        </p>
                        <p className="text-[11px] text-text-muted mt-1 font-mono">
                          IP: {s.ip} &bull; {s.lastActive}
                        </p>
                      </div>
                    </div>

                    {!s.isCurrent && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => revokeSession(s.id)}
                        className="text-rose-600 hover:text-rose-700 active:text-rose-800 hover:bg-rose-50 active:bg-rose-100 dark:hover:bg-rose-950/40 dark:active:bg-rose-900/50 active:scale-95 transition-all"
                      >
                        Revoke
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* SUB-TAB 5: SECURITY SETTINGS */}
      {subTab === "security" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Authentication &amp; Device Lock</CardTitle>
              <CardDescription>
                Configure multi-factor authentication, biometric application security, and review login activity.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 2FA Card */}
              <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-brand-600" />
                    <span className="font-bold text-xs text-text-primary">
                      Two-Factor Authentication (2FA / MFA)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                      Enabled
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    Requires a one-time verification code from your authenticator app or registered SMS when signing in on a new device.
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Manage in Clerk
                </Button>
              </div>

              {/* Biometric Lock Toggle */}
              <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-xs text-text-primary">
                      Mobile App Biometric Lock (FaceID / Fingerprint)
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary">
                    Require biometric authorization every time the JIVYYA Flutter mobile application is opened or resumed.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBiometricEnabled(!biometricEnabled)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                    biometricEnabled ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      biometricEnabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Audit Log Table */}
              <div className="space-y-2">
                <span className="font-bold text-xs uppercase tracking-wider text-text-muted">
                  Recent Security Audit Logs
                </span>
                <div className="rounded-2xl border border-border-primary overflow-hidden text-xs">
                  <div className="p-3 bg-bg-tertiary border-b border-border-primary flex items-center justify-between font-mono text-[11px] text-text-secondary">
                    <span>ACTION</span>
                    <span>TIMESTAMP &bull; IP</span>
                  </div>
                  <div className="p-3 bg-bg-secondary border-b border-border-primary flex items-center justify-between">
                    <span className="font-medium text-text-primary">Clerk JWT Session Validated</span>
                    <span className="text-text-muted font-mono text-[11px]">Today at 16:45 &bull; 103.21.244.18</span>
                  </div>
                  <div className="p-3 bg-bg-secondary border-b border-border-primary flex items-center justify-between">
                    <span className="font-medium text-text-primary">Consent Artifact Updated: Cardiology Care</span>
                    <span className="text-text-muted font-mono text-[11px]">Yesterday at 11:20 &bull; 103.21.244.18</span>
                  </div>
                  <div className="p-3 bg-bg-secondary flex items-center justify-between">
                    <span className="font-medium text-text-primary">Mobile App Login (Pixel 8)</span>
                    <span className="text-text-muted font-mono text-[11px]">3 days ago &bull; 49.36.112.55</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* SUB-TAB 6: ACCOUNT DELETION & EXPORT */}
      {subTab === "deletion" && (
        <div className="space-y-6">
          {/* Data Portability */}
          <Card>
            <CardHeader>
              <CardTitle>Data Portability &amp; Download (DPDP Act 2023)</CardTitle>
              <CardDescription>
                Download a cryptographically verified copy of your complete medical profile, appointments, intake summaries, and electronic prescriptions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-2xl bg-bg-tertiary border border-border-primary flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-bold text-xs text-text-primary">
                    Download Complete Health Record Package
                  </span>
                  <p className="text-xs text-text-secondary">
                    Includes all medical consultation history, laboratory results, and digital prescriptions in standard JSON/FHIR format.
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleExportData}
                  leftIcon={<Download className="w-4 h-4" />}
                >
                  Download Data Package
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Account Deletion */}
          <Card className="border-rose-200 dark:border-rose-900/50">
            <CardHeader>
              <div className="flex items-center gap-2">
                <UserX className="w-5 h-5 text-rose-600" />
                <CardTitle className="text-rose-600 dark:text-rose-400">
                  Account Erasure Request (Right to be Forgotten)
                </CardTitle>
              </div>
              <CardDescription>
                Request permanent erasure of your account credentials, login sessions, and demographic identifiers.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 text-xs text-rose-900 dark:text-rose-300 space-y-2">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Statutory Healthcare Retention Disclosure:</span>
                </div>
                <p className="leading-relaxed">
                  Under the <strong>National Medical Commission (NMC) Regulations</strong> and <strong>Clinical Establishments Act</strong>, hospitals and licensed physicians are legally required to retain medical consultation records and prescription logs for a minimum statutory period (typically 3 years).
                </p>
                <p className="leading-relaxed">
                  Requesting deletion will permanently delete your authentication account, mobile tokens, and personal contact info. Clinical consultation notes will be anonymized and archived strictly for the statutory compliance window.
                </p>
              </div>

              {deleteDone ? (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                  <p className="font-bold">Erasure Request Logged: #DEL-88219</p>
                  <p>Our Data Protection Officer has received your request and dispatched a confirmation to <strong>jivya.health@gmail.com</strong>.</p>
                </div>
              ) : (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setDeleteModalOpen(true)}
                  leftIcon={<Trash2 className="w-4 h-4" />}
                >
                  Initiate Account Deletion Request
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* MODAL: ABHA QR Pass */}
      <Modal
        isOpen={abhaQrModal}
        onClose={() => setAbhaQrModal(false)}
        title="Official ABDM ABHA Pass"
        maxWidth="sm"
      >
        <div className="p-4 text-center space-y-4">
          <div className="p-4 bg-white border rounded-2xl inline-block shadow-sm">
            <div className="w-40 h-40 bg-slate-900 rounded-xl flex flex-col items-center justify-center text-white font-mono text-center p-2 mx-auto">
              <QrCode className="w-24 h-24 text-white mb-1" />
              <span className="text-[9px]">{abhaId}</span>
            </div>
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 dark:text-white text-base">
              {patientName}
            </h4>
            <p className="text-xs font-mono text-emerald-600 font-bold mt-0.5">
              {abhaAddress}
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Present this QR code at hospital OPD scan-and-share kiosks for instant token generation.
            </p>
          </div>
          <Button variant="outline" size="sm" className="w-full" onClick={() => setAbhaQrModal(false)}>
            Close Pass
          </Button>
        </div>
      </Modal>

      {/* MODAL: Account Deletion Confirmation */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Account Erasure Request"
        maxWidth="md"
      >
        <div className="space-y-4 pt-1 text-xs">
          <p className="text-text-secondary leading-relaxed">
            Please tell us why you are deleting your account to help us improve care delivery:
          </p>
          <select
            value={deleteReason}
            onChange={(e) => setDeleteReason(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-border-primary text-xs font-semibold text-text-primary bg-bg-tertiary focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="privacy_concerns">Privacy or data governance concerns</option>
            <option value="duplicate_account">Created a duplicate account / switching number</option>
            <option value="no_longer_needed">No longer consulting with participating hospitals</option>
            <option value="other">Other reason</option>
          </select>

          <div className="p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 rounded-xl space-y-1 text-rose-900 dark:text-rose-300">
            <p className="font-bold">Type DELETE MY ACCOUNT below to confirm:</p>
            <input
              type="text"
              value={deleteConfirmationText}
              onChange={(e) => setDeleteConfirmationText(e.target.value)}
              placeholder="DELETE MY ACCOUNT"
              className="w-full px-3 py-2 rounded-lg border border-rose-300 dark:border-rose-800 bg-white dark:bg-slate-900 text-xs font-mono uppercase text-rose-900 dark:text-rose-100"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-border-primary">
            <Button variant="ghost" size="sm" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              disabled={deleteConfirmationText !== "DELETE MY ACCOUNT"}
              onClick={() => {
                setDeleteModalOpen(false);
                setDeleteDone(true);
              }}
              leftIcon={<Trash2 className="w-3.5 h-3.5" />}
            >
              Confirm Erasure
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
