import type { Metadata } from 'next';

import { ChatDemo } from '@/components/chat-demo';
import { Icon } from '@/components/icon';
import { Phone, ReceiveScreen } from '@/components/mocks';
import { Reveal } from '@/components/reveal';
import { Button, ClosingCta, Heading, MoreLink } from '@/components/section';
import { AI_FEATURES } from '@/lib/ai-features';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/ai/' },
  title: `AI — ${SITE.assistant}`,
  description: `${SITE.assistant} answers questions about your warehouse in plain words, finds unbilled work, explains every number, reads receiving paperwork and warns before a cutoff is missed. AI proposes; a person confirms.`,
};

export default function AiPage() {
  const [ask, act, why, ...rest] = AI_FEATURES;

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-night pt-24 pb-28 text-center text-white sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-30%] left-1/2 h-[700px] w-[1100px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
          style={{ background: 'radial-gradient(closest-side, #7d5cff, #2997ff55 50%, transparent)' }}
        />
        <div className="relative mx-auto max-w-[1024px] px-6">
          <p className="rise text-[19px] font-semibold">
            <span className="ai-text">✦ {SITE.assistant}</span>
          </p>
          <h1 className="rise mt-4 text-[52px] leading-[1.0] font-semibold tracking-[-0.04em] text-balance sm:text-[96px]" style={{ animationDelay: '80ms' }}>
            Intelligence, <span className="ai-text">built in.</span>
          </h1>
          <p className="rise mx-auto mt-7 max-w-[680px] text-[19px] leading-[1.45] text-white/65 sm:text-[24px]" style={{ animationDelay: '160ms' }}>
            Not a chatbot bolted on. AI woven into receiving, picking, billing, counting and recalls — that knows your warehouse as well as your best supervisor.
          </p>
          <div className="rise mt-9 flex flex-wrap items-center justify-center gap-6" style={{ animationDelay: '240ms' }}>
            <Button href="/contact/">Book a demo</Button>
            <MoreLink href="#capabilities" dark>
              See every capability
            </MoreLink>
          </div>
        </div>
      </section>

      {/* ───────────── The assistant ───────────── */}
      <section className="bg-night pb-28 text-white sm:pb-36">
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-12">
            {[ask!, act!, why!].map((f, i) => (
              <Reveal key={f.id} delay={i * 80}>
                <p className="text-[15px] font-semibold">
                  <span className="ai-text">{f.lead}</span>
                </p>
                <h2 className="mt-1 text-[32px] leading-[1.1] font-semibold tracking-[-0.025em]">{f.title}</h2>
                <p className="mt-3 text-[17px] leading-[1.55] text-white/65">{f.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <ChatDemo />
          </Reveal>
        </div>
      </section>

      {/* ───────────── Statement ───────────── */}
      <section className="bg-white py-28 sm:py-40">
        <Reveal className="mx-auto max-w-[900px] px-6 text-center">
          <p className="text-[32px] leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink sm:text-[48px]">
            It answers from <span className="ai-text">your</span> data — live stock, real orders, actual clients.{' '}
            <span className="text-ink-3">Shown as tables and charts, linked to the records behind them, and never anything you aren’t allowed to see.</span>
          </p>
        </Reveal>
      </section>

      {/* ───────────── Receiving, featured ───────────── */}
      <section className="bg-canvas py-28 sm:py-36">
        <div className="mx-auto grid max-w-[1024px] items-center gap-16 px-6 lg:grid-cols-2">
          <Reveal>
            <p className="text-[17px] font-semibold">
              <span className="ai-text">AI receiving</span>
            </p>
            <h2 className="mt-2 text-[40px] leading-[1.06] font-semibold tracking-[-0.025em] text-balance sm:text-[52px]">
              Point the camera at the paperwork.
            </h2>
            <p className="mt-5 text-[19px] leading-[1.5] text-ink-2">
              A photo of the delivery note, invoice or product label becomes a checked receipt: SKUs, quantities, batches and expiry dates read and matched against the purchase
              order. Anything that doesn’t match is flagged before a single unit is booked.
            </p>
            <ul className="mt-8 space-y-3 text-[17px]">
              {['Reads invoices, packing lists and labels', 'Matches to the purchase order line by line', 'Falls back to scanning when offline — nothing lost'].map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <Phone>
              <ReceiveScreen />
            </Phone>
          </Reveal>
        </div>
      </section>

      {/* ───────────── All capabilities ───────────── */}
      <section id="capabilities" className="scroll-mt-12 bg-white py-28 sm:py-36">
        <div className="mx-auto max-w-[1024px] px-6">
          <Heading eyebrow="Capabilities" title="Eleven ways it earns its keep." lead="Each one built into the screen where the work happens — on the web, in the client portal and on the handheld." />
          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            {[ask!, act!, why!, ...rest].map((f, i, all) => (
              <Reveal
                key={f.id}
                delay={(i % 2) * 80}
                className={`rounded-[28px] bg-canvas p-8 sm:p-10 ${all.length % 2 === 1 && i === all.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white">
                    <Icon name={f.icon} className="h-[22px] w-[22px]" />
                  </span>
                  <span className="text-[14px] font-semibold">
                    <span className="ai-text">{f.lead}</span>
                  </span>
                </div>
                <h3 className="mt-6 text-[26px] leading-[1.15] font-semibold tracking-[-0.02em] text-balance">{f.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.55] text-ink-2">{f.body}</p>
                {f.ask && (
                  <p className="mt-6 inline-block rounded-[18px] rounded-br-md bg-link px-4 py-2 text-[14px] text-white">
                    “{f.ask}”
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Principles ───────────── */}
      <section id="principles" className="scroll-mt-12 bg-night py-28 text-white sm:py-36">
        <div className="mx-auto max-w-[1024px] px-6">
          <Heading
            dark
            eyebrow="How we use AI"
            title={
              <>
                Powerful by design. <br />
                <span className="text-white/45">Careful by default.</span>
              </>
            }
          />
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: 'check' as const, t: 'A person confirms', b: 'The assistant proposes; nothing moves stock or money until someone taps confirm on a card that shows exactly what will change.' },
              { icon: 'key' as const, t: 'Owner in control', b: 'Switch the assistant on per role, set a monthly budget, choose what it may propose. Every action starts switched off.' },
              { icon: 'eye' as const, t: 'Runs as you', b: 'It reads through the same permissions you have. A client in the portal only ever sees their own stock and orders.' },
              { icon: 'shield' as const, t: 'Exact first, then words', b: 'Unbilled work, cutoff risk and count priorities are found by exact rules on your records. The model explains and drafts — it never invents the numbers.' },
              { icon: 'users' as const, t: 'Scores bins, never people', b: 'Predictions point at locations and orders, not at the people on your floor.' },
              { icon: 'globe' as const, t: 'Stays in your region', b: 'Conversations are processed in your account’s region and kept only as long as your retention setting allows.' },
            ].map((p, i) => (
              <Reveal key={p.t} delay={(i % 3) * 80} className="rounded-[28px] bg-night-2 p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <Icon name={p.icon} className="h-[22px] w-[22px]" />
                </span>
                <h3 className="mt-5 text-[21px] font-semibold tracking-tight">{p.t}</h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-white/65">{p.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title="Ask it something only your warehouse knows." lead="Bring your own questions to a 30-minute demo." />
    </>
  );
}
