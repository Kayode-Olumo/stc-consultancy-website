import { siteContent } from "@/content/site-content"

export function TrustStrip() {
  const { trustStrip } = siteContent

  return (
    <section className="bg-white py-16 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 lg:gap-24">
          {trustStrip.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-5xl font-serif font-normal text-charcoal">{stat.value}</div>
              <div className="text-sm text-text-medium mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
