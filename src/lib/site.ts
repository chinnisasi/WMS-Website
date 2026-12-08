/**
 * Everything the site says about itself in one place: the name, the contact
 * address and the navigation. Change the brand here and every page follows.
 */
export const SITE = {
  name: 'OptivaWMS',
  assistant: 'ChatWMS',
  tagline: 'The warehouse that thinks with you.',
  description:
    'Warehouse management software with AI at its core. Receive, store, pick, pack and ship — then ask your warehouse anything. Built for 3PLs and brands in the UK, the US and India.',
  // Replace with the real sales inbox before launch.
  contactEmail: 'hello@optivawms.example',
  url: 'https://optivawms.example',
} as const;

export const NAV = [
  { href: '/ai/', label: 'AI' },
  { href: '/platform/', label: 'Platform' },
  { href: '/handheld/', label: 'Handheld' },
  { href: '/3pl/', label: 'For 3PLs' },
  { href: '/security/', label: 'Security' },
] as const;
