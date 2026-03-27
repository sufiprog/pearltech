import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PricingHero } from "@/components/pricing/hero"
import { PricingPlans } from "@/components/pricing/plans"
import { PricingComparison } from "@/components/pricing/comparison"
import { Testimonials } from "@/components/sections/testimonials"
import { FAQ } from "@/components/sections/faq"
import { CTA } from "@/components/sections/cta"

export const metadata: Metadata = {
  title: "Pricing | PearlTech - Transparent, Scalable Plans",
  description: "Choose the perfect PearlTech plan for your business. Start free, scale as you grow. Transparent pricing with no hidden fees.",
}

export default function PricingPage() {
  return (
    <div className="woocommerce-container min-h-screen">
      <Header />
      <main className="elementor-element">
        <PricingHero />
        <PricingPlans />
        <PricingComparison />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
