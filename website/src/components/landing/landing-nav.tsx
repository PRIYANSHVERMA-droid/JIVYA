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
      <header className="sticky top-0 z-50 w-full border-b border-[#dde3df]/80 bg-[#f5f1e8]/90 px-3 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#07110f]/90">
        <div
          className={`mx-auto flex w-full max-w-7xl items-center justify-between px-3 py-3 sm:px-6 transition-all duration-300 ${
            scrolled
              ? "py-2.5"
              : ""
          }`}
        >
          {/* JIVYYA Official Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <Image
              src="/logo.png"
              alt="JIVYYA Logo"
              width={34}
              height={34}
              className="rounded-lg object-contain group-hover:scale-105 transition-transform"
              priority
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-[#0b302c] dark:text-[#f5f1e8] leading-none">
                JIVYYA<span className="text-[#14a99d]">.</span>
              </span>
              <span className="text-[9px] font-bold text-[#14a99d] dark:text-[#91e2d5] tracking-wider uppercase leading-none mt-0.5">
                Health Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-semibold text-[#53615d] dark:text-[#c1d5cf]">
            <Link href="/#features" className="hover:text-[#14a99d] dark:hover:text-[#91e2d5] transition">
              {t("nav_platform")}
            </Link>
            <Link href="/doctors" className="hover:text-[#14a99d] dark:hover:text-[#91e2d5] transition">
              {t("nav_for_doctors")}
            </Link>
            <Link href="/patients" className="hover:text-[#14a99d] dark:hover:text-[#91e2d5] transition">
              {t("nav_for_patients")}
            </Link>
            <Link href="/hospitals" className="hover:text-[#14a99d] dark:hover:text-[#91e2d5] transition">
              {t("nav_hospitals")}
            </Link>
            <Link href="/security" className="hover:text-[#14a99d] dark:hover:text-[#91e2d5] transition">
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
                  <Button variant="primary" size="sm" className="rounded-full text-xs px-4 bg-[#14a99d] hover:bg-[#103733] text-white" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    {t("nav_sign_in")}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/dashboard">
                  <Button variant="primary" size="sm" className="rounded-full text-xs px-4 bg-[#14a99d] hover:bg-[#103733] text-white" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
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
              className="p-2 rounded-xl text-[#0b302c] dark:text-[#f5f1e8] hover:bg-black/5 dark:hover:bg-white/10"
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
