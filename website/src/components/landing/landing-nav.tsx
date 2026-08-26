"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { ArrowRight, Menu, X, Shield, Stethoscope, Users, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LandingNavProps {
  isSignedIn: boolean;
}

export function LandingNav({ isSignedIn }: LandingNavProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-subtle"
          : "bg-white/80 backdrop-blur-sm border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo.png"
            alt="JIVYYA Logo"
            width={38}
            height={38}
            className="rounded-xl object-contain shadow-sm group-hover:scale-105 transition-transform"
            priority
          />
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
              JIVYYA
            </span>
            <span className="text-[10px] font-bold text-brand-600 tracking-widest uppercase mt-0.5">
              Health Ecosystem
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/#features" className="hover:text-brand-600 transition">
            Platform
          </Link>
          <Link href="/doctors" className="hover:text-brand-600 transition">
            For Doctors
          </Link>
          <Link href="/patients" className="hover:text-brand-600 transition">
            For Patients
          </Link>
          <Link href="/hospitals" className="hover:text-brand-600 transition">
            Hospital Admin
          </Link>
          <Link href="/pitch" className="hover:text-brand-600 transition text-brand-700 font-semibold flex items-center gap-1">
            <span>Pitch Deck</span>
          </Link>
          <Link href="/#security" className="hover:text-brand-600 transition">
            Security
          </Link>
        </nav>

        {/* Auth CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {!isSignedIn ? (
            <>
              <Link href="/sign-in">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/get-started">
                <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  Get Started
                </Button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/dashboard">
                <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  Go to Dashboard
                </Button>
              </Link>
              <UserButton />
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-5 space-y-4 shadow-dropdown">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-slate-700">
            <Link
              href="/#features"
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-brand-600"
            >
              Platform Overview
            </Link>
            <Link
              href="/doctors"
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-brand-600"
            >
              For Doctors &amp; Clinicians
            </Link>
            <Link
              href="/patients"
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-brand-600"
            >
              For Patients &amp; JIVYYA App
            </Link>
            <Link
              href="/hospitals"
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-brand-600"
            >
              Hospital &amp; Facility Admin
            </Link>
            <Link
              href="/#security"
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-brand-600"
            >
              Security &amp; Privacy
            </Link>
          </nav>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            {!isSignedIn ? (
              <>
                <Link href="/sign-in" className="w-full">
                  <Button variant="outline" size="md" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link href="/get-started" className="w-full">
                  <Button variant="primary" size="md" className="w-full">
                    Get Started
                  </Button>
                </Link>
              </>
            ) : (
              <Link href="/dashboard" className="w-full">
                <Button variant="primary" size="md" className="w-full">
                  Go to Dashboard
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
