"use client";

import * as React from "react";
import { ChevronDown, FileText, FlaskConical, Pill, Stethoscope, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TimelineEvent { id: string; date: string; title: string; category: "consultation" | "lab" | "prescription" | "document" | "alert" | "note"; metadata?: { doctor?: string; provider?: string; value?: string; status?: string }; summary?: string; expandable?: boolean; details?: React.ReactNode; }
interface HealthTimelineProps { events: TimelineEvent[]; compact?: boolean; onEventClick?: (event: TimelineEvent) => void; }

const categoryConfig = {
  consultation: { icon: Stethoscope, label: "Consultation" }, lab: { icon: FlaskConical, label: "Lab report" }, prescription: { icon: Pill, label: "Prescription" }, document: { icon: FileText, label: "Document" }, alert: { icon: TriangleAlert, label: "Care alert" }, note: { icon: FileText, label: "Clinical note" },
};

export function HealthTimeline({ events, compact = false, onEventClick }: HealthTimelineProps) {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);
  if (!events.length) return <div className="py-12 text-center text-sm text-text-secondary">No medical events recorded yet.</div>;
  return <div className={cn("jivya-health-timeline", compact ? "space-y-1" : "space-y-3")}>
    {events.map((event, index) => {
      const config = categoryConfig[event.category]; const Icon = config.icon; const expanded = expandedId === event.id;
      return <article key={event.id} className="jivya-timeline-event relative grid grid-cols-[78px_30px_1fr] gap-3 py-3 sm:grid-cols-[104px_34px_1fr] sm:gap-5">
        {index < events.length - 1 && <div className="jivya-timeline-line absolute bottom-[-15px] left-[92px] top-10 hidden w-px sm:block" />}
        <time className="pt-1 text-[10px] font-bold tracking-[.14em] text-text-muted">{event.date}</time>
        <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-brand-200 bg-bg-secondary text-brand-600"><Icon className="h-3.5 w-3.5" /></div>
        <div className={cn("min-w-0 border-b border-border-primary pb-4", expanded && "border-brand-300")}>
          <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[9px] font-bold uppercase tracking-[.17em] text-text-muted">{config.label}</p><h3 className="mt-1 text-sm font-semibold text-text-primary sm:text-base">{event.title}</h3></div>{event.metadata?.status && <span className="border border-brand-200 bg-brand-50 px-2 py-1 text-[10px] font-semibold text-brand-700">{event.metadata.status}</span>}</div>
          {(event.metadata?.doctor || event.metadata?.provider || event.summary) && <p className="mt-1.5 max-w-xl text-xs leading-5 text-text-secondary">{event.metadata?.doctor ? `Dr. ${event.metadata.doctor}` : event.metadata?.provider}{event.summary && `${event.metadata?.doctor || event.metadata?.provider ? " · " : ""}${event.summary}`}</p>}
          {event.metadata?.value && <p className="mt-2 text-sm font-medium text-text-primary">{event.metadata.value}</p>}
          {event.expandable && <button type="button" onClick={() => { setExpandedId(expanded ? null : event.id); onEventClick?.(event); }} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-800"><ChevronDown className={cn("h-3.5 w-3.5 transition-transform", expanded && "rotate-180")} />{expanded ? "Hide context" : "View context"}</button>}
          {expanded && event.details && <div className="mt-3 border-l-2 border-brand-300 pl-4 text-sm text-text-secondary">{event.details}</div>}
        </div>
      </article>;
    })}
  </div>;
}
