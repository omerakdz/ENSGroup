import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { PageHeader } from '@/components/ui/PageHeader'
import { LegalContent } from '@/components/ui/LegalContent'
import { privacySections } from '@/constants/legal'

export const metadata: Metadata = pageMetadata(
  'Privacybeleid',
  'Lees hoe ENSGroup omgaat met uw persoonsgegevens en privacy.',
  '/privacy',
)

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Juridisch"
        title="Privacybeleid"
        description="Wij hechten belang aan uw privacy. Hieronder leest u hoe wij met uw persoonsgegevens omgaan."
      />
      <LegalContent sections={privacySections} />
    </>
  )
}
