import * as React from "react";
import { auth } from "@clerk/nextjs/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { HospitalOnboardingWizard } from "@/components/hospital-onboarding/onboarding-wizard";

export default async function HospitalOnboardingPage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={isSignedIn} />
      <main className="flex-1">
        <HospitalOnboardingWizard />
      </main>
      <LandingFooter />
    </div>
  );
}
