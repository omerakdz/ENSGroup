import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { company } from '@/constants/company'
import { footerLinks, navItems } from '@/constants/navigation'
import { socials } from '@/constants/socials'
import { Logo } from '@/components/ui/Logo'
import { SocialIcon } from '@/components/ui/SocialIcon'

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Algemene bouw, dakwerken, ruwbouw, gevel, façade
              <br />
              Ramen en deuren, bezettingswerken
            </p>
            <a
              href={company.phoneHref}
              className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {company.phone}
            </a>
            <br />
            <a
              href={`mailto:${company.email}`}
              className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {company.email}
            </a>
            <p className="mt-2 text-sm text-muted-foreground">BTW: {company.vat}</p>
          </div>

          <nav aria-label="Footer navigatie">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Navigatie</h3>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Volg ons</h3>
            <ul className="mt-4 flex gap-3">
              {socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    <SocialIcon platform={social.platform} className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {company.name}. Alle rechten voorbehouden.
          </p>
        </div>
      </div>
    </footer>
  )
}
