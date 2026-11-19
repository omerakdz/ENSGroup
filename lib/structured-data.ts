import { company } from '@/constants/company'
import { services } from '@/constants/services'

const siteUrl = 'https://www.ensgroup.be'

export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': `${siteUrl}/#business`,
  name: company.name,
  description: `Algemene bouw- en bezettingswerken in Lier, Antwerpen, Mechelen en omgeving: ruwbouw, dakwerken, gevelwerken, ramen en deuren, renovaties en binnenafwerking.`,
  url: siteUrl,
  logo: `${siteUrl}${company.logo}`,
  image: `${siteUrl}/images/hero-construction.png`,
  telephone: company.phone,
  email: company.email,
  vatID: company.vat,
  address: { '@type': 'PostalAddress', addressLocality: company.baseCity, addressCountry: 'BE' },
  areaServed: company.serviceAreas.map((name) => ({ '@type': 'City', name })),
  sameAs: [
    'https://www.instagram.com/e.n.s.group/',
    'https://www.facebook.com/profile.php?id=61591004398978',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Diensten',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title, description: service.description },
    })),
  },
}
