"use client";

import * as React from "react";
import Link from "next/link";
import {
  ClipboardList,
  Calendar,
  Stethoscope,
  Building2,
  Download,
  ArrowLeft,
  Search,
  CheckCircle2,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import { getStoredMedicalRecords } from "@/data/mock";
import { MedicalRecord } from "@/types/healthcare";

interface MedicalRecordsViewProps {
  patientName: string;
}

export function MedicalRecordsView({ patientName }: MedicalRecordsViewProps) {
  const [records, setRecords] = React.useState<MedicalRecord[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const toastTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    setRecords(getStoredMedicalRecords());
    setIsLoading(false);
  }, []);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const filteredRecords = records.filter((rec) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        rec.diagnosis.toLowerCase().includes(q) ||
        rec.doctorName.toLowerCase().includes(q) ||
        rec.department.toLowerCase().includes(q) ||
        rec.clinicalNotes.toLowerCase().includes(q) ||
        rec.treatmentPlan.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <TableSkeleton rows={5} columns={4} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/patient"
          className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary hover:text-brand-600 active:text-brand-700 active:scale-[0.98] transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to My Health Home</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>ABDM &amp; FHIR R4 Compliant EHR</span>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-950 animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-emerald-700 hover:text-emerald-900 active:text-emerald-950 active:scale-95 font-bold px-2 py-0.5 cursor-pointer transition-all"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Page Header Banner */}
      <div className="p-6 bg-gradient-to-r from-violet-700 via-indigo-700 to-purple-800 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-2">
            <ClipboardList className="w-3.5 h-3.5" /> Electronic Health Records (EHR)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Medical Records &amp; Clinical History
          </h1>
          <p className="text-violet-100 text-xs sm:text-sm mt-1 max-w-xl">
            Unified longitudinal clinical summaries, physician diagnoses, treatment courses, and hospital consultation archives.
          </p>
        </div>

        <Button
          variant="white"
          size="md"
          onClick={() => triggerToast("Complete longitudinal health record exported successfully.")}
          leftIcon={<Download className="w-4 h-4 text-brand-600" />}
          className="!text-slate-900 hover:!bg-slate-100 active:!bg-slate-200 active:scale-[0.98] font-bold shadow-md shrink-0 transition-all cursor-pointer"
        >
          Download EHR (PDF)
        </Button>
      </div>

      {/* Search Input */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <p className="text-xs font-semibold text-text-secondary">
          Showing {filteredRecords.length} recorded clinical encounter{filteredRecords.length === 1 ? "" : "s"}
        </p>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search diagnosis, physician, department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Records Timeline List */}
      {filteredRecords.length === 0 ? (
        <Card>
          <CardContent className="p-8">
            <EmptyState
              icon={ClipboardList}
              title={searchQuery ? "No matching medical records found" : "No Historical Medical Records"}
              description={
                searchQuery
                  ? "Try searching for a different condition name or doctor."
                  : "As you consult with hospitals and clinics on the JIVYYA network, clinical notes and physician diagnoses will build your unified longitudinal record."
              }
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredRecords.map((rec) => (
            <Card key={rec.id} className="border-border-primary bg-bg-secondary overflow-hidden">
              <CardHeader className="p-5 border-b border-border-primary bg-bg-tertiary/30">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center font-bold shrink-0">
                      <ClipboardList className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-text-primary">
                        {rec.diagnosis}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-secondary mt-0.5">
                        <span className="flex items-center gap-1 font-semibold text-text-primary">
                          <Stethoscope className="w-3.5 h-3.5 text-violet-600" />
                          {rec.doctorName}
                        </span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5 text-text-muted" />
                          {rec.department}
                        </span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-text-muted" />
                          {rec.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => triggerToast(`Downloaded clinical note ${rec.id}.`)}
                    leftIcon={<Download className="w-3.5 h-3.5" />}
                  >
                    Clinical Summary
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-5 space-y-4">
                {/* Clinical Notes */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Physician Clinical Observations
                  </h4>
                  <p className="text-xs text-text-secondary leading-relaxed bg-bg-primary p-3.5 rounded-xl border border-border-primary">
                    {rec.clinicalNotes}
                  </p>
                </div>

                {/* Treatment & Management Plan */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Recommended Treatment &amp; Follow-up Plan
                  </h4>
                  <p className="text-xs text-text-secondary leading-relaxed bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 rounded-xl border border-emerald-200/60 dark:border-emerald-900/60 text-emerald-950 dark:text-emerald-200">
                    {rec.treatmentPlan}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
