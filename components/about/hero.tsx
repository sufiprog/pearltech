"use client"

import { Building2 } from "lucide-react"

export function AboutHero() {
  return (
    <section className="elementor-section relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="elementor-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6 animate-fade-in-up">
            <Building2 className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">About PearlTech</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-in-up animation-delay-100 text-balance">
            Building the future of{" "}
            <span className="gradient-text">business automation</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-200 text-pretty">
            We&apos;re on a mission to help businesses of all sizes work smarter by harnessing 
            the power of artificial intelligence and automation.
          </p>
        </div>
      </div>
    </section>
  )
}
