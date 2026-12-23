import { MetadataRoute } from 'next'
import { personalData } from '@/data/personal'
import { thesisData } from '@/data/thesis'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = personalData.siteUrl

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}${thesisData.path}`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
  ]
}
