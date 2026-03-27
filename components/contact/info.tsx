"use client"

import { MapPin, Mail, Phone, Clock, MessageCircle, Headphones } from "lucide-react"
import Link from "next/link"

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Our team will respond within 24 hours",
    value: "hello@pearltech.com",
    href: "mailto:hello@pearltech.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Mon-Fri from 8am to 6pm EST",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Available during business hours",
    value: "Start a conversation",
    href: "#",
  },
]

const offices = [
  {
    city: "San Francisco",
    address: "123 Market Street, Suite 500",
    zip: "San Francisco, CA 94105",
  },
  {
    city: "New York",
    address: "456 Madison Avenue, 15th Floor",
    zip: "New York, NY 10022",
  },
  {
    city: "London",
    address: "78 Cannon Street",
    zip: "London EC4N 6HH, UK",
  },
]

export function ContactInfo() {
  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">
          Get in touch
        </h2>
        <p className="text-muted-foreground">
          Choose the way that works best for you. We&apos;re here to help with any 
          questions about our platform.
        </p>

        <div className="space-y-4">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.href}
              className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border hover:border-accent/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <method.icon className="w-5 h-5 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground group-hover:text-accent transition-colors">
                  {method.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-1">
                  {method.description}
                </p>
                <p className="text-sm text-accent">{method.value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Office Locations */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">
          Our Offices
        </h2>
        <div className="space-y-4">
          {offices.map((office, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground">
                  {office.city}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {office.address}
                </p>
                <p className="text-sm text-muted-foreground">
                  {office.zip}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support Hours */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground mb-2">
              Support Hours
            </h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>Monday - Friday: 8:00 AM - 8:00 PM EST</p>
              <p>Saturday: 9:00 AM - 5:00 PM EST</p>
              <p>Sunday: Closed</p>
            </div>
            <p className="text-sm text-accent mt-2">
              Enterprise customers have 24/7 support
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
