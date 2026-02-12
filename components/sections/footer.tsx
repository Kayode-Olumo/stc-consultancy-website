import Link from "next/link"
import { siteContent } from "@/content/site-content"

export function Footer() {
  const { footer, brand, contact } = siteContent

  return (
    <footer className="bg-charcoal py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-sm font-bold text-white">{brand.name}</span>
              </div>
              <span className="text-sm font-medium tracking-wide uppercase text-white">{brand.fullName}</span>
            </Link>
            <p className="mt-6 text-white/60 max-w-md leading-relaxed">
              Enabling secure, reliable technology and communication services that empower businesses to scale and
              individuals to stay connected — across the UK and Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {footer.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-purple transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              {contact.emails?.map((item) => (
                <div key={item.email}>
                  <span className="block text-white/80 text-xs mb-0.5">{item.label}</span>
                  <a href={`mailto:${item.email}`} className="hover:text-purple transition-colors">
                    {item.email}
                  </a>
                </div>
              ))}
              {contact.alternativeContact?.address && (
                <p className="mt-2">{contact.alternativeContact.address}</p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-white/40">{footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-white/40 hover:text-purple transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-white/40 hover:text-purple transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
