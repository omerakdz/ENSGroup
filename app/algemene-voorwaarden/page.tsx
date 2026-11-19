import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PageHeader } from '@/components/ui/PageHeader'
import { LegalContent } from '@/components/ui/LegalContent'
import { termsSections } from '@/constants/legal'

export const metadata: Metadata = pageMetadata(
  'Algemene voorwaarden',
  'De algemene voorwaarden van ENSGroup voor offertes, overeenkomsten en facturen.',
  '/algemene-voorwaarden',
)

export default function AlgemeneVoorwaardenPage() {
  return (
    <>
      <PageHeader
        eyebrow="Juridisch"
        title="Algemene voorwaarden"
        description="Deze voorwaarden zijn van toepassing op alle offertes, overeenkomsten en facturen van ENSGroup."
      />
      <LegalContent sections={termsSections} />
    </>
  )
}
