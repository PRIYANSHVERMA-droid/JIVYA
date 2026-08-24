import { auth } from "@clerk/nextjs/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { HeroSection } from "@/components/landing/hero-section";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { RoleMatrixSection } from "@/components/landing/role-matrix-section";
import { TechSecuritySection } from "@/components/landing/tech-security-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { LandingFooter } from "@/components/landing/landing-footer";

export default async function HomePage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <LandingNav isSignedIn={isSignedIn} />
      <main className="flex-1">
        <HeroSection isSignedIn={isSignedIn} />
        <FeatureGrid />
        <RoleMatrixSection />
        <HowItWorksSection />
        <TechSecuritySection />
      </main>
      <LandingFooter />
    </div>
  );
}
