import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { CommunitySection } from "@/components/landing/community-section";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import { SectionReveal } from "@/components/landing/section-reveal";

function SectionDivider() {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent opacity-70" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <SectionDivider />
      <SectionReveal delay={0.05}>
        <FeaturesSection />
      </SectionReveal>
      <SectionDivider />
      <SectionReveal delay={0.08}>
        <HowItWorksSection />
      </SectionReveal>
      <SectionDivider />
      <SectionReveal delay={0.1}>
        <CommunitySection />
      </SectionReveal>
      <SectionDivider />
      <SectionReveal delay={0.12}>
        <CTASection />
      </SectionReveal>
      <Footer />
    </main>
  );
}
