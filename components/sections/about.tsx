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
                {about.headline}
              </h2>

              <p className="mt-8 text-text-medium text-lg leading-relaxed">{about.mission}</p>
              <p className="mt-4 text-text-medium text-lg leading-relaxed">{about.description}</p>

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
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-purple/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* What We Do & How We Work */}
      <div className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* What We Do */}
            <div>
              <h3 className="font-serif text-3xl font-normal text-charcoal mb-8">
                {about.whatWeDo.title}
              </h3>
              <div className="space-y-8">
                <div>
                  <h4 className="text-lg font-semibold text-charcoal mb-3">
                    {about.whatWeDo.enterprise.title}
                  </h4>
                  <ul className="space-y-2 text-text-medium">
                    {about.whatWeDo.enterprise.items.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-purple">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-charcoal mb-3">
                    {about.whatWeDo.communication.title}
                  </h4>
                  <ul className="space-y-2 text-text-medium">
                    {about.whatWeDo.communication.items.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-purple">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Work & Values */}
            <div>
              <h3 className="font-serif text-3xl font-normal text-charcoal mb-8">
                {about.howWeWork.title}
              </h3>
              <ul className="space-y-4 mb-16">
                {about.howWeWork.items.map((item, i) => (
                  <li key={i} className="flex gap-2 text-text-medium">
                    <span className="text-purple">•</span>
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="font-serif text-2xl font-normal text-charcoal mb-6">Our Values</h3>
              <div className="grid gap-6 sm:grid-cols-1">
                {about.values.map((value, index) => (
                  <div key={index}>
                    <h4 className="text-lg font-semibold text-charcoal mb-2">{value.title}</h4>
                    <p className="text-text-medium text-sm">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
