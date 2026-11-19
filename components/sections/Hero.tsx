import Image from 'next/image'
import { company } from '@/constants/company'
import { socials } from '@/constants/socials'
import { GoldButton } from '@/components/ui/GoldButton'
import { SocialIcon } from '@/components/ui/SocialIcon'

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      <Image
        src="/images/hero-construction.png"
        alt="Premium bouwproject van ENSGroup bij zonsondergang"
        fill
        priority
        quality={70}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
      <div className="absolute inset-0 bg-background/40" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6">
        <span
          className="fade-up inline-block text-xs font-semibold uppercase tracking-[0.28em] text-gold"
        >
          {company.slogan}
        </span>
        <h1
          style={{ animationDelay: '80ms' }}
          className="fade-up mt-5 max-w-3xl text-balance font-serif text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl"
        >
          {company.name}
          <span className="sr-only"> — {company.tagline} in Lier, Antwerpen en omgeving</span>
        </h1>
        <p
          style={{ animationDelay: '160ms' }}
          className="fade-up mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
        >
          Algemene bouw, dakwerken, ruwbouw, gevel, façade
          <br />
          Ramen en deuren, bezettingswerken
          <br />
          <span className="mt-3 block">
            Vakkundig uitgevoerd door een team dat kwaliteit en betrouwbaarheid centraal stelt in
            elk project.
          </span>
        </p>

        {/* Social Media Links */}
        <div style={{ animationDelay: '240ms' }} className="fade-up mt-6 flex gap-3">
          {socials.map((social) => (
            <a
              key={social.platform}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold/30 bg-background/60 text-gold backdrop-blur-sm transition-all hover:border-gold hover:bg-gold hover:text-background hover:scale-110"
            >
              <SocialIcon platform={social.platform} className="h-5 w-5" />
            </a>
          ))}
        </div>

        <div style={{ animationDelay: '320ms' }} className="fade-up mt-9 flex flex-wrap gap-4">
          <GoldButton href="/contact">Vraag een offerte aan</GoldButton>
          <GoldButton href="/diensten" variant="outline">
            Bekijk onze diensten
          </GoldButton>
        </div>
      </div>
    </section>
  )
}
