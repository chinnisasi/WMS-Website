import type { NextConfig } from 'next';

import { SITE } from './src/lib/site';

// Hosted on Vercel. Every page is still prerendered at build time; the one
// server route is /api/demo (the demo request form, sent through Resend).
const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  images: { unoptimized: true },
  // optivawms.co.uk and the www. hosts → 301 to the canonical address.
  // (Also add them as redirect domains in Vercel → Project → Domains.)
  async redirects() {
    return SITE.redirectHosts.map((host) => ({
      source: '/:path*',
      has: [{ type: 'host' as const, value: host }],
      destination: `${SITE.url}/:path*`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
    ];
  },
};

export default nextConfig;
