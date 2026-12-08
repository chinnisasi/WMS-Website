import type { Metadata } from 'next';

import { ChatDemo } from '@/components/chat-demo';
import { Icon } from '@/components/icon';
import { AppWindow, Phone, PickScreen } from '@/components/mocks';
import { Reveal } from '@/components/reveal';
import { Button, ClosingCta, Heading, MoreLink, Tile } from '@/components/section';
import { AI_FEATURES } from '@/lib/ai-features';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const HOME_AI = ['unbilled', 'why', 'receiving', 'cutoff', 'recall', 'counts'];

const INTEGRATIONS = [
  'Shopify',
  'Amazon',
  'Walmart',
  'Flipkart',
  'UPS',
  'FedEx',
  'USPS',
  'Royal Mail',
  'DPD',
  'Evri',
  'Delhivery',
  'Blue Dart',
  'Xero',
  'QuickBooks',
  'Sage',
  'EDI X12',
];

export default function HomePage() {
  const aiTiles = HOME_AI.map((id) => AI_FEATURES.find((f) => f.id === id)!);

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="overflow-hidden bg-white pt-16 pb-24 text-center sm:pt-24">
        <div className="mx-auto max-w-[1024px] px-6">
          <p className="rise inline-flex items-center gap-2 text-[17px] font-semibold sm:text-[19px]">
            <span className="ai-text">✦ Introducing {SITE.assistant}</span>
          </p>
          <h1 className="rise mt-3 text-[48px] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[80px]" style={{ animationDelay: '80ms' }}>
            The warehouse that <span className="ai-text">thinks</span> with you.
          </h1>
          <p className="rise mx-auto mt-6 max-w-[640px] text-[19px] leading-[1.45] text-ink-2 sm:text-[24px]" style={{ animationDelay: '160ms' }}>
            Receive, store, pick, pack and ship. Then ask your warehouse anything — and let it find what you’d miss.
          </p>
          <div className="rise mt-9 flex flex-wrap items-center justify-center gap-6" style={{ animationDelay: '240ms' }}>
            <Button href="/contact/">Book a demo</Button>
            <MoreLink href="/ai/">See what the AI does</MoreLink>
          </div>
        </div>

        <Reveal className="relative mx-auto mt-16 max-w-[1100px] px-4 sm:mt-20 sm:px-6" delay={150}>
          <AppWindow />
          {/* the assistant, floating over the product */}
          <div className="absolute -bottom-20 hidden w-[330px] text-left sm:right-0 sm:block lg:-right-16">
            <div className="ai-glow rounded-[22px]">
              <div className="rounded-[22px] bg-[#1c1c1e] p-4 text-[13px] text-white shadow-2xl">
                <div className="mb-3 flex items-center gap-2 text-[12px] font-semibold">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#2997ff] via-[#7d5cff] to-[#e0569b] text-[10px]">✦</span>
                  {SITE.assistant}
                </div>
                <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-link-dark px-3 py-2">Why are 12 orders at risk?</p>
                <p className="mt-3 leading-relaxed text-white/85">
                  Lumen’s afternoon drop landed at 1:40 pm. 3.4 hours of work are left and 2 h 10 min remain. Releasing a wave now saves 9 of them.
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="rounded-full bg-link-dark px-3 py-1 text-[12px] font-medium">Release wave</span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[12px]">Show orders</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────── AI: the conversation ───────────── */}
      <section className="bg-night pt-28 pb-24 text-white sm:pt-36">
        <div className="mx-auto max-w-[1024px] px-6">
          <Heading
            dark
            eyebrow={<span className="ai-text">{SITE.assistant}</span>}
            title={
              <>
                Ask your warehouse <span className="ai-text">anything.</span>
              </>
            }
            lead="Questions in plain words. Answers in seconds — as tables and charts drawn from your live stock, orders and clients. It sees only what you are allowed to see."
          />
          <Reveal className="mx-auto mt-16 max-w-[620px]" delay={100}>
            <ChatDemo />
          </Reveal>
        </div>
      </section>

      {/* ───────────── AI: capabilities bento ───────────── */}
      <section className="bg-night pb-28 text-white sm:pb-36">
        <div className="mx-auto max-w-[1024px] px-6">
          <Heading
            dark
            title={
              <>
                AI that pays for itself <br className="hidden sm:block" />
                <span className="text-white/45">before lunch.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aiTiles.map((f, i) => (
              <Tile key={f.id} dark icon={f.icon} title={f.title} body={f.body} delay={(i % 3) * 80} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <MoreLink href="/ai/" dark>
              All {AI_FEATURES.length} AI capabilities
            </MoreLink>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Principle ───────────── */}
      <section className="bg-white py-28 sm:py-36">
        <div className="mx-auto max-w-[1024px] px-6">
          <Heading
            eyebrow="How we use AI"
            title={
              <>
                AI proposes. <br />A person confirms.
              </>
            }
            lead="Nothing moves stock or money on its own. Every action the assistant suggests arrives as a card that shows exactly what will change — and waits for you."
          />
          <div className="mt-16 grid gap-10 text-center sm:grid-cols-3">
            {[
              { icon: 'check' as const, t: 'You approve every action', b: 'Actions are off until the owner switches them on, one by one.' },
              { icon: 'eye' as const, t: 'It sees what you see', b: 'The assistant runs as you, with your role and your clients — never more.' },
              { icon: 'shield' as const, t: 'Exact checks, clear words', b: 'Detection is deterministic. The model explains and drafts; the ledger stays the truth.' },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i * 80}>
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-canvas">
                  <Icon name={p.icon} />
                </div>
                <h3 className="text-[21px] font-semibold tracking-tight">{p.t}</h3>
                <p className="mx-auto mt-2 max-w-[280px] text-[17px] leading-[1.5] text-ink-2">{p.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Platform bento ───────────── */}
      <section className="bg-canvas py-28 sm:py-36">
        <div className="mx-auto max-w-[1024px] px-6">
          <Heading
            eyebrow="The platform"
            title="Everything a modern warehouse runs on."
            lead="One system from the dock door to the carrier, on the web and on the floor."
          />

          <div className="mt-16 grid gap-4 lg:grid-cols-6">
            <Tile
              className="lg:col-span-4"
              icon="layers"
              title="Every unit, accounted for."
              body="Each receipt, move, pick and count is written once to an append-only ledger. Stock on screen is always the sum of what really happened — so it is right, and it can prove it."
            >
              <div className="mt-8 grid grid-cols-3 gap-3 text-center">
                {[
                  ['Received', '+60'],
                  ['Picked', '−18'],
                  ['Counted', '+4'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl bg-canvas py-4">
                    <div className="text-[26px] font-semibold tracking-tight tabular-nums">{v}</div>
                    <div className="text-[13px] text-ink-2">{k}</div>
                  </div>
                ))}
              </div>
            </Tile>
            <Tile className="lg:col-span-2" icon="barcode" title="Scan-verified, every step." body="Picking, packing and putaway confirm each scan against the task. The wrong item never makes it into the box." delay={80} />

            <Reveal className="overflow-hidden rounded-[28px] bg-night text-white lg:col-span-3">
              <div className="p-8 pb-0 sm:p-9 sm:pb-0">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <Icon name="wifiOff" className="h-[22px] w-[22px]" />
                </div>
                <h3 className="text-[24px] leading-[1.15] font-semibold tracking-[-0.02em]">Wi-Fi drops. Work doesn’t.</h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-white/65">
                  The handheld keeps every scan in an encrypted queue and sends it the moment it reconnects. Not one scan lost.
                </p>
                <div className="mt-4">
                  <MoreLink href="/handheld/" dark>
                    The handheld app
                  </MoreLink>
                </div>
              </div>
              <div className="mt-8 flex justify-center">
                <div className="h-[330px] overflow-hidden">
                  <Phone className="w-[230px]">
                    <PickScreen />
                  </Phone>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4 lg:col-span-3">
              <Tile icon="receipt" title="Built for 3PLs." body="Many clients, one floor. Rate cards, metered billing, client invoices and a portal where brands see their own stock." delay={80}>
                <div className="mt-4">
                  <MoreLink href="/3pl/">For 3PLs</MoreLink>
                </div>
              </Tile>
              <Tile icon="flag" title="Recalls in minutes, not days." body="Block every affected lot everywhere at once, trace it to orders and end customers, and close it with a report." delay={160} />
            </div>
          </div>
          <Reveal className="mt-12 text-center">
            <MoreLink href="/platform/">Explore the platform</MoreLink>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Global ───────────── */}
      <section className="bg-white py-28 sm:py-36">
        <div className="mx-auto max-w-[1024px] px-6">
          <Heading
            eyebrow="Global by design"
            title="Run warehouses in the UK, the US and India."
            lead="Each warehouse keeps its own clock, currency, address format and tax rules. Each account’s data stays in its own region."
          />
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {[
              { flag: '🇬🇧', c: 'United Kingdom', lines: ['Pounds sterling', 'VAT invoices, Making Tax Digital export', 'Royal Mail, DPD, Evri', 'Hosted in London'] },
              { flag: '🇺🇸', c: 'United States', lines: ['US dollars', 'State sales tax, EDI 940 / 945 / 856', 'UPS, FedEx, USPS', 'Hosted in the US'] },
              { flag: '🇮🇳', c: 'India', lines: ['Rupees', 'GST invoices, e-way bills, e-invoicing', 'Delhivery, Blue Dart, Ecom Express', 'Hosted in Mumbai'] },
            ].map((r, i) => (
              <Reveal key={r.c} delay={i * 80} className="rounded-[28px] bg-canvas p-8">
                <div className="text-[40px] leading-none">{r.flag}</div>
                <h3 className="mt-5 text-[24px] font-semibold tracking-tight">{r.c}</h3>
                <ul className="mt-4 space-y-2 text-[15px] text-ink-2">
                  {r.lines.map((l) => (
                    <li key={l} className="flex gap-2">
                      <span className="text-ink-3">—</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Integrations marquee ───────────── */}
      <section className="overflow-hidden border-y border-black/5 bg-paper py-14">
        <p className="mb-8 text-center text-[15px] font-medium text-ink-2">Connects to the carriers, marketplaces and accounting you already use</p>
        <div className="relative">
          <div className="marquee flex w-max gap-14 pr-14 text-[24px] font-semibold tracking-tight text-ink/35">
            {[...INTEGRATIONS, ...INTEGRATIONS].map((n, i) => (
              <span key={i} aria-hidden={i >= INTEGRATIONS.length}>
                {n}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-paper" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-paper" />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
