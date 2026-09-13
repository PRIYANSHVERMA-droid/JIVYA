"use client";

import * as React from "react";
import {
  ClipboardList,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  CheckCircle2,
  Stethoscope,
  Clock,
  HeartPulse,
  Pill,
  ShieldAlert,
  Building2,
  Calendar,
  Sparkles,
  GraduationCap,
  MapPin,
  Navigation,
  Banknote,
  Star,
  UserCheck,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Appointment, ClinicalIntakeData } from "@/types/healthcare";
import { saveStoredAppointment } from "@/data/mock";

interface ClinicalIntakeFormProps {
  patientName: string;
  onCancel: () => void;
  onSuccess: (appointment: Appointment) => void;
}

const PRIMARY_CONCERNS = [
  "Chest Pain / Heart Palpitations",
  "High Fever / Chills / Infection",
  "Breathing Difficulty / Chronic Cough",
  "Abdominal / Stomach / Digestion Pain",
  "Severe Headache / Dizziness / Migraine",
  "Bone / Joint / Musculoskeletal Pain",
  "Skin Rash / Dermatological Issue",
  "Diabetes / Blood Pressure Review",
  "General Weakness / Fatigue",
  "Other Health Concern",
];

const DURATIONS = [
  "Less than 24 hours (Sudden onset)",
  "1 to 3 days",
  "4 to 7 days",
  "1 to 2 weeks",
  "1 to 3 months",
  "More than 3 months (Chronic)",
];

const PROGRESSIONS = [
  "Getting noticeably worse",
  "Comes and goes in waves",
  "Steady and unchanged",
  "Improving slowly",
];

const COMMON_TRIGGERS = [
  "Physical exertion / Walking",
  "After eating meals",
  "In cold weather",
  "Lying flat in bed",
  "Stress or mental anxiety",
  "Specific body postures",
  "No specific trigger noticed",
];

const CHRONIC_CONDITIONS = [
  "High Blood Pressure (Hypertension)",
  "Diabetes (Type 1 or Type 2)",
  "Asthma or Chronic Bronchitis",
  "Thyroid Disorder",
  "Heart Disease or Prior Bypass/Stent",
  "Kidney or Liver Condition",
  "High Cholesterol",
  "None of the above",
];

const COMMON_ALLERGIES = [
  "Penicillin / Amoxicillin",
  "Sulfa Medications",
  "Aspirin / NSAID Painkillers",
  "Iodine / Contrast Agents",
  "Latex",
  "Food Allergies (Peanuts, Gluten, Dairy)",
  "No Known Drug Allergies (NKDA)",
];

const RED_FLAGS = [
  "Crushing chest pressure radiating to arm or jaw",
  "Severe shortness of breath at rest",
  "Sudden weakness, numbness, or facial drooping",
  "Uncontrolled bleeding or coughing blood",
  "High fever above 103°F with neck stiffness",
  "None of these emergency symptoms",
];

const SPECIALTIES = [
  { name: "General Medicine", dept: "General OPD" },
  { name: "Cardiology", dept: "Cardiology OPD" },
  { name: "Orthopedics", dept: "Orthopedic OPD" },
  { name: "Pulmonology / Chest", dept: "Respiratory OPD" },
  { name: "Pediatrics", dept: "Pediatric OPD" },
  { name: "Dermatology", dept: "Skin OPD" },
  { name: "Neurology", dept: "Neuro OPD" },
  { name: "Gastroenterology", dept: "GI OPD" },
  { name: "ENT (Ear, Nose, Throat)", dept: "ENT OPD" },
];

export interface AvailableDoctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  roomNumber: string;
  degree: string;
  qualification: string;
  fee: string;
  location: string;
  distance: string;
  experience: string;
  rating: string;
  matchedReason?: string;
}

export const AVAILABLE_DOCTORS: AvailableDoctor[] = [
  {
    id: "doc-rajesh",
    name: "Dr. Rajesh Sharma, MD",
    specialty: "General Medicine",
    department: "General Medicine OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MD (Internal Medicine - AIIMS)",
    qualification: "MD (Internal Medicine)",
    fee: "₹600 OPD Fee",
    location: "Metro Central Hospital, OPD Block A, Floor 1",
    distance: "1.2 km away (5 mins)",
    experience: "14+ Years Exp",
    rating: "4.9 ★ (420+ reviews)",
    matchedReason: "Recommended for vital screening, fever, metabolic review, and general OPD consultation.",
  },
  {
    id: "doc-sarah",
    name: "Dr. Sarah Jenkins, MD",
    specialty: "Cardiology",
    department: "Cardiology OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MD, DM (Cardiology - Harvard Med)",
    qualification: "MD, DM (Cardiology)",
    fee: "₹950 OPD Fee",
    location: "Heart & Vascular Pavilion, Tower B, Floor 2",
    distance: "1.8 km away (8 mins)",
    experience: "12+ Years Exp",
    rating: "4.9 ★ (580+ reviews)",
    matchedReason: "Specialist match for chest pressure, cardiac palpitations, ECG triage, and blood pressure control.",
  },
  {
    id: "doc-ananya",
    name: "Dr. Ananya Rao, MD",
    specialty: "Pulmonology / Chest",
    department: "Respiratory OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MD, FCCP (Pulmonary & Critical Care)",
    qualification: "MD (Pulmonology)",
    fee: "₹800 OPD Fee",
    location: "Pulmonary Care Wing, Block C, Ground Floor",
    distance: "2.1 km away (10 mins)",
    experience: "10+ Years Exp",
    rating: "4.8 ★ (310+ reviews)",
    matchedReason: "Specialist match for dyspnea, wheezing, persistent cough, and respiratory assessment.",
  },
  {
    id: "doc-vikram",
    name: "Dr. Vikram Malhotra, MS",
    specialty: "Orthopedics",
    department: "Orthopedic OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MS, MCh (Orthopedics & Joint Replacement)",
    qualification: "MS (Orthopedics)",
    fee: "₹850 OPD Fee",
    location: "Bone & Joint Center, Wing 3, Floor 1",
    distance: "2.5 km away (12 mins)",
    experience: "15+ Years Exp",
    rating: "4.9 ★ (490+ reviews)",
    matchedReason: "Specialist match for joint pain, spine/back strain, fractures, and musculoskeletal care.",
  },
  {
    id: "doc-priya",
    name: "Dr. Priya Patel, MD",
    specialty: "Pediatrics",
    department: "Pediatric OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MD (Pediatrics & Neonatal Care)",
    qualification: "MD (Pediatrics)",
    fee: "₹700 OPD Fee",
    location: "Mother & Child Care Wing, Floor 1",
    distance: "1.5 km away (7 mins)",
    experience: "9+ Years Exp",
    rating: "4.8 ★ (290+ reviews)",
    matchedReason: "Specialist match for child healthcare, pediatric vitals, fever, and developmental health.",
  },
  {
    id: "doc-meera",
    name: "Dr. Meera Nair, MD",
    specialty: "Dermatology",
    department: "Skin OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MD, DVD (Clinical & Aesthetic Dermatology)",
    qualification: "MD (Dermatology)",
    fee: "₹750 OPD Fee",
    location: "Skin & Laser Center, Block D, Floor 2",
    distance: "3.0 km away (14 mins)",
    experience: "11+ Years Exp",
    rating: "4.9 ★ (360+ reviews)",
    matchedReason: "Specialist match for rash flare-ups, dermatitis, allergic skin lesions, and hair care.",
  },
  {
    id: "doc-arjun",
    name: "Dr. Arjun Singhal, DM",
    specialty: "Neurology",
    department: "Neuro OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MD, DM (Neurology - NIMHANS)",
    qualification: "MD, DM (Neurology)",
    fee: "₹1,100 OPD Fee",
    location: "Neurosciences Centre, Tower C, Floor 3",
    distance: "2.8 km away (13 mins)",
    experience: "13+ Years Exp",
    rating: "4.9 ★ (410+ reviews)",
    matchedReason: "Specialist match for migraines, persistent headaches, vertigo, and neural diagnostics.",
  },
  {
    id: "doc-kavita",
    name: "Dr. Kavita Deshmukh, DM",
    specialty: "Gastroenterology",
    department: "GI OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MD, DM (Gastroenterology & Hepatology)",
    qualification: "MD, DM (Gastroenterology)",
    fee: "₹900 OPD Fee",
    location: "Digestive Diseases Dept, Wing B, Floor 1",
    distance: "2.0 km away (9 mins)",
    experience: "12+ Years Exp",
    rating: "4.8 ★ (275+ reviews)",
    matchedReason: "Specialist match for abdominal discomfort, acid reflux, GI motility, and hepatology.",
  },
];

export function getAiSuggestedDoctor(concern: string, symptoms: string): AvailableDoctor {
  const combined = `${concern} ${symptoms}`.toLowerCase();
  if (combined.includes("chest") || combined.includes("heart") || combined.includes("palpitation")) {
    return AVAILABLE_DOCTORS.find((d) => d.specialty === "Cardiology") || AVAILABLE_DOCTORS[1];
  }
  if (combined.includes("breath") || combined.includes("cough") || combined.includes("lung") || combined.includes("asthma")) {
    return AVAILABLE_DOCTORS.find((d) => d.specialty === "Pulmonology / Chest") || AVAILABLE_DOCTORS[2];
  }
  if (combined.includes("bone") || combined.includes("joint") || combined.includes("knee") || combined.includes("back") || combined.includes("fracture") || combined.includes("spine")) {
    return AVAILABLE_DOCTORS.find((d) => d.specialty === "Orthopedics") || AVAILABLE_DOCTORS[3];
  }
  if (combined.includes("skin") || combined.includes("rash") || combined.includes("itching") || combined.includes("allergy") || combined.includes("dermat")) {
    return AVAILABLE_DOCTORS.find((d) => d.specialty === "Dermatology") || AVAILABLE_DOCTORS[5];
  }
  if (combined.includes("child") || combined.includes("baby") || combined.includes("pediatric") || combined.includes("infant")) {
    return AVAILABLE_DOCTORS.find((d) => d.specialty === "Pediatrics") || AVAILABLE_DOCTORS[4];
  }
  if (combined.includes("headache") || combined.includes("dizzy") || combined.includes("dizziness") || combined.includes("migraine") || combined.includes("neuro")) {
    return AVAILABLE_DOCTORS.find((d) => d.specialty === "Neurology") || AVAILABLE_DOCTORS[6];
  }
  if (combined.includes("stomach") || combined.includes("abdomen") || combined.includes("abdominal") || combined.includes("digestion") || combined.includes("acid")) {
    return AVAILABLE_DOCTORS.find((d) => d.specialty === "Gastroenterology") || AVAILABLE_DOCTORS[7];
  }
  return AVAILABLE_DOCTORS[0]; // Dr. Rajesh Sharma
}

export function ClinicalIntakeForm({ patientName, onCancel, onSuccess }: ClinicalIntakeFormProps) {
  const [step, setStep] = React.useState<number>(1);
  const totalSteps = 4;

  const [primaryConcern, setPrimaryConcern] = React.useState(PRIMARY_CONCERNS[0]);
  const [otherConcern, setOtherConcern] = React.useState("");
  const [symptomDetails, setSymptomDetails] = React.useState("");
  const [duration, setDuration] = React.useState(DURATIONS[1]);

  const [severityRating, setSeverityRating] = React.useState<number>(5);
  const [progression, setProgression] = React.useState(PROGRESSIONS[0]);
  const [selectedTriggers, setSelectedTriggers] = React.useState<string[]>([COMMON_TRIGGERS[0]]);

  const [selectedConditions, setSelectedConditions] = React.useState<string[]>(["None of the above"]);
  const [medications, setMedications] = React.useState("");
  const [selectedAllergies, setSelectedAllergies] = React.useState<string[]>([
    "No Known Drug Allergies (NKDA)",
  ]);
  const [priorSurgeries, setPriorSurgeries] = React.useState("");

  const [smoking, setSmoking] = React.useState(false);
  const [alcohol, setAlcohol] = React.useState(false);
  const [sedentary, setSedentary] = React.useState(false);
  const [selectedRedFlags, setSelectedRedFlags] = React.useState<string[]>([
    "None of these emergency symptoms",
  ]);
  const [consultationMode, setConsultationMode] = React.useState<"in_person" | "teleconsultation">(
    "in_person"
  );
  const [specialty, setSpecialty] = React.useState(SPECIALTIES[0].name);
  const [preferredDate, setPreferredDate] = React.useState(
    new Date(Date.now() + 86400000).toISOString().split("T")[0]
  );
  const [preferredTime, setPreferredTime] = React.useState("10:30 AM");

  // Doctor Choice Mode: "ai_suggested" | "custom_choose"
  const [doctorChoiceMode, setDoctorChoiceMode] = React.useState<"ai_suggested" | "custom_choose">("ai_suggested");
  const [customDoctorId, setCustomDoctorId] = React.useState<string>(AVAILABLE_DOCTORS[0].id);
  const [doctorSearch, setDoctorSearch] = React.useState("");

  const toggleArrayItem = (
    item: string,
    current: string[],
    setFn: React.Dispatch<React.SetStateAction<string[]>>,
    noneOption: string
  ) => {
    if (item === noneOption) {
      setFn([noneOption]);
      return;
    }
    const filtered = current.filter((x) => x !== noneOption);
    if (filtered.includes(item)) {
      const remaining = filtered.filter((x) => x !== item);
      setFn(remaining.length === 0 ? [noneOption] : remaining);
    } else {
      setFn([...filtered, item]);
    }
  };

  const hasRedFlags = selectedRedFlags.some((x) => x !== "None of these emergency symptoms");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const chosenConcern =
      primaryConcern === "Other Health Concern" && otherConcern.trim()
        ? otherConcern.trim()
        : primaryConcern;

    let triageCategory: "routine" | "priority" | "urgent" = "routine";
    if (hasRedFlags || severityRating >= 8) {
      triageCategory = "urgent";
    } else if (severityRating >= 5 || progression.includes("worse")) {
      triageCategory = "priority";
    }

    const intakeId = `JIV-INTK-${Math.floor(10000 + Math.random() * 90000)}`;
    const matchedDept = SPECIALTIES.find((s) => s.name === specialty)?.dept || "General OPD";

    const intakeData: ClinicalIntakeData = {
      intakeId,
      submittedAt: new Date().toISOString(),
      primaryConcern: chosenConcern,
      symptomDetails: symptomDetails.trim() || "No narrative provided.",
      duration,
      severityRating,
      progression,
      triggers: selectedTriggers.join(", "),
      chronicConditions: selectedConditions,
      currentMedications: medications.trim() || "None reported",
      knownAllergies: selectedAllergies.join(", "),
      priorSurgeries: priorSurgeries.trim() || "None reported",
      lifestyle: { smoking, alcohol, sedentary },
      redFlags: selectedRedFlags,
      consultationMode,
      targetSpecialty: specialty,
      triageCategory,
      clinicalSummary: `Patient (${patientName}) presents with ${chosenConcern} lasting ${duration}. Severity: ${severityRating}/10 (${progression}). Triggers: ${selectedTriggers.join(
        ", "
      )}. Pre-existing conditions: ${selectedConditions.join(
        ", "
      )}. Daily medications: ${medications.trim() || "None"}. Allergies: ${selectedAllergies.join(", ")}.`,
    };

    const tokenNumber = Math.floor(Math.random() * 40) + 1;
    const roomNumber = "OPD Room 102";

    const aiDoctor = getAiSuggestedDoctor(chosenConcern, symptomDetails);
    const selectedDoctor =
      doctorChoiceMode === "ai_suggested"
        ? aiDoctor
        : AVAILABLE_DOCTORS.find((d) => d.id === customDoctorId) || AVAILABLE_DOCTORS[0];

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: "pat-current",
      patientName,
      patientAge: 32,
      patientGender: "Male",
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorSpecialty: selectedDoctor.specialty,
      department: selectedDoctor.department,
      date: preferredDate,
      time: preferredTime,
      status: "scheduled",
      reason: chosenConcern,
      tokenNumber,
      roomNumber,
      intakeBrief: intakeData,
    };

    // 1. Post to MongoDB / Memory API so doctors in OPD Room 102 receive it live
    try {
      await fetch("/api/data/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAppointment),
      });

      await fetch("/api/data/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(intakeData),
      });
    } catch (apiErr) {
      console.warn("API sync error:", apiErr);
    }

    // 2. Save locally for instant client responsiveness
    saveStoredAppointment(newAppointment);
    onSuccess(newAppointment);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Pre-Consultation Clinical Health Assessment
              </h3>
              <p className="text-xs text-slate-500">
                15 questions so your clinician understands your case before you arrive
              </p>
            </div>
          </div>
          <Badge variant="info">Stage {step} of {totalSteps}</Badge>
        </div>

        <div className="grid grid-cols-4 gap-2 mt-4">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all ${
                s <= step ? "bg-brand-600" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Question 1: What is the primary reason for your consultation today? *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PRIMARY_CONCERNS.map((concern) => (
                  <button
                    key={concern}
                    type="button"
                    onClick={() => setPrimaryConcern(concern)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition cursor-pointer flex items-center justify-between active:scale-[0.98] ${
                      primaryConcern === concern
                        ? "bg-brand-50 border-brand-400 text-brand-900 ring-2 ring-brand-500/20 shadow-sm"
                        : "bg-slate-50 hover:bg-slate-100/80 active:bg-slate-100 border-slate-200 text-slate-800"
                    }`}
                  >
                    <span>{concern}</span>
                    {primaryConcern === concern && (
                      <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                    )}
                  </button>
                ))}
              </div>

              {primaryConcern === "Other Health Concern" && (
                <input
                  type="text"
                  placeholder="Please specify your health concern..."
                  value={otherConcern}
                  onChange={(e) => setOtherConcern(e.target.value)}
                  className="w-full mt-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#17221f] text-xs text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c] focus:outline-none focus:ring-2 focus:ring-brand-500"
                  required
                />
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                Question 2: Describe what you are feeling in your own words *
              </label>
              <textarea
                rows={3}
                placeholder="e.g. I have a sharp pain behind my breastbone that starts when walking up stairs. It eases when resting for a few minutes..."
                value={symptomDetails}
                onChange={(e) => setSymptomDetails(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#17221f] text-xs text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c] focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                Question 3: How long have you had this issue? *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {DURATIONS.map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setDuration(dur)}
                    className={`p-2.5 rounded-xl border text-center text-xs font-semibold transition cursor-pointer active:scale-[0.98] ${
                      duration === dur
                        ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                        : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 dark:hover:bg-[#202e2a] active:bg-slate-200 border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#ecf3f0]"
                    }`}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Question 4: Pain / Discomfort Intensity Rating (1 - 10)
                </label>
                <span className="text-sm font-extrabold text-brand-600 px-2.5 py-0.5 bg-brand-50 rounded-lg border border-brand-200">
                  {severityRating} / 10 &bull;{" "}
                  {severityRating <= 3
                    ? "Mild Discomfort"
                    : severityRating <= 6
                    ? "Moderate Pain"
                    : severityRating <= 8
                    ? "Severe Pain"
                    : "Debilitating / Very Severe"}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={severityRating}
                onChange={(e) => setSeverityRating(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium px-1">
                <span>1 (Very Mild)</span>
                <span>5 (Moderate)</span>
                <span>10 (Unbearable)</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Question 5: How has it progressed over time? *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PROGRESSIONS.map((prog) => (
                  <button
                    key={prog}
                    type="button"
                    onClick={() => setProgression(prog)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition cursor-pointer flex items-center justify-between active:scale-[0.98] ${
                      progression === prog
                        ? "bg-brand-50 border-brand-400 text-brand-900 ring-2 ring-brand-500/20"
                        : "bg-slate-50 hover:bg-slate-100 active:bg-slate-100 border-slate-200 text-slate-800"
                    }`}
                  >
                    <span>{prog}</span>
                    {progression === prog && (
                      <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Question 6: Does anything make it worse or trigger it? (Select all that apply)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {COMMON_TRIGGERS.map((trig) => {
                  const isChecked = selectedTriggers.includes(trig);
                  return (
                    <button
                      key={trig}
                      type="button"
                      onClick={() =>
                        toggleArrayItem(
                          trig,
                          selectedTriggers,
                          setSelectedTriggers,
                          "No specific trigger noticed"
                        )
                      }
                      className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition cursor-pointer flex items-center justify-between active:scale-[0.98] ${
                        isChecked
                          ? "bg-teal-50 border-teal-400 text-teal-900 ring-2 ring-teal-500/20"
                          : "bg-slate-50 hover:bg-slate-100 active:bg-slate-100 border-slate-200 text-slate-700"
                      }`}
                    >
                      <span>{trig}</span>
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Question 7: Existing chronic medical conditions (Medical History)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CHRONIC_CONDITIONS.map((cond) => {
                  const isChecked = selectedConditions.includes(cond);
                  return (
                    <button
                      key={cond}
                      type="button"
                      onClick={() =>
                        toggleArrayItem(
                          cond,
                          selectedConditions,
                          setSelectedConditions,
                          "None of the above"
                        )
                      }
                      className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition cursor-pointer flex items-center justify-between active:scale-[0.98] ${
                        isChecked
                          ? "bg-indigo-50 border-indigo-400 text-indigo-900 ring-2 ring-indigo-500/20"
                          : "bg-slate-50 hover:bg-slate-100 active:bg-slate-100 border-slate-200 text-slate-700"
                      }`}
                    >
                      <span>{cond}</span>
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                Question 8: What daily medications or supplements are you currently taking?
              </label>
              <input
                type="text"
                placeholder="e.g. Telmisartan 40mg, Metformin 500mg, Multivitamin (or type None)"
                value={medications}
                onChange={(e) => setMedications(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#17221f] text-xs text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c] focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                Question 9: Known Drug or Substance Allergies
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {COMMON_ALLERGIES.map((allergy) => {
                  const isChecked = selectedAllergies.includes(allergy);
                  return (
                    <button
                      key={allergy}
                      type="button"
                      onClick={() =>
                        toggleArrayItem(
                          allergy,
                          selectedAllergies,
                          setSelectedAllergies,
                          "No Known Drug Allergies (NKDA)"
                        )
                      }
                      className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition cursor-pointer flex items-center justify-between active:scale-[0.98] ${
                        isChecked
                          ? "bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-800 text-rose-900 dark:text-rose-200 ring-2 ring-rose-500/20"
                          : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 dark:hover:bg-[#202e2a] active:bg-slate-100 border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#ecf3f0]"
                      }`}
                    >
                      <span>{allergy}</span>
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                Question 10: Previous surgeries or hospital admissions
              </label>
              <input
                type="text"
                placeholder="e.g. Appendectomy (2021), Gallbladder surgery (2018), or None"
                value={priorSurgeries}
                onChange={(e) => setPriorSurgeries(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#17221f] text-xs text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c] focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Question 11: Lifestyle &amp; Daily Habits
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSmoking(!smoking)}
                  className={`p-3 rounded-xl border font-semibold text-center transition cursor-pointer active:scale-[0.98] ${
                    smoking
                      ? "bg-amber-100 border-amber-300 text-amber-900"
                      : "bg-slate-50 hover:bg-slate-100 active:bg-slate-200 border-slate-200 text-slate-600"
                  }`}
                >
                  Tobacco / Smoking: <strong className="block">{smoking ? "Yes" : "No"}</strong>
                </button>

                <button
                  type="button"
                  onClick={() => setAlcohol(!alcohol)}
                  className={`p-3 rounded-xl border font-semibold text-center transition cursor-pointer active:scale-[0.98] ${
                    alcohol
                      ? "bg-amber-100 border-amber-300 text-amber-900"
                      : "bg-slate-50 hover:bg-slate-100 active:bg-slate-200 border-slate-200 text-slate-600"
                  }`}
                >
                  Alcohol: <strong className="block">{alcohol ? "Regular" : "None / Rare"}</strong>
                </button>

                <button
                  type="button"
                  onClick={() => setSedentary(!sedentary)}
                  className={`p-3 rounded-xl border font-semibold text-center transition cursor-pointer active:scale-[0.98] ${
                    sedentary
                      ? "bg-amber-100 border-amber-300 text-amber-900"
                      : "bg-slate-50 hover:bg-slate-100 active:bg-slate-200 border-slate-200 text-slate-600"
                  }`}
                >
                  Activity: <strong className="block">{sedentary ? "Sedentary" : "Active"}</strong>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                Question 12: Emergency Red Flag Checklist (Select any currently active) *
              </label>
              <div className="space-y-1.5">
                {RED_FLAGS.map((flag) => {
                  const isChecked = selectedRedFlags.includes(flag);
                  const isDanger = flag !== "None of these emergency symptoms";
                  return (
                    <button
                      key={flag}
                      type="button"
                      onClick={() =>
                        toggleArrayItem(
                          flag,
                          selectedRedFlags,
                          setSelectedRedFlags,
                          "None of these emergency symptoms"
                        )
                      }
                      className={`w-full p-2.5 rounded-xl border text-left text-xs font-semibold transition cursor-pointer flex items-center justify-between active:scale-[0.98] ${
                        isChecked
                          ? isDanger
                            ? "bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-500/20"
                            : "bg-emerald-50 border-emerald-400 text-emerald-950"
                          : "bg-slate-50 hover:bg-slate-100 active:bg-slate-100 border-slate-200 text-slate-700"
                      }`}
                    >
                      <span>{flag}</span>
                      {isChecked && (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isDanger ? "text-rose-600" : "text-emerald-600"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasRedFlags && (
                <div className="p-3 bg-rose-100/80 border border-rose-300 rounded-xl text-xs text-rose-950 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Important Clinical Advisory:</strong>
                    <span>
                      You indicated potentially critical symptoms. While we will schedule your review,
                      if you are in acute distress, please proceed directly to the nearest Emergency
                      Department immediately.
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Question 13: Consultation Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setConsultationMode("in_person")}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer active:scale-[0.98] ${
                      consultationMode === "in_person"
                        ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                        : "bg-slate-50 hover:bg-slate-100 active:bg-slate-200 border-slate-200 text-slate-700"
                    }`}
                  >
                    Hospital OPD
                  </button>
                  <button
                    type="button"
                    onClick={() => setConsultationMode("teleconsultation")}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer active:scale-[0.98] ${
                      consultationMode === "teleconsultation"
                        ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                        : "bg-slate-50 hover:bg-slate-100 active:bg-slate-200 border-slate-200 text-slate-700"
                    }`}
                  >
                    Video Consult
                  </button>
                </div>
              </div>
            </div>

            {/* Question 14: Doctor Selection Mode (AI Suggested vs Custom Choose) */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                  Question 14: Doctor Assignment Preference *
                </label>
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                  <Building2 className="w-3 h-3" /> Assigned to OPD Room 102
                </span>
              </div>

              {/* Two Choices Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Choice 1: AI Suggested Doctor */}
                <button
                  type="button"
                  onClick={() => setDoctorChoiceMode("ai_suggested")}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer active:scale-[0.98] ${
                    doctorChoiceMode === "ai_suggested"
                      ? "bg-gradient-to-br from-emerald-50/90 via-teal-50/40 to-emerald-100/30 dark:from-emerald-950/40 dark:via-[#132822] dark:to-teal-950/30 border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm"
                      : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 dark:hover:bg-[#1e2d29] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      1. AI Suggested Doctor
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-md">
                      Smart Triage Match
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {getAiSuggestedDoctor(primaryConcern, symptomDetails).name}
                  </p>
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {getAiSuggestedDoctor(primaryConcern, symptomDetails).specialty}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    AI matched automatically based on your symptom narrative &amp; clinical severity.
                  </p>
                </button>

                {/* Choice 2: Select Doctor Yourself */}
                <button
                  type="button"
                  onClick={() => setDoctorChoiceMode("custom_choose")}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer active:scale-[0.98] ${
                    doctorChoiceMode === "custom_choose"
                      ? "bg-gradient-to-br from-brand-50/90 via-emerald-50/40 to-teal-100/30 dark:from-[#152e27] dark:via-[#132822] dark:to-[#17221f] border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm"
                      : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 dark:hover:bg-[#1e2d29] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                      <Stethoscope className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      2. Select Doctor Yourself
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-300 px-2 py-0.5 rounded-md">
                      Manual Choice
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Hospital Clinicians Directory
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-0.5">
                    {AVAILABLE_DOCTORS.length} Specialists Available
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    Pick your preferred clinician, view fees, hospital location &amp; degrees.
                  </p>
                </button>
              </div>

              {/* View Doctor Details for Option 1: AI Suggested Doctor */}
              {doctorChoiceMode === "ai_suggested" && (() => {
                const aiDoc = getAiSuggestedDoctor(primaryConcern, symptomDetails);
                return (
                  <div className="p-4 bg-gradient-to-br from-emerald-50/80 to-white dark:from-[#142320] dark:to-[#111c19] border border-emerald-200 dark:border-emerald-800/60 rounded-2xl space-y-3 animate-in fade-in duration-200 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-emerald-100 dark:border-emerald-900/40 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                            <Sparkles className="w-4 h-4" />
                          </span>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                              {aiDoc.name}
                              <span className="text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                                AI Recommended
                              </span>
                            </h4>
                            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                              {aiDoc.specialty} • {aiDoc.department}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-700">
                          <Banknote className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          {aiDoc.fee}
                        </span>
                      </div>
                    </div>

                    {/* Doctor Details Grid: Fee, Location, Distance, Degree */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5 text-xs">
                      {/* Degree */}
                      <div className="flex items-start gap-2 p-2.5 rounded-xl bg-white dark:bg-[#182723] border border-emerald-100 dark:border-white/5">
                        <GraduationCap className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">
                            Degree &amp; Qualification
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">
                            {aiDoc.degree}
                          </span>
                        </div>
                      </div>

                      {/* Consultation Fee */}
                      <div className="flex items-start gap-2 p-2.5 rounded-xl bg-white dark:bg-[#182723] border border-emerald-100 dark:border-white/5">
                        <Banknote className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">
                            Consultation Fee
                          </span>
                          <span className="font-bold text-emerald-700 dark:text-emerald-400 text-xs">
                            {aiDoc.fee}
                          </span>
                          <span className="text-[10px] text-slate-400 ml-1">(Pay at counter)</span>
                        </div>
                      </div>

                      {/* Hospital Location */}
                      <div className="flex items-start gap-2 p-2.5 rounded-xl bg-white dark:bg-[#182723] border border-emerald-100 dark:border-white/5">
                        <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">
                            Hospital Location
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">
                            {aiDoc.location}
                          </span>
                        </div>
                      </div>

                      {/* Distance */}
                      <div className="flex items-start gap-2 p-2.5 rounded-xl bg-white dark:bg-[#182723] border border-emerald-100 dark:border-white/5">
                        <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">
                            Distance from You
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">
                            {aiDoc.distance}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Experience & AI Rationale */}
                    <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-100/50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 text-xs">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          {aiDoc.rating}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {aiDoc.experience}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {aiDoc.roomNumber}
                        </span>
                      </div>
                    </div>

                    {aiDoc.matchedReason && (
                      <p className="text-[11px] text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-200/60 dark:border-emerald-800/40">
                        <strong>AI Clinical Note:</strong> {aiDoc.matchedReason}
                      </p>
                    )}
                  </div>
                );
              })()}

              {/* View Doctor Details for Option 2: Custom Choose Doctor */}
              {doctorChoiceMode === "custom_choose" && (
                <div className="p-3.5 bg-slate-50 dark:bg-[#14201c] border border-slate-200 dark:border-white/10 rounded-2xl space-y-3 animate-in fade-in duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        Select Your Consultant (OPD Room 102):
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Compare consultation fee, hospital location, distance &amp; qualifications.
                      </p>
                    </div>
                    <div className="relative w-full sm:w-56">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search doctor or specialty..."
                        value={doctorSearch}
                        onChange={(e) => setDoctorSearch(e.target.value)}
                        className="w-full pl-8 pr-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-[#182723] focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
                    {AVAILABLE_DOCTORS.filter((doc) => {
                      if (!doctorSearch.trim()) return true;
                      const q = doctorSearch.toLowerCase();
                      return (
                        doc.name.toLowerCase().includes(q) ||
                        doc.specialty.toLowerCase().includes(q) ||
                        doc.degree.toLowerCase().includes(q) ||
                        doc.location.toLowerCase().includes(q)
                      );
                    }).map((doc) => {
                      const isSelected = customDoctorId === doc.id;
                      return (
                        <div
                          key={doc.id}
                          onClick={() => setCustomDoctorId(doc.id)}
                          className={`p-3 rounded-xl border cursor-pointer transition text-left active:scale-[0.99] flex flex-col justify-between gap-2 ${
                            isSelected
                              ? "bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-500 ring-2 ring-emerald-500/20 text-emerald-950 dark:text-emerald-100 shadow-sm"
                              : "bg-white dark:bg-[#182723] hover:bg-slate-100/80 dark:hover:bg-[#1e302b] border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200"
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div>
                                <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                  {doc.name}
                                  {isSelected && (
                                    <span className="text-[9px] font-bold bg-emerald-600 text-white px-1.5 py-0.2 rounded">
                                      SELECTED
                                    </span>
                                  )}
                                </p>
                                <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                                  {doc.specialty}
                                </p>
                              </div>
                              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-700 shrink-0">
                                {doc.fee}
                              </span>
                            </div>

                            {/* Details: Degree, Location, Distance */}
                            <div className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300 mt-2">
                              <div className="flex items-center gap-1.5">
                                <GraduationCap className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                                <span className="truncate font-medium">{doc.degree}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                                <span className="truncate">{doc.location}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                                <span className="font-semibold text-emerald-700 dark:text-emerald-400">{doc.distance}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/5 text-[10px]">
                            <span className="text-slate-500 dark:text-slate-400 font-medium">
                              {doc.experience} • {doc.rating}
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                              {doc.roomNumber}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-1.5 pt-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                Question 15: Preferred Consultation Date &amp; Slot
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-900 dark:text-[#ecf3f0] bg-slate-50 dark:bg-[#17221f] focus:outline-none focus:ring-2 focus:ring-brand-500"
                  required
                />
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-900 dark:text-[#ecf3f0] bg-slate-50 dark:bg-[#17221f] focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option value="09:30 AM">Morning 09:30 AM</option>
                  <option value="10:30 AM">Morning 10:30 AM</option>
                  <option value="11:30 AM">Morning 11:30 AM</option>
                  <option value="02:30 PM">Afternoon 02:30 PM</option>
                  <option value="04:00 PM">Afternoon 04:00 PM</option>
                  <option value="06:00 PM">Evening 06:00 PM</option>
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setStep(step - 1)}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              Previous Stage
            </Button>
          ) : (
            <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
              Cancel
            </Button>
          )}

          {step < totalSteps ? (
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => {
                if (step === 1 && !symptomDetails.trim()) {
                  alert("Please provide a brief description of your symptoms for the doctor.");
                  return;
                }
                setStep(step + 1);
              }}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              Continue to Stage {step + 1}
            </Button>
          ) : (
            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20"
              rightIcon={<CheckCircle2 className="w-4 h-4" />}
            >
              Confirm Clinical Intake &amp; Book Visit
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}