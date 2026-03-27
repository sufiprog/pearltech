"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown, HelpCircle, Zap } from "lucide-react"
import Link from "next/link"

const faqs = [
  {
    question: "How does PearlTech's AI automation work?",
    answer: "PearlTech uses advanced machine learning algorithms to analyze your workflows and identify patterns. It then suggests optimizations and can automatically execute routine tasks based on triggers you define. The AI continuously learns from your operations to improve efficiency over time.",
  },
  {
    question: "What integrations do you support?",
    answer: "We support over 150 integrations including popular tools like Salesforce, HubSpot, Slack, Microsoft 365, Google Workspace, Zapier, and many more. We also offer a robust API for custom integrations. New integrations are added regularly based on customer feedback.",
  },
  {
    question: "Is my data secure with PearlTech?",
    answer: "Absolutely. Security is our top priority. We're SOC 2 Type II certified, use end-to-end encryption for all data, and offer role-based access controls. We also provide detailed audit logs and comply with GDPR, CCPA, and other privacy regulations.",
  },
  {
    question: "Can I try PearlTech before committing?",
    answer: "Yes! We offer a 14-day free trial with full access to all features. No credit card required. This gives you plenty of time to set up automations, test integrations, and see the value PearlTech can bring to your organization.",
  },
  {
    question: "What kind of support do you offer?",
    answer: "All plans include email support with fast response times. Professional plans get priority support with live chat. Enterprise customers receive dedicated account managers, 24/7 phone support, and custom onboarding assistance to ensure success.",
  },
  {
    question: "How long does it take to set up?",
    answer: "Most customers are up and running within 15 minutes. Our one-click integrations and pre-built workflow templates make it easy to get started immediately. For complex enterprise deployments, our team provides hands-on assistance to ensure a smooth implementation.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel your subscription at any time with no cancellation fees. If you're on an annual plan, you'll continue to have access until the end of your billing period. We also offer a 30-day money-back guarantee for new customers.",
  },
  {
    question: "Do you offer custom enterprise solutions?",
    answer: "Yes! Our Enterprise plan is fully customizable to meet your organization's specific needs. This includes custom integrations, dedicated infrastructure, advanced security features, custom SLAs, and white-label options. Contact our sales team to discuss your requirements.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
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
            <HelpCircle className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Frequently asked questions
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Everything you need to know about PearlTech. Can&apos;t find what you&apos;re looking for?{" "}
            <Link href="/contact" className="text-accent hover:underline">
              Contact our team
            </Link>
          </p>
        </div>

        {/* FAQ Items */}
        <div className={`max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up animation-delay-200' : 'opacity-0'}`}>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-card rounded-xl border border-border overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary/50 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-card-foreground pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="p-6 pt-0 text-muted-foreground">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in-up animation-delay-400' : 'opacity-0'}`}>
          <p className="text-muted-foreground mb-4">
            Still have questions?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center text-accent hover:underline font-medium"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            Get in touch with our team
          </Link>
        </div>
      </div>
    </section>
  )
}
