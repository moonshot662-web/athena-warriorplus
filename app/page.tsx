import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "@/components/hero-section"
import { TrustStrip } from "@/components/trust-strip"
import { WhatItDoesSection } from "@/components/what-it-does-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { RiskManagementSection } from "@/components/risk-management-section"
import { TelegramControlSection } from "@/components/telegram-control-section"
import { SecuritySection } from "@/components/security-section"
import { PerformanceImageSection } from "@/components/performance-image-section"
import { PerformanceContextSection } from "@/components/performance-context-section"
import { WhyDifferentSection } from "@/components/why-different-section"
import { WhoIsForSection } from "@/components/who-is-for-section"
import { PricingSection } from "@/components/pricing-section"
import { FinalCtaSection } from "@/components/final-cta-section"
import { DisclaimerSection } from "@/components/disclaimer-section"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen pt-16">
        <HeroSection />
        <TrustStrip />
        <WhatItDoesSection />
        <HowItWorksSection />
        <RiskManagementSection />
        <TelegramControlSection />
        <SecuritySection />
        <PerformanceImageSection />
        <PerformanceContextSection />
        <WhyDifferentSection />
        <WhoIsForSection />
        <PricingSection />
        <FinalCtaSection />
        <DisclaimerSection />
      </main>
      <SiteFooter />
    </>
  )
}
