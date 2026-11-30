import { MetadataRoute } from 'next'

const parkIds = [16, 17, 66, 61, 6, 5, 7, 8, 65, 64, 334]

/**
 * Generate the sitemap for the home page and each park page.
 * @returns The sitemap entries.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://waittimes.tannerhartwell.com'
  const parkUrls = parkIds.map((id) => ({
    url: `${baseUrl}/${id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...parkUrls,
  ]
}
