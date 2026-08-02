import { Hero } from '@/components/sections/Hero'
import { AboutSection } from '@/components/sections/AboutSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { WhySection } from '@/components/sections/WhySection'
import { Testimonials } from '@/components/sections/Testimonials'
import { CTASection } from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection limit={6} />
      <ProjectsSection limit={6} />
      <WhySection />
      <Testimonials />
      <CTASection />
    </>
  )
}
