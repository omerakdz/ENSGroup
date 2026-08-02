import { Building2, Layers, Hammer, Home, Paintbrush, PaintRoller } from 'lucide-react'
import type { Feature, Project, Service } from '@/types'

export const services: Service[] = [
  {
    slug: 'algemene-bouwwerken',
    title: 'Algemene Bouwwerken',
    description:
      'Van fundering tot afwerking. Wij begeleiden uw nieuwbouw of uitbreiding van begin tot einde met oog voor detail.',
    icon: Building2,
  },
  {
    slug: 'bezettingswerken',
    title: 'Bezettingswerken',
    description:
      'Vakkundig pleister- en bezettingswerk voor een strakke, duurzame basis. Binnen en buiten, altijd egaal afgewerkt.',
    icon: Layers,
  },
  {
    slug: 'renovaties',
    title: 'Renovaties',
    description:
      'Volledige of gedeeltelijke renovatie van uw woning. Wij geven bestaande ruimtes een tweede leven.',
    icon: Hammer,
  },
  {
    slug: 'gevelwerken',
    title: 'Gevelwerken',
    description:
      'Gevelbepleistering en -renovatie die uw woning beschermen én verfraaien met een tijdloze uitstraling.',
    icon: Home,
  },
  {
    slug: 'binnenafwerking',
    title: 'Binnenafwerking',
    description:
      'Een verzorgde binnenafwerking die het verschil maakt. Strakke muren, nette hoeken en een perfect eindresultaat.',
    icon: Paintbrush,
  },
  {
    slug: 'pleisterwerken',
    title: 'Pleisterwerken',
    description:
      'Professioneel pleisterwerk voor een gladde, onderhoudsvriendelijke afwerking van al uw wanden en plafonds.',
    icon: PaintRoller,
  },
]

export const features: Feature[] = [
  {
    title: 'Vakmanschap',
    description: 'Jarenlange ervaring en oog voor detail in elk project dat we uitvoeren.',
    icon: Hammer,
  },
  {
    title: 'Kwaliteitsmaterialen',
    description: 'Wij werken uitsluitend met hoogwaardige, duurzame materialen.',
    icon: Layers,
  },
  {
    title: 'Persoonlijke aanpak',
    description: 'Eén vast aanspreekpunt en advies op maat van uw project en budget.',
    icon: Home,
  },
  {
    title: 'Correcte planning',
    description: 'Duidelijke afspraken en een realistische planning die we nakomen.',
    icon: Building2,
  },
]

export const projects: Project[] = [
  { title: 'Bezetting nieuwbouw', category: 'Bezettingswerken', image: '/images/project-1.png' },
  { title: 'Gevelrenovatie', category: 'Gevelwerken', image: '/images/project-2.png' },
  { title: 'Metselwerk detail', category: 'Bouwwerken', image: '/images/project-3.png' },
  { title: 'Interieurafwerking', category: 'Binnenafwerking', image: '/images/project-4.png' },
  { title: 'Trappenhal renovatie', category: 'Renovaties', image: '/images/project-5.png' },
  { title: 'Nieuwbouw woning', category: 'Bouwwerken', image: '/images/project-6.png' },
]
