import Image from "next/image"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { siteContent } from "@/content/site-content"

export function About() {
  const { about } = siteContent

  return (
    <section id="about" className="overflow-hidden">
      {/* Two-column about section - white background */}
      <div className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Content */}
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-tight">
                We are The Leading
                <br />
                Technology Consulting
                <br />
                Partner in the UK
              </h2>

              <p className="mt-8 text-text-medium text-lg leading-relaxed">
                Whether you are a small, medium, or large enterprise, or a public sector organisation, we are the right
                IT Consulting partner with the right skills and experience to help you move your business forward.
              </p>

              <div className="mt-10">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-3 bg-charcoal text-white py-4 px-8 rounded-full font-medium text-base hover:bg-charcoal-light transition-colors group"
                >
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/professional-business-meeting-discussion.jpg"
                  alt="Business consultation meeting"
                  width={600}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-purple/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">Our Values</h3>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {about.values.map((value, index) => (
              <div key={index} className="text-center p-8">
                <h4 className="text-xl font-semibold text-charcoal mb-4">{value.title}</h4>
                <p className="text-text-medium leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
