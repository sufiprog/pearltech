import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FeatureDetail } from "@/components/features/detail"
import { Testimonials } from "@/components/sections/testimonials"
import { CTA } from "@/components/sections/cta"

export const metadata: Metadata = {
  title: "Feature | PearlTech",
  description: "Learn more about this powerful PearlTech feature and how it can transform your business operations.",
}

export default function FeatureDetailPage() {
  return (
    <div className="woocommerce-container min-h-screen">
      <Header />
      <main className="elementor-element">
        <FeatureDetail />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
