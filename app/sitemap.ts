import type { MetadataRoute } from 'next'
import { profile } from '@/data/profile'
import { stories } from '@/data/stories'
import { caseStudies } from '@/data/work'
import { caseStudyProjects } from '@/data/projects'
import { getPostMeta } from '@/lib/writing'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl
  const now = new Date()

  const routes = ['', '/stories', '/projects', '/work', '/experience', '/writing', '/about', '/contact']

  return [
    ...routes.map((route) => ({
      url: `${base}${route}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : route === '/projects' ? 0.9 : 0.8,
    })),
    ...stories.map((s) => ({
      url: `${base}/stories/${s.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...caseStudyProjects.map((p) => ({
      url: `${base}/projects/${p.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...caseStudies.map((c) => ({
      url: `${base}/work/${c.slug}/`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    ...getPostMeta().map((p) => ({
      url: `${base}/writing/${p.slug}/`,
      lastModified: new Date(p.date),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ]
}
