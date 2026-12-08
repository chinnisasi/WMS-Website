'use client';

import { useState } from 'react';

import { SITE } from '@/lib/site';

/**
 * The demo request. The site is static, so the form composes an email to the
 * sales inbox; swap `onSubmit` for a form endpoint when one exists.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const body = [
      `Name: ${get('name')}`,
      `Company: ${get('company')}`,
      `Work email: ${get('email')}`,
      `Country: ${get('country')}`,
      `We are: ${get('kind')}`,
      `Warehouses: ${get('sites')}`,
      '',
      get('message'),
    ].join('\n');
    window.location.href = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(`Demo request — ${get('company')}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = 'mt-1.5 w-full rounded-xl border border-[#86868b] bg-white px-4 py-3 text-[17px] outline-none transition focus:border-link focus:ring-4 focus:ring-link/15';
  const label = 'block text-[14px] font-medium';

  if (sent) {
    return (
      <div className="rise self-start rounded-[28px] bg-white p-10 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#16794c] text-[24px] text-white">✓</div>
        <h2 className="mt-5 text-[28px] font-semibold tracking-tight">Your email is ready to send.</h2>
        <p className="mt-3 text-[17px] text-ink-2">
          Send it from your mail app and we’ll reply within one working day. Nothing opened? Write to{' '}
          <a href={`mailto:${SITE.contactEmail}`} className="text-link hover:underline">
            {SITE.contactEmail}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rise space-y-5 self-start rounded-[28px] bg-white p-8 sm:p-10" style={{ animationDelay: '160ms' }}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Company
          <input name="company" required autoComplete="organization" className={field} />
        </label>
      </div>
      <label className={label}>
        Work email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Country
          <select name="country" required className={field} defaultValue="">
            <option value="" disabled>
              Choose…
            </option>
            <option>United Kingdom</option>
            <option>United States</option>
            <option>India</option>
            <option>Somewhere else</option>
          </select>
        </label>
        <label className={label}>
          Warehouses
          <select name="sites" className={field} defaultValue="1">
            <option value="1">1</option>
            <option value="2–5">2–5</option>
            <option value="6+">6 or more</option>
          </select>
        </label>
      </div>
      <fieldset>
        <legend className={label}>We are</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {['A 3PL', 'A brand with its own warehouse'].map((k, i) => (
            <label key={k} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-black/10 px-4 py-3 text-[15px] has-[:checked]:border-link has-[:checked]:bg-link/5">
              <input type="radio" name="kind" value={k} defaultChecked={i === 0} className="accent-[#0066cc]" />
              {k}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={label}>
        What would you like to see? <span className="font-normal text-ink-2">(optional)</span>
        <textarea name="message" rows={4} className={field} />
      </label>
      <button type="submit" className="w-full rounded-full bg-link py-3.5 text-[17px] font-medium text-white transition hover:bg-[#0077ed]">
        Request a demo
      </button>
      <p className="text-center text-[12px] text-ink-2">We use these details only to arrange your demo.</p>
    </form>
  );
}
