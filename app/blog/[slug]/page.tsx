import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BlogPostContent } from "@/components/blog/post-content"
import { Newsletter } from "@/components/sections/newsletter"

export const metadata: Metadata = {
  title: "Blog Post | PearlTech",
  description: "Read the latest insights on business automation and AI from the PearlTech team.",
}

export default function BlogPostPage() {
  return (
    <div className="woocommerce-container min-h-screen">
      <Header />
      <main className="elementor-element">
        <BlogPostContent />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
