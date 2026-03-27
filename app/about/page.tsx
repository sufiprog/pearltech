import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Newsletter } from "@/components/sections/newsletter"
import { CTA } from "@/components/sections/cta"
import { AboutHero } from "@/components/about/hero"
import { AboutMission } from "@/components/about/mission"
import { AboutTeam } from "@/components/about/team"
import { AboutValues } from "@/components/about/values"
import { AboutStats } from "@/components/about/stats"

export const metadata: Metadata = {
  title: "About Us | PearlTech - AI-Powered Business Automation",
  description: "Learn about PearlTech's mission to transform business operations with intelligent automation. Meet our team and discover our values.",
}

export default function AboutPage() {
  return (
    <div className="woocommerce-container min-h-screen">
      <Header />
      <main className="elementor-element">
        <AboutHero />
        <AboutMission />
        <AboutStats />
        <AboutValues />
        <AboutTeam />
        <Newsletter />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
