import {
  Building2,
  BrickWall,
  DoorOpen,
  Hammer,
  Home,
  Layers,
  Paintbrush,
  Warehouse,
} from 'lucide-react'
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
    slug: 'dakwerken',
    title: 'Dakwerken',
    description:
      'Nieuwe daken, herstellingen en renovaties. Een degelijk dak dat uw woning duurzaam beschermt.',
    icon: Warehouse,
  },
  {
    slug: 'ruwbouw',
    title: 'Ruwbouw',
    description:
      'Een stevige basis voor uw project: metsel- en betonwerken, uitgevoerd met precisie en volgens de regels van de kunst.',
    icon: BrickWall,
  },
  {
    slug: 'gevelwerken',
    title: 'Gevel & Façadewerken',
    description:
      'Gevel- en façaderenovatie en -bepleistering die uw woning beschermen én verfraaien met een tijdloze uitstraling.',
    icon: Home,
  },
  {
    slug: 'ramen-en-deuren',
    title: 'Ramen & Deuren',
    description:
      'Levering en plaatsing van ramen en deuren, netjes afgewerkt voor comfort, isolatie en veiligheid.',
    icon: DoorOpen,
  },
  {
    slug: 'bezettingswerken',
    title: 'Bezettingswerken',
    description:
      'Vakkundig bezettings- en pleisterwerk voor een strakke, duurzame afwerking van wanden en plafonds. Binnen en buiten, altijd egaal afgewerkt.',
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
    slug: 'binnenafwerking',
    title: 'Binnenafwerking',
    description:
      'Een verzorgde binnenafwerking die het verschil maakt. Strakke muren, nette hoeken en een perfect eindresultaat.',
    icon: Paintbrush,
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
  {
    title: 'Nieuwbouw woning',
    category: 'Algemene bouw',
    description: 'Complete nieuwbouw van fundering tot afwerking.',
    image: '/images/project-6.png',
  },
  {
    title: 'Dakwerken nieuwbouw',
    category: 'Dakwerken',
    description: 'Dakisolatie en dakspanten, vakkundig geplaatst voor een degelijk en waterdicht dak.',
    image: '/images/dakwerken.jpg',
  },
  {
    title: 'Ruwbouw woning',
    category: 'Ruwbouw',
    description: 'Stevige ruwbouw met een correcte structuur als basis voor uw project.',
    image: '/images/ruwbouw.jpg',
  },
  {
    title: 'Gevelrenovatie',
    category: 'Gevel & Façade',
    description: 'Strak metselwerk met nauwkeurige voegen en hoeken.',
    image: '/images/project-3.png',
  },
  {
    title: 'Ramen en voordeur',
    category: 'Ramen & Deuren',
    description: 'Plaatsing van ramen, schuifraam en voordeur, netjes aangesloten op de gevel.',
    image: '/images/project-ramen-deuren.jpg',
  },
  {
    title: 'Bezetting nieuwbouw',
    category: 'Bezettingswerken',
    description: 'Glad bezetting- en pleisterwerk op wanden en plafonds.',
    image: '/images/project-1.png',
  },
  {
    title: 'Trappenhal renovatie',
    category: 'Renovaties',
    description: 'Volledige renovatie van een trappenhal en inkomhal.',
    image: '/images/project-5.png',
  },
  {
    title: 'Interieurafwerking',
    category: 'Binnenafwerking',
    description: 'Verzorgde binnenafwerking met nette hoeken en vloeren.',
    image: '/images/project-4.png',
  },
]
