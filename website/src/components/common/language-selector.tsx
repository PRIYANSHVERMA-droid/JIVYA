"use client";

import * as React from "react";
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

      {/* Language Selection Modal */}
      {modalOpen && (
        <div
          translate="no"
          className="notranslate fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setModalOpen(false)}
          />

          {/* Dialog Container */}
          <div
            className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 z-10 animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh] notranslate"
            translate="no"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-200/60 dark:border-brand-800/60">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                    Select Indian Language &bull; भाषा चुनें
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Instant multilingual translation across portals, consultations, and records
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
                aria-label="Close language selector"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Language Search */}
            <div className="pt-4 pb-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search languages (e.g., Hindi, Tamil, বাংলা)..."
                  className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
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
                        ? "bg-brand-50 dark:bg-brand-950/40 border-brand-300 dark:border-brand-700 ring-2 ring-brand-500/20 text-brand-950 dark:text-brand-100"
                        : "bg-slate-50/70 dark:bg-slate-800/60 hover:bg-slate-100/90 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-extrabold text-sm">{lang.nativeName}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />}
                    </div>
                    <div className="mt-1">
                      <span className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                        {lang.name}
                      </span>
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-mono">
                        {lang.region}
                      </span>
                    </div>
                  </button>
                );
              })}

              {filteredLanguages.length === 0 && (
                <div className="col-span-full py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                  No languages found matching &ldquo;{searchQuery}&rdquo;
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
              <span>All 22 Eighth Schedule Indian languages supported</span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="font-bold text-brand-600 dark:text-brand-400 hover:underline cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
