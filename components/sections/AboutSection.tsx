import Image from 'next/image'
import { Check } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { GoldButton } from '@/components/ui/GoldButton'
import { Reveal } from '@/components/ui/Reveal'

const points = [
  'Algemene bouw, dakwerken, ruwbouw, gevel, façade\nRamen en deuren, bezettingswerken',
  'Persoonlijke begeleiding van offerte tot oplevering',
  'Strakke afwerking met duurzame, hoogwaardige materialen',
]

export function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border sm:aspect-[4/3] lg:aspect-[4/5]">
          <Image
            src="/images/about-craft.png"
            alt="Vakman van ENSGroup brengt pleisterwerk aan"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal>
          <SectionTitle
            eyebrow="Over ENSGroup"
            title="Vakmanschap dat u voelt in elk detail"
            description="ENSGroup staat voor bouw- en bezettingswerken van de hoogste kwaliteit. Wij combineren jarenlange ervaring met een persoonlijke aanpak, zodat elk project netjes, betrouwbaar en volgens planning wordt afgeleverd."
          />
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <GoldButton href="/over-ons" variant="outline">
              Meer over ons
            </GoldButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
