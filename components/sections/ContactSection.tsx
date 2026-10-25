import { Mail, MapPin, Phone, Receipt } from 'lucide-react'
import { company } from '@/constants/company'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { ContactForm } from '@/components/sections/ContactForm'

const details = [
  { icon: Phone, label: 'Telefoon', value: company.phone, href: company.phoneHref },
  { icon: Mail, label: 'E-mail', value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: 'Regio', value: company.region },
  { icon: Receipt, label: 'BTW-nummer', value: company.vat },
]

export function ContactSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionTitle
            eyebrow="Contact"
            title="Laat ons uw project bespreken"
            description="Vul het formulier in of neem rechtstreeks contact op. We helpen u graag verder met een vrijblijvend advies."
          />
          <ul className="mt-10 space-y-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-gold/30 bg-card text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="text-foreground transition-colors hover:text-gold">
                      {value}
                    </a>
                  ) : (
                    <p className="text-foreground">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border bg-card/50 p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
