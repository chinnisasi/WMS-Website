'use client';

import { useState } from 'react';

import { COUNTRIES, KINDS, LIMITS, SITES, checkDemoRequest } from '@/lib/demo-request';
import { SITE } from '@/lib/site';

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'failed'; problem: string };

/**
 * The demo request. Posts to /api/demo, which emails the sales inbox through
 * Resend. On failure the form keeps what was typed and says what to do.
 */
export function ContactForm() {
  const [state, setState] = useState<State>({ kind: 'idle' });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.kind === 'sending') return;
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const typed = {
      name: get('name'),
      company: get('company'),
      email: get('email'),
      country: get('country'),
      sites: get('sites'),
      kind: get('kind'),
      message: get('message'),
    };
    // Story iv-1 (D20) — the same check the server runs, here first: a problem
    // is shown at once, with the same words, and nothing is sent.
    const checked = checkDemoRequest(typed);
    if (!checked.ok) {
      setState({ kind: 'failed', problem: checked.problem });
      return;
    }
    setState({ kind: 'sending' });
    try {
      const res = await fetch('/api/demo/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...checked.request, website: get('website') }),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; problem?: string } | null;
      if (res.ok && body?.ok) setState({ kind: 'sent' });
      else setState({ kind: 'failed', problem: body?.problem ?? `We couldn’t send your request just now. Please try again, or write to ${SITE.contactEmail}.` });
    } catch {
      setState({ kind: 'failed', problem: `We couldn’t reach our server. Check your connection and try again, or write to ${SITE.contactEmail}.` });
    }
  }

  const field = 'mt-1.5 w-full rounded-xl border border-[#86868b] bg-white px-4 py-3 text-[17px] outline-none transition focus:border-link focus:ring-4 focus:ring-link/15';
  const label = 'block text-[14px] font-medium';

  if (state.kind === 'sent') {
    return (
      <div className="rise self-start rounded-[28px] bg-white p-10 text-center" role="status">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#16794c] text-[24px] text-white">✓</div>
        <h2 className="mt-5 text-[28px] font-semibold tracking-tight">Thanks — your request is in.</h2>
        <p className="mt-3 text-[17px] text-ink-2">We’ll reply within one working day to arrange a time.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rise relative space-y-5 self-start rounded-[28px] bg-white p-8 sm:p-10" style={{ animationDelay: '160ms' }}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" required maxLength={LIMITS.name} autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Company
          <input name="company" required maxLength={LIMITS.company} autoComplete="organization" className={field} />
        </label>
      </div>
      <label className={label}>
        Work email
        <input name="email" type="email" required maxLength={LIMITS.email} autoComplete="email" className={field} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Country
          <select name="country" required className={field} defaultValue="">
            <option value="" disabled>
              Choose…
            </option>
            {COUNTRIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Warehouses
          <select name="sites" className={field} defaultValue="1">
            {SITES.map((n) => (
              <option key={n} value={n}>
                {n === '6+' ? '6 or more' : n}
              </option>
            ))}
          </select>
        </label>
      </div>
      <fieldset>
        <legend className={label}>We are</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {KINDS.map((k, i) => (
            <label key={k} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-black/10 px-4 py-3 text-[15px] has-[:checked]:border-link has-[:checked]:bg-link/5">
              <input type="radio" name="kind" value={k} defaultChecked={i === 0} className="accent-[#0066cc]" />
              {k}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={label}>
        What would you like to see? <span className="font-normal text-ink-2">(optional)</span>
        <textarea name="message" rows={4} maxLength={LIMITS.message} className={field} />
      </label>
      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.kind === 'failed' && (
        <p role="alert" className="rounded-xl bg-[#fff2f0] px-4 py-3 text-[15px] text-[#b3261e]">
          {state.problem}
        </p>
      )}
      <button
        type="submit"
        disabled={state.kind === 'sending'}
        className="w-full rounded-full bg-link py-3.5 text-[17px] font-medium text-white transition hover:bg-[#0077ed] disabled:cursor-wait disabled:opacity-70"
      >
        {state.kind === 'sending' ? 'Sending…' : 'Request a demo'}
      </button>
      <p className="text-center text-[12px] text-ink-2">We use these details only to arrange your demo.</p>
    </form>
  );
}
