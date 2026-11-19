import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PageHeader } from '@/components/ui/PageHeader'
import { AboutSection } from '@/components/sections/AboutSection'
import { WhySection } from '@/components/sections/WhySection'
import { CTASection } from '@/components/sections/CTASection'

export const metadata: Metadata = pageMetadata(
  'Over ons',
  'Maak kennis met ENSGroup — uw partner voor algemene bouw- en bezettingswerken in de regio Antwerpen.',
  '/over-ons',
)

export default function OverOnsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Over ENSGroup"
        title="Een vertrouwde partner in bouw en afwerking"
        description="Wij zijn een team van vakmensen dat gelooft in eerlijk werk, heldere communicatie en een resultaat waar u jaren van geniet."
      />
      <AboutSection />
      <WhySection />
      <CTASection />
    </>
  )
}
