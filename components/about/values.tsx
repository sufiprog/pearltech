"use client"

import { useRef, useEffect, useState } from "react"
import { Zap, Users, Shield, Sparkles, Globe, Heart } from "lucide-react"

const values = [
  {
    icon: Users,
    title: "Customer First",
    description: "Every decision we make starts with our customers. Their success is our success, and we're committed to exceeding their expectations.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "We push the boundaries of what's possible with AI and automation. We're never satisfied with good enough—we strive for exceptional.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Security isn't an afterthought. We build trust through transparency, robust security practices, and unwavering commitment to data protection.",
  },
  {
    icon: Zap,
    title: "Speed & Excellence",
    description: "We move fast without sacrificing quality. We believe in shipping early, learning quickly, and continuously improving.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "We're building for the world. Our diverse team brings unique perspectives that help us create solutions for businesses everywhere.",
  },
  {
    icon: Heart,
    title: "Empathy",
    description: "We care deeply about our customers, our team, and our community. Empathy guides how we build products and how we treat each other.",
  },
]

export function AboutValues() {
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
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Values
          </h2>
          <p className="text-lg text-muted-foreground">
            These principles guide everything we do, from product development to customer support.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className={`premium-card bg-card rounded-2xl border border-border p-8 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <value.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
