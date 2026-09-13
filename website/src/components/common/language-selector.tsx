"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Globe, Check, ChevronDown, X, Search } from "lucide-react";
import { useLanguage, INDIAN_LANGUAGES, LanguageOption } from "@/context/language-context";

interface LanguageSelectorProps {
  variant?: "compact" | "pill" | "icon";
  className?: string;
}

export function LanguageSelector({ variant = "compact", className = "" }: LanguageSelectorProps) {
  const { language, setLanguage, currentLangOption } = useLanguage();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Close modal on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    if (modalOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const filteredLanguages = React.useMemo(() => {
    if (!searchQuery.trim()) return INDIAN_LANGUAGES;
    const q = searchQuery.toLowerCase().trim();
    return INDIAN_LANGUAGES.filter(
      (lang) =>
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.region.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <>
      {/* Trigger Button */}
      {variant === "pill" ? (
        <button
          type="button"
          translate="no"
          onClick={() => setModalOpen(true)}
          className={`notranslate inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/80 transition cursor-pointer select-none ${className}`}
          title="Select Indian Language • भाषा चुनें"
          aria-label="Select Indian Language"
        >
          <Globe className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" />
          <span className="leading-none notranslate font-semibold" translate="no">
            {currentLangOption.nativeName}
          </span>
          <ChevronDown className="w-3 h-3 text-slate-400 dark:text-slate-500 shrink-0" />
        </button>
      ) : variant === "icon" ? (
        <button
          type="button"
          translate="no"
          onClick={() => setModalOpen(true)}
          className={`notranslate p-2 rounded-xl border border-border-primary bg-bg-tertiary hover:bg-bg-secondary text-text-secondary hover:text-text-primary transition cursor-pointer select-none flex items-center justify-center ${className}`}
          title="Select Indian Language • भाषा चुनें"
          aria-label="Select Indian Language"
        >
          <Globe className="w-4 h-4 text-brand-600 dark:text-brand-400" />
        </button>
      ) : (
        /* compact variant - default for dashboard Topbar & headers */
        <button
          type="button"
          translate="no"
          onClick={() => setModalOpen(true)}
          className={`notranslate inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-border-primary bg-bg-tertiary hover:bg-bg-secondary text-text-primary text-xs font-semibold transition-all cursor-pointer select-none shadow-subtle hover:border-brand-300 dark:hover:border-brand-700 ${className}`}
          title="Select Indian Language • भाषा चुनें"
          aria-label="Select Indian Language"
        >
          <Globe className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" />
          <span className="leading-none notranslate font-medium max-w-[80px] sm:max-w-none truncate" translate="no">
            {currentLangOption.nativeName}
          </span>
          <ChevronDown className="w-3 h-3 text-text-muted shrink-0" />
        </button>
      )}

      {/* Language Selection Modal (Rendered in Portal to escape parent container transforms/filters) */}
      {mounted &&
        modalOpen &&
        createPortal(
          <div
            translate="no"
            className="notranslate fixed inset-0 z-[9999] flex items-center justify-center p-4 my-auto animate-in fade-in duration-200"
          >
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity"
              onClick={() => setModalOpen(false)}
            />

            {/* Dialog Container */}
            <div
              className="relative w-full max-w-xl bg-white dark:bg-[#111a17] rounded-3xl border border-black/[0.08] dark:border-white/[0.1] shadow-2xl p-5 sm:p-6 z-10 my-auto flex flex-col max-h-[85vh] notranslate overflow-hidden"
              translate="no"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-black/[0.06] dark:border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#14a99d]/10 dark:bg-[#38c9ba]/15 text-[#14a99d] dark:text-[#38c9ba] flex items-center justify-center border border-[#14a99d]/20 dark:border-[#38c9ba]/20 shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-[#0b302c] dark:text-[#ecf3f0]">
                      Select Indian Language &bull; भाषा चुनें
                    </h3>
                    <p className="text-[11px] text-[#53615d] dark:text-[#94a8a2]">
                      Instant multilingual translation across portals, consultations, and records
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] text-[#53615d] dark:text-[#ecf3f0] flex items-center justify-center transition cursor-pointer shrink-0"
                  aria-label="Close language selector"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Language Search */}
              <div className="pt-3.5 pb-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71817c] dark:text-[#94a8a2]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search languages (e.g., Hindi, Tamil, বাংলা)..."
                    className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-black/[0.02] dark:bg-[#17221f] border border-black/[0.06] dark:border-white/[0.08] text-[#0b302c] dark:text-[#ecf3f0] placeholder-[#71817c] dark:placeholder-[#94a8a2]/70 focus:outline-none focus:ring-2 focus:ring-[#14a99d] dark:focus:ring-[#38c9ba]"
                    autoFocus
                  />
                </div>
              </div>

              {/* Languages Grid (All 22 Eighth Schedule Indian Languages) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 py-3 overflow-y-auto flex-1 pr-1">
                {filteredLanguages.map((lang) => {
                  const isSelected = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setModalOpen(false);
                      }}
                      className={`p-3 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between select-none ${
                        isSelected
                          ? "bg-[#14a99d]/10 dark:bg-[#38c9ba]/15 border-[#14a99d] dark:border-[#38c9ba] ring-2 ring-[#14a99d]/20 text-[#0b302c] dark:text-[#ecf3f0]"
                          : "bg-black/[0.02] dark:bg-[#17221f]/70 hover:bg-black/[0.05] dark:hover:bg-[#17221f] border-black/[0.06] dark:border-white/[0.08] text-[#0b302c] dark:text-[#ecf3f0]"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-extrabold text-sm">{lang.nativeName}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#14a99d] dark:text-[#38c9ba]" />}
                      </div>
                      <div className="mt-1">
                        <span className="text-[11px] text-[#53615d] dark:text-[#94a8a2] font-medium">
                          {lang.name}
                        </span>
                        <span className="text-[9px] text-[#71817c] dark:text-[#71817c] block font-mono">
                          {lang.region}
                        </span>
                      </div>
                    </button>
                  );
                })}

                {filteredLanguages.length === 0 && (
                  <div className="col-span-full py-8 text-center text-xs text-[#71817c] dark:text-[#94a8a2]">
                    No languages found matching &ldquo;{searchQuery}&rdquo;
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-[11px] text-[#71817c] dark:text-[#94a8a2]">
                <span>All 22 Eighth Schedule Indian languages supported</span>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="font-bold text-[#14a99d] dark:text-[#38c9ba] hover:underline cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
