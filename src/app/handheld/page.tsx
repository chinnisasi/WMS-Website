import type { Metadata } from 'next';

import { FeatureBand } from '@/components/feature-band';
import { Icon } from '@/components/icon';
import { Phone, PickScreen, ReceiveScreen } from '@/components/mocks';
import { Reveal } from '@/components/reveal';
import { Button, ClosingCta } from '@/components/section';

export const metadata: Metadata = {
  alternates: { canonical: '/handheld/' },
  title: 'Handheld',
  description: 'The handheld app for the warehouse floor: scan-verified tasks, works offline without losing a scan, reads paperwork with the camera, and speaks English and Spanish.',
};

export default function HandheldPage() {
  return (
    <>
      <section className="overflow-hidden bg-night pt-24 text-center text-white sm:pt-32">
        <div className="mx-auto max-w-[900px] px-6">
          <p className="rise text-[19px] font-semibold text-white/60">Handheld</p>
          <h1 className="rise mt-3 text-[48px] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[88px]" style={{ animationDelay: '80ms' }}>
            Made for the floor.
          </h1>
          <p className="rise mx-auto mt-6 max-w-[640px] text-[19px] leading-[1.45] text-white/65 sm:text-[24px]" style={{ animationDelay: '160ms' }}>
            Big targets, clear words, one task at a time. Works on rugged scanners and everyday phones — with or without Wi-Fi.
          </p>
          <div className="rise mt-9" style={{ animationDelay: '240ms' }}>
            <Button href="/contact/">Book a demo</Button>
          </div>
        </div>
        <Reveal className="mt-20 flex items-end justify-center gap-6 sm:gap-10" delay={120}>
          <div className="h-[440px] overflow-hidden sm:h-[520px]">
            <Phone>
              <PickScreen />
            </Phone>
          </div>
          <div className="hidden h-[440px] overflow-hidden sm:block sm:h-[520px]">
            <Phone>
              <ReceiveScreen />
            </Phone>
          </div>
        </Reveal>
      </section>

      {/* Zero scan loss */}
      <section className="bg-white py-28 sm:py-40">
        <Reveal className="mx-auto max-w-[900px] px-6 text-center">
          <div className="mx-auto mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-canvas">
            <Icon name="wifiOff" className="h-7 w-7" />
          </div>
          <h2 className="text-[40px] leading-[1.06] font-semibold tracking-[-0.025em] text-balance sm:text-[64px]">Not one scan lost.</h2>
          <p className="mx-auto mt-6 max-w-[700px] text-[19px] leading-[1.5] text-ink-2 sm:text-[21px]">
            Dead spots behind the racking, a router that reboots, a freezer room with no signal — the handheld keeps working. Every scan is saved in an encrypted queue on the
            device and sent, exactly once, the moment it reconnects.
          </p>
        </Reveal>
        <div className="mx-auto mt-16 grid max-w-[1024px] gap-4 px-6 sm:grid-cols-4">
          {[
            { c: 'bg-[#16794c]', t: 'Online', b: 'Everything sent' },
            { c: 'bg-link', t: 'Sending', b: 'Catching up' },
            { c: 'bg-[#b45309]', t: 'Offline', b: 'Scans saved safely' },
            { c: 'bg-[#6e6e73]', t: 'Needs a look', b: 'A supervisor reviews' },
          ].map((s, i) => (
            <Reveal key={s.t} delay={i * 70} className="rounded-[22px] bg-canvas p-6 text-left">
              <span className={`inline-block h-2.5 w-2.5 rounded-full ${s.c}`} />
              <div className="mt-4 text-[19px] font-semibold tracking-tight">{s.t}</div>
              <div className="text-[15px] text-ink-2">{s.b}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <FeatureBand
        id="features"
        tone="canvas"
        eyebrow="On the handheld"
        title="Every task the floor does."
        lead="Receiving, putaway, picking, packing, counting, transfers, returns and work orders — each a focused screen that checks every scan."
        features={[
          { icon: 'barcode', title: 'Any way to scan', body: 'Built-in scanners, the phone’s camera or typing — all checked the same way, instantly.' },
          { icon: 'camera', title: 'Reads paperwork', body: 'Photograph a delivery note or label and the receipt fills itself in, ready to check.' },
          { icon: 'lock', title: 'Badge in, badge out', body: 'Operators badge in to a shift with a PIN. Each device is enrolled and can be revoked remotely.' },
          { icon: 'globe', title: 'English and Spanish', body: 'Each operator chooses their language, and dates on labels are read the way their country prints them.' },
          { icon: 'sparkle', title: 'The assistant, in your pocket', body: 'Supervisors ask about the floor from the handheld, wherever they’re standing.' },
          { icon: 'eye', title: 'Accessible', body: 'Large type that follows the phone’s settings, never colour alone, and big tap targets for gloved hands.' },
        ]}
      />

      <ClosingCta title="Put it in your team’s hands." lead="We’ll set up a device for your demo." />
    </>
  );
}
