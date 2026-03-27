"use client"

import { useRef, useEffect, useState } from "react"
import { Star, Quote, Zap } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP of Operations",
    company: "TechScale Inc.",
    image: "SC",
    content: "PearlTech has completely transformed how we handle our daily operations. What used to take our team hours now happens automatically. We've saved over 120 hours per month since implementing it.",
    rating: 5,
  },
  {
    name: "Michael Torres",
    role: "CTO",
    company: "DataFlow Systems",
    image: "MT",
    content: "The AI-powered suggestions are incredible. It's like having an efficiency consultant working 24/7. Our workflow efficiency improved by 340% in just three months.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Head of Marketing",
    company: "GrowthLabs",
    image: "EW",
    content: "Integration was seamless. Within a week, we had automated our entire lead nurturing process. The ROI has been phenomenal - we've seen a 5x return on our investment.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "CEO",
    company: "Innovate Partners",
    image: "DP",
    content: "We evaluated several automation platforms and PearlTech was the clear winner. The combination of power and ease of use is unmatched. Our entire team adopted it within days.",
    rating: 5,
  },
  {
    name: "Lisa Anderson",
    role: "Operations Manager",
    company: "CloudFirst Solutions",
    image: "LA",
    content: "The customer support is exceptional. Any time we've had questions, the team has been incredibly responsive and helpful. They truly care about our success.",
    rating: 5,
  },
  {
    name: "James Miller",
    role: "Director of IT",
    company: "Enterprise Corp",
    image: "JM",
    content: "Security was our top concern, and PearlTech exceeded all our requirements. SOC 2 compliance, encryption, and detailed audit logs give us complete peace of mind.",
    rating: 5,
  },
]

export function Testimonials() {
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Star className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Customer Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Loved by thousands of businesses
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            See what our customers have to say about transforming their operations with PearlTech.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`premium-card bg-card rounded-2xl border border-border p-6 lg:p-8 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-accent/30 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 text-pretty">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-accent">
                    {testimonial.image}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className={`mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 ${isVisible ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`}>
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "10,000+", label: "Happy Customers" },
            { value: "50M+", label: "Hours Saved" },
            { value: "99%", label: "Customer Satisfaction" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
