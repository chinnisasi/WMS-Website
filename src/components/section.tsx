import Link from 'next/link';

import { Icon, type IconName } from '@/components/icon';
import { Reveal } from '@/components/reveal';

/** Apple's two link styles: the blue text link with a chevron, and the pill button. */
export function MoreLink({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-1 text-[17px] ${dark ? 'text-link-dark' : 'text-link'} hover:underline`}>
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
        ›
      </span>
    </Link>
  );
}

export function Button({ href, children, variant = 'primary' }: { href: string; children: React.ReactNode; variant?: 'primary' | 'secondary' | 'light' }) {
  const styles = {
    primary: 'bg-link text-white hover:bg-[#0077ed]',
    secondary: 'border border-link text-link hover:bg-link hover:text-white',
    light: 'bg-white text-ink hover:bg-white/90',
  }[variant];
  return (
    <Link href={href} className={`inline-flex items-center rounded-full px-5 py-2.5 text-[15px] font-medium transition ${styles}`}>
      {children}
    </Link>
  );
}

/** A section headline block: eyebrow, headline, lead. */
export function Heading({
  eyebrow,
  title,
  lead,
  dark = false,
  align = 'center',
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  dark?: boolean;
  align?: 'center' | 'left';
}) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-[820px] text-center' : 'max-w-[720px]'}>
      {eyebrow && <p className={`mb-3 text-[17px] font-semibold ${dark ? 'text-white/60' : 'text-ink-2'}`}>{eyebrow}</p>}
      <h2 className={`text-[40px] leading-[1.06] font-semibold tracking-[-0.025em] text-balance sm:text-[56px] ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {lead && <p className={`mt-5 text-[19px] leading-[1.45] text-pretty sm:text-[21px] ${dark ? 'text-white/65' : 'text-ink-2'}`}>{lead}</p>}
    </Reveal>
  );
}

/** A rounded tile, the building block of Apple's bento grids. */
export function Tile({
  icon,
  title,
  body,
  dark = false,
  className = '',
  delay = 0,
  children,
}: {
  icon?: IconName;
  title: React.ReactNode;
  body?: React.ReactNode;
  dark?: boolean;
  className?: string;
  delay?: number;
  children?: React.ReactNode;
}) {
  return (
    <Reveal delay={delay} className={`rounded-[28px] p-8 sm:p-9 ${dark ? 'bg-night-2 text-white' : 'bg-white text-ink'} ${className}`}>
      {icon && (
        <div className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full ${dark ? 'bg-white/10 text-white' : 'bg-canvas text-ink'}`}>
          <Icon name={icon} className="h-[22px] w-[22px]" />
        </div>
      )}
      <h3 className="text-[24px] leading-[1.15] font-semibold tracking-[-0.02em] text-balance">{title}</h3>
      {body && <p className={`mt-3 text-[17px] leading-[1.5] ${dark ? 'text-white/65' : 'text-ink-2'}`}>{body}</p>}
      {children}
    </Reveal>
  );
}

/** The closing call to action every page ends on. */
export function ClosingCta({ title = 'See it on your own floor.', lead = 'A 30-minute demo with your SKUs, your clients and your questions.' }: { title?: string; lead?: string }) {
  return (
    <section className="bg-white py-28 text-center sm:py-36">
      <Reveal className="mx-auto max-w-[720px] px-6">
        <h2 className="text-[40px] leading-[1.06] font-semibold tracking-[-0.025em] text-balance sm:text-[56px]">{title}</h2>
        <p className="mt-4 text-[19px] text-ink-2 sm:text-[21px]">{lead}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <Button href="/contact/">Book a demo</Button>
          <MoreLink href="/ai/">Explore the AI</MoreLink>
        </div>
      </Reveal>
    </section>
  );
}
