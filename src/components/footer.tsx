import Link from 'next/link';

import { SITE } from '@/lib/site';

const COLUMNS = [
  {
    title: 'AI',
    links: [
      { href: '/ai/', label: `${SITE.assistant}` },
      { href: '/ai/#capabilities', label: 'Capabilities' },
      { href: '/ai/#principles', label: 'How we use AI' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { href: '/platform/#receive', label: 'Receiving & putaway' },
      { href: '/platform/#inventory', label: 'Inventory' },
      { href: '/platform/#outbound', label: 'Pick, pack & ship' },
      { href: '/platform/#integrations', label: 'Carriers & channels' },
      { href: '/handheld/', label: 'Handheld app' },
    ],
  },
  {
    title: 'For 3PLs',
    links: [
      { href: '/3pl/#clients', label: 'Clients & brands' },
      { href: '/3pl/#billing', label: 'Billing' },
      { href: '/3pl/#portal', label: 'Client portal' },
      { href: '/3pl/#global', label: 'UK, US & India' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/security/', label: 'Security & privacy' },
      { href: '/contact/', label: 'Book a demo' },
      { href: `mailto:${SITE.contactEmail}`, label: 'Contact' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-canvas text-[12px] text-ink-2">
      <div className="mx-auto max-w-[1024px] px-5 pt-10 pb-8">
        <p className="border-b border-line pb-4 leading-relaxed">
          AI features suggest; a person confirms every action that changes stock or money. Availability of AI features varies by region and
          is controlled by each account owner.
        </p>
        <div className="grid grid-cols-2 gap-8 py-8 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 font-semibold text-ink">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-ink hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:justify-between">
          <p>
            Copyright © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>United Kingdom · United States · India</p>
        </div>
      </div>
    </footer>
  );
}
