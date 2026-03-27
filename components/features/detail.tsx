"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, CheckCircle, Brain, Zap, Shield, BarChart3 } from "lucide-react"

const featureDetails = {
  title: "AI-Powered Automation",
  description: "Our intelligent AI learns your workflows and suggests optimizations that save hours of manual work every day. Built with cutting-edge machine learning technology.",
  icon: Brain,
  benefits: [
    {
      title: "Smart Task Routing",
      description: "Automatically assign tasks to the right team members based on skills, availability, and workload.",
    },
    {
      title: "Predictive Scheduling",
      description: "AI predicts optimal timing for tasks and automatically schedules them for maximum efficiency.",
    },
    {
      title: "Auto-Scaling Workflows",
      description: "Workflows automatically scale up or down based on demand, ensuring consistent performance.",
    },
    {
      title: "Anomaly Detection",
      description: "AI monitors your workflows and alerts you to unusual patterns or potential issues before they become problems.",
    },
  ],
  stats: [
    { value: "340%", label: "Average Efficiency Improvement" },
    { value: "120h", label: "Monthly Hours Saved" },
    { value: "99.8%", label: "Accuracy Rate" },
    { value: "24/7", label: "Continuous Learning" },
  ],
}

export function FeatureDetail() {
  return (
    <section className="elementor-section pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="elementor-container">
        {/* Back Link */}
        <Link
          href="/features"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Features
        </Link>

        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 lg:mb-32">
          <div className="animate-fade-in-up">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
              <featureDetails.icon className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              {featureDetails.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              {featureDetails.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 group">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Talk to Sales
                </Button>
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="animate-fade-in-up animation-delay-200">
            <div className="bg-card rounded-2xl border border-border p-8 lg:p-10">
              <div className="bg-secondary rounded-xl p-6">
                {/* AI Dashboard Preview */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                      <Brain className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-card-foreground">AI Engine</div>
                      <div className="text-xs text-muted-foreground">Processing</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Active</span>
                  </div>
                </div>

                {/* AI Suggestions */}
                <div className="space-y-3 mb-6">
                  {["Optimize invoice workflow", "Consolidate duplicate tasks", "Schedule batch processing"].map((suggestion, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-background rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                        <Zap className="w-4 h-4 text-accent" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-card-foreground">{suggestion}</p>
                        <p className="text-xs text-muted-foreground">Save ~{(i + 1) * 12} min/day</p>
                      </div>
                      <div className="px-2 py-1 bg-accent/10 text-accent text-xs rounded">Apply</div>
                    </div>
                  ))}
                </div>

                {/* Progress */}
                <div className="bg-background rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-card-foreground">Learning Progress</span>
                    <span className="text-sm font-medium text-accent">87%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-[87%] bg-accent rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 lg:mb-32">
          {featureDetails.stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-card rounded-2xl border border-border animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="mb-20 lg:mb-32">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-12">
            Key Benefits
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featureDetails.benefits.map((benefit, index) => (
              <div
                key={index}
                className="premium-card bg-card rounded-2xl border border-border p-8 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Features */}
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-12">
            Related Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BarChart3, title: "Advanced Analytics", href: "/features/analytics" },
              { icon: Shield, title: "Enterprise Security", href: "/features/security" },
              { icon: Zap, title: "Lightning Performance", href: "/features/performance" },
            ].map((feature, index) => (
              <Link
                key={index}
                href={feature.href}
                className="group premium-card bg-card rounded-2xl border border-border p-6 text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                  <feature.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-semibold text-card-foreground group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
