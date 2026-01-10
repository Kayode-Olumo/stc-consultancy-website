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
        {/* Testimonial/Case Study Feature - Like reference image */}
        <div className="grid lg:grid-cols-2 gap-0 items-stretch">
          {/* Left - Large Image */}
          <div className="relative aspect-[4/3] lg:aspect-auto">
            <Image
              src="/professional-business-woman-ceo-portrait.jpg"
              alt="Client testimonial"
              fill
              className="object-cover"
            />
            {/* Red accent corner */}
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-red-500" />
          </div>

          {/* Right - Content Card */}
          <div className="bg-white p-8 lg:p-12 flex flex-col justify-center">
            <div className="mb-8">
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal italic">
                {featuredStudy?.title?.split(" ").slice(0, 2).join(" ")} <span className="not-italic">Says.</span>
              </h3>
            </div>

            <p className="text-text-medium leading-relaxed mb-8">
              {featuredStudy?.challenge} {featuredStudy?.approach}
            </p>

            <Link
              href="#contact"
              className="inline-flex items-center gap-3 text-charcoal font-medium hover:text-purple transition-colors w-fit border border-charcoal rounded-full py-3 px-6"
            >
              <ArrowRight className="w-4 h-4" />
              Read Success Story
            </Link>

            {/* Quote block */}
            <div className="mt-12 pt-8 border-t border-border">
              <blockquote className="text-lg text-charcoal italic leading-relaxed">
                "{featuredStudy?.outcome} - The transformation was much faster than we anticipated and we had no
                interruptions to our business processes."
              </blockquote>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
                    <Image
                      src="/professional-executive-headshot.jpg"
                      alt="Client"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal text-sm">Sarah Mitchell</p>
                    <p className="text-text-light text-xs">Founder & CEO</p>
                  </div>
                </div>
                <div className="text-purple font-semibold text-sm">{featuredStudy?.category}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
