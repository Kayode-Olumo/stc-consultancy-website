import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { siteContent } from "@/content/site-content"

export function Insights() {
  const { insights } = siteContent

  return (
    <section id="insights" className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal">Latest Insights</h2>
          <p className="mt-4 text-text-medium text-lg">Perspectives on technology and transformation</p>
        </div>

        {/* Articles Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {insights.items.map((article, index) => (
            <Link
              key={index}
              href={article.href}
              className="group flex flex-col bg-cream rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-purple uppercase tracking-wider">{article.category}</span>
                <span className="text-xs text-text-light">{article.date}</span>
              </div>
              <h3 className="text-lg font-semibold text-charcoal group-hover:text-purple transition-colors leading-snug flex-grow">
                {article.title}
              </h3>
              <p className="mt-3 text-sm text-text-medium line-clamp-2">{article.excerpt}</p>
              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-purple">
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                Read more
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
