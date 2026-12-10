import { Icon, type IconName } from '@/components/icon';
import { Reveal } from '@/components/reveal';

export type Feature = { icon: IconName; title: string; body: string };

/**
 * One chapter of a feature page: a headline on the left, the features as a
 * quiet two-column list on the right. Alternating backgrounds separate chapters.
 */
export function FeatureBand({
  id,
  eyebrow,
  title,
  lead,
  features,
  tone = 'white',
  aside,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  features: Feature[];
  tone?: 'white' | 'canvas';
  aside?: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-12 py-24 sm:py-32 ${tone === 'canvas' ? 'bg-canvas' : 'bg-white'}`}>
      <div className="mx-auto max-w-[1024px] px-6">
        <Reveal className="max-w-[720px]">
          <p className="text-[17px] font-semibold text-ink-2">{eyebrow}</p>
          <h2 className="mt-2 text-[40px] leading-[1.06] font-semibold tracking-[-0.025em] text-balance sm:text-[52px]">{title}</h2>
          <p className="mt-4 text-[19px] leading-[1.5] text-ink-2 sm:text-[21px]">{lead}</p>
        </Reveal>
        {aside && <Reveal className="mt-14">{aside}</Reveal>}
        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 70} className={`border-t pt-6 ${tone === 'canvas' ? 'border-black/10' : 'border-black/[0.08]'}`}>
              <Icon name={f.icon} className="h-6 w-6 text-ink" />
              <h3 className="mt-4 text-[19px] font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.55] text-ink-2">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A page's opening: centred, big, quiet. */
export function PageHero({ eyebrow, title, lead, dark = false }: { eyebrow: React.ReactNode; title: React.ReactNode; lead: string; dark?: boolean }) {
  return (
    <section className={`pt-24 pb-20 text-center sm:pt-32 sm:pb-24 ${dark ? 'bg-night text-white' : 'bg-white'}`}>
      <div className="mx-auto max-w-[900px] px-6">
        <p className={`rise text-[19px] font-semibold ${dark ? 'text-white/60' : 'text-ink-2'}`}>{eyebrow}</p>
        <h1 className="rise mt-3 text-[48px] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[80px]" style={{ animationDelay: '80ms' }}>
          {title}
        </h1>
        <p className={`rise mx-auto mt-6 max-w-[680px] text-[19px] leading-[1.45] sm:text-[24px] ${dark ? 'text-white/65' : 'text-ink-2'}`} style={{ animationDelay: '160ms' }}>
          {lead}
        </p>
      </div>
    </section>
  );
}

/** A sticky in-page chapter bar, Apple-product-page style. */
export function ChapterBar({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-12 z-40 border-y border-black/5 bg-white/80 backdrop-blur-xl">
      <ul className="mx-auto flex max-w-[1024px] gap-6 overflow-x-auto px-6 py-3 text-[13px] whitespace-nowrap text-ink-2 [scrollbar-width:none]">
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="hover:text-ink">
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
