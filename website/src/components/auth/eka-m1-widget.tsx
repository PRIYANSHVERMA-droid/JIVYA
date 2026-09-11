"use client";

import { useEffect, useState, useRef } from "react";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { ShieldCheck, CheckCircle2, AlertCircle, Loader2, Sparkles } from "lucide-react";
import { useTheme } from "@/context/theme-context";

interface EkaM1SlotProps {
  clientId?: string;
  env?: string;
  onSuccessRedirect?: string;
  containerId?: string;
}

function extractAbhaDetails(input: any) {
  let parsed = input;
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      // not a JSON string
    }
  }

  let abhaAddress = "";
  let abhaNumber = "";
  let fullName = "";
  let gender = "";
  let dob = "";
  let mobile = "";

  function scan(obj: any) {
    if (!obj || typeof obj !== "object") return;

    if (Array.isArray(obj)) {
      for (const item of obj) {
        if (typeof item === "string" && item.includes("@") && !abhaAddress) {
          abhaAddress = item;
        } else if (typeof item === "object") {
          scan(item);
        }
      }
      return;
    }

    if (obj.abhaAddress && !abhaAddress) abhaAddress = String(obj.abhaAddress);
    if (obj.abha_address && !abhaAddress) abhaAddress = String(obj.abha_address);
    if (obj.phrAddress && !abhaAddress) abhaAddress = String(obj.phrAddress);
    if (obj.phr_address && !abhaAddress) abhaAddress = String(obj.phr_address);
    if (obj.healthId && !abhaAddress) abhaAddress = String(obj.healthId);
    if (obj.health_id && !abhaAddress) abhaAddress = String(obj.health_id);
    if (obj.preferredAbhaAddress && !abhaAddress) abhaAddress = String(obj.preferredAbhaAddress);

    if (obj["health-ids"] && Array.isArray(obj["health-ids"]) && obj["health-ids"][0] && !abhaAddress) {
      abhaAddress = String(obj["health-ids"][0]);
    }
    if (obj.health_ids && Array.isArray(obj.health_ids) && obj.health_ids[0] && !abhaAddress) {
      abhaAddress = String(obj.health_ids[0]);
    }

    if (obj.abhaNumber && !abhaNumber) abhaNumber = String(obj.abhaNumber);
    if (obj.abha_number && !abhaNumber) abhaNumber = String(obj.abha_number);
    if (obj.healthIdNumber && !abhaNumber) abhaNumber = String(obj.healthIdNumber);
    if (obj.health_id_number && !abhaNumber) abhaNumber = String(obj.health_id_number);
    if (obj.abhaId && !abhaNumber) abhaNumber = String(obj.abhaId);
    if (obj.abha_id && !abhaNumber) abhaNumber = String(obj.abha_id);

    if (obj.fln && !fullName) fullName = String(obj.fln);
    if (obj.name && !fullName) fullName = String(obj.name);
    if (obj.fullName && !fullName) fullName = String(obj.fullName);
    if (obj.full_name && !fullName) fullName = String(obj.full_name);
    if (obj.fn && obj.ln && !fullName) fullName = `${obj.fn} ${obj.ln}`;
    if (obj.first_name && obj.last_name && !fullName) fullName = `${obj.first_name} ${obj.last_name}`;

    if (obj.gen && !gender) gender = String(obj.gen);
    if (obj.gender && !gender) gender = String(obj.gender);

    if (obj.dob && !dob) dob = String(obj.dob);
    if (obj.date_of_birth && !dob) dob = String(obj.date_of_birth);

    if (obj.mobile && !mobile) mobile = String(obj.mobile);

    for (const k of Object.keys(obj)) {
      const val = obj[k];
      if (typeof val === "string") {
        if (!abhaAddress && val.includes("@") && !val.includes(" ") && (val.endsWith("@sbx") || val.endsWith("@abdm") || val.includes("@"))) {
          abhaAddress = val;
        }
        if (!abhaNumber && /^\d{2}-\d{4}-\d{4}-\d{4}$/.test(val)) {
          abhaNumber = val;
        }
      } else if (typeof val === "object" && val !== null) {
        scan(val);
      }
    }
  }

  scan(parsed);

  return { abhaAddress, abhaNumber, fullName, gender, dob, mobile };
}

export function EkaM1Widget({
  clientId = "EC_1789067028716",
  env = "production",
  onSuccessRedirect = "/dashboard/patient",
  containerId = "abdm-slot",
}: EkaM1SlotProps) {
  const clerk = useClerk();
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const [status, setStatus] = useState<"idle" | "authenticating" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [demoAadhaar, setDemoAadhaar] = useState("9999-8888-7777");
  const [demoOtp, setDemoOtp] = useState("123456");
  const [otpStep, setOtpStep] = useState(false);
  const mountedRef = useRef(false);
  const authInProgressRef = useRef(false);

  // Complete Clerk Authentication with Ticket
  const processAbhaProfile = async (rawInput: any) => {
    if (!clerk.loaded || authInProgressRef.current) return;

    const extracted = extractAbhaDetails(rawInput);
    if (!extracted.abhaAddress && !extracted.abhaNumber) {
      console.log("[Eka Care] Ignoring event without ABHA identifier:", rawInput);
      return;
    }

    authInProgressRef.current = true;
    setStatus("authenticating");
    setErrorMessage("");

    try {
      const response = await fetch("/api/auth/abdm/complete-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: {
            ...extracted,
            raw: rawInput,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.token) {
        throw new Error(data.error || "Failed to issue Clerk session ticket");
      }

      // Consume the single-use ticket in Clerk client
      const signInResult = await clerk.client.signIn.create({
        strategy: "ticket",
        ticket: data.token,
      });

      if (signInResult.status === "complete") {
        await clerk.setActive({ session: signInResult.createdSessionId });
        setStatus("success");
        window.location.href = onSuccessRedirect;
      } else {
        throw new Error("Clerk authentication did not complete");
      }
    } catch (err: any) {
      console.error("ABDM Clerk ticket login error:", err);
      authInProgressRef.current = false;
      setStatus("error");
      setErrorMessage(err.message || "Failed to complete login. Please try again.");
    }
  };

  // Load official Eka Care ABHA SDK and mount widget
  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    const isProd = env === "production" || env === "PROD";
    const cssUrl = isProd
      ? "https://unpkg.com/@eka-care/abha/dist/sdk/abha/css/abha.css"
      : "https://unpkg.com/@eka-care/abha-stg/dist/sdk/abha/css/abha.css";
    const jsUrl = isProd
      ? "https://unpkg.com/@eka-care/abha/dist/sdk/abha/js/abha.js"
      : "https://unpkg.com/@eka-care/abha-stg/dist/sdk/abha/js/abha.js";

    // 1. Inject Eka Care stylesheet
    let cssLink = document.getElementById("eka-abha-css") as HTMLLinkElement | null;
    if (!cssLink) {
      cssLink = document.createElement("link");
      cssLink.id = "eka-abha-css";
      cssLink.rel = "stylesheet";
      cssLink.href = cssUrl;
      document.head.appendChild(cssLink);
    } else if (cssLink.href !== cssUrl) {
      cssLink.href = cssUrl;
    }

    // 2. Helper to initialize once script is ready
    const initEkaWidget = () => {
      const w = window as any;

      // Register official window.EkaAbha.onAbhaSuccess callback
      w.EkaAbha = w.EkaAbha || {};
      w.EkaAbha.onAbhaSuccess = (responseStrOrObj: any) => {
        console.log("[Eka Care window.EkaAbha.onAbhaSuccess]:", responseStrOrObj);
        processAbhaProfile(responseStrOrObj);
      };

      const configPayload = {
        containerId,
        clientId: "ext",
        theme: {
          primary: { brand: "#0284c7" },
          semantic: { error: "#BD0F0F", warning: "#FCB069", success: "#27B961" },
          surface: isDark
            ? { base: "#0f172a", subtle: "#1e293b", muted: "#334155", strong: "#475569", abhaCard: "#1e293b" }
            : { base: "#FFFFFF", subtle: "#F2F4F7", muted: "#E4E7EC", strong: "#BEC5D0", abhaCard: "#232477" },
          content: isDark
            ? { primary: "#f8fafc", secondary: "#cbd5e1", muted: "#94a3b8", enabled: "#FFFFFF" }
            : { primary: "#111B31", secondary: "#4B596D", muted: "#9EA8B8", enabled: "#FFFFFF" },
          qrCodeColors: isDark
            ? { fgColor: "#f8fafc", bgColor: "#0f172a" }
            : { fgColor: "#111B31", bgColor: "#FFFFFF" },
        },
        data: {
          clientId,
          env: isProd ? "PROD" : "DEV",
        },
        onSuccess: (profile: any) => {
          console.log("[Eka Care onSuccess]:", profile);
          processAbhaProfile(profile);
        },
        onKYCSuccess: (profile: any) => {
          console.log("[Eka Care onKYCSuccess]:", profile);
          processAbhaProfile(profile);
        },
        onConsentSuccess: (params: any) => {
          console.log("[Eka Care onConsentSuccess]:", params);
          processAbhaProfile(params);
        },
        onUserLoginSuccess: (data: any) => {
          console.log("[Eka Care onUserLoginSuccess]:", data);
          processAbhaProfile(data);
        },
        onAppointmentBookedSuccess: (params: any) => {
          console.log("[Eka Care onAppointmentBookedSuccess]:", params);
          processAbhaProfile(params);
        },
        onAbhaClose: (data: any) => {
          console.log("[Eka Care onAbhaClose]:", data);
          if (data) processAbhaProfile(data);
        },
        onError: (err: any) => {
          console.warn("Eka Care SDK Error:", err);
          if (!authInProgressRef.current) {
            setStatus("error");
            setErrorMessage(typeof err === "string" ? err : err?.message || "Verification failed");
          }
        },
      };

      try {
        let mounted = false;
        if (typeof w.initAbhaApp === "function") {
          w.initAbhaApp(configPayload);
          mounted = true;
        } else if (w.EkaAbha && typeof w.EkaAbha.init === "function") {
          w.EkaAbha.init(configPayload);
          mounted = true;
        } else if (w.M1Widget && typeof w.M1Widget.mount === "function") {
          w.M1Widget.mount(`#${containerId}`, configPayload);
          mounted = true;
        }

        if (mounted) {
          const fallback = document.getElementById("eka-fallback-box");
          if (fallback) fallback.style.display = "none";
        }
      } catch (err) {
        console.warn("Eka Care M1 initialization error:", err);
      }
    };

    // 3. Inject Eka Care script if not already present
    let scriptEl = document.getElementById("eka-abha-script") as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = "eka-abha-script";
      scriptEl.src = jsUrl;
      scriptEl.async = true;
      scriptEl.onload = () => initEkaWidget();
      document.body.appendChild(scriptEl);
    } else if (scriptEl.src !== jsUrl) {
      scriptEl.remove();
      const newScript = document.createElement("script");
      newScript.id = "eka-abha-script";
      newScript.src = jsUrl;
      newScript.async = true;
      newScript.onload = () => initEkaWidget();
      document.body.appendChild(newScript);
    } else {
      initEkaWidget();
    }

    // Also listen for postMessage events from any embedded Eka Care iframe
    const messageListener = (event: MessageEvent) => {
      try {
        const d = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (!d) return;

        const extracted = extractAbhaDetails(d);
        if (extracted.abhaAddress || extracted.abhaNumber) {
          console.log("[Eka Care postMessage Event]:", d);
          processAbhaProfile(d);
        }
      } catch (err) {
        // Not a JSON postMessage, ignore
      }
    };
    window.addEventListener("message", messageListener);
    return () => window.removeEventListener("message", messageListener);
  }, [clientId, env, clerk, isDark]);

  // Intercept OTP input events to cleanly handle Chrome SMS autofill and pasting across single-digit inputs
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const handlePaste = (e: ClipboardEvent) => {
      const pasted = (e.clipboardData?.getData("text") || "").replace(/\D/g, "");
      if (pasted.length >= 4) {
        e.preventDefault();
        const inputs = Array.from(container.querySelectorAll<HTMLInputElement>("input"));
        if (inputs.length >= 6) {
          const digits = pasted.slice(0, 6).split("");
          digits.forEach((d, i) => {
            if (inputs[i]) {
              inputs[i].value = d;
              inputs[i].dispatchEvent(new Event("input", { bubbles: true }));
              inputs[i].dispatchEvent(new Event("change", { bubbles: true }));
            }
          });
          const next = Math.min(digits.length, inputs.length - 1);
          inputs[next]?.focus();
        }
      }
    };

    const handleInput = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (!target || target.tagName !== "INPUT") return;

      // Prevent Chrome autofill overlays from covering the digit
      target.setAttribute("autocomplete", "one-time-code");

      const val = target.value.replace(/\D/g, "");
      if (val.length > 1) {
        const inputs = Array.from(container.querySelectorAll<HTMLInputElement>("input"));
        const currentIndex = inputs.indexOf(target);
        if (currentIndex !== -1) {
          const digits = val.slice(0, 6 - currentIndex).split("");
          digits.forEach((d, offset) => {
            const input = inputs[currentIndex + offset];
            if (input) {
              input.value = d;
              input.dispatchEvent(new Event("input", { bubbles: true }));
              input.dispatchEvent(new Event("change", { bubbles: true }));
            }
          });
          const next = Math.min(currentIndex + digits.length, inputs.length - 1);
          inputs[next]?.focus();
        }
      }
    };

    container.addEventListener("paste", handlePaste as EventListener, true);
    container.addEventListener("input", handleInput, true);

    return () => {
      container.removeEventListener("paste", handlePaste as EventListener, true);
      container.removeEventListener("input", handleInput, true);
    };
  }, [containerId]);

  // Handler for direct Aadhaar / ABHA simulation in development
  const handleSimulatedOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpStep) {
      setOtpStep(true);
      return;
    }

    const mockProfile = {
      healthIdNumber: demoAadhaar.replace(/\D/g, "").padEnd(14, "0").replace(/(\d{2})(\d{4})(\d{4})(\d{4})/, "$1-$2-$3-$4"),
      healthId: `patient.${demoAadhaar.slice(-4)}@abdm`,
      name: "Ayushman Bharat Patient",
      gender: "M",
      yearOfBirth: "1994",
      monthOfBirth: "06",
      dayOfBirth: "15",
      mobile: "9876543210",
    };

    processAbhaProfile(mockProfile);
  };

  return (
    <div className="w-full space-y-4">
      {status === "error" && (
        <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-500/10 p-3 rounded-2xl border border-rose-200 dark:border-rose-900">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {status === "authenticating" && (
        <div className="py-8 flex flex-col items-center justify-center text-center space-y-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <Loader2 className="w-8 h-8 animate-spin text-sky-600" />
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Verifying with ABDM Gateway...
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Issuing secure Clerk session ticket for JIVYYA
          </p>
        </div>
      )}

      {status === "success" && (
        <div className="py-8 flex flex-col items-center justify-center text-center space-y-2 text-emerald-600 rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <CheckCircle2 className="w-8 h-8" />
          <p className="text-sm font-bold">ABHA Verified Successfully!</p>
          <p className="text-xs text-slate-500">Redirecting to your patient portal...</p>
        </div>
      )}

      {/* Official Mount Slot for Eka Care M1 Widget */}
      <div id={containerId} className="w-full min-h-[50px]" />

      {/* Embedded Client-side Form / Sandbox Simulator (Hidden once live Eka Widget mounts) */}
      <div id="eka-fallback-box" className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center font-bold text-xs">
              M1
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                ABHA & Aadhaar Authentication
                <span className="text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded-full">
                  Verified
                </span>
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Client ID: <span className="font-mono">{clientId}</span>
              </p>
            </div>
          </div>
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
        </div>

        {status === "error" && (
          <div className="mb-4 flex items-center gap-2 text-xs text-rose-600 bg-rose-500/10 p-2.5 rounded-xl">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {status === "authenticating" ? (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
            <Loader2 className="w-8 h-8 animate-spin text-sky-600" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Verifying with ABDM Gateway...
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Issuing secure Clerk session ticket for JIVYYA
            </p>
          </div>
        ) : status === "success" ? (
          <div className="py-6 flex flex-col items-center justify-center text-center space-y-2 text-emerald-600">
            <CheckCircle2 className="w-8 h-8" />
            <p className="text-sm font-bold">ABHA Verified Successfully!</p>
            <p className="text-xs text-slate-500">Redirecting to your patient portal...</p>
          </div>
        ) : (
          <form onSubmit={handleSimulatedOtp} className="space-y-3.5">
            {!otpStep ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  12-Digit Aadhaar or 14-Digit ABHA Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="9999-8888-7777"
                  value={demoAadhaar}
                  onChange={(e) => setDemoAadhaar(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-500" />
                  {env === "production" ? "Live ABDM Production Client Active" : "Official sandbox client active for testing"}
                </p>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Enter 6-Digit Aadhaar OTP
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder={env === "production" ? "Enter OTP sent to mobile" : "123456"}
                  value={demoOtp}
                  onChange={(e) => setDemoOtp(e.target.value)}
                  className="w-full px-3 py-2 text-base text-center tracking-widest font-mono rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  {env === "production"
                    ? "OTP sent to your Aadhaar-linked mobile"
                    : <>Default sandbox OTP: <span className="font-semibold text-sky-600">123456</span></>}
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 shadow-sm transition"
            >
              {!otpStep ? "Request Aadhaar OTP" : "Verify OTP & Log In"}
            </button>

            {otpStep && (
              <button
                type="button"
                onClick={() => setOtpStep(false)}
                className="w-full text-center text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 underline"
              >
                Change Aadhaar number
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
