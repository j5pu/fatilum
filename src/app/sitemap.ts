import { MetadataRoute } from 'next';
import { defaultLocale, locales } from '@/i18n/config';
import { domain } from '@/lib/host';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${domain}`;
  
  const pages = [
    { path: '', priority: 1, changeFrequency: 'weekly' as const },
    { path: 'privacy', priority: 0.5, changeFrequency: 'monthly' as const },
    { path: 'legal', priority: 0.5, changeFrequency: 'monthly' as const },
  ];

  const routes: MetadataRoute.Sitemap = [];

  locales.forEach((locale) => {
    pages.forEach((page) => {
      const url = page.path
        ? `${baseUrl}/${locale}/${page.path}`
        : `${baseUrl}${locale === defaultLocale ? '' : `/${locale}`}`;
      
      routes.push({
        url,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
      });
    });
  });

  return routes;
}
