import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = SITE_CONFIG.metadata.siteUrl;
  if (!siteUrl) {
    return [];
  }

  return [
    {
      url: new URL('/', siteUrl).href,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
