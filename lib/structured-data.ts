import { company } from '@/constants/company'
import { services } from '@/constants/services'

const siteUrl = 'https://www.ensgroup.be'

export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': `${siteUrl}/#business`,
  name: company.name,
  description:
    'Algemene bouw- en bezettingswerken in de regio Antwerpen: ruwbouw, dakwerken, gevelwerken, ramen en deuren, renovaties en binnenafwerking.',
  url: siteUrl,
  logo: `${siteUrl}${company.logo}`,
  image: `${siteUrl}/images/hero-construction.png`,
  telephone: company.phone,
  email: company.email,
  vatID: company.vat,
  areaServed: { '@type': 'AdministrativeArea', name: 'Antwerpen, België' },
  sameAs: ['https://www.instagram.com/e.n.s.group/'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Diensten',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title, description: service.description },
    })),
  },
}
