import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { CTASection } from '@/components/sections/CTASection'

export const metadata: Metadata = pageMetadata(
  'Projecten',
  'Bekijk een selectie van recente realisaties van ENSGroup — bouw-, bezettings-, gevel- en renovatieprojecten.',
)

export default function ProjectenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Realisaties"
        title="Onze projecten"
        description="Een greep uit ons recente werk. Elk project weerspiegelt onze aandacht voor kwaliteit en afwerking."
      />
      <ProjectsSection showCta={false} />
      <CTASection />
    </>
  )
}
