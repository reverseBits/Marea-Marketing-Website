import type { MetadataRoute } from 'next'
import { getAllArticleSlugs } from '@/lib/articles'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllArticleSlugs()

  const articleEntries: MetadataRoute.Sitemap = slugs.map(slug => ({
    url: `${SITE_URL}/articles/${slug}/`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/articles/`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/private-period-tracker/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/private-period-tracker-comparison/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/period-app-privacy-study/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/switch-from-flo/`, changeFrequency: 'monthly', priority: 0.8 },
    ...articleEntries,
  ]
}
