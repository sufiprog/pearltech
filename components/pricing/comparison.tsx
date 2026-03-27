"use client"

import { useRef, useEffect, useState } from "react"
import { Check, X, Minus } from "lucide-react"

const features = [
  {
    category: "Core Features",
    items: [
      { name: "Automated tasks per month", starter: "1,000", professional: "25,000", enterprise: "Unlimited" },
      { name: "Active workflows", starter: "10", professional: "Unlimited", enterprise: "Unlimited" },
      { name: "Team members", starter: "5", professional: "25", enterprise: "Unlimited" },
      { name: "Task history", starter: "7 days", professional: "90 days", enterprise: "Unlimited" },
    ],
  },
  {
    category: "Integrations",
    items: [
      { name: "Pre-built integrations", starter: "20+", professional: "150+", enterprise: "150+" },
      { name: "Custom integrations", starter: false, professional: false, enterprise: true },
      { name: "API access", starter: false, professional: true, enterprise: true },
      { name: "Webhooks", starter: false, professional: true, enterprise: true },
    ],
  },
  {
    category: "Automation",
    items: [
      { name: "Visual workflow builder", starter: true, professional: true, enterprise: true },
      { name: "Workflow templates", starter: "Basic", professional: "All", enterprise: "All + Custom" },
      { name: "Conditional logic", starter: "Basic", professional: "Advanced", enterprise: "Advanced" },
      { name: "AI suggestions", starter: false, professional: true, enterprise: true },
      { name: "Scheduled automations", starter: true, professional: true, enterprise: true },
    ],
  },
  {
    category: "Analytics & Reporting",
    items: [
      { name: "Basic analytics", starter: true, professional: true, enterprise: true },
      { name: "Advanced analytics", starter: false, professional: true, enterprise: true },
      { name: "Custom dashboards", starter: false, professional: true, enterprise: true },
      { name: "Export reports", starter: false, professional: true, enterprise: true },
    ],
  },
  {
    category: "Security & Compliance",
    items: [
      { name: "SSL encryption", starter: true, professional: true, enterprise: true },
      { name: "SOC 2 compliance", starter: true, professional: true, enterprise: true },
      { name: "Role-based access", starter: "Basic", professional: "Advanced", enterprise: "Advanced" },
      { name: "SSO/SAML", starter: false, professional: false, enterprise: true },
      { name: "Audit logs", starter: false, professional: true, enterprise: true },
      { name: "Custom security policies", starter: false, professional: false, enterprise: true },
    ],
  },
  {
    category: "Support",
    items: [
      { name: "Email support", starter: true, professional: true, enterprise: true },
      { name: "Priority support", starter: false, professional: true, enterprise: true },
      { name: "Live chat", starter: false, professional: true, enterprise: true },
      { name: "Phone support", starter: false, professional: false, enterprise: true },
      { name: "Dedicated account manager", starter: false, professional: false, enterprise: true },
      { name: "Custom training", starter: false, professional: false, enterprise: true },
    ],
  },
]

function FeatureValue({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="w-5 h-5 text-accent mx-auto" />
    ) : (
      <X className="w-5 h-5 text-muted-foreground/50 mx-auto" />
    )
  }
  return <span className="text-sm text-muted-foreground">{value}</span>
}

export function PricingComparison() {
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
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Compare Plans
          </h2>
          <p className="text-lg text-muted-foreground">
            See all features side by side to find the perfect plan for your needs.
          </p>
        </div>

        {/* Comparison Table */}
        <div className={`overflow-x-auto ${isVisible ? 'animate-fade-in-up animation-delay-200' : 'opacity-0'}`}>
          <table className="w-full min-w-[800px]">
            {/* Header */}
            <thead>
              <tr>
                <th className="text-left p-4 w-1/4"></th>
                <th className="p-4 text-center">
                  <div className="text-lg font-semibold text-foreground">Starter</div>
                  <div className="text-sm text-muted-foreground">$29/mo</div>
                </th>
                <th className="p-4 text-center bg-accent/5 rounded-t-lg">
                  <div className="text-lg font-semibold text-accent">Professional</div>
                  <div className="text-sm text-muted-foreground">$99/mo</div>
                </th>
                <th className="p-4 text-center">
                  <div className="text-lg font-semibold text-foreground">Enterprise</div>
                  <div className="text-sm text-muted-foreground">Custom</div>
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {features.map((category, categoryIndex) => (
                <>
                  {/* Category Header */}
                  <tr key={`category-${categoryIndex}`}>
                    <td colSpan={4} className="pt-8 pb-4">
                      <h3 className="text-lg font-semibold text-foreground">
                        {category.category}
                      </h3>
                    </td>
                  </tr>

                  {/* Category Items */}
                  {category.items.map((item, itemIndex) => (
                    <tr
                      key={`item-${categoryIndex}-${itemIndex}`}
                      className="border-t border-border"
                    >
                      <td className="p-4 text-sm text-muted-foreground">
                        {item.name}
                      </td>
                      <td className="p-4 text-center">
                        <FeatureValue value={item.starter} />
                      </td>
                      <td className="p-4 text-center bg-accent/5">
                        <FeatureValue value={item.professional} />
                      </td>
                      <td className="p-4 text-center">
                        <FeatureValue value={item.enterprise} />
                      </td>
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
