"use client"

import { useRef, useEffect, useState } from "react"
import { Target, Lightbulb, Heart } from "lucide-react"

export function AboutMission() {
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
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className={isVisible ? 'animate-slide-in-left' : 'opacity-0'}>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                PearlTech was founded in 2020 by a team of engineers and entrepreneurs who 
                saw firsthand how much time businesses waste on repetitive tasks. We believed 
                there had to be a better way.
              </p>
              <p>
                Our founders came from backgrounds in AI research, enterprise software, and 
                operations management. They combined their expertise to create a platform that 
                makes powerful automation accessible to everyone, not just large enterprises 
                with dedicated engineering teams.
              </p>
              <p>
                Today, PearlTech serves over 10,000 businesses worldwide, from fast-growing 
                startups to Fortune 500 companies. We&apos;ve helped our customers automate 
                millions of tasks and save countless hours of manual work.
              </p>
            </div>
          </div>

          {/* Cards */}
          <div className={`space-y-6 ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="bg-card rounded-2xl border border-border p-6 premium-card">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Our Mission</h3>
              <p className="text-muted-foreground">
                To democratize business automation and help every organization unlock their 
                full potential through intelligent technology.
              </p>
            </div>

            <div className="bg-card rounded-2xl border border-border p-6 premium-card">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Our Vision</h3>
              <p className="text-muted-foreground">
                A world where businesses can focus on innovation and growth while AI handles 
                the routine, enabling human creativity to flourish.
              </p>
            </div>

            <div className="bg-card rounded-2xl border border-border p-6 premium-card">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Our Promise</h3>
              <p className="text-muted-foreground">
                We&apos;re committed to building technology that&apos;s powerful yet accessible, 
                secure yet simple, always putting our customers&apos; success first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
