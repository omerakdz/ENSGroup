import { services } from '@/constants/services'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { Reveal, RevealItem } from '@/components/ui/Reveal'

export function ServicesSection({ limit }: { limit?: number }) {
  const items = limit ? services.slice(0, limit) : services

  return (
    <section className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionTitle
          align="center"
          eyebrow="Onze diensten"
          title="Alles voor uw bouw- en afwerkingsproject"
          description="Van ruwbouw tot de laatste afwerkingslaag. Ontdek waarmee ENSGroup u van dienst kan zijn."
        />
        <Reveal
          stagger
          className="mt-14 flex flex-wrap justify-center gap-6"
        >
          {items.map((service) => (
            <RevealItem
              key={service.slug}
              className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            >
              <ServiceCard service={service} />
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
