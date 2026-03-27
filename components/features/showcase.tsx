"use client"

import { useRef, useEffect, useState } from "react"
import { CheckCircle, Zap, BarChart3, Shield } from "lucide-react"

const showcases = [
  {
    title: "Intelligent Task Routing",
    description: "Our AI automatically routes tasks to the right team members based on their skills, availability, and workload. No more manual assignment or bottlenecks.",
    features: [
      "Skill-based assignment",
      "Load balancing",
      "Priority handling",
      "Automatic escalation",
    ],
    icon: Zap,
    position: "left",
  },
  {
    title: "Real-Time Analytics Dashboard",
    description: "Monitor your automation performance with beautiful, customizable dashboards. Track KPIs, identify trends, and make data-driven decisions.",
    features: [
      "Live metrics",
      "Custom widgets",
      "Exportable reports",
      "Alerts & notifications",
    ],
    icon: BarChart3,
    position: "right",
  },
  {
    title: "Enterprise-Grade Security",
    description: "Your data is protected with bank-level encryption, SOC 2 compliance, and comprehensive access controls. Security is built into everything we do.",
    features: [
      "256-bit encryption",
      "SOC 2 Type II",
      "GDPR compliant",
      "SSO & SAML support",
    ],
    icon: Shield,
    position: "left",
  },
]

export function FeaturesShowcase() {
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
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            See PearlTech in Action
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover how our features work together to transform your operations.
          </p>
        </div>

        {/* Showcase Items */}
        <div className="space-y-20 lg:space-y-32">
          {showcases.map((showcase, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Content */}
              <div className={showcase.position === "right" ? "lg:order-2" : ""}>
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <showcase.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  {showcase.title}
                </h3>
                <p className="text-lg text-muted-foreground mb-8">
                  {showcase.description}
                </p>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {showcase.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual */}
              <div className={showcase.position === "right" ? "lg:order-1" : ""}>
                <div className="bg-card rounded-2xl border border-border p-8 lg:p-10">
                  {/* Dashboard Preview */}
                  <div className="bg-secondary rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                          <showcase.icon className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-card-foreground">{showcase.title}</div>
                          <div className="text-xs text-muted-foreground">Active</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-xs text-muted-foreground">Live</span>
                      </div>
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {[
                        { label: "Tasks Processed", value: "12,847" },
                        { label: "Efficiency", value: "98.5%" },
                        { label: "Time Saved", value: "156h" },
                        { label: "Success Rate", value: "99.9%" },
                      ].map((stat, i) => (
                        <div key={i} className="bg-background rounded-lg p-3">
                          <div className="text-lg font-bold text-card-foreground">{stat.value}</div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Chart Placeholder */}
                    <div className="h-24 flex items-end justify-between gap-1">
                      {[45, 60, 35, 80, 55, 70, 90, 65, 75, 85, 60, 95].map((height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-accent/30 rounded-t hover:bg-accent transition-colors"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
