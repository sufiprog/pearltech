"use client"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Settings, Zap, TrendingUp, CheckCircle } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Settings,
    title: "Connect Your Tools",
    description: "Integrate your existing software stack in minutes. We support 150+ popular applications including Salesforce, HubSpot, Slack, and more.",
    details: [
      "One-click OAuth integration",
      "Secure API connections",
      "Real-time data sync",
    ],
  },
  {
    number: "02",
    icon: Zap,
    title: "Build Automations",
    description: "Use our visual workflow builder to create powerful automations. Choose from templates or build custom flows from scratch.",
    details: [
      "Drag-and-drop interface",
      "100+ workflow templates",
      "Conditional logic support",
    ],
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Scale & Optimize",
    description: "Let AI optimize your workflows over time. Get insights, suggestions, and automatic improvements based on your usage patterns.",
    details: [
      "AI-powered recommendations",
      "Performance analytics",
      "Automatic optimization",
    ],
  },
]

export function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="elementor-section py-20 lg:py-32">
      <div className="elementor-container">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 lg:mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Simple Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Get started in three simple steps
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            From setup to automation in under 15 minutes. No engineering team required.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${(index + 1) * 150}ms` }}
              >
                {/* Step Card */}
                <div className="bg-card rounded-2xl border border-border p-8 relative z-10 h-full">
                  {/* Step Number */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-5xl font-bold text-accent/20">{step.number}</span>
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-accent" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-card-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {step.description}
                  </p>

                  {/* Details */}
                  <ul className="space-y-3">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow for larger screens */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className={`text-center mt-16 ${isVisible ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`}>
          <Link href="/signup">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 group">
              Start Automating Today
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
