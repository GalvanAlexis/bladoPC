import type { MetadataRoute } from 'next';
import { getCatalogPages } from '@/lib/services';

const BASE_URL = 'https://bladopc.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const serviceRoutes = getCatalogPages().map((svc) => ({
    url: `${BASE_URL}/servicios/${svc.id}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: svc.category === 'soluciones' ? 0.8 : 0.6,
  }));

  const staticRoutes = [
    { url: BASE_URL, lastModified, changeFrequency: 'weekly' as const, priority: 1 },
    { url: `${BASE_URL}/servicios`, lastModified, changeFrequency: 'weekly' as const, priority: 0.9 },
  ];

  return [...staticRoutes, ...serviceRoutes];
}
