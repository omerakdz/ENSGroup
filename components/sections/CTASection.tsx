import { GoldButton } from '@/components/ui/GoldButton'
import { Reveal } from '@/components/ui/Reveal'

export function CTASection() {
  return (
    <section className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            Klaar om te starten?
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl">
            Vraag vandaag nog uw vrijblijvende offerte aan.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Vertel ons over uw project en ontvang snel een duidelijk, transparant voorstel op maat.
          </p>
          <div className="mt-8 flex justify-center">
            <GoldButton href="/contact">Vraag uw offerte aan</GoldButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
