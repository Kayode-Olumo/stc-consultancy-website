import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { siteContent } from "@/content/site-content"

export function CaseStudies() {
  const { caseStudies } = siteContent
  const featuredStudy = caseStudies.items[0]

  return (
    <section id="case-studies" className="py-24 lg:py-32 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal">
            {caseStudies.headline}
          </h2>
          {caseStudies.intro && (
            <p className="mt-4 text-text-medium text-lg max-w-2xl mx-auto">{caseStudies.intro}</p>
          )}
        </div>

        {/* Featured Case Study */}
        {featuredStudy && (
          <div className="grid lg:grid-cols-2 gap-0 items-stretch">
            {/* Left - Large Image */}
            <div className="relative aspect-[4/3] lg:aspect-auto">
              <Image
                src={featuredStudy.image}
                alt={featuredStudy.title}
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-red-500" />
            </div>

            {/* Right - Content Card */}
            <div className="bg-white p-8 lg:p-12 flex flex-col justify-center">
              <div className="mb-4">
                <span className="text-sm font-medium text-purple">{featuredStudy.category}</span>
                {featuredStudy.status && (
                  <span className="ml-2 text-sm text-text-medium">({featuredStudy.status})</span>
                )}
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal mb-4">
                {featuredStudy.title}
              </h3>
              <p className="text-sm font-medium text-charcoal mb-2">{featuredStudy.client}</p>
              <p className="text-text-medium leading-relaxed mb-6">{featuredStudy.overview}</p>
              <div className="space-y-4 mb-8">
                <div>
                  <p className="text-sm font-semibold text-charcoal mb-1">Challenge</p>
                  <p className="text-sm text-text-medium">{featuredStudy.challenge}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-charcoal mb-1">Outcome</p>
                  <p className="text-sm text-text-medium">{featuredStudy.outcome}</p>
                </div>
              </div>

              <Link
                href="#contact"
                className="inline-flex items-center gap-3 text-charcoal font-medium hover:text-purple transition-colors w-fit border border-charcoal rounded-full py-3 px-6"
              >
                <ArrowRight className="w-4 h-4" />
                Get in touch
              </Link>
            </div>
          </div>
        )}

        {/* Secondary Case Study - Compact */}
        {caseStudies.items[1] && (
          <div className="mt-16 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-sm font-medium text-purple">{caseStudies.items[1].category}</span>
              <h3 className="font-serif text-2xl font-normal text-charcoal mt-2">
                {caseStudies.items[1].title}
              </h3>
              <p className="text-sm font-medium text-charcoal mt-1">{caseStudies.items[1].client}</p>
              <p className="text-text-medium text-sm mt-4">{caseStudies.items[1].overview}</p>
              <p className="text-text-medium text-sm mt-2 font-medium">{caseStudies.items[1].outcome}</p>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={caseStudies.items[1].image}
                alt={caseStudies.items[1].title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
