import { MetadataRoute } from 'next'

/**
 * Generate the robots.txt rules for the site.
 * @returns The robots.txt configuration.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://waittimes.tannerhartwell.com'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
