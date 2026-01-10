import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Industries } from "@/components/sections/industries"
// import { CaseStudies } from "@/components/sections/case-studies"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Industries />
        {/* <CaseStudies /> */}
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
