import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: "STC | Specialised Technology Consulting",
  description:
    "Leading technology consulting partner delivering strategy, innovation, and measurable outcomes for enterprise transformation.",
  keywords: ["technology consulting", "digital transformation", "cloud engineering", "data and AI", "cybersecurity"],
  authors: [{ name: "Specialised Technology Consulting" }],
  openGraph: {
    title: "STC | Specialised Technology Consulting",
    description: "Leading technology consulting partner delivering strategy, innovation, and measurable outcomes.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "STC | Specialised Technology Consulting",
    description: "Leading technology consulting partner delivering strategy, innovation, and measurable outcomes.",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
