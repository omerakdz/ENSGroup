import { ClipboardList, HardHat, Phone } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Reveal, RevealItem } from '@/components/ui/Reveal'
import { GoldButton } from '@/components/ui/GoldButton'

const steps = [
  {
    number: '01',
    title: 'Vraag uw offerte aan',
    description:
      'Vul het formulier op onze contactpagina in. Vertel ons welke werken u wilt laten uitvoeren en wat uw plannen zijn.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'We bespreken uw project',
    description:
      'We bekijken uw aanvraag en nemen contact met u op om uw wensen en de details van het project te bespreken.',
    icon: Phone,
  },
  {
    number: '03',
    title: 'Offerte en uitvoering',
    description:
      'U ontvangt een vrijblijvende offerte op maat. Gaat u akkoord, dan spreken we de planning af en starten we de werken.',
    icon: HardHat,
  },
]

export function ProcessSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionTitle
        align="center"
        eyebrow="Zo werkt het"
        title="Van offerteaanvraag tot uitvoering"
        description="In drie heldere stappen van uw aanvraag via de website tot de start van uw project."
      />
      <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-3">
        {steps.map(({ number, title, description, icon: Icon }) => (
          <RevealItem
            key={number}
            className="rounded-lg border border-border bg-card p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.2em] text-gold">
                {number}
              </span>
              <Icon className="h-5 w-5 text-gold" aria-hidden="true" />
            </div>
            <h3 className="mt-6 font-serif text-xl text-foreground">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </RevealItem>
        ))}
      </Reveal>
      <div className="mt-10 flex justify-center">
        <GoldButton href="/contact">Vraag uw vrijblijvende offerte aan</GoldButton>
      </div>
    </section>
  )
}
