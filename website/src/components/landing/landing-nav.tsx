"use client";

import * as React from "react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import {
  Globe,
  Eye,
  ArrowRight,
  Menu,
  X,
  Check,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useLanguage,
  INDIAN_LANGUAGES,
  LanguageCode,
} from "@/context/language-context";

interface LandingNavProps {
  isSignedIn: boolean;
}

export function LandingNav({ isSignedIn }: LandingNavProps) {
  const { language, setLanguage, currentLangOption, comfortMode, setComfortMode, t } =
    useLanguage();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [langModalOpen, setLangModalOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="sticky top-3 z-50 px-3 sm:px-6 max-w-6xl mx-auto w-full transition-all duration-200">
        <div
          className={`w-full rounded-full border px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-lg shadow-violet-500/5"
              : "bg-white/85 backdrop-blur-md border-slate-200/70 shadow-sm"
          }`}
        >
          {/* Brand Logo with (J) Pill */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              J
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-slate-900 leading-none">
                JIVYA<span className="text-blue-600">.</span>
              </span>
              <span className="text-[8px] font-bold text-slate-400 tracking-wider uppercase leading-none mt-0.5 font-mono">
                CLINICAL INTELLIGENCE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-semibold text-slate-700">
            <Link href="/#how-it-works" className="hover:text-violet-600 transition">
              {t("nav_how_it_works")}
            </Link>
            <Link href="/patients" className="hover:text-violet-600 transition">
              {t("nav_for_patients")}
            </Link>
            <Link href="/doctors" className="hover:text-violet-600 transition">
              {t("nav_for_doctors")}
            </Link>
            <Link href="/#features" className="hover:text-violet-600 transition">
              {t("nav_clinical_ai")}
            </Link>
            <Link href="/#security" className="hover:text-violet-600 transition">
              {t("nav_abdm")}
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Indian Languages Selector */}
            <button
              type="button"
              onClick={() => setLangModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-100/80 border border-slate-200/60 transition cursor-pointer"
              title="Select Indian Language"
            >
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span>{currentLangOption.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {/* Comfort Theme Toggle */}
            <button
              type="button"
              onClick={() => setComfortMode((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                comfortMode
                  ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                  : "text-slate-700 hover:bg-slate-100/80 border-slate-200/60"
              }`}
              title="Toggle Clinical Comfort Mode"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{t("nav_comfort_mode")}</span>
            </button>

            {/* Auth CTA */}
            {!isSignedIn ? (
              <Link href="/sign-in">
                <button
                  type="button"
                  className="px-4 py-1.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  {t("nav_sign_in")}
                </button>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/dashboard">
                  <button
                    type="button"
                    className="px-4 py-1.5 rounded-full bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                  >
                    {t("nav_dashboard")}
                  </button>
                </Link>
                <UserButton />
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLangModalOpen(true)}
              className="p-1.5 rounded-full border border-slate-200 text-slate-700"
            >
              <Globe className="w-4 h-4 text-blue-600" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="sm:hidden mt-2 p-4 bg-white/95 backdrop-blur-xl rounded-3xl border border-slate-200 shadow-xl space-y-3 animate-in fade-in zoom-in-95">
            <nav className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
              <Link
                href="/#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_how_it_works")}
              </Link>
              <Link
                href="/patients"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_for_patients")}
              </Link>
              <Link
                href="/doctors"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_for_doctors")}
              </Link>
              <Link
                href="/#features"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_clinical_ai")}
              </Link>
              <Link
                href="/#security"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_abdm")}
              </Link>
            </nav>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setComfortMode((p) => !p)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border ${
                  comfortMode
                    ? "bg-violet-600 text-white border-violet-600"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Comfort Mode</span>
              </button>

              {!isSignedIn ? (
                <Link href="/sign-in" className="flex-1">
                  <Button variant="primary" size="sm" className="w-full">
                    {t("nav_sign_in")}
                  </Button>
                </Link>
              ) : (
                <Link href="/dashboard" className="flex-1">
                  <Button variant="primary" size="sm" className="w-full">
                    {t("nav_dashboard")}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Indian Languages Selector Modal */}
      {langModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setLangModalOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">
                    Select Indian Language &bull; भाषा चुनें
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Instant vernacular translation for patient intake &amp; consultation
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLangModalOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Language Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 py-4 max-h-[60vh] overflow-y-auto">
              {INDIAN_LANGUAGES.map((lang) => {
                const isSelected = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangModalOpen(false);
                    }}
                    className={`p-3 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-violet-50 border-violet-300 ring-2 ring-violet-500/20 text-violet-950"
                        : "bg-slate-50/70 hover:bg-slate-100/90 border-slate-200 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-extrabold text-sm">{lang.nativeName}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-violet-600" />}
                    </div>
                    <div className="mt-1">
                      <span className="text-[11px] text-slate-600 font-medium">{lang.name}</span>
                      <span className="text-[9px] text-slate-400 block font-mono">{lang.region}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span>All 12 major Indian official languages supported</span>
              <button
                type="button"
                onClick={() => setLangModalOpen(false)}
                className="font-bold text-violet-600 hover:underline"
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
