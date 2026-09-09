"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ThemedUserButton } from "@/components/common/themed-user-button";
import {
  Globe,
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
import { ThemeToggle } from "@/components/common/theme-toggle";

interface LandingNavProps {
  isSignedIn: boolean;
}

export function LandingNav({ isSignedIn }: LandingNavProps) {
  const { language, setLanguage, currentLangOption, t } = useLanguage();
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
              ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-slate-200/90 dark:border-slate-800 shadow-lg shadow-brand-500/5"
              : "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-slate-200/70 dark:border-slate-800 shadow-sm"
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
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white leading-none">
                JIVYYA<span className="text-brand-600">.</span>
              </span>
              <span className="text-[9px] font-bold text-brand-600 tracking-wider uppercase leading-none mt-0.5">
                Health Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Link href="/#features" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              {t("nav_platform")}
            </Link>
            <Link href="/doctors" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              {t("nav_for_doctors")}
            </Link>
            <Link href="/patients" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              {t("nav_for_patients")}
            </Link>
            <Link href="/hospitals" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              {t("nav_hospitals")}
            </Link>
            <Link href="/#security" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              {t("nav_security")}
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* Indian Languages Selector */}
            <button
              type="button"
              translate="no"
              onClick={() => setLangModalOpen(true)}
              className="notranslate inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/80 transition cursor-pointer select-none"
              title="Select Indian Language"
            >
              <Globe className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" />
              <span className="leading-none notranslate" translate="no">{currentLangOption.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-slate-400 dark:text-slate-500" />
            </button>

            {/* Theme Toggle Pill */}
            <ThemeToggle variant="pill" />

            {/* Auth CTAs */}
            {!isSignedIn ? (
              <div className="flex items-center gap-2">
                <Link href="/sign-in?redirect_url=/dashboard">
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
                <ThemedUserButton />
              </div>
            )}
          </div>

          {/* Mobile Menu & Theme Button */}
          <div className="flex sm:hidden items-center gap-1.5">
            <ThemeToggle variant="compact" />
            <button
              type="button"
              onClick={() => setLangModalOpen(true)}
              className="p-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Language selection"
            >
              <Globe className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="sm:hidden mt-2 p-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-3 animate-in fade-in zoom-in-95">
            <nav className="flex flex-col gap-2 text-sm font-semibold text-text-primary">
              <Link
                href="/#features"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-bg-tertiary rounded-xl"
              >
                {t("nav_platform")}
              </Link>
              <Link
                href="/doctors"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-bg-tertiary rounded-xl"
              >
                {t("nav_for_doctors")}
              </Link>
              <Link
                href="/patients"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-bg-tertiary rounded-xl"
              >
                {t("nav_for_patients")}
              </Link>
              <Link
                href="/hospitals"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-bg-tertiary rounded-xl"
              >
                {t("nav_hospitals")}
              </Link>
              <Link
                href="/#security"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-bg-tertiary rounded-xl"
              >
                {t("nav_security")}
              </Link>
            </nav>

            <div className="pt-3 border-t border-border-primary flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  translate="no"
                  onClick={() => setLangModalOpen(true)}
                  className="notranslate flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-text-secondary hover:bg-bg-tertiary border border-border-primary transition cursor-pointer w-full"
                >
                  <Globe className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                  <span className="notranslate" translate="no">{currentLangOption.nativeName}</span>
                </button>
                <ThemeToggle variant="compact" />
              </div>
              {!isSignedIn ? (
                <div className="flex gap-2">
                  <Link href="/sign-in?redirect_url=/dashboard" className="flex-1">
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
        <div translate="no" className="notranslate fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setLangModalOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 z-10 animate-in fade-in zoom-in-95 notranslate" translate="no">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    Select Indian Language &bull; भाषा चुनें
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Instant vernacular translation for patient intake &amp; consultation
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLangModalOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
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
                        ? "bg-brand-50 dark:bg-brand-950/40 border-brand-300 dark:border-brand-700 ring-2 ring-brand-500/20 text-brand-950 dark:text-brand-100"
                        : "bg-slate-50/70 dark:bg-slate-800/60 hover:bg-slate-100/90 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-extrabold text-sm">{lang.nativeName}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />}
                    </div>
                    <div className="mt-1">
                      <span className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">{lang.name}</span>
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-mono">{lang.region}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
              <span>All 22 Eighth Schedule Indian languages supported</span>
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