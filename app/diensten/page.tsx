import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PageHeader } from '@/components/ui/PageHeader'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { CTASection } from '@/components/sections/CTASection'

export const metadata: Metadata = pageMetadata(
  'Diensten',
  'Ontdek het volledige aanbod van ENSGroup in Lier, Antwerpen, Mechelen en omgeving: algemene bouwwerken, dakwerken, ruwbouw, gevel- en façadewerken, ramen en deuren, bezettingswerken, renovaties en binnenafwerking.',
  '/diensten',
)

export default function DienstenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Onze diensten"
        title="Vakwerk voor elk bouw- en afwerkingsproject"
        description="Van ruwbouw tot de laatste afwerkingslaag. Ontdek hieronder waarmee wij u van dienst kunnen zijn."
      />
      <ServicesSection />
      <CTASection />
    </>
  )
}
