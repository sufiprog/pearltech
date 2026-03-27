"use client"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Check, Zap, Star } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams just getting started with automation.",
    price: "29",
    period: "per month",
    features: [
      "Up to 5 team members",
      "1,000 automated tasks/month",
      "10 active workflows",
      "Basic integrations",
      "Email support",
      "7-day task history",
    ],
    cta: "Start Free Trial",
    href: "/signup?plan=starter",
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing teams that need more power and flexibility.",
    price: "99",
    period: "per month",
    features: [
      "Up to 25 team members",
      "25,000 automated tasks/month",
      "Unlimited workflows",
      "All integrations",
      "Priority support",
      "90-day task history",
      "Advanced analytics",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    href: "/signup?plan=professional",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For organizations that need enterprise-grade features.",
    price: "Custom",
    period: "contact us",
    features: [
      "Unlimited team members",
      "Unlimited automated tasks",
      "Unlimited workflows",
      "All integrations + custom",
      "24/7 dedicated support",
      "Unlimited task history",
      "Advanced security features",
      "SSO & SAML",
      "Custom SLA",
      "Onboarding assistance",
    ],
    cta: "Contact Sales",
    href: "/contact?type=enterprise",
    popular: false,
  },
]

export function Pricing() {
  const [isVisible, setIsVisible] = useState(false)
  const [isAnnual, setIsAnnual] = useState(true)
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
    <section ref={sectionRef} id="pricing" className="elementor-section py-20 lg:py-32 bg-secondary/30">
      <div className="elementor-container">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Plans that scale with your business
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className={`flex items-center justify-center gap-4 mb-12 ${isVisible ? 'animate-fade-in-up animation-delay-100' : 'opacity-0'}`}>
          <span className={`text-sm font-medium ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
            Monthly
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-14 h-7 bg-muted rounded-full transition-colors hover:bg-muted/80"
            aria-label="Toggle billing period"
          >
            <div
              className={`absolute top-1 w-5 h-5 bg-accent rounded-full transition-transform ${
                isAnnual ? 'left-8' : 'left-1'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
            Annual
            <span className="ml-2 text-accent">(Save 20%)</span>
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center gap-1 px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                    <Star className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              <div
                className={`premium-card h-full bg-card rounded-2xl border p-8 ${
                  plan.popular
                    ? 'border-accent shadow-lg shadow-accent/10'
                    : 'border-border'
                }`}
              >
                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    {plan.price !== "Custom" && (
                      <span className="text-muted-foreground">$</span>
                    )}
                    <span className="text-4xl font-bold text-card-foreground">
                      {plan.price === "Custom"
                        ? plan.price
                        : isAnnual
                        ? Math.round(parseInt(plan.price) * 0.8)
                        : plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="text-muted-foreground">/{isAnnual ? 'mo' : 'month'}</span>
                    )}
                  </div>
                  {plan.price !== "Custom" && isAnnual && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Billed annually
                    </p>
                  )}
                </div>

                {/* CTA */}
                <Link href={plan.href} className="block mb-8">
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </Link>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`}>
          <p className="text-muted-foreground">
            Need a custom solution?{" "}
            <Link href="/contact" className="text-accent hover:underline">
              Contact our sales team
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
