import type { Metadata } from 'next';

import { ContactForm } from '@/components/contact-form';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/contact/' },
  title: 'Book a demo',
  description: `See ${SITE.name} and ${SITE.assistant} with your own SKUs, clients and questions in a 30-minute demo.`,
};

export default function ContactPage() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1024px] gap-16 px-6 lg:grid-cols-2">
        <div>
          <p className="rise text-[19px] font-semibold">
            <span className="ai-text">Book a demo</span>
          </p>
          <h1 className="rise mt-3 text-[48px] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[64px]" style={{ animationDelay: '80ms' }}>
            See it with your own warehouse.
          </h1>
          <p className="rise mt-6 text-[19px] leading-[1.5] text-ink-2 sm:text-[21px]" style={{ animationDelay: '160ms' }}>
            Thirty minutes. Your SKUs, your clients, your questions for the assistant. No slides.
          </p>
          <ul className="rise mt-10 space-y-4 text-[17px]" style={{ animationDelay: '240ms' }}>
            {['A tour of receiving to dispatch, on the web and the handheld', `${SITE.assistant} answering questions about your operation`, 'Billing and the client portal, if you run a 3PL', 'Pricing for your sites and volumes'].map((x) => (
              <li key={x} className="flex gap-3">
                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] text-white">✓</span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
