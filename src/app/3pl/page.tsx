import type { Metadata } from 'next';

import { ChapterBar, FeatureBand, PageHero } from '@/components/feature-band';
import { Reveal } from '@/components/reveal';
import { ClosingCta } from '@/components/section';

export const metadata: Metadata = {
  alternates: { canonical: '/3pl/' },
  title: 'For 3PLs',
  description: 'Run many clients on one floor: client stock kept apart, rate cards, metered billing, client invoices, a self-service portal with its own AI assistant — in the UK, the US and India.',
};

function InvoiceMock() {
  const rows = [
    ['Storage · 184 pallet weeks', '£1,104.00'],
    ['Pick & pack · 2,310 orders', '£2,887.50'],
    ['Inbound handling · 41 pallets', '£287.00'],
    ['Kitting · 120 kits', '£180.00'],
  ];
  return (
    <div className="mx-auto max-w-[560px] rounded-[24px] bg-white p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-[13px] text-ink-2">Client invoice · November</div>
          <div className="text-[22px] font-semibold tracking-tight">Lumen Skincare</div>
        </div>
        <span className="rounded-full bg-[#16794c]/10 px-2.5 py-1 text-[12px] font-medium text-[#16794c]">Ready to send</span>
      </div>
      <div className="mt-6 divide-y divide-black/5 text-[14px]">
        {rows.map(([l, a]) => (
          <div key={l} className="flex justify-between py-2.5">
            <span>{l}</span>
            <span className="tabular-nums">{a}</span>
          </div>
        ))}
        <div className="ai-text flex justify-between py-2.5 font-medium">
          <span>✦ Re-boxing, found unbilled · 38 cartons</span>
          <span className="tabular-nums">£190.00</span>
        </div>
      </div>
      <div className="mt-2 flex justify-between border-t border-black/10 pt-4 text-[16px] font-semibold">
        <span>Subtotal</span>
        <span className="tabular-nums">£4,648.50</span>
      </div>
    </div>
  );
}

export default function ThreePlPage() {
  return (
    <>
      <PageHero
        eyebrow="For 3PLs"
        title="Many clients. One floor. Every penny billed."
        lead="Keep each brand’s stock, orders and data apart, bill them precisely for what you did, and give them a portal they’ll actually use."
      />
      <ChapterBar
        items={[
          { id: 'clients', label: 'Clients' },
          { id: 'billing', label: 'Billing' },
          { id: 'portal', label: 'Client portal' },
          { id: 'global', label: 'UK, US & India' },
        ]}
      />

      <FeatureBand
        id="clients"
        tone="canvas"
        eyebrow="Clients"
        title="Every brand, kept apart."
        lead="Each client’s stock, orders, documents and people are separated in the database itself — not just hidden on screen."
        features={[
          { icon: 'users', title: 'Client onboarding', body: 'Add a brand, its SKUs, its contacts and its rules in minutes.' },
          { icon: 'lock', title: 'Separated by design', body: 'Client data is isolated at the database level. One brand can never see another’s.' },
          { icon: 'doc', title: 'Per-client rules', body: 'Which documents an order needs before it leaves, which carriers, which cutoffs.' },
          { icon: 'link', title: 'Shared vendors', body: 'A vendor that supplies several of your clients is set up once and linked to each.' },
          { icon: 'chat', title: 'Automatic updates', body: 'Receipt and dispatch emails and signed webhooks to each client’s own systems.' },
          { icon: 'chart', title: 'Service reports', body: 'On-time, accuracy and turnaround figures per client, ready for the quarterly review.' },
        ]}
      />

      <FeatureBand
        id="billing"
        eyebrow="Billing"
        title="Bill for everything you do."
        lead="Versioned rate cards, metering from the ledger, and client invoices that add themselves up — with AI catching what slipped through."
        aside={<InvoiceMock />}
        features={[
          { icon: 'receipt', title: 'Rate cards', body: 'Versioned per client, with effective dates. Once active, a rate card can’t be changed under you.' },
          { icon: 'layers', title: 'Metered from the ledger', body: 'Storage, handling, picks and services counted from what actually happened on the floor.' },
          { icon: 'doc', title: 'Client invoices', body: 'One invoice per client per period, in pounds, dollars or rupees, with the right tax.' },
          { icon: 'sparkle', title: 'Unbilled work, found', body: 'AI checks every movement against the rate card and drafts charges for work you missed.' },
          { icon: 'coins', title: 'Quote prospects fast', body: 'Upload a prospect’s order history and get a simulated cost and a suggested rate card.' },
          { icon: 'receipt', title: 'Into your accounts', body: 'Exports for Xero, QuickBooks and Sage.' },
        ]}
      />

      <FeatureBand
        id="portal"
        tone="canvas"
        eyebrow="Client portal"
        title="A portal your clients will open."
        lead="Brands see their own stock, orders, receipts, recalls and invoices — and can ask the assistant instead of emailing your team."
        features={[
          { icon: 'box', title: 'Live stock', body: 'Available, held and expiring stock, by SKU and batch, always current.' },
          { icon: 'outbound', title: 'Orders and shipments', body: 'Where every order is, with tracking, from release to delivery.' },
          { icon: 'sparkle', title: 'Their own assistant', body: 'Clients ask questions in plain words and get answers from their data only.' },
          { icon: 'flag', title: 'Recall requests', body: 'A brand can request a recall from the portal and follow it to close.' },
          { icon: 'receipt', title: 'Invoices', body: 'Every invoice and the activity behind it, in one place.' },
          { icon: 'users', title: 'Their team, their access', body: 'Invite their people with portal roles that only reach their brand.' },
        ]}
      />

      <section id="global" className="scroll-mt-12 bg-night py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[1024px] px-6">
          <Reveal className="max-w-[720px]">
            <p className="text-[17px] font-semibold text-white/60">UK, US & India</p>
            <h2 className="mt-2 text-[40px] leading-[1.06] font-semibold tracking-[-0.025em] text-balance sm:text-[52px]">Local everywhere you operate.</h2>
            <p className="mt-4 text-[19px] leading-[1.5] text-white/65 sm:text-[21px]">
              A UK warehouse runs on UK time, in pounds, with VAT. A US warehouse in dollars, with state sales tax and EDI. India with GST and e-way bills. Each account’s data
              is hosted in its own region.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {[
              ['Its own clock', 'Cutoffs, shelf life and reports follow each warehouse’s time zone — through the clock changes.'],
              ['Its own money', 'Rate cards, charges and invoices in GBP, USD or INR, rounded the local way.'],
              ['Its own words', 'Postcode or ZIP, VAT number or EIN — and Spanish on the handheld.'],
            ].map(([t, b], i) => (
              <Reveal key={t} delay={i * 80} className="rounded-[24px] bg-night-2 p-7">
                <h3 className="text-[21px] font-semibold tracking-tight">{t}</h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-white/65">{b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title="Win your next client with it." lead="See billing, the portal and the AI with your own clients’ data." />
    </>
  );
}
