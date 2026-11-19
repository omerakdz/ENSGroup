import type { MetadataRoute } from 'next'

const baseUrl = 'https://www.ensgroup.be'

const routes = [
  { path: '', priority: 1 },
  { path: '/over-ons', priority: 0.8 },
  { path: '/diensten', priority: 0.8 },
  { path: '/projecten', priority: 0.8 },
  { path: '/contact', priority: 0.7 },
  { path: '/privacy', priority: 0.3 },
  { path: '/algemene-voorwaarden', priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return routes.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    priority,
  }))
}
