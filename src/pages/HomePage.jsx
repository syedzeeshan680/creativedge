import useSeo from '../seo/useSeo.js'
import { homeSeo } from '../seo/pages.js'
import Hero from '../components/sections/Hero.jsx'
import LogoStrip from '../components/sections/LogoStrip.jsx'
import About from '../components/sections/About.jsx'
import CaseStudies from '../components/sections/CaseStudies.jsx'
import Services from '../components/sections/Services.jsx'
import Studios from '../components/sections/Studios.jsx'
import WhyUs from '../components/sections/WhyUs.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import Technologies from '../components/sections/Technologies.jsx'
import Compliance from '../components/sections/Compliance.jsx'
import Industries from '../components/sections/Industries.jsx'
import Faq from '../components/sections/Faq.jsx'

/** Home page sections, in order (Contact + footer are added by App). */
export default function HomePage() {
  useSeo(homeSeo())

  return (
    <>
      <Hero />
      <LogoStrip />
      <About />
      <CaseStudies />
      <Services />
      <Studios />
      <WhyUs />
      <Testimonials />
      <Technologies />
      <Compliance />
      <Industries />
      <Faq />
    </>
  )
}
