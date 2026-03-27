"use client"

import { useRef, useEffect, useState } from "react"

const stats = [
  { value: "10,000+", label: "Customers Worldwide", description: "Trusted by businesses in 80+ countries" },
  { value: "$2.5B", label: "Raised in Funding", description: "Backed by top-tier investors" },
  { value: "500M+", label: "Tasks Automated", description: "And counting every day" },
  { value: "200+", label: "Team Members", description: "Working across 15 countries" },
]

export function AboutStats() {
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
    <section ref={sectionRef} className="elementor-section py-20 lg:py-32 bg-secondary/30">
      <div className="elementor-container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
