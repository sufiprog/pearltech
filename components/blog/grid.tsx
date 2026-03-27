"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, Calendar, Clock, User } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = ["All", "Automation", "AI & ML", "Productivity", "Case Studies", "Product Updates"]

const posts = [
  {
    slug: "future-of-business-automation-2024",
    title: "The Future of Business Automation in 2024: Trends and Predictions",
    excerpt: "Explore the emerging trends shaping business automation, from AI-powered workflows to predictive analytics that are transforming how companies operate.",
    category: "Automation",
    author: "Alexandra Chen",
    authorInitials: "AC",
    date: "Mar 15, 2024",
    readTime: "8 min read",
    featured: true,
  },
  {
    slug: "how-ai-is-transforming-workflow",
    title: "How AI is Transforming Workflow Optimization",
    excerpt: "Discover how machine learning algorithms are revolutionizing the way businesses identify inefficiencies and optimize their operations.",
    category: "AI & ML",
    author: "Marcus Johnson",
    authorInitials: "MJ",
    date: "Mar 12, 2024",
    readTime: "6 min read",
    featured: true,
  },
  {
    slug: "5-automation-mistakes-to-avoid",
    title: "5 Common Automation Mistakes and How to Avoid Them",
    excerpt: "Learn from the pitfalls that trip up most companies when implementing automation, and discover best practices for success.",
    category: "Automation",
    author: "Sarah Williams",
    authorInitials: "SW",
    date: "Mar 10, 2024",
    readTime: "5 min read",
    featured: false,
  },
  {
    slug: "case-study-techscale-automation",
    title: "Case Study: How TechScale Saved 500 Hours Monthly with PearlTech",
    excerpt: "An in-depth look at how a growing SaaS company transformed their operations and achieved 340% efficiency improvement.",
    category: "Case Studies",
    author: "Emily Rodriguez",
    authorInitials: "ER",
    date: "Mar 8, 2024",
    readTime: "10 min read",
    featured: false,
  },
  {
    slug: "introduction-to-workflow-builder",
    title: "Getting Started with Visual Workflow Builder: A Complete Guide",
    excerpt: "Step-by-step tutorial on creating your first automated workflow using PearlTech's drag-and-drop interface.",
    category: "Product Updates",
    author: "David Park",
    authorInitials: "DP",
    date: "Mar 5, 2024",
    readTime: "7 min read",
    featured: false,
  },
  {
    slug: "productivity-tips-remote-teams",
    title: "10 Productivity Tips for Remote Teams Using Automation",
    excerpt: "Practical strategies for distributed teams to leverage automation tools and maintain high productivity.",
    category: "Productivity",
    author: "Lisa Anderson",
    authorInitials: "LA",
    date: "Mar 3, 2024",
    readTime: "6 min read",
    featured: false,
  },
  {
    slug: "integrating-crm-with-automation",
    title: "The Ultimate Guide to CRM Integration with Automation Tools",
    excerpt: "Learn how to seamlessly connect your CRM with automation platforms for better lead management and customer engagement.",
    category: "Automation",
    author: "James Kim",
    authorInitials: "JK",
    date: "Mar 1, 2024",
    readTime: "9 min read",
    featured: false,
  },
  {
    slug: "ai-powered-analytics-guide",
    title: "Understanding AI-Powered Analytics: A Beginner's Guide",
    excerpt: "Demystifying artificial intelligence in business analytics and how it can provide actionable insights for your organization.",
    category: "AI & ML",
    author: "Marcus Johnson",
    authorInitials: "MJ",
    date: "Feb 28, 2024",
    readTime: "8 min read",
    featured: false,
  },
]

export function BlogGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All")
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

  const filteredPosts = selectedCategory === "All" 
    ? posts 
    : posts.filter(post => post.category === selectedCategory)

  const featuredPosts = filteredPosts.filter(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

  return (
    <section ref={sectionRef} className="elementor-section py-12 lg:py-20">
      <div className="elementor-container">
        {/* Categories */}
        <div className={`flex flex-wrap justify-center gap-2 mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className={`grid md:grid-cols-2 gap-8 mb-12 ${isVisible ? 'animate-fade-in-up animation-delay-100' : 'opacity-0'}`}>
            {featuredPosts.map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group"
              >
                <article className="premium-card bg-card rounded-2xl border border-border overflow-hidden h-full">
                  {/* Image Placeholder */}
                  <div className="aspect-video bg-secondary relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-xl bg-accent/20 flex items-center justify-center">
                        <span className="text-2xl font-bold text-accent">{post.authorInitials}</span>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                        Featured
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-medium text-accent">{post.category}</span>
                    <h2 className="text-xl font-semibold text-card-foreground mt-2 mb-3 group-hover:text-accent transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}

        {/* Regular Posts Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 ${isVisible ? 'animate-fade-in-up animation-delay-200' : 'opacity-0'}`}>
          {regularPosts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group"
            >
              <article className="premium-card bg-card rounded-2xl border border-border overflow-hidden h-full">
                {/* Image Placeholder */}
                <div className="aspect-video bg-secondary relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                      <span className="text-lg font-bold text-accent">{post.authorInitials}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-xs font-medium text-accent">{post.category}</span>
                  <h2 className="text-lg font-semibold text-card-foreground mt-2 mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in-up animation-delay-300' : 'opacity-0'}`}>
          <Button variant="outline" size="lg" className="group">
            Load More Articles
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  )
}
