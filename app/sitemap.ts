import type { MetadataRoute } from 'next';
import { projects, site } from '@/data/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/work`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: p.caseStudy ? 0.8 : 0.6,
    })),
    { url: `${site.url}${site.cv}`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
  ];
}
