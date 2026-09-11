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
import { useLanguage } from "@/context/language-context";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageSelector } from "@/components/common/language-selector";

interface LandingNavProps {
  isSignedIn: boolean;
}

export function LandingNav({ isSignedIn }: LandingNavProps) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = React.useState(false);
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
            <Link href="/security" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              {t("nav_security")}
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* Indian Languages Selector */}
            <LanguageSelector variant="pill" />

            {/* Theme Toggle Pill */}
            <ThemeToggle variant="pill" />

            {/* Auth CTAs */}
            {!isSignedIn ? (
              <div className="flex items-center gap-2">
                <Link href="/sign-in?redirect_url=/dashboard">
                  <Button variant="primary" size="sm" className="rounded-full text-xs px-4" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    {t("nav_sign_in")}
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
            <LanguageSelector variant="icon" />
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
                href="/security"
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-bg-tertiary rounded-xl"
              >
                {t("nav_security")}
              </Link>
            </nav>

            <div className="pt-3 border-t border-border-primary flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <LanguageSelector variant="compact" className="flex-1 justify-center py-2" />
                <ThemeToggle variant="compact" />
              </div>
              {!isSignedIn ? (
                <Link href="/sign-in?redirect_url=/dashboard" className="w-full">
                  <Button variant="primary" size="sm" className="w-full" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    {t("nav_sign_in")}
                  </Button>
                </Link>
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
    </>
  );
}