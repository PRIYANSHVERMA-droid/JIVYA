"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Smartphone,
  Calendar,
  Pill,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
  Shield,
  HeartPulse,
  QrCode,
  Sparkles,
  Star,
  Users,
  HelpCircle,
  ChevronDown,
  Lock,
  Activity,
  FileCheck,
  Stethoscope,
  Clock,
  ShieldCheck,
  Building2,
  Share2,
  Bell,
  SlidersHorizontal,
} from "lucide-react";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { Button } from "@/components/ui/button";

const QUICK_CONCERNS = [
  "Chest Pain / Palpitations",
  "High Fever / Infection",
  "Breathing / Chronic Cough",
  "Digestive / Abdominal",
  "Bone & Joint Pain",
  "General Health Review",
];

export default function PatientsProductPage() {
  const router = useRouter();
  const [selectedConcern, setSelectedConcern] = React.useState(QUICK_CONCERNS[0]);
  const [consultMode, setConsultMode] = React.useState<"in_person" | "video">("in_person");
  const [activeTab, setActiveTab] = React.useState<"records" | "queue" | "rx">("records");
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const handleStartConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/dashboard/patient/appointments?concern=${encodeURIComponent(selectedConcern)}&mode=${consultMode}`);
  };

  const faqs = [
    {
      q: "How does the pre-consultation health form help my visit?",
      a: "By filling out the 15 clinical assessment questions before arriving, your vital symptoms, duration, triggers, and chronic medical history are organized directly into the doctor's EHR workspace. Your doctor reviews your case before you sit down, giving you a faster, more focused consultation.",
    },
    {
      q: "How does the digital check-in and queue token work?",
      a: "When you arrive at a partner clinic or hospital, simply scan the JIVYYA QR code placed at the reception. The app will instantly check you in and issue a live token with real-time wait estimations directly on your phone, so you don't have to stand in crowded waiting areas.",
    },
    {
      q: "What is ABHA and why is it integrated into JIVYYA?",
      a: "ABHA (Ayushman Bharat Health Account) is the official digital health identity under the Government of India's ABDM initiative. JIVYYA integrates seamlessly with ABHA so that all your hospital visits, lab reports, and prescriptions from any certified provider across India can be securely linked and shared with your explicit consent.",
    },
    {
      q: "Can I manage appointments and records for my family members?",
      a: "Yes. JIVYYA's Family Profiles feature allows you to link dependents, children, and elderly parents under one master account. You can schedule their doctor visits, monitor their medication schedules, and manage their lab reports effortlessly.",
    },
    {
      q: "Is my medical data private and secure?",
      a: "Absolutely. All records on JIVYYA are end-to-end encrypted with 256-bit AES encryption and adhere strictly to ABDM M2/M3 security guidelines and DPDP Act standards. Doctors can only view your past records when you grant explicit, time-limited digital consent.",
    },
    {
      q: "Is the JIVYYA mobile app free for patients?",
      a: "Yes, the patient app is 100% free to download and use for booking consultations, receiving digital prescriptions, viewing lab reports, and tracking live OPD queues.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#faf8f5] dark:bg-[#090e0c] text-[#0b302c] dark:text-[#ecf3f0] transition-colors">
      <LandingNav isSignedIn={false} />

      {/* Top Patient Utility Notice */}
      <div className="border-b border-[#dde3df] dark:border-white/[0.08] bg-[#f5f1e8]/90 dark:bg-[#111a17]/70 text-xs text-[#53615d] dark:text-[#94a8a2] px-4 sm:px-6 lg:px-8 py-2 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#14a99d] animate-pulse" />
            <span className="font-semibold text-[#0b302c] dark:text-[#ecf3f0]">ABDM Level 3 Certified</span>
            <span className="hidden sm:inline text-[#71817c] dark:text-[#94a8a2]/70">· Linked with Ayushman Bharat Digital Mission</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-medium">
            <Link href="/doctors" className="hover:text-[#14a99d] dark:hover:text-[#38c9ba] transition">Looking for Doctor Portal?</Link>
            <Link href="/security" className="hover:text-[#14a99d] dark:hover:text-[#38c9ba] transition">Privacy &amp; Encryption</Link>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#dde3df] dark:border-white/[0.08] bg-[#f5f1e8] pb-24 pt-16 lg:pt-20 dark:bg-[#090e0c] z-0">
          {/* 4K Clinical Background Image */}
          <img 
            src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?q=80&w=3840&auto=format&fit=crop" 
            alt="Clinic Interior" 
            className="absolute inset-0 w-full h-full object-cover z-[-2] opacity-30 dark:opacity-10" 
          />
          {/* Gradient Overlay for Editorial Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#f5f1e8] via-[#f5f1e8]/90 to-[#f5f1e8]/40 dark:from-[#090e0c] dark:via-[#090e0c]/90 dark:to-[#090e0c]/40 z-[-1]" />
          <div className="absolute top-0 right-[20%] w-[500px] h-[350px] bg-[#14a99d]/10 dark:bg-[#14a99d]/8 blur-[120px] pointer-events-none rounded-full z-[-1]" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Copy */}
              <div className="lg:col-span-7 max-w-2xl">
                <div className="inline-flex items-center gap-2 border border-[#14a99d]/30 bg-[#14a99d]/10 dark:bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#14a99d] dark:text-[#38c9ba] rounded-full mb-6">
                  <HeartPulse className="w-3.5 h-3.5" />
                  <span>Patient Experience &amp; Health Locker</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0b302c] dark:text-[#ecf3f0] tracking-[-0.04em] leading-[1.04]">
                  Healthcare,<br />
                  <span className="text-[#14a99d] dark:text-[#38c9ba]">held together seamlessly.</span>
                </h1>

                <p className="mt-6 text-base sm:text-lg text-[#53615d] dark:text-[#94a8a2] leading-relaxed">
                  Book top specialists, skip crowded reception lines with live digital queue tokens, and store your lifelong medical history securely connected to your ABHA ID.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link href="/sign-up">
                    <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Create Free ABHA Account
                    </Button>
                  </Link>
                  <Link href="/sign-in?method=abha">
                    <Button variant="outline" size="lg">
                      Sign In with ABHA ID
                    </Button>
                  </Link>
                </div>

                {/* Quick Trust Highlights */}
                <div className="mt-10 pt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#53615d] dark:text-[#94a8a2] border-t border-[#dde3df]/80 dark:border-white/[0.08]">
                  <div className="flex items-center gap-1.5 font-medium text-[#0b302c] dark:text-[#ecf3f0]">
                    <ShieldCheck className="w-4 h-4 text-[#14a99d] dark:text-[#38c9ba]" />
                    <span>ABDM Certified</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#14a99d] dark:text-[#38c9ba]" />
                    <span>256-Bit Encrypted Records</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#14a99d] dark:text-[#38c9ba]" />
                    <span>Zero Waiting Line Desk</span>
                  </div>
                </div>
              </div>

              {/* Right Column: "Begin Your Medical Consultation" Card (Redirects to Assessment Question Form) */}
              <div className="lg:col-span-5 w-full max-w-md lg:ml-auto">
                <div className="relative rounded-2xl border border-[#dde3df] dark:border-white/[0.12] bg-white dark:bg-[#111a17] p-6 sm:p-7 shadow-[0_16px_40px_rgba(7,17,15,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-md">
                  
                  <div className="mb-5 pb-3 border-b border-[#dde3df] dark:border-white/[0.08]">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-[#0b302c] dark:text-[#ecf3f0]">Begin Medical Consultation</h3>
                      <span className="rounded-full bg-[#14a99d]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#14a99d] dark:text-[#38c9ba]">
                        CLINICAL INTAKE
                      </span>
                    </div>
                    <p className="text-xs text-[#53615d] dark:text-[#94a8a2] mt-1">
                      Start your pre-consultation assessment so your doctor is prepared before you arrive.
                    </p>
                  </div>

                  <form onSubmit={handleStartConsultation} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-[#53615d] dark:text-[#94a8a2] uppercase tracking-wider">
                        Select Primary Health Concern *
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {QUICK_CONCERNS.map((concern) => {
                          const isSelected = selectedConcern === concern;
                          return (
                            <button
                              key={concern}
                              type="button"
                              onClick={() => setSelectedConcern(concern)}
                              className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                                isSelected
                                  ? "bg-[#14a99d]/10 border-[#14a99d] text-[#0b302c] dark:text-[#38c9ba] ring-1 ring-[#14a99d]/30"
                                  : "bg-[#faf8f5] dark:bg-[#17221f] hover:bg-[#eef5f3] dark:hover:bg-[#1c2a26] border-[#dde3df] dark:border-white/[0.08] text-[#53615d] dark:text-[#94a8a2]"
                              }`}
                            >
                              <span className="truncate pr-1 text-[11px]">{concern}</span>
                              {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#14a99d] shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-[#53615d] dark:text-[#94a8a2] uppercase tracking-wider">
                        Consultation Mode
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setConsultMode("in_person")}
                          className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer ${
                            consultMode === "in_person"
                              ? "bg-[#0b302c] dark:bg-[#1b2b26] text-white border-[#0b302c] dark:border-[#38c9ba]/40 shadow-sm"
                              : "bg-[#faf8f5] dark:bg-[#17221f] hover:bg-slate-100 dark:hover:bg-[#1c2a26] border-[#dde3df] dark:border-white/[0.08] text-[#53615d] dark:text-[#94a8a2]"
                          }`}
                        >
                          Hospital OPD Desk
                        </button>
                        <button
                          type="button"
                          onClick={() => setConsultMode("video")}
                          className={`p-2.5 rounded-xl border text-xs font-bold text-center transition cursor-pointer ${
                            consultMode === "video"
                              ? "bg-[#0b302c] dark:bg-[#1b2b26] text-white border-[#0b302c] dark:border-[#38c9ba]/40 shadow-sm"
                              : "bg-[#faf8f5] dark:bg-[#17221f] hover:bg-slate-100 dark:hover:bg-[#1c2a26] border-[#dde3df] dark:border-white/[0.08] text-[#53615d] dark:text-[#94a8a2]"
                          }`}
                        >
                          Video Teleconsult
                        </button>
                      </div>
                    </div>

                    <div className="pt-2 space-y-2.5">
                      <Button type="submit" variant="primary" size="md" className="w-full justify-center" rightIcon={<ArrowRight className="w-4 h-4" />}>
                        Start 15-Question Assessment
                      </Button>
                      <div className="flex items-center justify-between text-[10px] text-[#71817c] dark:text-[#94a8a2]/70 pt-1">
                        <span>✓ Assigned to OPD Room 102</span>
                        <span>✓ Live Queue Token Generated</span>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Stat Proof Metrics Bar */}
        <section className="bg-white dark:bg-[#111a17] border-b border-[#dde3df] dark:border-white/[0.08] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-1 border-r border-[#dde3df] dark:border-white/[0.08] last:border-r-0">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#14a99d] dark:text-[#38c9ba]">12 mins</p>
                <p className="text-xs text-[#53615d] dark:text-[#94a8a2]">Avg. OPD Wait Saved</p>
              </div>
              <div className="space-y-1 border-r border-[#dde3df] dark:border-white/[0.08] last:border-r-0">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#14a99d] dark:text-[#38c9ba]">100%</p>
                <p className="text-xs text-[#53615d] dark:text-[#94a8a2]">Digital Prescriptions</p>
              </div>
              <div className="space-y-1 border-r border-[#dde3df] dark:border-white/[0.08] last:border-r-0">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#14a99d] dark:text-[#38c9ba]">ABHA M3</p>
                <p className="text-xs text-[#53615d] dark:text-[#94a8a2]">National Health Locker</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#14a99d] dark:text-[#38c9ba]">4.9 / 5.0</p>
                <p className="text-xs text-[#53615d] dark:text-[#94a8a2]">Patient Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        {/* The JIVYYA App Interactive Experience (Tabbed Simulation) */}
        <section className="py-24 bg-[#faf8f5] dark:bg-[#090e0c] border-b border-[#dde3df] dark:border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#14a99d] animate-pulse" />
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#14a99d] dark:text-[#38c9ba]">
                  The Mobile App
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0b302c] dark:text-[#ecf3f0]">
                Your entire medical life, arranged in one timeline.
              </h2>
              <p className="mt-3 text-base text-[#53615d] dark:text-[#94a8a2] leading-relaxed">
                Click through the tabs below to explore how JIVYYA organizes your visits, prescriptions, and live check-ins.
              </p>

              {/* Interactive Tabs */}
              <div className="mt-8 inline-flex p-1 rounded-xl bg-white dark:bg-[#111a17] border border-[#dde3df] dark:border-white/[0.08] shadow-sm">
                <button
                  onClick={() => setActiveTab("records")}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                    activeTab === "records"
                      ? "bg-[#14a99d] text-white shadow-sm"
                      : "text-[#53615d] dark:text-[#94a8a2] hover:text-[#0b302c] dark:hover:text-[#ecf3f0]"
                  }`}
                >
                  Health Records Locker
                </button>
                <button
                  onClick={() => setActiveTab("queue")}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                    activeTab === "queue"
                      ? "bg-[#14a99d] text-white shadow-sm"
                      : "text-[#53615d] dark:text-[#94a8a2] hover:text-[#0b302c] dark:hover:text-[#ecf3f0]"
                  }`}
                >
                  Live OPD Queue Token
                </button>
                <button
                  onClick={() => setActiveTab("rx")}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                    activeTab === "rx"
                      ? "bg-[#14a99d] text-white shadow-sm"
                      : "text-[#53615d] dark:text-[#94a8a2] hover:text-[#0b302c] dark:hover:text-[#ecf3f0]"
                  }`}
                >
                  Digital Rx &amp; Reminders
                </button>
              </div>
            </div>

            {/* Interactive Tab Showcase Box */}
            <div className="max-w-4xl mx-auto rounded-2xl border border-[#dde3df] dark:border-white/[0.1] bg-white dark:bg-[#111a17] p-6 sm:p-10 shadow-[0_16px_40px_rgba(7,17,15,0.06)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
              {activeTab === "records" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-6 space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14a99d] dark:text-[#38c9ba]">
                      <ClipboardList className="w-4 h-4" />
                      <span>ABDM FHIR R4 Connected</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0b302c] dark:text-[#ecf3f0]">
                      Never lose another blood report or discharge summary.
                    </h3>
                    <p className="text-xs sm:text-sm text-[#53615d] dark:text-[#94a8a2] leading-relaxed">
                      Every lab test, imaging scan, and consultation note is automatically organized chronologically. Share them instantly with any doctor during second opinions.
                    </p>
                    <ul className="space-y-2 pt-2 text-xs text-[#53615d] dark:text-[#94a8a2]">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> Automated abnormal value highlighting
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> One-click secure PDF export
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> Grant time-limited doctor view access
                      </li>
                    </ul>
                  </div>

                  <div className="md:col-span-6 bg-[#faf8f5] dark:bg-[#17221f] rounded-xl border border-[#dde3df] dark:border-white/[0.08] p-5 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between border-b border-[#dde3df] dark:border-white/[0.08] pb-2">
                      <span className="font-semibold text-[#0b302c] dark:text-[#ecf3f0]">CBC Complete Blood Count</span>
                      <span className="rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 text-[10px] font-bold">NORMAL</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#53615d] dark:text-[#94a8a2]">
                      <span>Hemoglobin</span>
                      <span className="font-bold text-[#0b302c] dark:text-[#ecf3f0]">14.2 g/dL</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#53615d] dark:text-[#94a8a2]">
                      <span>Platelets</span>
                      <span className="font-bold text-[#0b302c] dark:text-[#ecf3f0]">240,000 /µL</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#53615d] dark:text-[#94a8a2]">
                      <span>WBC Count</span>
                      <span className="font-bold text-[#0b302c] dark:text-[#ecf3f0]">6,800 /µL</span>
                    </div>
                    <div className="pt-2 border-t border-[#dde3df] dark:border-white/[0.08] flex items-center justify-between text-[10px] text-[#71817c]">
                      <span>Dr. Amit K. · City Diagnostics</span>
                      <span>Verified Signature ✓</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "queue" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-6 space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14a99d] dark:text-[#38c9ba]">
                      <QrCode className="w-4 h-4" />
                      <span>Zero Waiting Room Friction</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0b302c] dark:text-[#ecf3f0]">
                      Scan upon arrival. Wait where you feel comfortable.
                    </h3>
                    <p className="text-xs sm:text-sm text-[#53615d] dark:text-[#94a8a2] leading-relaxed">
                      Avoid sitting for hours in congested clinic waiting areas. Monitor your exact token position in real-time and walk in right before the doctor is ready for you.
                    </p>
                    <ul className="space-y-2 pt-2 text-xs text-[#53615d] dark:text-[#94a8a2]">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> Live estimated consultation countdown
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> Buzz notifications when you are 2 tokens away
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> Auto-sync with clinic room display screens
                      </li>
                    </ul>
                  </div>

                  <div className="md:col-span-6 bg-[#faf8f5] dark:bg-[#17221f] rounded-xl border border-[#dde3df] dark:border-white/[0.08] p-6 text-center space-y-4">
                    <div className="inline-block p-3 rounded-2xl bg-[#14a99d]/15 text-[#14a99d] dark:text-[#38c9ba]">
                      <Clock className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-xs text-[#53615d] dark:text-[#94a8a2]">Your Live OPD Token</p>
                      <p className="text-4xl font-extrabold text-[#0b302c] dark:text-[#ecf3f0] tracking-tight mt-1">#A-24</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#111a17] rounded-lg border border-[#dde3df] dark:border-white/[0.08] text-xs">
                      <p className="font-semibold text-[#0b302c] dark:text-[#ecf3f0]">Dr. Shalini Mehta (Room 3)</p>
                      <p className="text-[#14a99d] dark:text-[#38c9ba] font-bold mt-0.5">Currently on token #A-22 · ~6 mins remaining</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "rx" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-6 space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14a99d] dark:text-[#38c9ba]">
                      <Pill className="w-4 h-4" />
                      <span>Legible, Actionable Prescriptions</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0b302c] dark:text-[#ecf3f0]">
                      No more decoding doctor handwriting.
                    </h3>
                    <p className="text-xs sm:text-sm text-[#53615d] dark:text-[#94a8a2] leading-relaxed">
                      Prescriptions arrive directly into your phone before you even leave the consultation chamber. Exact dosages, timing instructions, and automated reminder alerts.
                    </p>
                    <ul className="space-y-2 pt-2 text-xs text-[#53615d] dark:text-[#94a8a2]">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> Morning / Noon / Night schedule cards
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> One-click pharmacy share via WhatsApp
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#14a99d]" /> Automatic refill reminders before your course ends
                      </li>
                    </ul>
                  </div>

                  <div className="md:col-span-6 bg-[#faf8f5] dark:bg-[#17221f] rounded-xl border border-[#dde3df] dark:border-white/[0.08] p-5 space-y-3 text-xs">
                    <div className="p-3 bg-white dark:bg-[#111a17] rounded-lg border border-[#dde3df] dark:border-white/[0.08]">
                      <div className="flex justify-between font-semibold text-[#0b302c] dark:text-[#ecf3f0]">
                        <span>Amoxicillin 500mg</span>
                        <span className="text-[#14a99d] dark:text-[#38c9ba]">1 - 0 - 1</span>
                      </div>
                      <p className="text-[11px] text-[#71817c] dark:text-[#94a8a2] mt-0.5">Take after breakfast &amp; dinner · 5 Days course</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#111a17] rounded-lg border border-[#dde3df] dark:border-white/[0.08]">
                      <div className="flex justify-between font-semibold text-[#0b302c] dark:text-[#ecf3f0]">
                        <span>Paracetamol 650mg</span>
                        <span className="text-[#14a99d] dark:text-[#38c9ba]">SOS (If Fever &gt; 100°F)</span>
                      </div>
                      <p className="text-[11px] text-[#71817c] dark:text-[#94a8a2] mt-0.5">Maximum 3 doses in 24 hours · With water</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3-Step Journey Grid */}
        <section className="py-24 bg-[#f5f1e8] dark:bg-[#0c1411] border-b border-[#dde3df] dark:border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0b302c] dark:text-[#ecf3f0]">
                Healthcare built around your life.
              </h2>
              <p className="text-sm sm:text-base text-[#53615d] dark:text-[#94a8a2] mt-2">
                Designed to make clinical care transparent, calm, and effortlessly coordinated.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Benefit 1 */}
              <div className="rounded-2xl border border-[#dde3df] dark:border-white/[0.08] bg-white/90 dark:bg-[#111a17] p-7 shadow-sm hover:border-[#14a99d]/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#14a99d]/15 text-[#14a99d] dark:text-[#38c9ba] flex items-center justify-center mb-5 border border-[#14a99d]/20">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0b302c] dark:text-[#ecf3f0]">
                  Unified Family Health
                </h3>
                <p className="text-xs sm:text-sm text-[#53615d] dark:text-[#94a8a2] mt-2 leading-relaxed">
                  Care for aging parents, track your child&apos;s vaccination schedules, and manage family medical expenses from one coordinated profile.
                </p>
              </div>

              {/* Benefit 2 */}
              <div className="rounded-2xl border border-[#dde3df] dark:border-white/[0.08] bg-white/90 dark:bg-[#111a17] p-7 shadow-sm hover:border-[#14a99d]/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#14a99d]/15 text-[#14a99d] dark:text-[#38c9ba] flex items-center justify-center mb-5 border border-[#14a99d]/20">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0b302c] dark:text-[#ecf3f0]">
                  Consent-First Data Privacy
                </h3>
                <p className="text-xs sm:text-sm text-[#53615d] dark:text-[#94a8a2] mt-2 leading-relaxed">
                  You own your health data. No third party or clinic can access your longitudinal health history without your explicit digital consent PIN.
                </p>
              </div>

              {/* Benefit 3 */}
              <div className="rounded-2xl border border-[#dde3df] dark:border-white/[0.08] bg-white/90 dark:bg-[#111a17] p-7 shadow-sm hover:border-[#14a99d]/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#14a99d]/15 text-[#14a99d] dark:text-[#38c9ba] flex items-center justify-center mb-5 border border-[#14a99d]/20">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0b302c] dark:text-[#ecf3f0]">
                  Direct Diagnostic Integration
                </h3>
                <p className="text-xs sm:text-sm text-[#53615d] dark:text-[#94a8a2] mt-2 leading-relaxed">
                  Pathology and radiology reports automatically populate into your health feed as soon as the laboratory certifies the results.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Patient Stories / Testimonials */}
        <section className="py-24 bg-[#faf8f5] dark:bg-[#090e0c] border-b border-[#dde3df] dark:border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#14a99d] dark:text-[#38c9ba] mb-2">
                Real Experiences
              </h2>
              <h3 className="text-3xl font-extrabold text-[#0b302c] dark:text-[#ecf3f0]">
                Loved by patients &amp; families across India.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-[#dde3df] dark:border-white/[0.08] bg-white dark:bg-[#111a17] p-6 shadow-sm space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#53615d] dark:text-[#94a8a2] leading-relaxed italic">
                  &ldquo;I live in Bengaluru while my parents are in Lucknow. JIVYYA lets me see their doctor notes and test reports immediately after their visits. It has given our family total peace of mind.&rdquo;
                </p>
                <div className="pt-2 border-t border-[#dde3df] dark:border-white/[0.08]">
                  <p className="text-xs font-bold text-[#0b302c] dark:text-[#ecf3f0]">Ananya Roy</p>
                  <p className="text-[10px] text-[#71817c]">Managing 3 Family Profiles</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#dde3df] dark:border-white/[0.08] bg-white dark:bg-[#111a17] p-6 shadow-sm space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#53615d] dark:text-[#94a8a2] leading-relaxed italic">
                  &ldquo;The live queue token is a game changer. I scanned the QR code, grabbed coffee nearby, and received a buzz on my phone 5 minutes before my turn. No more chaotic hospital lobbies.&rdquo;
                </p>
                <div className="pt-2 border-t border-[#dde3df] dark:border-white/[0.08]">
                  <p className="text-xs font-bold text-[#0b302c] dark:text-[#ecf3f0]">Vikram Malhotra</p>
                  <p className="text-[10px] text-[#71817c]">OPD Patient at Apollo Clinic</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#dde3df] dark:border-white/[0.08] bg-white dark:bg-[#111a17] p-6 shadow-sm space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#53615d] dark:text-[#94a8a2] leading-relaxed italic">
                  &ldquo;Connecting my ABHA ID took literally 30 seconds with Aadhaar OTP. Now all my past records from Max and Fortis are in one searchable digital file.&rdquo;
                </p>
                <div className="pt-2 border-t border-[#dde3df] dark:border-white/[0.08]">
                  <p className="text-xs font-bold text-[#0b302c] dark:text-[#ecf3f0]">Meera Sen</p>
                  <p className="text-[10px] text-[#71817c]">ABHA Health ID User</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="py-24 bg-[#f5f1e8] dark:bg-[#0c1411] border-b border-[#dde3df] dark:border-white/[0.08]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#14a99d] dark:text-[#38c9ba] mb-2">
                Frequently Asked Questions
              </h2>
              <h3 className="text-3xl font-extrabold text-[#0b302c] dark:text-[#ecf3f0]">
                Everything you need to know about JIVYYA.
              </h3>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="rounded-xl border border-[#dde3df] dark:border-white/[0.08] bg-white dark:bg-[#111a17] overflow-hidden transition"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-[#0b302c] dark:text-[#ecf3f0]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#14a99d] dark:text-[#38c9ba] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#53615d] dark:text-[#94a8a2] leading-relaxed border-t border-[#dde3df]/50 dark:border-white/[0.06]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="py-20 bg-[#0b302c] dark:bg-[#090e0c] text-[#f5f1e8] text-center border-t border-white/10 dark:border-white/[0.08]">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Take complete ownership of your health today.
            </h2>
            <p className="text-sm text-[#c1d5cf] dark:text-[#94a8a2] mt-3 max-w-xl mx-auto leading-relaxed">
              Create your free account in under 60 seconds with your ABHA ID or mobile number.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/sign-up">
                <Button variant="primary" size="lg" className="bg-[#14a99d] text-[#07110f] hover:bg-[#91e2d5]" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Create Free ABHA Account
                </Button>
              </Link>
              <Link href="/sign-in?method=abha">
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 dark:border-white/10 dark:hover:bg-white/[0.06]">
                  Sign In to Health Locker
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
