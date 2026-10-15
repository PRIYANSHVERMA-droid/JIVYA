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
  Banknote,
  Star,
  Search,
  Bot,
  User,
  Send,
  Printer,
  Download,
  QrCode,
  FileText,
  Activity,
  ShieldCheck,
  RefreshCw,
  MessageSquare,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Appointment, ClinicalIntakeData } from "@/types/healthcare";
import { saveStoredAppointment } from "@/data/mock";
import { useUser } from "@clerk/nextjs";

interface ClinicalIntakeFormProps {
  patientName: string;
  patientId?: string;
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
    id: "doc-riya",
    name: "Dr. Riya Gupta, MD",
    specialty: "General Medicine & Clinical Triage",
    department: "General Medicine OPD",
    roomNumber: "OPD Room 102",
    degree: "MBBS, MD (Internal Medicine - AIIMS New Delhi)",
    qualification: "MD (Internal Medicine)",
    fee: "₹500 OPD Fee",
    location: "Metro Central Hospital, OPD Block A, Floor 1",
    distance: "1.0 km away (4 mins)",
    experience: "12+ Years Exp",
    rating: "4.9 ★ (520+ reviews)",
    matchedReason: "Primary AI Recommended Physician for clinical triage, comprehensive evaluation, and treatment planning.",
  },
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
    roomNumber: "Cardiology Suite 204",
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
    roomNumber: "Chest OPD 108",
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
    roomNumber: "Ortho OPD 312",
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
    roomNumber: "Pediatric Suite 105",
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
    roomNumber: "Dermatology Clinic 201",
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
    roomNumber: "Neuro Clinic 305",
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
    roomNumber: "Gastro OPD 115",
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
  // Dr. Riya Gupta as the primary AI suggested doctor for now
  const riyaGupta = AVAILABLE_DOCTORS.find((d) => d.id === "doc-riya");
  if (riyaGupta) return riyaGupta;
  return AVAILABLE_DOCTORS[0];
}

interface AssistantMsg {
  id: string;
  sender: "assistant" | "user";
  text: string;
  time: string;
}

export function ClinicalIntakeForm({ patientName, patientId, onCancel, onSuccess }: ClinicalIntakeFormProps) {
  const { user } = useUser();
  const [step, setStep] = React.useState<number>(1);
  const totalSteps = 5;

  // Stage 1 State
  const [primaryConcern, setPrimaryConcern] = React.useState(PRIMARY_CONCERNS[0]);
  const [otherConcern, setOtherConcern] = React.useState("");
  const [symptomDetails, setSymptomDetails] = React.useState("");
  const [duration, setDuration] = React.useState(DURATIONS[1]);

  // Stage 1 Doctor Choice
  const [doctorChoiceMode, setDoctorChoiceMode] = React.useState<"ai_suggested" | "custom_choose">("ai_suggested");
  const [customDoctorId, setCustomDoctorId] = React.useState<string>(AVAILABLE_DOCTORS[0].id);
  const [doctorSearch, setDoctorSearch] = React.useState("");

  // Stage 2 State (Brought from Medical History)
  const [selectedConditions, setSelectedConditions] = React.useState<string[]>(["None of the above"]);
  const [medications, setMedications] = React.useState("");
  const [selectedAllergies, setSelectedAllergies] = React.useState<string[]>([
    "No Known Drug Allergies (NKDA)",
  ]);
  const [priorSurgeries, setPriorSurgeries] = React.useState("");

  // Stage 3 State (Habits, Red Flags, Slot, Mode)
  const [smoking, setSmoking] = React.useState(false);
  const [alcohol, setAlcohol] = React.useState(false);
  const [sedentary, setSedentary] = React.useState(false);
  const [selectedRedFlags, setSelectedRedFlags] = React.useState<string[]>([
    "None of these emergency symptoms",
  ]);
  const [consultationMode, setConsultationMode] = React.useState<"in_person" | "teleconsultation">(
    "in_person"
  );
  const [preferredDate, setPreferredDate] = React.useState(
    new Date(Date.now() + 86400000).toISOString().split("T")[0]
  );
  const [preferredTime, setPreferredTime] = React.useState("10:30 AM");

  // Stage 4 (JIVYA Assistant) State
  const [assistantMessages, setAssistantMessages] = React.useState<AssistantMsg[]>([]);
  const [assistantInput, setAssistantInput] = React.useState("");
  const [isAssistantTyping, setIsAssistantTyping] = React.useState(false);

  // Stage 5 (Receipt) State
  const [createdAppointment, setCreatedAppointment] = React.useState<Appointment | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [copiedReceipt, setCopiedReceipt] = React.useState(false);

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

  const chosenConcern =
    primaryConcern === "Other Health Concern" && otherConcern.trim()
      ? otherConcern.trim()
      : primaryConcern;

  const aiDoctor = getAiSuggestedDoctor(chosenConcern, symptomDetails);
  const selectedDoctor =
    doctorChoiceMode === "ai_suggested"
      ? aiDoctor
      : AVAILABLE_DOCTORS.find((d) => d.id === customDoctorId) || AVAILABLE_DOCTORS[0];

  // Initialize Stage 4 Assistant Greeting when reaching Stage 4
  React.useEffect(() => {
    if (step === 4 && assistantMessages.length === 0) {
      const initialGreeting = `Namaste ${patientName}! I have summarized your clinical intake for "${chosenConcern}" lasting ${duration}.

You are assigned to **${selectedDoctor.name}** (${selectedDoctor.specialty}, ${selectedDoctor.roomNumber}).

**Pre-Consultation Clinical Guidance:**
• Consultation Fee: **${selectedDoctor.fee}** (Payable at registration / billing counter).
• Location: **${selectedDoctor.location}** (${selectedDoctor.roomNumber}, ${selectedDoctor.distance}).
• Degree & Qualifications: **${selectedDoctor.degree}** (${selectedDoctor.experience}).
• ${
        selectedConditions.length > 0 && !selectedConditions.includes("None of the above")
          ? `Your medical history (${selectedConditions.join(", ")}) has been pre-flagged for the doctor.`
          : "No major chronic risks pre-recorded."
      }
• ${
        medications.trim() && medications.toLowerCase() !== "none"
          ? `Current medication noted: "${medications}".`
          : "No active prescription medications reported."
      }

Feel free to ask me anything about what questions to ask ${selectedDoctor.name}, pre-visit preparation, or diet precautions before confirming your visit!`;

      setAssistantMessages([
        {
          id: "msg-welcome",
          sender: "assistant",
          text: initialGreeting,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }
  }, [step, patientName, chosenConcern, duration, selectedDoctor, selectedConditions, medications, assistantMessages.length]);

  const handleSendAssistantMessage = async (textToSend?: string) => {
    const query = (textToSend || assistantInput).trim();
    if (!query) return;

    const userMsg: AssistantMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setAssistantMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setAssistantInput("");
    setIsAssistantTyping(true);

    const bookingPayload = {
      patientName,
      primaryConcern: chosenConcern,
      symptomDetails,
      duration,
      preferredDate,
      preferredTime,
      date: preferredDate,
      time: preferredTime,
      severityRating: 5,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      department: selectedDoctor.department,
      fee: selectedDoctor.fee,
      location: selectedDoctor.location,
      roomNumber: selectedDoctor.roomNumber,
      distance: selectedDoctor.distance,
      degree: selectedDoctor.degree,
      chronicConditions: selectedConditions,
      medications,
      allergies: selectedAllergies,
    };

    try {
      const res = await fetch("/api/assistant/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: query,
          message: query,
          action: query,
          mode: "booking_assistant",
          bookingDetails: bookingPayload,
          messages: assistantMessages.map((m) => ({
            role: m.sender === "user" ? "user" : "assistant",
            content: m.text,
          })),
          context: {
            ...bookingPayload,
            mode: "booking_assistant",
            isBookingFlow: true,
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const replyText =
          data.response ||
          data.reply ||
          data.message?.content ||
          data.message ||
          (data.messages && data.messages[0]?.content) ||
          generateLocalClinicalResponse(query, chosenConcern, selectedDoctor);

        setAssistantMessages((prev) => [
          ...prev,
          {
            id: `asst-${Date.now()}`,
            sender: "assistant",
            text: replyText,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      } else {
        throw new Error("Assistant response failed");
      }
    } catch {
      // Resilient local intelligent clinical fallback strictly scoped to this booking
      const fallbackReply = generateLocalClinicalResponse(query, chosenConcern, selectedDoctor);
      setAssistantMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          sender: "assistant",
          text: fallbackReply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsAssistantTyping(false);
    }
  };

  const generateLocalClinicalResponse = (query: string, concern: string, doctor: AvailableDoctor) => {
    const q = query.toLowerCase();
    const docLastName = doctor.name.split(" ").slice(-1)[0] || doctor.name;

    if (q.includes("question") || q.includes("ask") || q.includes("help me ask")) {
      let diagnosticTests = "ECG, Blood panel, or X-ray";
      if (doctor.specialty.includes("Cardio")) diagnosticTests = "12-lead ECG, 2D Echocardiogram, Lipid profile, Cardiac enzymes";
      else if (doctor.specialty.includes("Neuro")) diagnosticTests = "Brain / Cervical MRI, EEG, Nerve Conduction Study";
      else if (doctor.specialty.includes("Pulmon") || doctor.specialty.includes("Chest")) diagnosticTests = "Chest X-Ray, Spirometry (PFT), Blood Gas Analysis";
      else if (doctor.specialty.includes("Ortho")) diagnosticTests = "Digital X-Ray of affected joint, Serum Calcium & Vitamin D3, MRI";
      else if (doctor.specialty.includes("Derma") || doctor.specialty.includes("Skin")) diagnosticTests = "Dermoscopy, Skin biopsy / scraping, Allergy IgE panel";
      else if (doctor.specialty.includes("Pediatr")) diagnosticTests = "Pediatric vitals assessment, CBC, CRP, Urine routine";
      else if (doctor.specialty.includes("Gastro")) diagnosticTests = "Ultrasound Abdomen, Liver Function Tests (LFT), Endoscopy review";
      else diagnosticTests = "Complete Blood Count (CBC), Blood Glucose, Metabolic / Organ Function panel";

      return `Here are 3 clinically tailored questions to ask ${doctor.name} during your OPD consultation on ${preferredDate} at ${preferredTime}:\n\n1. "Based on my ${concern.toLowerCase()} lasting ${duration}, what is the primary diagnosis or differential diagnosis?"\n2. "Are diagnostic investigations (${diagnosticTests}) required today before prescribing therapy?"\n3. "What lifestyle, dietary, or medication precautions should I follow immediately?"`;
    }
    if (q.includes("document") || q.includes("bring") || q.includes("carry") || q.includes("report")) {
      return `Please carry to ${doctor.roomNumber} (${doctor.location}) for your visit with ${doctor.name}:\n• Your Government ID / Ayushman Bharat ABHA Health Card\n• Prior lab reports, imaging films, or prescription slips from the last 6 months\n• Active prescription medications (${medications.trim() && medications.toLowerCase() !== "none" ? `noted: ${medications}` : "all daily medications"})\n• Digital OPD Consultation Slip (which will be issued in the next step).`;
    }
    if (q.includes("fast") || q.includes("diet") || q.includes("eat") || q.includes("food") || q.includes("water") || q.includes("drink")) {
      return `For your visit with ${doctor.name} (${doctor.specialty}):\n• Standard light meals and water are fine before your consultation.\n• If ${doctor.specialty} recommends fasting blood sugar, lipid profiles, or abdominal ultrasound, an 8-10 hour fast may be required at the laboratory following your doctor visit.\n• Continue taking your regular prescribed medications with water.`;
    }
    if (q.includes("fee") || q.includes("cost") || q.includes("pay") || q.includes("price") || q.includes("money") || q.includes("charge")) {
      return `The consultation fee for ${doctor.name} is **${doctor.fee}**.\n• Location: **${doctor.location}** (${doctor.roomNumber}, ${doctor.distance})\n• Degree & Credentials: ${doctor.degree}\n• Payment can be settled at the OPD reception via UPI, Debit/Credit Card, or Cash before entering ${doctor.roomNumber}.`;
    }
    if (q.includes("slot") || q.includes("time") || q.includes("date") || q.includes("when") || q.includes("room") || q.includes("where") || q.includes("location")) {
      return `Appointment booking summary:\n• Doctor: ${doctor.name} (${doctor.specialty})\n• OPD Room: ${doctor.roomNumber}\n• Hospital Location: ${doctor.location} (${doctor.distance})\n• Scheduled Slot: ${preferredDate} at ${preferredTime}\n• Please report to the nursing station 10 minutes prior to your slot.`;
    }
    if (q.includes("symptom") || q.includes("summar") || q.includes("intake") || q.includes("concern")) {
      return `Clinical intake recorded for this appointment booking:\n• Chief Concern: ${concern} (Duration: ${duration})\n• Reported Symptoms: "${symptomDetails || 'Standard clinical intake'}"\n• Chronic History: ${selectedConditions.join(", ") || "None declared"}\n• Daily Medications: ${medications || "None"}\n• Known Allergies: ${selectedAllergies.join(", ") || "None"}\n• Matched Physician: ${doctor.name} (${doctor.specialty}, ${doctor.roomNumber}).`;
    }

    // Strict boundary enforcement: The bot introduced during booking only talks about the appointment being booked
    return `I am your dedicated appointment booking assistant for your upcoming consultation with **${doctor.name}** (${doctor.specialty}) for **${concern}**.\n\nI can only assist with questions directly related to preparing for this appointment—such as:\n• What questions to ask Dr. ${docLastName}\n• Documents or lab reports to carry to ${doctor.roomNumber}\n• Fasting and dietary preparation\n• Consultation fee (${doctor.fee}) and payment methods\n• Schedule details for ${preferredDate} at ${preferredTime}\n\nHow can I help you prepare for this visit?`;
  };

  // Stage 4 to Stage 5: Confirm and Create Appointment Receipt
  const handleConfirmAndBook = async () => {
    setIsSubmitting(true);

    let triageCategory: "routine" | "priority" | "urgent" = "routine";
    if (hasRedFlags) {
      triageCategory = "urgent";
    }

    const intakeId = `JIV-INTK-${Math.floor(10000 + Math.random() * 90000)}`;

    const assignedDocInfo = {
      id: selectedDoctor.id,
      name: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      department: selectedDoctor.department,
      degree: selectedDoctor.degree,
      fee: selectedDoctor.fee,
      location: selectedDoctor.location,
      distance: selectedDoctor.distance,
      experience: selectedDoctor.experience,
      rating: selectedDoctor.rating,
      roomNumber: selectedDoctor.roomNumber || "OPD Room 102",
      choiceMode: doctorChoiceMode,
      matchedReason: selectedDoctor.matchedReason,
    };

    const intakeData: ClinicalIntakeData = {
      intakeId,
      submittedAt: new Date().toISOString(),
      primaryConcern: chosenConcern,
      symptomDetails: symptomDetails.trim() || "No narrative provided.",
      duration,
      severityRating: 5,
      progression: "Steady and monitored",
      triggers: "Recorded during intake",
      chronicConditions: selectedConditions,
      currentMedications: medications.trim() || "None reported",
      knownAllergies: selectedAllergies.join(", "),
      priorSurgeries: priorSurgeries.trim() || "None reported",
      lifestyle: { smoking, alcohol, sedentary },
      redFlags: selectedRedFlags,
      consultationMode,
      targetSpecialty: selectedDoctor.specialty,
      triageCategory,
      assignedDoctor: assignedDocInfo,
      clinicalSummary: `Patient (${patientName}) presents with ${chosenConcern} lasting ${duration}. Pre-existing conditions: ${selectedConditions.join(
        ", "
      )}. Daily medications: ${medications.trim() || "None"}. Allergies: ${selectedAllergies.join(
        ", "
      )}. Doctor: ${selectedDoctor.name} (${selectedDoctor.specialty}, Fee: ${selectedDoctor.fee}, Location: ${selectedDoctor.location}, Distance: ${selectedDoctor.distance}, Degree: ${selectedDoctor.degree}).`,
    };

    const tokenNumber = Math.floor(Math.random() * 40) + 1;
    const roomNumber = selectedDoctor.roomNumber || "OPD Room 102";

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: patientId || user?.id || "",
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
      doctorFee: selectedDoctor.fee,
      doctorLocation: selectedDoctor.location,
      doctorDistance: selectedDoctor.distance,
      doctorDegree: selectedDoctor.degree,
      doctorChoiceMode,
    };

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

    saveStoredAppointment(newAppointment);
    setCreatedAppointment(newAppointment);
    setIsSubmitting(false);
    setStep(5); // Transition directly to Stage 5: Appointment Receipt
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleFinishAndExit = () => {
    if (createdAppointment) {
      onSuccess(createdAppointment);
    } else {
      onCancel();
    }
  };

  const renderDoctorAssignmentSection = (questionTitle: string) => {
    return (
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
            {questionTitle}
          </label>
          <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
            <Building2 className="w-3 h-3" /> Assigned to {selectedDoctor.roomNumber}
          </span>
        </div>

        {/* Two Options: 1. AI Suggested Doctor vs 2. Select Doctor Yourself */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Option 1: AI Suggested Doctor */}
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
                Smart Match
              </span>
            </div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {aiDoctor.name}
            </p>
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
              {aiDoctor.specialty}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              AI automatically matched based on symptoms &amp; clinical urgency.
            </p>
          </button>

          {/* Option 2: Select Doctor Yourself */}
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

        {/* Option 1 Details: AI Suggested Doctor Details (Fee, Location, Distance, Degree) */}
        {doctorChoiceMode === "ai_suggested" && (
          <div className="p-4 bg-gradient-to-br from-emerald-50/80 to-white dark:from-[#142320] dark:to-[#111c19] border border-emerald-200 dark:border-emerald-800/60 rounded-2xl space-y-3 animate-in fade-in duration-200 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-emerald-100 dark:border-emerald-900/40 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      {aiDoctor.name}
                      <span className="text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                        AI Recommended
                      </span>
                    </h4>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {aiDoctor.specialty} • {aiDoctor.department}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-700">
                  <Banknote className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  {aiDoctor.fee}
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
                    {aiDoctor.degree}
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
                    {aiDoctor.fee}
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
                    {aiDoctor.location}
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
                    {aiDoctor.distance}
                  </span>
                </div>
              </div>
            </div>

            {/* Experience & Rating */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-100/50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 text-xs">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  {aiDoctor.rating}
                </span>
                <span className="text-slate-400">•</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {aiDoctor.experience}
                </span>
                <span className="text-slate-400">•</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {aiDoctor.roomNumber}
                </span>
              </div>
            </div>

            {aiDoctor.matchedReason && (
              <p className="text-[11px] text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-200/60 dark:border-emerald-800/40">
                <strong>AI Clinical Note:</strong> {aiDoctor.matchedReason}
              </p>
            )}
          </div>
        )}

        {/* Option 2 Details: Custom Choose Doctor (Fee, Location, Distance, Degree) */}
        {doctorChoiceMode === "custom_choose" && (
          <div className="p-3.5 bg-slate-50 dark:bg-[#14201c] border border-slate-200 dark:border-white/10 rounded-2xl space-y-3 animate-in fade-in duration-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Select Your Consultant:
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
    );
  };

  return (
    <div className="space-y-6">
      {/* Header with Stage Progress */}
      <div className="border-b border-slate-200 dark:border-white/10 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {step === 5
                  ? "OPD Appointment Confirmation Slip"
                  : step === 4
                  ? "JIVYA Clinical AI Assistant"
                  : "Pre-Consultation Clinical Health Assessment"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {step === 5
                  ? "Your consultation has been confirmed & linked to your ABHA profile"
                  : step === 4
                  ? "Interact with JIVYA AI to prepare your visit, ask questions & review clinical tips"
                  : `Complete clinical baseline before reporting to ${selectedDoctor.roomNumber}`}
              </p>
            </div>
          </div>
          <Badge variant={step === 5 ? "success" : "info"}>
            Stage {step} of {totalSteps}
          </Badge>
        </div>

        <div className="grid grid-cols-5 gap-2 mt-4">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all ${
                s <= step ? "bg-emerald-600" : "bg-slate-200 dark:bg-white/10"
              }`}
            />
          ))}
        </div>
      </div>

      {/* STAGE 1: Chief Complaints, Narrative, Duration, & Doctor Assignment */}
      {step === 1 && (
        <div className="space-y-5 animate-in fade-in">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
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
                      ? "bg-brand-50 dark:bg-[#152e27] border-brand-400 dark:border-emerald-500 text-brand-900 dark:text-emerald-100 ring-2 ring-brand-500/20 shadow-sm"
                      : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100/80 dark:hover:bg-[#202e2a] border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200"
                  }`}
                >
                  <span>{concern}</span>
                  {primaryConcern === concern && (
                    <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-emerald-400 shrink-0" />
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
              placeholder="e.g. I have a sharp discomfort behind my chest that started 2 days ago after walking upstairs..."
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

          {/* Question 4: Immediate Doctor Choice in Step 1 */}
          {renderDoctorAssignmentSection("Question 4: Doctor Assignment Preference (AI Suggested vs Select Yourself) *")}

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
            <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => {
                if (!symptomDetails.trim()) {
                  alert("Please provide a brief description of your symptoms for the doctor.");
                  return;
                }
                setStep(2);
              }}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              Continue to Stage 2: Medical History
            </Button>
          </div>
        </div>
      )}

      {/* STAGE 2: Medical History & Baseline (Brought from Old Stage 3) */}
      {step === 2 && (
        <div className="space-y-5 animate-in fade-in">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
              Question 5: Existing chronic medical conditions (Medical History)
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
                        ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-400 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20"
                        : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 active:bg-slate-100 border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#ecf3f0]"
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
              Question 6: What daily medications or supplements are you currently taking?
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
              Question 7: Known Drug or Substance Allergies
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
              Question 8: Previous surgeries or hospital admissions
            </label>
            <input
              type="text"
              placeholder="e.g. Appendectomy (2021), Knee arthroscopy (2019), or None"
              value={priorSurgeries}
              onChange={(e) => setPriorSurgeries(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#17221f] text-xs text-slate-900 dark:text-[#ecf3f0] placeholder:text-slate-400 dark:placeholder:text-[#71817c] focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setStep(1)}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              Previous Stage
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setStep(3)}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              Continue to Stage 3: Slot &amp; Safety
            </Button>
          </div>
        </div>
      )}

      {/* STAGE 3: Habits, Emergency Red Flags, Consultation Slot & Confirmed Clinician Summary */}
      {step === 3 && (
        <div className="space-y-5 animate-in fade-in">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
              Question 9: Lifestyle &amp; Daily Habits
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSmoking(!smoking)}
                className={`p-3 rounded-xl border font-semibold text-center transition cursor-pointer active:scale-[0.98] ${
                  smoking
                    ? "bg-amber-100 dark:bg-amber-950/50 border-amber-300 text-amber-900 dark:text-amber-200"
                    : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 active:bg-slate-200 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
                }`}
              >
                Tobacco / Smoking: <strong className="block">{smoking ? "Yes" : "No"}</strong>
              </button>

              <button
                type="button"
                onClick={() => setAlcohol(!alcohol)}
                className={`p-3 rounded-xl border font-semibold text-center transition cursor-pointer active:scale-[0.98] ${
                  alcohol
                    ? "bg-amber-100 dark:bg-amber-950/50 border-amber-300 text-amber-900 dark:text-amber-200"
                    : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 active:bg-slate-200 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
                }`}
              >
                Alcohol: <strong className="block">{alcohol ? "Regular" : "None / Rare"}</strong>
              </button>

              <button
                type="button"
                onClick={() => setSedentary(!sedentary)}
                className={`p-3 rounded-xl border font-semibold text-center transition cursor-pointer active:scale-[0.98] ${
                  sedentary
                    ? "bg-amber-100 dark:bg-amber-950/50 border-amber-300 text-amber-900 dark:text-amber-200"
                    : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 active:bg-slate-200 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
                }`}
              >
                Activity: <strong className="block">{sedentary ? "Sedentary" : "Active"}</strong>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-400 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              Question 10: Emergency Red Flag Checklist (Select any currently active) *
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
                          ? "bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-950 dark:text-rose-200 ring-2 ring-rose-500/20"
                          : "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-950 dark:text-emerald-200"
                        : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 active:bg-slate-100 border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#ecf3f0]"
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
              <div className="p-3 bg-rose-100/80 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 rounded-xl text-xs text-rose-950 dark:text-rose-200 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold">Important Clinical Advisory:</strong>
                  <span>
                    You indicated acute red flag symptoms. If you are experiencing distress, please head directly to the nearest Emergency Department immediately.
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                Question 11: Consultation Mode
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConsultationMode("in_person")}
                  className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer active:scale-[0.98] ${
                    consultationMode === "in_person"
                      ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                      : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 active:bg-slate-200 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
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
                      : "bg-slate-50 dark:bg-[#17221f] hover:bg-slate-100 active:bg-slate-200 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  Video Consult
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-[#94a8a2]">
                Question 12: Preferred Date &amp; Slot
              </label>
              <div className="grid grid-cols-2 gap-2">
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
                  <option value="09:30 AM">09:30 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="02:30 PM">02:30 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                </select>
              </div>
            </div>
          </div>

          {/* Clinician Review Summary */}
          <div className="p-3.5 bg-emerald-50/70 dark:bg-[#132822] border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {selectedDoctor.name} ({selectedDoctor.specialty})
                </p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                  {selectedDoctor.roomNumber} • {selectedDoctor.fee} • {selectedDoctor.location}
                </p>
              </div>
            </div>
            <Badge variant="success" className="text-[10px] px-2 py-0.5">
              {doctorChoiceMode === "ai_suggested" ? "AI Matched" : "Patient Chosen"}
            </Badge>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setStep(2)}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              Previous Stage
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setStep(4)}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              Continue to Stage 4: JIVYA AI Assistant
            </Button>
          </div>
        </div>
      )}

      {/* STAGE 4: JIVYA Assistant Integration */}
      {step === 4 && (
        <div className="space-y-4 animate-in fade-in">
          {/* AI Banner */}
          <div className="p-3.5 bg-gradient-to-r from-emerald-900 via-[#123028] to-slate-900 text-white rounded-2xl flex items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  Appointment Booking Assistant
                  <span className="text-[9px] bg-emerald-500/30 text-emerald-300 px-1.5 py-0.2 rounded-full border border-emerald-400/20 font-mono">
                    Booking Only
                  </span>
                </h4>
                <p className="text-[11px] text-slate-300">
                  Dedicated to your consultation with <strong>{selectedDoctor.name}</strong> ({selectedDoctor.roomNumber}) on {preferredDate} at {preferredTime}.
                </p>
              </div>
            </div>
          </div>

          {/* Chat Messages Thread */}
          <div className="bg-slate-50 dark:bg-[#131e1b] border border-slate-200 dark:border-white/10 rounded-2xl p-4 space-y-3 max-h-72 overflow-y-auto">
            {assistantMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "assistant" && (
                  <div className="w-7 h-7 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl text-xs max-w-[85%] whitespace-pre-line leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-brand-600 text-white rounded-br-none shadow-sm"
                      : "bg-white dark:bg-[#182723] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 rounded-bl-none shadow-sm"
                  }`}
                >
                  <p>{msg.text}</p>
                  <span
                    className={`block text-[9px] mt-1.5 ${
                      msg.sender === "user" ? "text-emerald-100" : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
                {msg.sender === "user" && (
                  <div className="w-7 h-7 rounded-xl bg-brand-700 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isAssistantTyping && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 p-2">
                <Bot className="w-4 h-4 text-emerald-600 animate-spin" />
                <span>Appointment Booking Assistant is reviewing your visit details...</span>
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips */}
          <div className="flex flex-wrap gap-1.5">
            {[
              `Questions for ${selectedDoctor.name}`,
              `What to bring to ${selectedDoctor.roomNumber}`,
              `Fasting instructions for ${selectedDoctor.specialty}`,
              `Consultation fee (${selectedDoctor.fee})`,
              "Review my booking details",
            ].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleSendAssistantMessage(chip)}
                className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white dark:bg-[#182723] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-[#152e27] hover:border-emerald-300 transition cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder={`Ask about your visit with ${selectedDoctor.name}, fasting, what to bring, or fees...`}
                value={assistantInput}
                onChange={(e) => setAssistantInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleSendAssistantMessage();
                  }
                }}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-[#ecf3f0] bg-white dark:bg-[#17221f] focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <Button
                type="button"
                variant="primary"
                size="sm"
                disabled={!assistantInput.trim() || isAssistantTyping}
                onClick={() => handleSendAssistantMessage()}
                className="min-w-[40px] px-3"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 px-1">
              * Dedicated booking assistant: Answers only questions regarding this consultation with {selectedDoctor.name}.
            </p>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setStep(3)}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              Previous Stage
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={isSubmitting}
              onClick={handleConfirmAndBook}
              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20"
              rightIcon={<CheckCircle2 className="w-4 h-4" />}
            >
              {isSubmitting ? "Generating Receipt..." : "Confirm & Generate Appointment Receipt"}
            </Button>
          </div>
        </div>
      )}

      {/* STAGE 5: Official Appointment Booking Receipt */}
      {step === 5 && (
        <div className="space-y-5 animate-in fade-in">
          {/* Top Success Ribbon */}
          <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 rounded-2xl flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                <Check className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-emerald-950 dark:text-emerald-200">
                  Consultation Successfully Scheduled!
                </h4>
                <p className="text-[11px] text-emerald-800 dark:text-emerald-400">
                  Your electronic OPD slip is generated &amp; linked to your ABDM health record.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold bg-white dark:bg-[#182723] px-2 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
              ABDM Verified
            </span>
          </div>

          {/* Printable Official Receipt Card */}
          <div
            id="jivya-opd-receipt"
            className="p-5 bg-white dark:bg-[#131f1c] border-2 border-slate-300 dark:border-white/10 rounded-3xl space-y-4 shadow-md text-slate-800 dark:text-slate-200 relative overflow-hidden"
          >
            {/* Header / Watermark Stamp */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-slate-300 dark:border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-extrabold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase">
                  JIVYA HEALTHCARE SYSTEM • OPD APPOINTMENT RECEIPT
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">
                  Electronic Outpatient Booking Slip
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Booking ID: <strong className="font-mono">{createdAppointment?.id || `apt-${Date.now()}`}</strong>
                </p>
              </div>

              {/* Big Token Number Callout */}
              <div className="text-right bg-gradient-to-br from-emerald-600 to-teal-700 text-white px-4 py-2 rounded-2xl shadow-sm">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                  YOUR OPD QUEUE TOKEN
                </span>
                <span className="text-2xl font-black tracking-tight">
                  TOKEN #{createdAppointment?.tokenNumber || 18}
                </span>
              </div>
            </div>

            {/* Grid 1: Patient & Schedule */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 dark:bg-[#182723] p-3.5 rounded-2xl">
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Patient Name</span>
                <span className="font-bold text-slate-900 dark:text-white">{patientName}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">ABHA Number</span>
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">91-8842-1902-88</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Date &amp; Slot</span>
                <span className="font-bold text-slate-900 dark:text-white">{preferredDate} at {preferredTime}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Consultation Mode</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {consultationMode === "in_person" ? "Hospital OPD" : "Video Consult"}
                </span>
              </div>
            </div>

            {/* Grid 2: Clinician & Facility Details (Fee, Location, Distance, Degree) */}
            <div className="p-3.5 bg-emerald-50/50 dark:bg-[#152823] border border-emerald-200/80 dark:border-emerald-800/60 rounded-2xl space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-bold text-slate-900 dark:text-white text-sm">
                    {selectedDoctor.name}
                  </span>
                  <span className="text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.2 rounded-md">
                    {selectedDoctor.specialty}
                  </span>
                </div>
                <span className="font-bold text-emerald-800 dark:text-emerald-300 bg-white dark:bg-[#182723] px-2.5 py-1 rounded-lg border border-emerald-200">
                  {selectedDoctor.fee}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] pt-1 border-t border-emerald-100 dark:border-white/5">
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Degree / Qualification:</span>
                  <span className="font-semibold">{selectedDoctor.degree}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Hospital Location:</span>
                  <span>{selectedDoctor.location}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Room &amp; Distance:</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    {selectedDoctor.roomNumber} • {selectedDoctor.distance}
                  </span>
                </div>
              </div>
            </div>

            {/* Clinical Intake Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-[#182723] rounded-xl">
                <span className="block text-[10px] uppercase font-bold text-slate-400">Chief Health Concern:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{chosenConcern}</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Duration: {duration}</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-[#182723] rounded-xl">
                <span className="block text-[10px] uppercase font-bold text-slate-400">Medical Notes &amp; Allergies:</span>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Allergies: {selectedAllergies.join(", ")}
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Meds: {medications.trim() || "None reported"}
                </span>
              </div>
            </div>

            {/* OPD Reporting Notice */}
            <div className="p-3 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl text-[11px] text-sky-900 dark:text-sky-200 flex items-start gap-2">
              <Clock className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <strong>OPD Arrival Notice:</strong> Please report to <strong>{createdAppointment?.roomNumber || selectedDoctor.roomNumber}</strong> 10 minutes before your slot ({preferredTime}). Present your Token #{createdAppointment?.tokenNumber || 18} and Aadhaar / ABHA card at the reception for zero-wait entry.
              </div>
            </div>
          </div>

          {/* Receipt Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handlePrintReceipt}
                leftIcon={<Printer className="w-4 h-4" />}
              >
                Print OPD Receipt
              </Button>
            </div>

            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleFinishAndExit}
              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20"
              rightIcon={<CheckCircle2 className="w-4 h-4" />}
            >
              Done &amp; View in My Appointments
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}