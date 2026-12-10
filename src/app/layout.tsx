import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';

import { Footer } from '@/components/footer';
import { Nav } from '@/components/nav';
import { SITE } from '@/lib/site';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

// A fallback only: the real redirect is a 301 from Vercel (next.config.ts
// redirects and the project's domain settings). If a page is ever served on another host, send the
// visitor to the same path on the canonical address before anything paints.
const canonicalHost = `
(function () {
  var hosts = ${JSON.stringify(SITE.redirectHosts)};
  if (hosts.indexOf(location.hostname) !== -1) {
    location.replace('${SITE.url}' + location.pathname + location.search + location.hash);
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: canonicalHost }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
