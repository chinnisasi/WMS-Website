import type { Metadata } from 'next';

import { FeatureBand, PageHero } from '@/components/feature-band';
import { Icon } from '@/components/icon';
import { Reveal } from '@/components/reveal';
import { ClosingCta } from '@/components/section';

export const metadata: Metadata = {
  alternates: { canonical: '/security/' },
  title: 'Security & privacy',
  description: 'Client data separated in the database, a tamper-evident ledger, regional hosting in London, the US and Mumbai, and privacy tools for UK GDPR, US state privacy laws and India’s DPDP Act.',
};

export default function SecurityPage() {
  return (
    <>
      <PageHero eyebrow="Security & privacy" title="Your data. Your clients’ data. Protected." lead="Built so that what happens in the warehouse is recorded faithfully, seen only by the right people, and kept only as long as it should be." />

      <section className="bg-night py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-[1024px] gap-4 px-6 sm:grid-cols-3">
          {[
            { icon: 'lock' as const, t: 'Separated in the database', b: 'Every account — and every client within it — is isolated by row-level security in the database itself.' },
            { icon: 'layers' as const, t: 'A ledger that can’t be rewritten', b: 'Stock history is append-only and hash-chained, with anchors written to write-once storage.' },
            { icon: 'globe' as const, t: 'Hosted in your region', b: 'Accounts live in London, the US or Mumbai. Data stays in the region it was created in.' },
          ].map((p, i) => (
            <Reveal key={p.t} delay={i * 80} className="rounded-[28px] bg-night-2 p-8">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                <Icon name={p.icon} className="h-[22px] w-[22px]" />
              </span>
              <h2 className="mt-5 text-[22px] font-semibold tracking-tight">{p.t}</h2>
              <p className="mt-2 text-[16px] leading-[1.55] text-white/65">{p.b}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <FeatureBand
        id="access"
        eyebrow="Access"
        title="The right people. Nothing more."
        lead="Roles decide what each person can see and do — on the web, the handheld, the portal and in the assistant."
        features={[
          { icon: 'users', title: 'Roles and capabilities', body: 'Owner, managers, supervisors, operators and client users each get exactly what their work needs.' },
          { icon: 'key', title: 'Enrolled devices', body: 'Handhelds are enrolled to your account and can be revoked instantly. Shifts start with a badge and a PIN.' },
          { icon: 'eye', title: 'Audit trail', body: 'Who changed what, and when — across settings, users, stock and money.' },
          { icon: 'lock', title: 'Sealed credentials', body: 'Carrier and channel credentials are encrypted at rest and never shown again once saved.' },
          { icon: 'shield', title: 'Masked by default', body: 'Phone numbers and personal details are masked on screen unless someone needs them.' },
          { icon: 'sparkle', title: 'AI with your permissions', body: 'The assistant reads through the same permissions as the person asking.' },
        ]}
      />

      <FeatureBand
        id="privacy"
        tone="canvas"
        eyebrow="Privacy"
        title="Privacy you can run, not just promise."
        lead="Designed for UK GDPR, US state privacy laws and India’s Digital Personal Data Protection Act."
        features={[
          { icon: 'clock', title: 'Retention you set', body: 'End customers’ details are anonymised after delivery on your schedule — while tax and traceability records are kept as long as the law requires.' },
          { icon: 'doc', title: 'Data requests in minutes', body: 'Find one person across every record, export what you hold about them, and erase it.' },
          { icon: 'check', title: 'Agreements built in', body: 'A data processing agreement accepted at sign-up, a published sub-processor list and a clear privacy notice.' },
          { icon: 'chat', title: 'Breach readiness', body: 'Alerting and a notification runbook covering UK, EU and US state timelines.' },
          { icon: 'globe', title: 'AI stays in region', body: 'Assistant conversations are processed in your account’s region and purged on your retention schedule.' },
          { icon: 'users', title: 'Staff data, too', body: 'Requests from your own team are handled with the same tools.' },
        ]}
      />

      <ClosingCta title="Questions from your security team?" lead="We’ll walk them through the architecture." />
    </>
  );
}
