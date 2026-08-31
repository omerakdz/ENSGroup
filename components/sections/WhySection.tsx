import { features } from '@/constants/services'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { FeatureCard } from '@/components/ui/FeatureCard'
import { Reveal, RevealItem } from '@/components/ui/Reveal'

export function WhySection() {
  return (
    <section className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionTitle
          eyebrow="Waarom kiezen voor ENS Groep"
          title="Bouwen op vertrouwen"
          description="Bij ENS Groep staan vakmanschap, betrouwbaarheid en kwaliteit centraal. Van de eerste afspraak tot de perfecte afwerking: duidelijke communicatie, professionele uitvoering en één aanspreekpunt voor uw project."
        />
        <Reveal stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <RevealItem key={feature.title}>
              <FeatureCard feature={feature} />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
