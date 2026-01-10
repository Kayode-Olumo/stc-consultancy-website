"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { siteContent } from "@/content/site-content"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex h-20 items-center justify-between lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div
              className={cn(
                "w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors",
                isScrolled ? "border-charcoal" : "border-white",
              )}
            >
              <span className={cn("text-sm font-bold transition-colors", isScrolled ? "text-charcoal" : "text-white")}>
                STC
              </span>
            </div>
            <span
              className={cn(
                "text-sm font-medium tracking-wide uppercase transition-colors hidden sm:block",
                isScrolled ? "text-charcoal" : "text-white",
              )}
            >
              {siteContent.brand.fullName}
            </span>
          </Link>

          {/* Desktop Navigation - Pill shaped container */}
          <div
            className={cn(
              "hidden lg:flex lg:items-center lg:gap-1 rounded-full px-2 py-2 transition-colors",
              isScrolled ? "bg-muted" : "bg-white/10 backdrop-blur-sm",
            )}
          >
            {siteContent.navigation.links.slice(0, 4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium px-4 py-2 rounded-full transition-colors",
                  isScrolled
                    ? "text-text-medium hover:text-charcoal hover:bg-white"
                    : "text-white/80 hover:text-white hover:bg-white/10",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link
              href={siteContent.navigation.cta.href}
              className={cn(
                "inline-flex items-center gap-2 text-sm font-medium transition-colors",
                isScrolled ? "text-charcoal hover:text-purple" : "text-white hover:text-white/80",
              )}
            >
              <ArrowRight className="w-4 h-4" />
              Get in Touch
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={cn("lg:hidden p-2 transition-colors", isScrolled ? "text-charcoal" : "text-white")}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white pb-6 rounded-b-2xl shadow-lg">
            <div className="flex flex-col gap-2 pt-4 px-4">
              {siteContent.navigation.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-text-medium transition-colors hover:text-charcoal px-4 py-3 rounded-xl hover:bg-muted"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  href={siteContent.navigation.cta.href}
                  className="flex items-center justify-center gap-2 w-full bg-charcoal text-white py-3 px-6 rounded-full font-medium hover:bg-charcoal-light transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <ArrowRight className="w-4 h-4" />
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
