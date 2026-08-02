import { testimonials } from '@/constants/testimonials'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Reveal, RevealItem } from '@/components/ui/Reveal'

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionTitle
        align="center"
        eyebrow="Referenties"
        title="Wat onze klanten zeggen"
      />
      <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((item) => (
          <RevealItem
            key={item.author}
            className="flex h-full flex-col rounded-lg border border-border bg-card p-6"
          >
            <p className="flex-1 text-pretty leading-relaxed text-foreground">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-6">
              <p className="font-serif text-base text-gold">{item.author}</p>
              <p className="text-sm text-muted-foreground">{item.location}</p>
            </footer>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  )
}
