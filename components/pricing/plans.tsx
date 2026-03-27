"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Check, Star, Zap, Building2, Rocket } from "lucide-react"

const plans = [
  {
    name: "Starter",
    icon: Rocket,
    description: "Perfect for small teams just getting started with automation.",
    price: "29",
    period: "per month",
    features: [
      "Up to 5 team members",
      "1,000 automated tasks/month",
      "10 active workflows",
      "Basic integrations (20+)",
      "Email support",
      "7-day task history",
      "Community access",
    ],
    cta: "Start Free Trial",
    href: "/signup?plan=starter",
    popular: false,
  },
  {
    name: "Professional",
    icon: Zap,
    description: "For growing teams that need more power and flexibility.",
    price: "99",
    period: "per month",
    features: [
      "Up to 25 team members",
      "25,000 automated tasks/month",
      "Unlimited workflows",
      "All integrations (150+)",
      "Priority support",
      "90-day task history",
      "Advanced analytics",
      "Custom branding",
      "API access",
      "Webhooks",
    ],
    cta: "Start Free Trial",
    href: "/signup?plan=professional",
    popular: true,
  },
  {
    name: "Enterprise",
    icon: Building2,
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
      "Advanced security (SSO, SAML)",
      "Custom SLA",
      "Dedicated account manager",
      "Onboarding assistance",
      "Custom training",
      "Priority feature requests",
    ],
    cta: "Contact Sales",
    href: "/contact?type=enterprise",
    popular: false,
  },
]

export function PricingPlans() {
  const [isAnnual, setIsAnnual] = useState(true)

  return (
    <section className="elementor-section py-12 lg:py-20">
      <div className="elementor-container">
        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12 animate-fade-in-up">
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
              className="relative animate-fade-in-up"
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
                className={`premium-card h-full bg-card rounded-2xl border p-8 flex flex-col ${
                  plan.popular
                    ? 'border-accent shadow-lg shadow-accent/10'
                    : 'border-border'
                }`}
              >
                {/* Plan Header */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <plan.icon className="w-6 h-6 text-accent" />
                  </div>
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
                      Billed annually (${Math.round(parseInt(plan.price) * 0.8 * 12)}/year)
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
                <div className="flex-1">
                  <p className="text-sm font-medium text-card-foreground mb-4">
                    What&apos;s included:
                  </p>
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
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-12 animate-fade-in-up animation-delay-500">
          <p className="text-muted-foreground">
            All plans include a{" "}
            <span className="text-foreground font-medium">14-day free trial</span>
            {" "}and{" "}
            <span className="text-foreground font-medium">30-day money-back guarantee</span>
          </p>
        </div>
      </div>
    </section>
  )
}
