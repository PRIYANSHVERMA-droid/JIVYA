"use client";

import * as React from "react";
import Link from "next/link";
import {
  Building2,
  MapPin,
  Stethoscope,
  Clock,
  UserCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Plus,
  ShieldCheck,
  Lock,
  AlertCircle,
  FileText,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { HospitalType, HospitalOnboardingInput } from "@/types/healthcare";
import { HospitalOnboardingService } from "@/services/hospitalOnboardingService";

const DEFAULT_DEPARTMENTS = [
  "General Medicine",
  "Cardiology",
  "Pediatrics",
  "Orthopedics",
  "Obstetrics & Gynecology",
  "Dermatology",
  "Pulmonology & Chest Medicine",
  "ENT (Otolaryngology)",
  "Neurology",
  "General Surgery",
  "Emergency & Trauma Care",
  "Ayurveda / AYUSH",
  "Ophthalmology",
  "Psychiatry & Behavioral Health",
  "Radiology & Diagnostics",
  "Pathology & Laboratory Medicine",
];

const HOSPITAL_TYPES: HospitalType[] = [
  "Hospital",
  "Clinic",
  "Multi-specialty Hospital",
  "Diagnostic Centre",
  "AYUSH Facility",
  "Other",
];

const STEPS = [
  { number: 1, title: "Identity", label: "Hospital Identity", icon: Building2 },
  { number: 2, title: "Facility", label: "Facility Details", icon: MapPin },
  { number: 3, title: "Departments", label: "Department Setup", icon: Stethoscope },
  { number: 4, title: "Operations", label: "Hospital Operations", icon: Clock },
  { number: 5, title: "Admin Contact", label: "Privileged Admin", icon: UserCheck },
  { number: 6, title: "Review", label: "Review & Submit", icon: FileText },
];

export function HospitalOnboardingWizard() {
  const [currentStep, setCurrentStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submissionResult, setSubmissionResult] = React.useState<{
    referenceId: string;
    hospitalName: string;
    adminEmail: string;
    status: string;
  } | null>(null);

  // Form State
  const [formData, setFormData] = React.useState<HospitalOnboardingInput>({
    hospitalName: "",
    legalName: "",
    hospitalType: "Multi-specialty Hospital",
    registrationNumber: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    country: "India",
    bedsCount: 100,
    consultationRoomsCount: 12,
    hasEmergency247: true,
    hasInpatient: true,
    hasOutpatient: true,
    hasDiagnostic: true,
    selectedDepartments: [
      "General Medicine",
      "Cardiology",
      "Pediatrics",
      "Orthopedics",
      "Pulmonology & Chest Medicine",
      "Emergency & Trauma Care",
    ],
    customDepartments: [],
    opdWorkingHours: "08:00 AM - 08:00 PM",
    departmentTimings: "OPD: 09:00 AM - 05:00 PM | Emergency: 24/7",
    avgDailyPatientVolume: "200 - 350 patients/day",
    expectedDoctorCount: 15,
    expectedStaffCount: 25,
    hasDigitalCheckIn: true,
    hasTokenQueue: true,
    hasDocumentScanning: true,
    hasAiHistory: true,
    hasAbhaIntegration: true,
    adminFullName: "",
    adminDesignation: "Medical Superintendent",
    adminEmail: "",
    adminPhone: "",
  });

  const [customDeptInput, setCustomDeptInput] = React.useState("");
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});

  const toggleDepartment = (dept: string) => {
    setFormData((prev) => {
      const exists = prev.selectedDepartments.includes(dept);
      return {
        ...prev,
        selectedDepartments: exists
          ? prev.selectedDepartments.filter((d) => d !== dept)
          : [...prev.selectedDepartments, dept],
      };
    });
  };

  const addCustomDepartment = () => {
    const trimmed = customDeptInput.trim();
    if (!trimmed) return;
    if (
      !formData.selectedDepartments.includes(trimmed) &&
      !formData.customDepartments.includes(trimmed)
    ) {
      setFormData((prev) => ({
        ...prev,
        customDepartments: [...prev.customDepartments, trimmed],
        selectedDepartments: [...prev.selectedDepartments, trimmed],
      }));
    }
    setCustomDeptInput("");
  };

  const removeCustomDepartment = (dept: string) => {
    setFormData((prev) => ({
      ...prev,
      customDepartments: prev.customDepartments.filter((d) => d !== dept),
      selectedDepartments: prev.selectedDepartments.filter((d) => d !== dept),
    }));
  };

  const validateStep = (step: number): boolean => {
    const errors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.hospitalName.trim()) errors.hospitalName = "Hospital name is required";
      if (!formData.registrationNumber.trim())
        errors.registrationNumber = "Registration identifier is required";
    } else if (step === 2) {
      if (!formData.address.trim()) errors.address = "Facility address is required";
      if (!formData.city.trim()) errors.city = "City is required";
      if (!formData.state.trim()) errors.state = "State is required";
      if (!formData.pinCode.trim()) errors.pinCode = "PIN Code is required";
    } else if (step === 3) {
      if (formData.selectedDepartments.length === 0) {
        errors.departments = "Please select at least one department";
      }
    } else if (step === 5) {
      if (!formData.adminFullName.trim()) errors.adminFullName = "Admin full name is required";
      if (!formData.adminEmail.trim()) errors.adminEmail = "Official hospital email is required";
      else if (!formData.adminEmail.includes("@")) errors.adminEmail = "Enter a valid official email";
      if (!formData.adminPhone.trim()) errors.adminPhone = "Contact phone number is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 6));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!validateStep(5)) {
      setCurrentStep(5);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await HospitalOnboardingService.submitOnboarding(formData);
      setSubmissionResult(res);
      setCurrentStep(7);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      alert(err.message || "Failed to submit hospital onboarding request");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (currentStep === 7 && submissionResult) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-8 sm:p-12 text-center">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-subtle">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Status: Pending Review</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Hospital Onboarding Request Submitted
          </h1>

          <p className="text-sm text-slate-600 mt-3 max-w-lg mx-auto leading-relaxed">
            Thank you for registering <strong className="text-slate-900">{submissionResult.hospitalName}</strong> on the JIVYYA Healthcare Platform.
          </p>

          <div className="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
                  Request Reference ID
                </span>
                <p className="font-mono font-bold text-sm text-brand-700 mt-0.5">
                  {submissionResult.referenceId}
                </p>
              </div>
              <div>
                <span className="text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
                  Privileged Admin Contact
                </span>
                <p className="font-medium text-slate-900 mt-0.5">{submissionResult.adminEmail}</p>
              </div>
              <div>
                <span className="text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
                  Hospital Type
                </span>
                <p className="font-medium text-slate-900 mt-0.5">{formData.hospitalType}</p>
              </div>
              <div>
                <span className="text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
                  Configured Departments
                </span>
                <p className="font-medium text-slate-900 mt-0.5">
                  {formData.selectedDepartments.length} Departments Selected
                </p>
              </div>
            </div>
          </div>

          <div className="text-left bg-[#14a99d]/10 dark:bg-[#17221f] rounded-2xl border border-[#14a99d]/20 dark:border-white/[0.08] p-6 mb-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0b302c] dark:text-[#ecf3f0] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#14a99d] dark:text-[#38c9ba]" />
              What Happens Next (Institutional Provisioning)
            </h3>
            <ol className="space-y-3 text-xs text-slate-700 dark:text-[#94a8a2]">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#14a99d]/20 text-[#14a99d] dark:text-[#38c9ba] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                  1
                </span>
                <span>
                  <strong>Verification &amp; Governance Check:</strong> The JIVYYA Platform team verifies your institution's registration identifier (1–2 business days).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#14a99d]/20 text-[#14a99d] dark:text-[#38c9ba] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                  2
                </span>
                <span>
                  <strong>Isolated Tenant Creation:</strong> A dedicated, cryptographically isolated hospital organization workspace is provisioned.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#14a99d]/20 text-[#14a99d] dark:text-[#38c9ba] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                  3
                </span>
                <span>
                  <strong>Secure Credential Dispatch:</strong> The administrator receives their initial Admin ID and temporary access key securely.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#14a99d]/20 text-[#14a99d] dark:text-[#38c9ba] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                  4
                </span>
                <span>
                  <strong>First-Login Setup:</strong> The administrator logs in, changes their password, and begins creating hospital-scoped doctor rosters.
                </span>
              </li>
            </ol>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/">
              <Button variant="primary" size="md">
                Return to Home
              </Button>
            </Link>
            <Link href="/hospitals">
              <Button variant="outline" size="md">
                View Hospital Solutions
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="mb-8 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-3">
          <Building2 className="w-3.5 h-3.5 text-brand-600" />
          <span>Organization Provisioning</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Set Up Your Hospital on JIVYYA
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
          Configure your hospital organization, clinical departments, facility capacity, and administrative contact for isolated tenancy on JIVYYA.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Progress Tracker (4 Cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 shadow-subtle p-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between pb-5 border-b border-slate-100 mb-6">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Setup Progress
              </span>
              <p className="text-base font-extrabold text-slate-900">
                Step {currentStep} of 6
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center font-extrabold text-brand-700 text-sm">
              {Math.round((currentStep / 6) * 100)}%
            </div>
          </div>

          <nav className="space-y-2">
            {STEPS.map((step) => {
              const isCompleted = step.number < currentStep;
              const isCurrent = step.number === currentStep;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => {
                    if (isCompleted) setCurrentStep(step.number);
                  }}
                  disabled={!isCompleted && !isCurrent}
                  className={`w-full flex items-center gap-3 p-3 rounded-2xl text-left transition-all ${
                    isCurrent
                      ? "bg-brand-50/80 border border-brand-200 text-brand-900 font-bold shadow-subtle"
                      : isCompleted
                      ? "hover:bg-slate-50 active:bg-slate-100 active:scale-[0.99] text-slate-700 font-medium cursor-pointer"
                      : "text-slate-400 opacity-60 cursor-not-allowed"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                      isCurrent
                        ? "bg-brand-600 text-white"
                        : isCompleted
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : step.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs truncate">{step.label}</p>
                  </div>
                </button>
              );
            })}
          </nav>

          <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-xs">
              <Lock className="w-3.5 h-3.5 text-brand-600" />
              <span>Isolated Tenancy Guarantee</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Every hospital on JIVYYA receives its own logical tenant boundary. Your patients, clinical staff, and medical records are strictly protected from all other healthcare institutions.
            </p>
          </div>
        </div>

        {/* Right Column: Active Form Step (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-10">
          {/* STEP 1: IDENTITY */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                  Step 01 &bull; Organization Identity
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                  Hospital &amp; Healthcare Identity
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Provide your official hospital name and applicable registration identifiers.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <FormField label="Hospital / Organization Operating Name" required error={formErrors.hospitalName}>
                  <input
                    type="text"
                    value={formData.hospitalName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((p) => ({ ...p, hospitalName: e.target.value }))
                    }
                    placeholder="e.g. Metro City Healthcare & Research Center"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                </FormField>

                <FormField label="Legal / Registered Entity Name">
                  <input
                    type="text"
                    value={formData.legalName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((p) => ({ ...p, legalName: e.target.value }))
                    }
                    placeholder="e.g. Metro Health City Hospitals Private Limited"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                </FormField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Healthcare Facility Type *
                    </label>
                    <select
                      value={formData.hospitalType}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setFormData((p) => ({
                          ...p,
                          hospitalType: e.target.value as HospitalType,
                        }))
                      }
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    >
                      {HOSPITAL_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <FormField label="Hospital Registration / Org Identifier" required error={formErrors.registrationNumber}>
                    <input
                      type="text"
                      value={formData.registrationNumber}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({ ...p, registrationNumber: e.target.value }))
                      }
                      placeholder="e.g. REG-HOSP-2024-MH889 / Clinical Est. No."
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: FACILITY DETAILS */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                  Step 02 &bull; Facility &amp; Capacity
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                  Physical Facility &amp; Capabilities
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Specify physical location, capacity, and active service wings.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <FormField label="Street Address" required error={formErrors.address}>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((p) => ({ ...p, address: e.target.value }))
                    }
                    placeholder="e.g. Plot 42, Institutional Area, Sector 18"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                </FormField>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField label="City" required error={formErrors.city}>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({ ...p, city: e.target.value }))
                      }
                      placeholder="e.g. New Delhi"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                  <FormField label="State" required error={formErrors.state}>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({ ...p, state: e.target.value }))
                      }
                      placeholder="e.g. Delhi"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                  <FormField label="PIN / Postal Code" required error={formErrors.pinCode}>
                    <input
                      type="text"
                      value={formData.pinCode}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({ ...p, pinCode: e.target.value }))
                      }
                      placeholder="e.g. 110001"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <FormField label="Total Inpatient Beds Count">
                    <input
                      type="number"
                      min={0}
                      value={formData.bedsCount}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({
                          ...p,
                          bedsCount: parseInt(e.target.value) || 0,
                        }))
                      }
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                  <FormField label="Consultation / OPD Rooms Count">
                    <input
                      type="number"
                      min={1}
                      value={formData.consultationRoomsCount}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({
                          ...p,
                          consultationRoomsCount: parseInt(e.target.value) || 1,
                        }))
                      }
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                </div>

                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                    Active Clinical Services
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { key: "hasEmergency247", label: "24/7 Emergency & Trauma" },
                      { key: "hasOutpatient", label: "Outpatient Services (OPD)" },
                      { key: "hasInpatient", label: "Inpatient Ward Services (IPD)" },
                      { key: "hasDiagnostic", label: "Diagnostic Pathology & Imaging" },
                    ].map((srv) => (
                      <label
                        key={srv.key}
                        className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 active:bg-slate-100 active:scale-[0.99] cursor-pointer transition-all text-xs font-medium text-slate-800"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(formData[srv.key as keyof HospitalOnboardingInput])}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setFormData((p) => ({
                              ...p,
                              [srv.key]: e.target.checked,
                            }))
                          }
                          className="w-4 h-4 rounded text-brand-600 border-slate-300 focus:ring-brand-500"
                        />
                        <span>{srv.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: DEPARTMENTS */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                  Step 03 &bull; Clinical Departments
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                  Configure Hospital Departments
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Select your hospital's operational departments or add custom clinical specialties.
                </p>
              </div>

              {formErrors.departments && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formErrors.departments}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                {DEFAULT_DEPARTMENTS.map((dept) => {
                  const isSelected = formData.selectedDepartments.includes(dept);
                  return (
                    <button
                      type="button"
                      key={dept}
                      onClick={() => toggleDepartment(dept)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold text-left transition-all active:scale-[0.99] ${
                        isSelected
                          ? "bg-brand-50/80 border-brand-300 text-brand-900 shadow-subtle"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 active:bg-slate-100"
                      }`}
                    >
                      <span>{dept}</span>
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center ${
                          isSelected ? "bg-brand-600 text-white" : "border border-slate-300"
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  + Add Custom Department / Specialty
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customDeptInput}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomDeptInput(e.target.value)}
                    onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addCustomDepartment();
                      }
                    }}
                    placeholder="e.g. Neonatology, Nuclear Medicine, Nephrology..."
                    className="flex-1 h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                  <Button type="button" variant="outline" size="md" onClick={addCustomDepartment}>
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>

                {formData.customDepartments.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {formData.customDepartments.map((cd) => (
                      <span
                        key={cd}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-800 text-xs font-semibold"
                      >
                        <span>{cd}</span>
                        <button
                          type="button"
                          onClick={() => removeCustomDepartment(cd)}
                          className="w-5 h-5 -mr-1 rounded-full flex items-center justify-center hover:bg-rose-100 hover:text-rose-700 active:bg-rose-200 active:scale-95 text-slate-400 text-sm transition-all cursor-pointer"
                          aria-label={`Remove ${cd}`}
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: OPERATIONS */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                  Step 04 &bull; Clinical Operations
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                  Operating Hours &amp; Capacity
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Configure OPD timings, expected volume, and queue workflow preferences.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="OPD Working Hours">
                    <input
                      type="text"
                      value={formData.opdWorkingHours}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({ ...p, opdWorkingHours: e.target.value }))
                      }
                      placeholder="e.g. 08:00 AM - 08:00 PM"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                  <FormField label="Estimated Daily Patient Volume">
                    <input
                      type="text"
                      value={formData.avgDailyPatientVolume}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({ ...p, avgDailyPatientVolume: e.target.value }))
                      }
                      placeholder="e.g. 250 - 400 visits/day"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Expected Clinician Count">
                    <input
                      type="number"
                      min={1}
                      value={formData.expectedDoctorCount}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({
                          ...p,
                          expectedDoctorCount: parseInt(e.target.value) || 1,
                        }))
                      }
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                  <FormField label="Expected Support Staff Count">
                    <input
                      type="number"
                      min={1}
                      value={formData.expectedStaffCount}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({
                          ...p,
                          expectedStaffCount: parseInt(e.target.value) || 1,
                        }))
                      }
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                </div>

                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                    Queue &amp; Digital Workflow Features
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { key: "hasDigitalCheckIn", label: "Contactless QR Check-In" },
                      { key: "hasTokenQueue", label: "Live Mobile Token Queue" },
                      { key: "hasDocumentScanning", label: "Direct Diagnostic OCR Ingestion" },
                      { key: "hasAbhaIntegration", label: "ABDM / ABHA Health ID Readiness" },
                    ].map((feat) => (
                      <label
                        key={feat.key}
                        className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 active:bg-slate-100 active:scale-[0.99] cursor-pointer transition-all text-xs font-medium text-slate-800"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(formData[feat.key as keyof HospitalOnboardingInput])}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setFormData((p) => ({
                              ...p,
                              [feat.key]: e.target.checked,
                            }))
                          }
                          className="w-4 h-4 rounded text-brand-600 border-slate-300 focus:ring-brand-500"
                        />
                        <span>{feat.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: ADMIN CONTACT */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                  Step 05 &bull; Privileged Account
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                  Hospital Administrator Setup
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  The hospital administrator is a privileged tenant authority with staff onboarding and configuration access.
                </p>
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>Privileged Account Provisioning:</strong> Public users cannot self-assign administrator roles. Upon verification, the JIVYYA platform team will provision this administrator account with secure temporary credentials.
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <FormField label="Administrator Full Name" required error={formErrors.adminFullName}>
                  <input
                    type="text"
                    value={formData.adminFullName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((p) => ({ ...p, adminFullName: e.target.value }))
                    }
                    placeholder="e.g. Facility Administrator"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                </FormField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Designation / Role *
                    </label>
                    <select
                      value={formData.adminDesignation}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setFormData((p) => ({ ...p, adminDesignation: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    >
                      <option value="Medical Superintendent">Medical Superintendent</option>
                      <option value="Hospital Administrator">Hospital Administrator</option>
                      <option value="Operations Manager">Operations Manager</option>
                      <option value="IT Director">IT Director</option>
                      <option value="Managing Director">Managing Director</option>
                    </select>
                  </div>

                  <FormField label="Official Hospital Email" required error={formErrors.adminEmail}>
                    <input
                      type="email"
                      value={formData.adminEmail}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData((p) => ({ ...p, adminEmail: e.target.value }))
                      }
                      placeholder="e.g. admin.operations@metrohealth.com"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    />
                  </FormField>
                </div>

                <FormField label="Official Phone / Mobile Number" required error={formErrors.adminPhone}>
                  <input
                    type="text"
                    value={formData.adminPhone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((p) => ({ ...p, adminPhone: e.target.value }))
                    }
                    placeholder="e.g. +91 98765 43210"
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                </FormField>
              </div>
            </div>
          )}

          {/* STEP 6: REVIEW & SUBMIT */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                  Step 06 &bull; Final Review
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                  Review &amp; Submit Onboarding Request
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Please verify your hospital configuration before submitting for tenant provisioning.
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-900 text-sm">Hospital Identity</span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="text-brand-600 hover:underline active:text-brand-800 active:scale-95 font-semibold min-h-[44px] inline-flex items-center transition-all cursor-pointer"
                    >
                      Edit &rarr;
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div>Name: <strong className="text-slate-900">{formData.hospitalName || "Not provided"}</strong></div>
                    <div>Type: <strong className="text-slate-900">{formData.hospitalType}</strong></div>
                    <div>Reg No: <strong className="text-slate-900">{formData.registrationNumber || "Not provided"}</strong></div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-900 text-sm">Facility &amp; Location</span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="text-brand-600 hover:underline active:text-brand-800 active:scale-95 font-semibold min-h-[44px] inline-flex items-center transition-all cursor-pointer"
                    >
                      Edit &rarr;
                    </button>
                  </div>
                  <p className="text-slate-600">
                    {formData.address}, {formData.city}, {formData.state} - {formData.pinCode}
                  </p>
                  <p className="text-slate-500 mt-1">
                    Beds: {formData.bedsCount} | OPD Rooms: {formData.consultationRoomsCount}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-900 text-sm">
                      Configured Departments ({formData.selectedDepartments.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="text-brand-600 hover:underline active:text-brand-800 active:scale-95 font-semibold min-h-[44px] inline-flex items-center transition-all cursor-pointer"
                    >
                      Edit &rarr;
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {formData.selectedDepartments.map((d) => (
                      <span
                        key={d}
                        className="px-2.5 py-0.5 bg-white border border-slate-200 rounded-lg text-[11px] font-medium text-slate-800"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-900 text-sm">Admin Account Contact</span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(5)}
                      className="text-brand-600 hover:underline active:text-brand-800 active:scale-95 font-semibold min-h-[44px] inline-flex items-center transition-all cursor-pointer"
                    >
                      Edit &rarr;
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div>Admin Name: <strong className="text-slate-900">{formData.adminFullName || "Not provided"}</strong></div>
                    <div>Designation: <strong className="text-slate-900">{formData.adminDesignation}</strong></div>
                    <div>Official Email: <strong className="text-slate-900">{formData.adminEmail || "Not provided"}</strong></div>
                    <div>Phone: <strong className="text-slate-900">{formData.adminPhone || "Not provided"}</strong></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            {currentStep > 1 ? (
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={handlePrev}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Previous
              </Button>
            ) : (
              <div />
            )}

            {currentStep < 6 ? (
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={handleNext}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Continue to Step {currentStep + 1}
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={handleSubmit}
                isLoading={isSubmitting}
                rightIcon={<CheckCircle2 className="w-4 h-4" />}
              >
                Submit Hospital Onboarding Request
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
