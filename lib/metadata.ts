import type { Metadata, Viewport } from 'next'
import { company } from '@/constants/company'

const description =
  'ENSGroup — Algemene bouw- en bezettingswerken in de regio Antwerpen. Vakmanschap, kwaliteit en betrouwbaarheid voor nieuwbouw, renovatie, gevel- en pleisterwerken.'

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://ensgroup.be'),
  title: {
    default: `${company.name} — ${company.tagline}`,
    template: `%s | ${company.name}`,
  },
  description,
  keywords: [
    'ENSGroup',
    'bezettingswerken',
    'pleisterwerken',
    'algemene bouwwerken',
    'renovatie',
    'gevelwerken',
    'aannemer Antwerpen',
  ],
  authors: [{ name: company.name }],
  openGraph: {
    type: 'website',
    locale: 'nl_BE',
    url: 'https://ensgroup.be',
    siteName: company.name,
    title: `${company.name} — ${company.tagline}`,
    description,
    images: [{ url: '/images/hero-construction.png', width: 1200, height: 630, alt: company.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${company.name} — ${company.tagline}`,
    description,
    images: ['/images/hero-construction.png'],
  },
  generator: 'v0.app',
}

export const defaultViewport: Viewport = {
  themeColor: '#111111',
  colorScheme: 'dark',
}

export function pageMetadata(title: string, desc?: string): Metadata {
  return { title, description: desc ?? description }
}
