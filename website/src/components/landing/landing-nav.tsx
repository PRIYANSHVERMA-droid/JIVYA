"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import {
  Globe,
  Eye,
  ArrowRight,
  Menu,
  X,
  Check,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useLanguage,
  INDIAN_LANGUAGES,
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
      <header className="sticky top-3 z-50 px-3 sm:px-6 max-w-7xl mx-auto w-full transition-all duration-200">
        <div
          className={`w-full rounded-full border px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-lg shadow-brand-500/5"
              : "bg-white/90 backdrop-blur-md border-slate-200/70 shadow-sm"
          }`}
        >
          {/* JIVYYA Official Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <Image
              src="/logo.png"
              alt="JIVYYA Logo"
              width={34}
              height={34}
              className="rounded-xl object-contain shadow-sm group-hover:scale-105 transition-transform"
              priority
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-slate-900 leading-none">
                JIVYYA<span className="text-brand-600">.</span>
              </span>
              <span className="text-[9px] font-bold text-brand-600 tracking-wider uppercase leading-none mt-0.5">
                Health Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-semibold text-slate-700">
            <Link href="/#features" className="hover:text-brand-600 transition">
              {t("nav_platform")}
            </Link>
            <Link href="/doctors" className="hover:text-brand-600 transition">
              {t("nav_for_doctors")}
            </Link>
            <Link href="/patients" className="hover:text-brand-600 transition">
              {t("nav_for_patients")}
            </Link>
            <Link href="/hospitals" className="hover:text-brand-600 transition">
              {t("nav_hospitals")}
            </Link>
            <Link href="/#security" className="hover:text-brand-600 transition">
              {t("nav_security")}
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Indian Languages Selector */}
            <button
              type="button"
              onClick={() => setLangModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-100/80 border border-slate-200/70 transition cursor-pointer"
              title="Select Indian Language"
            >
              <Globe className="w-3.5 h-3.5 text-brand-600" />
              <span>{currentLangOption.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {/* Comfort Theme Toggle */}
            <button
              type="button"
              onClick={() => setComfortMode((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                comfortMode
                  ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                  : "text-slate-700 hover:bg-slate-100/80 border-slate-200/70"
              }`}
              title="Toggle Clinical Comfort Mode"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{t("nav_comfort_mode")}</span>
            </button>

            {/* Auth CTAs */}
            {!isSignedIn ? (
              <div className="flex items-center gap-2">
                <Link href="/sign-in">
                  <Button variant="ghost" size="sm" className="rounded-full text-xs px-3.5">
                    {t("nav_sign_in")}
                  </Button>
                </Link>
                <Link href="/get-started">
                  <Button variant="primary" size="sm" className="rounded-full text-xs px-4" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    {t("nav_get_started")}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/dashboard">
                  <Button variant="primary" size="sm" className="rounded-full text-xs px-4" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    {t("nav_dashboard")}
                  </Button>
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
              aria-label="Language selection"
            >
              <Globe className="w-4 h-4 text-brand-600" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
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
                href="/#features"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_platform")}
              </Link>
              <Link
                href="/doctors"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_for_doctors")}
              </Link>
              <Link
                href="/patients"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_for_patients")}
              </Link>
              <Link
                href="/hospitals"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_hospitals")}
              </Link>
              <Link
                href="/#security"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-slate-50 rounded-xl"
              >
                {t("nav_security")}
              </Link>
            </nav>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setComfortMode((p) => !p)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                  comfortMode
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Comfort Mode</span>
              </button>

              {!isSignedIn ? (
                <div className="flex gap-2">
                  <Link href="/sign-in" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      {t("nav_sign_in")}
                    </Button>
                  </Link>
                  <Link href="/get-started" className="flex-1">
                    <Button variant="primary" size="sm" className="w-full">
                      {t("nav_get_started")}
                    </Button>
                  </Link>
                </div>
              ) : (
                <Link href="/dashboard" className="w-full">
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
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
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
                        ? "bg-brand-50 border-brand-300 ring-2 ring-brand-500/20 text-brand-950"
                        : "bg-slate-50/70 hover:bg-slate-100/90 border-slate-200 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-extrabold text-sm">{lang.nativeName}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-brand-600" />}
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
                className="font-bold text-brand-600 hover:underline"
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
