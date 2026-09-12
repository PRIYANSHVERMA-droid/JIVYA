import { auth } from "@clerk/nextjs/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { HeroSection } from "@/components/landing/hero-section";
import { TrustSection } from "@/components/landing/trust-section";
import { EcosystemSection } from "@/components/landing/ecosystem-section";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { MedicalIntelligenceSection } from "@/components/landing/medical-intelligence-section";
import { PitchImpactSection } from "@/components/landing/pitch-impact-section";
import { FinalCTASection } from "@/components/landing/final-cta-section";
import { LandingFooter } from "@/components/landing/landing-footer";

export default async function HomePage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={isSignedIn} />
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection isSignedIn={isSignedIn} />

        {/* 2. Trust Section */}
        <TrustSection />

        {/* 3. Ecosystem Section */}
        <EcosystemSection />

        {/* 4. Medical Intelligence Section */}
        <MedicalIntelligenceSection />

        {/* 5. Feature Grid */}
        <FeatureGrid />

        {/* 6. Pitch/Impact Section */}
        <PitchImpactSection />

        {/* 7. Final CTA Section */}
        <FinalCTASection />
      </main>
      <LandingFooter />
    </div>
  );
}
