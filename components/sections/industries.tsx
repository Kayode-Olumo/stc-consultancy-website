import { siteContent } from "@/content/site-content"
import { ArrowRight } from "lucide-react"

export function Industries() {
  const { industries } = siteContent

  return (
    <section id="industries" className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal">
            Industries We Serve
          </h2>
          <p className="mt-4 text-text-medium text-lg max-w-2xl mx-auto">
            Deep expertise across sectors, delivering transformative solutions
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {industries.items.map((industry, index) => (
            <div
              key={index}
              className="group relative p-6 bg-cream rounded-2xl hover:bg-purple transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-lg font-semibold text-charcoal group-hover:text-white transition-colors">
                {industry.title}
              </h3>
              <p className="mt-2 text-sm text-text-medium group-hover:text-white/80 transition-colors">
                {industry.description}
              </p>
              <ArrowRight className="absolute bottom-6 right-6 h-5 w-5 text-purple opacity-0 group-hover:opacity-100 group-hover:text-white transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
