import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PageHeader } from '@/components/ui/PageHeader'
import { ContactSection } from '@/components/sections/ContactSection'

export const metadata: Metadata = pageMetadata(
  'Contact',
  'Neem contact op met ENSGroup voor een vrijblijvende offerte of advies over uw bouw- of afwerkingsproject.',
  '/contact',
)

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Vraag uw vrijblijvende offerte aan"
        description="Vertel ons over uw project. Wij nemen zo snel mogelijk contact met u op met een voorstel op maat."
      />
      <ContactSection />
    </>
  )
}
