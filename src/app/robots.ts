import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/mi-panel/'],
    },
    sitemap: 'https://bladopc.vercel.app/sitemap.xml',
  };
}
