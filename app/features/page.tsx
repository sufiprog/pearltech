import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FeaturesHero } from "@/components/features/hero"
import { FeaturesGrid } from "@/components/features/grid"
import { FeaturesShowcase } from "@/components/features/showcase"
import { Testimonials } from "@/components/sections/testimonials"
import { CTA } from "@/components/sections/cta"

export const metadata: Metadata = {
  title: "Features | PearlTech - Powerful Automation Tools",
  description: "Discover all the powerful features PearlTech offers: AI automation, workflow builder, integrations, analytics, and enterprise-grade security.",
}

export default function FeaturesPage() {
  return (
    <div className="woocommerce-container min-h-screen">
      <Header />
      <main className="elementor-element">
        <FeaturesHero />
        <FeaturesGrid />
        <FeaturesShowcase />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
