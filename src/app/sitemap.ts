import type { MetadataRoute } from 'next';

import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

const PATHS = ['/', '/ai/', '/platform/', '/handheld/', '/3pl/', '/security/', '/contact/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : p === '/ai/' ? 0.9 : 0.7 }));
}
