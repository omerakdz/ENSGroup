import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { CTASection } from '@/components/sections/CTASection'

export const metadata: Metadata = pageMetadata(
  'Projecten',
  'Bekijk een selectie van recente realisaties van ENSGroup in Lier, Antwerpen en omgeving — bouw-, bezettings-, gevel- en renovatieprojecten.',
  '/projecten',
)

export default function ProjectenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Realisaties"
        title="Onze projecten"
        description="Algemene bouw, dakwerken, ruwbouw, gevel, façade, ramen en deuren, bezettingswerken: bij elk project zie je om welk soort werk het gaat."
      />
      <ProjectsSection showCta={false} />
      <CTASection />
    </>
  )
}
