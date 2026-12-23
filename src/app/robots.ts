import { MetadataRoute } from 'next';
import { domain } from '@/lib/host';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: `https://${domain}/sitemap.xml`,
  };
}
