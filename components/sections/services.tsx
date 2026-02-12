import Link from "next/link"
import { ArrowRight, Cloud, Database, Shield, Cpu, Layers } from "lucide-react"
import { siteContent } from "@/content/site-content"

const serviceIcons = [
  { icon: Layers, color: "text-purple" },
  { icon: Cloud, color: "text-purple" },
  { icon: Database, color: "text-purple" },
  { icon: Cpu, color: "text-purple" },
  { icon: Layers, color: "text-purple" },
]

export function Services() {
  const { services } = siteContent

  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Serif style */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal">
            {services.headline}
          </h2>
          {services.intro && (
            <p className="mt-4 text-text-medium text-lg max-w-2xl mx-auto">{services.intro}</p>
          )}
        </div>

        {/* Services Grid - Clean card style */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-white border border-border hover:shadow-lg transition-all duration-300 hover:border-purple/20"
            >
              {/* Icon */}
              <div className="mb-6">
                {(() => {
                  const IconComponent = serviceIcons[index]?.icon || Layers
                  return <IconComponent className={`w-10 h-10 ${serviceIcons[index]?.color || "text-purple"}`} />
                })()}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-charcoal mb-3">{service.title}</h3>

              {/* Description */}
              <p className="text-text-medium text-sm leading-relaxed mb-6">{service.description}</p>

              {/* Link */}
              <Link
                href={service.href}
                className="inline-flex items-center gap-2 text-purple font-medium text-sm hover:gap-3 transition-all"
              >
                <ArrowRight className="w-4 h-4" />
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
