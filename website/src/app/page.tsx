import { auth } from "@clerk/nextjs/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { HeroSection } from "@/components/landing/hero-section";
import { PitchImpactSection } from "@/components/landing/pitch-impact-section";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { LandingFooter } from "@/components/landing/landing-footer";

export default async function HomePage() {
  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      <LandingNav isSignedIn={isSignedIn} />
      <main className="flex-1">
        <HeroSection isSignedIn={isSignedIn} />
        <PitchImpactSection />
        <FeatureGrid />
      </main>
      <LandingFooter />
    </div>
  );
}
