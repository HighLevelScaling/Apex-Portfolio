import { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';
import { projectUrl, siteUrl } from './seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedAt = new Date();

  return [
    {
      url: siteUrl,
      lastModified: updatedAt,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/audit`,
      lastModified: updatedAt,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/work`,
      lastModified: updatedAt,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...projects.map((project) => ({
      url: projectUrl(project.slug),
      lastModified: updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
