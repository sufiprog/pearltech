"use client"

import { MessageCircle } from "lucide-react"

export function ContactHero() {
  return (
    <section className="elementor-section relative pt-32 pb-12 lg:pt-40 lg:pb-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="elementor-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6 animate-fade-in-up">
            <MessageCircle className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Contact Us</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-in-up animation-delay-100 text-balance">
            Let&apos;s start a{" "}
            <span className="gradient-text">conversation</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-200 text-pretty">
            Have questions about PearlTech? Our team is here to help. Reach out for 
            sales inquiries, support, or partnership opportunities.
          </p>
        </div>
      </div>
    </section>
  )
}
