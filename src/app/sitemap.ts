import { MetadataRoute } from 'next'
import { personalData } from '@/data/personal'
import { projectsData } from '@/data/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = personalData.siteUrl

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projectsData.flatMap(({ pagePath }) =>
      pagePath
        ? [{ url: `${baseUrl}${pagePath}`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.8 }]
        : [],
    ),
  ]
}
