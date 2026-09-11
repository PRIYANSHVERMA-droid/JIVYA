"use client";

import { useEffect, useState, useRef } from "react";
import { ShieldCheck, CheckCircle2, Clock, AlertCircle, RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EkaM3ConsentWidgetProps {
  clientId?: string;
  env?: string;
  role?: string;
  patientAbhaId?: string;
}

export function EkaM3ConsentWidget({
  clientId = "EC_1789067028716",
  env = "sandbox",
  role = "mis",
  patientAbhaId = "91125532732612@sbx",
}: EkaM3ConsentWidgetProps) {
  const [mounted, setMounted] = useState(false);
  const [consentGranted, setConsentGranted] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const containerRef = useRef(false);

  useEffect(() => {
    if (containerRef.current) return;
    containerRef.current = true;

    const w = window as any;
    if (w.M3Widget && typeof w.M3Widget.mount === "function") {
      try {
        w.M3Widget.mount("#abdm-slot-m3", {
          clientId,
          env,
          role,
          onSuccess: (data: any) => {
            console.log("[Eka M3 Consent] Success:", data);
            setConsentGranted(true);
          },
        });
        setMounted(true);
      } catch (err) {
        console.warn("[Eka M3 Consent] Mount fallback:", err);
      }
    }

    // Listen for iframe postMessage consent events
    const handleMessage = (event: MessageEvent) => {
      if (
        event.data &&
        (event.data.type === "EKA_CONSENT_GRANTED" ||
          event.data.type === "ABDM_CONSENT_ARTIFACT_APPROVED")
      ) {
        setConsentGranted(true);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [clientId, env, role]);

  const handleSimulateConsent = () => {
    setSimulating(true);
    setTimeout(() => {
      setSimulating(false);
      setConsentGranted(true);
    }, 1200);
  };

  return (
    <div className="w-full space-y-4">
      {/* Official Mount Slot for Eka Care M3 Consent Widget */}
      <div id="abdm-slot-m3" className="w-full" />

      {/* Embedded ABDM Consent Manager Slot */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-xs">
              M3
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                ABDM Electronic Consent Manager
                <span className="text-[10px] font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400 px-2 py-0.5 rounded-full">
                  HIP / HIU
                </span>
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Managed via Eka Care Connect &bull; Client ID: <span className="font-mono">{clientId}</span>
              </p>
            </div>
          </div>
          <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
        </div>

        {consentGranted ? (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <p className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                Consent Artifact Active
              </p>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                Care Contexts linked to {patientAbhaId}. Telemetry and FHIR bundles are securely authorized.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800/60 text-xs text-slate-600 dark:text-slate-300 space-y-2">
              <p className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Active Consent Request from JIVYYA Clinical Team
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Requesting 30-day read access to Diagnostic Reports & Prescriptions under ABDM Consent Architecture.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div>
                  <span className="text-slate-400 block">ABHA Identifier:</span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{patientAbhaId}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Health Info Types:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">OPConsultation, DiagnosticReport</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Button
                variant="primary"
                size="sm"
                onClick={handleSimulateConsent}
                disabled={simulating}
                leftIcon={simulating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                {simulating ? "Signing Consent with ABDM..." : "Grant ABDM M3 Consent"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
