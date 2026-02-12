import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { siteContent } from "@/content/site-content"

export function Hero() {
  const { hero } = siteContent

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <img
          src="/modern-open-plan-office-with-people-working-at-des.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="max-w-3xl">
          {/* Elegant serif headline */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.1]">
            {hero.headline}
          </h1>
          <p className="mt-6 text-lg text-white/90 max-w-xl">{hero.subtext}</p>

          {/* White pill button with arrow */}
          <div className="mt-12">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-3 bg-white text-charcoal py-4 px-8 rounded-full font-medium text-base hover:bg-white/90 transition-colors group"
            >
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              {hero.primaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
