import type { MetadataRoute } from 'next'

const BASE = 'https://vantryx.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '', priority: 1.0 },
    { path: '/products', priority: 0.9 },
    { path: '/about', priority: 0.7 },
    { path: '/security', priority: 0.6 },
    { path: '/contact', priority: 0.8 },
    { path: '/careers', priority: 0.5 },
    { path: '/blog', priority: 0.4 },
    { path: '/privacy', priority: 0.2 },
    { path: '/terms', priority: 0.2 },
  ]
  return routes.map(({ path, priority }) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority,
  }))
}
