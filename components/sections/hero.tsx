"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Sparkles, Zap, Shield, BarChart3 } from "lucide-react"

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "500M+", label: "Tasks Automated" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "150+", label: "Integrations" },
]

const logos = [
  "Acme Corp",
  "TechStart",
  "Innovate Inc",
  "FutureLabs",
  "DataDrive",
  "CloudFirst",
]

export function Hero() {
  return (
    <section className="elementor-section relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="elementor-container relative z-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="elementor-widget-wrap">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6 animate-fade-in-up">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Announcing our Series B Funding</span>
              <ArrowRight className="w-4 h-4 text-accent" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-in-up animation-delay-100 text-balance">
              Automate Your Business with{" "}
              <span className="gradient-text">Intelligent AI</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-xl animate-fade-in-up animation-delay-200 text-pretty">
              PearlTech transforms complex workflows into seamless automated processes. 
              Save hundreds of hours and scale your operations without adding headcount.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up animation-delay-300">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 group">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/features">
                <Button size="lg" variant="outline" className="w-full sm:w-auto group">
                  <Play className="w-4 h-4 mr-2" />
                  Watch Demo
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-in-up animation-delay-400">
              {stats.map((stat, index) => (
                <div key={index} className="elementor-element">
                  <div className="text-2xl lg:text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative animate-fade-in-up animation-delay-300">
            <div className="relative">
              {/* Main Dashboard Card */}
              <div className="bg-card rounded-2xl border border-border shadow-2xl p-6 lg:p-8">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground">Automation Dashboard</h3>
                    <p className="text-sm text-muted-foreground">Real-time workflow analytics</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-sm text-muted-foreground">Live</span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-secondary rounded-xl p-4">
                    <Zap className="w-5 h-5 text-accent mb-2" />
                    <div className="text-2xl font-bold text-card-foreground">2.4K</div>
                    <div className="text-xs text-muted-foreground">Tasks Today</div>
                  </div>
                  <div className="bg-secondary rounded-xl p-4">
                    <Shield className="w-5 h-5 text-accent mb-2" />
                    <div className="text-2xl font-bold text-card-foreground">99.8%</div>
                    <div className="text-xs text-muted-foreground">Success Rate</div>
                  </div>
                  <div className="bg-secondary rounded-xl p-4">
                    <BarChart3 className="w-5 h-5 text-accent mb-2" />
                    <div className="text-2xl font-bold text-card-foreground">47h</div>
                    <div className="text-xs text-muted-foreground">Time Saved</div>
                  </div>
                </div>

                {/* Activity Chart Placeholder */}
                <div className="bg-secondary rounded-xl p-4 mb-4">
                  <div className="flex items-end justify-between h-24 gap-2">
                    {[40, 65, 45, 80, 55, 70, 85, 60, 75, 90, 65, 80].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-accent/30 rounded-t transition-all hover:bg-accent"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-card-foreground">Invoice processed automatically</p>
                      <p className="text-xs text-muted-foreground">2 minutes ago</p>
                    </div>
                    <div className="px-2 py-1 bg-green-500/10 text-green-500 text-xs rounded-full">Success</div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-card rounded-xl border border-border shadow-lg p-4 animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-card-foreground">+23% Efficiency</div>
                    <div className="text-xs text-muted-foreground">This week</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl border border-border shadow-lg p-4 animate-float animation-delay-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-card-foreground">AI Optimizing</div>
                    <div className="text-xs text-muted-foreground">12 workflows</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="mt-20 lg:mt-32 animate-fade-in-up animation-delay-500">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by innovative companies worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
