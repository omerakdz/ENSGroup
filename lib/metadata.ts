import type { Metadata, Viewport } from 'next'
import { company } from '@/constants/company'

const description =
  'ENSGroup — Algemene bouw- en bezettingswerken in Lier, Antwerpen, Mechelen en omgeving. Vakmanschap, kwaliteit en betrouwbaarheid voor nieuwbouw, renovatie, gevel- en pleisterwerken.'

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://www.ensgroup.be'),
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
    'aannemer Lier',
    'aannemer Mechelen',
    'bouwbedrijf Lier',
  ],
  authors: [{ name: company.name }],
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'nl_BE',
    url: 'https://www.ensgroup.be',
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

export function pageMetadata(title: string, desc: string | undefined, path: string): Metadata {
  const pageDescription = desc ?? description
  return {
    title,
    description: pageDescription,
    alternates: { canonical: path },
    openGraph: {
      ...defaultMetadata.openGraph,
      url: path,
      title: `${title} | ${company.name}`,
      description: pageDescription,
    },
  }
}
