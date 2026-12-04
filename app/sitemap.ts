import type { MetadataRoute } from 'next'
import { getCaseStudies } from '@/lib/work'

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.jeffreydietz.dev').replace(/\/$/, '')

export default function sitemap(): MetadataRoute.Sitemap {
  const workPages = getCaseStudies().map((study) => ({
    url: `${siteUrl}/work/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/cv`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    ...workPages,
  ]
}
