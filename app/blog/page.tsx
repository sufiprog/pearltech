import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BlogHero } from "@/components/blog/hero"
import { BlogGrid } from "@/components/blog/grid"
import { Newsletter } from "@/components/sections/newsletter"

export const metadata: Metadata = {
  title: "Blog | PearlTech - Insights on Automation & AI",
  description: "Stay updated with the latest trends in business automation, AI technology, and productivity tips from the PearlTech team.",
}

export default function BlogPage() {
  return (
    <div className="woocommerce-container min-h-screen">
      <Header />
      <main className="elementor-element">
        <BlogHero />
        <BlogGrid />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
