import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ContactHero } from "@/components/contact/hero"
import { ContactForm } from "@/components/contact/form"
import { ContactInfo } from "@/components/contact/info"
import { FAQ } from "@/components/sections/faq"

export const metadata: Metadata = {
  title: "Contact Us | PearlTech - Get in Touch",
  description: "Have questions about PearlTech? Our team is here to help. Reach out for sales inquiries, support, or just to say hello.",
}

export default function ContactPage() {
  return (
    <div className="woocommerce-container min-h-screen">
      <Header />
      <main className="elementor-element">
        <ContactHero />
        <section className="elementor-section py-20 lg:py-32">
          <div className="elementor-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
