"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"

const team = [
  {
    name: "Alexandra Chen",
    role: "CEO & Co-Founder",
    initials: "AC",
    bio: "Former VP of Engineering at Stripe. Stanford CS graduate with 15+ years in enterprise software.",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  {
    name: "Marcus Johnson",
    role: "CTO & Co-Founder",
    initials: "MJ",
    bio: "Previously led AI research at Google. PhD in Machine Learning from MIT.",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  {
    name: "Sarah Williams",
    role: "COO",
    initials: "SW",
    bio: "10+ years in operations at scale. Former Director of Operations at Uber.",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  {
    name: "David Park",
    role: "VP of Engineering",
    initials: "DP",
    bio: "Built engineering teams at three successful startups. Full-stack expert.",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  {
    name: "Emily Rodriguez",
    role: "VP of Product",
    initials: "ER",
    bio: "Product leader with experience at Notion and Figma. Passionate about user experience.",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  {
    name: "James Kim",
    role: "VP of Sales",
    initials: "JK",
    bio: "Enterprise sales veteran. Previously led sales at Salesforce and HubSpot.",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
]

export function AboutTeam() {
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
    <section ref={sectionRef} id="team" className="elementor-section py-20 lg:py-32 bg-secondary/30">
      <div className="elementor-container">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Leadership Team
          </h2>
          <p className="text-lg text-muted-foreground">
            Meet the people building the future of business automation.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className={`premium-card bg-card rounded-2xl border border-border p-8 text-center ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Avatar */}
              <div className="w-24 h-24 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-accent">{member.initials}</span>
              </div>

              {/* Info */}
              <h3 className="text-xl font-semibold text-card-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-sm text-accent mb-4">{member.role}</p>
              <p className="text-sm text-muted-foreground mb-6">{member.bio}</p>

              {/* Social Links */}
              <div className="flex justify-center gap-4">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href={member.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label={`${member.name} Twitter`}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Careers CTA */}
        <div className={`text-center mt-16 ${isVisible ? 'animate-fade-in-up animation-delay-500' : 'opacity-0'}`} id="careers">
          <div className="bg-card rounded-2xl border border-border p-8 lg:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-card-foreground mb-4">
              Join Our Team
            </h3>
            <p className="text-muted-foreground mb-6">
              We&apos;re always looking for talented people to join our mission. Check out our 
              open positions and help us build the future of automation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors"
            >
              View Open Positions
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
