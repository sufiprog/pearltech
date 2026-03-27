"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { 
  Brain, 
  Workflow, 
  Globe, 
  BarChart3, 
  Shield, 
  Zap,
  ArrowRight,
  CheckCircle
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Automation",
    description: "Our intelligent AI learns your workflows and suggests optimizations that save hours of manual work every day.",
    benefits: ["Smart task routing", "Predictive scheduling", "Auto-scaling workflows", "Anomaly detection"],
    href: "/features/ai-automation",
  },
  {
    icon: Workflow,
    title: "Visual Workflow Builder",
    description: "Design complex automation flows with our intuitive drag-and-drop interface. No coding required.",
    benefits: ["Drag-and-drop editor", "Pre-built templates", "Custom logic gates", "Version control"],
    href: "/features/workflow-builder",
  },
  {
    icon: Globe,
    title: "150+ Integrations",
    description: "Connect with all your favorite tools and platforms. From CRMs to ERPs, we integrate seamlessly.",
    benefits: ["One-click setup", "Real-time sync", "Custom API access", "Webhooks support"],
    href: "/features/integrations",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Get deep insights into your automation performance with real-time dashboards and custom reports.",
    benefits: ["Real-time metrics", "Custom dashboards", "Export reports", "Trend analysis"],
    href: "/features/analytics",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade security with SOC 2 compliance, encryption at rest, and role-based access controls.",
    benefits: ["SOC 2 certified", "End-to-end encryption", "RBAC", "Audit logs"],
    href: "/features/security",
  },
  {
    icon: Zap,
    title: "Lightning Performance",
    description: "Built on modern infrastructure that scales automatically. Process millions of tasks without breaking a sweat.",
    benefits: ["99.9% uptime SLA", "Global CDN", "Auto-scaling", "Low latency"],
    href: "/features/performance",
  },
]

export function FeaturesGrid() {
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
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link 
              key={index} 
              href={feature.href}
              className={`group block ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="premium-card h-full bg-card rounded-2xl border border-border p-8 hover:border-accent/50">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <feature.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {feature.description}
                </p>

                {/* Benefits */}
                <ul className="space-y-2 mb-6">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <div className="flex items-center text-sm font-medium text-accent group-hover:text-accent/80">
                  Learn more
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
