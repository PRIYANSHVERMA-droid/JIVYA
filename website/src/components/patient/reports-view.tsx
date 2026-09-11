"use client";

import * as React from "react";
import Link from "next/link";
import {
  FileText,
  Calendar,
  Stethoscope,
  Download,
  ArrowLeft,
  Search,
  CheckCircle2,
  AlertTriangle,
  Activity,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import { getStoredDiagnosticReports } from "@/data/mock";
import { DiagnosticReport } from "@/types/healthcare";

interface LabReportsViewProps {
  patientName: string;
}

export function LabReportsView({ patientName }: LabReportsViewProps) {
  const [reports, setReports] = React.useState<DiagnosticReport[]>([]);
  const [categoryFilter, setCategoryFilter] = React.useState<string>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const toastTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    setReports(getStoredDiagnosticReports());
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

  const categories = ["all", "Biochemistry", "Cardiology", "Pathology", "Radiology"];

  const filteredReports = reports.filter((rep) => {
    if (categoryFilter !== "all" && rep.category !== categoryFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const testMatch = rep.testName.toLowerCase().includes(q);
      const doctorMatch = rep.orderedBy.toLowerCase().includes(q);
      const summaryMatch = rep.summary.toLowerCase().includes(q);
      const valMatch = rep.values?.some((v) => v.parameter.toLowerCase().includes(q));
      if (!testMatch && !doctorMatch && !summaryMatch && !valMatch) return false;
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
          <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
          <span>NABL Accredited Diagnostics</span>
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
      <div className="p-6 bg-gradient-to-r from-teal-700 via-cyan-800 to-sky-800 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-2">
            <Activity className="w-3.5 h-3.5" /> Pathology &amp; Diagnostic Reports
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Diagnostic Lab &amp; Imaging Reports
          </h1>
          <p className="text-teal-100 text-xs sm:text-sm mt-1 max-w-xl">
            Certified pathology test results, biomarker analysis, and radiology investigations ordered by your clinical team.
          </p>
        </div>

        <Button
          variant="white"
          size="md"
          onClick={() => triggerToast("All diagnostic laboratory reports compiled for export.")}
          leftIcon={<Download className="w-4 h-4 text-brand-600" />}
          className="!text-slate-900 hover:!bg-slate-100 active:!bg-slate-200 active:scale-[0.98] font-bold shadow-md shrink-0 transition-all cursor-pointer"
        >
          Download Reports (PDF)
        </Button>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 active:scale-95 ${
                categoryFilter === cat
                  ? "bg-teal-700 text-white shadow-sm active:bg-teal-800"
                  : "bg-bg-secondary text-text-secondary hover:bg-bg-tertiary active:bg-bg-primary"
              }`}
            >
              {cat === "all" ? `All Categories (${reports.length})` : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search test name, parameter, doctor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Reports List */}
      {filteredReports.length === 0 ? (
        <Card>
          <CardContent className="p-8">
            <EmptyState
              icon={FileText}
              title={searchQuery ? "No matching lab reports found" : "No Lab Reports Available"}
              description={
                searchQuery
                  ? "Try searching with a different test name or parameter."
                  : "Any diagnostic pathology, radiology, or blood tests ordered during your clinical consult will be automatically delivered here."
              }
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {filteredReports.map((report) => (
            <Card key={report.id} className="border-border-primary bg-bg-secondary overflow-hidden">
              <CardHeader className="p-5 border-b border-border-primary bg-bg-tertiary/30">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-extrabold text-base text-text-primary">
                          {report.testName}
                        </h3>
                        <Badge variant="secondary">{report.category}</Badge>
                        <Badge
                          variant={
                            report.status === "normal"
                              ? "success"
                              : report.status === "critical"
                              ? "error"
                              : "info"
                          }
                        >
                          {report.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-text-secondary mt-0.5">
                        Ordered By: <span className="font-semibold text-text-primary">{report.orderedBy}</span> &bull; Reported: {report.date}
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => triggerToast(`Downloaded report for ${report.testName}.`)}
                    leftIcon={<Download className="w-3.5 h-3.5" />}
                  >
                    Download PDF
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-5 space-y-4">
                {/* Summary finding */}
                <div className="p-3.5 rounded-xl bg-bg-primary border border-border-primary text-xs">
                  <span className="font-bold text-text-primary block mb-1">Clinical Summary:</span>
                  <p className="text-text-secondary leading-relaxed">{report.summary}</p>
                </div>

                {/* Parameters Table */}
                {report.values && report.values.length > 0 && (
                  <div className="rounded-xl border border-border-primary overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-xs">Parameter Investigated</TableHead>
                          <TableHead className="text-xs">Observed Result</TableHead>
                          <TableHead className="text-xs">Reference Range</TableHead>
                          <TableHead className="text-xs text-right">Evaluation</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {report.values.map((val, idx) => (
                          <TableRow key={idx}>
                            <TableCell className="font-medium text-xs text-text-primary">
                              {val.parameter}
                            </TableCell>
                            <TableCell className="font-bold text-xs text-text-primary">
                              {val.result} <span className="text-[11px] font-normal text-text-muted">{val.unit}</span>
                            </TableCell>
                            <TableCell className="text-xs text-text-secondary">
                              {val.referenceRange} {val.unit}
                            </TableCell>
                            <TableCell className="text-right">
                              {val.isAbnormal ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md">
                                  <AlertTriangle className="w-3 h-3 text-amber-600" />
                                  Out of Range
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                  Normal
                                </span>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
