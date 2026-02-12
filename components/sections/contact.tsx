"use client"

import type React from "react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, ArrowDown } from "lucide-react"
import Link from "next/link"
import { siteContent } from "@/content/site-content"

export function Contact() {
  const { contact } = siteContent
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    e.currentTarget.reset()
  }

  return (
    <section id="contact">
      {/* Purple CTA Banner - Like reference image with globe */}
      <div className="relative bg-purple py-24 lg:py-32 overflow-hidden">
        {/* Globe/Grid decoration */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-20">
          <svg viewBox="0 0 400 400" className="w-full h-full text-white">
            <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <ellipse cx="200" cy="200" rx="150" ry="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <ellipse cx="200" cy="200" rx="150" ry="100" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="200" x2="350" y2="200" stroke="currentColor" strokeWidth="0.5" />
            <line x1="200" y1="50" x2="200" y2="350" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
            If your business has a challenge
            <br />
            to solve, Contact us.
          </h2>

          <div className="mt-10">
            <Link
              href="#contact-form"
              className="inline-flex items-center gap-3 bg-white text-charcoal py-4 px-8 rounded-full font-medium text-base hover:bg-white/90 transition-colors group"
            >
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              Book an Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* Dark Contact Form Section */}
      <div id="contact-form" className="bg-charcoal py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left - Heading & Contact Info */}
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-4xl sm:text-5xl font-normal text-white">
                  {contact.headline}
                </h3>
                <ArrowDown className="w-6 h-6 text-white/60 hidden lg:block" />
              </div>
              {contact.emails?.length > 0 && (
                <div className="space-y-4">
                  {contact.emails.map((item) => (
                    <div key={item.email}>
                      <p className="text-sm text-white/60">{item.label}</p>
                      <a
                        href={`mailto:${item.email}`}
                        className="text-white hover:text-purple transition-colors font-medium"
                      >
                        {item.email}
                      </a>
                    </div>
                  ))}
                  {contact.alternativeContact?.address && (
                    <p className="text-sm text-white/60 mt-4">{contact.alternativeContact.address}</p>
                  )}
                </div>
              )}
            </div>

            {/* Right - Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="bg-transparent border-white/20 text-white placeholder:text-white/40 focus:border-purple focus:ring-purple h-12 rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="bg-transparent border-white/20 text-white placeholder:text-white/40 focus:border-purple focus:ring-purple h-12 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-white/70 mb-2">
                  Company
                </label>
                <Input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Your company name"
                  className="bg-transparent border-white/20 text-white placeholder:text-white/40 focus:border-purple focus:ring-purple h-12 rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us about your project or challenge..."
                  className="bg-transparent border-white/20 text-white placeholder:text-white/40 focus:border-purple focus:ring-purple resize-none rounded-lg"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-3 bg-white text-charcoal py-4 px-8 rounded-full font-medium text-base hover:bg-white/90 transition-colors group disabled:opacity-50"
              >
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
