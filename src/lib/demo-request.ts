/**
 * The demo request: its fields, their limits and the check both the form and
 * the server run. The server never trusts the browser's check — it runs this
 * again before anything is sent.
 */

export const COUNTRIES = ['United Kingdom', 'United States', 'India', 'Somewhere else'] as const;
export const SITES = ['1', '2–5', '6+'] as const;
export const KINDS = ['A 3PL', 'A brand with its own warehouse'] as const;

export const LIMITS = { name: 120, company: 160, email: 254, message: 2000 } as const;

export type DemoRequest = {
  name: string;
  company: string;
  email: string;
  country: (typeof COUNTRIES)[number];
  sites: (typeof SITES)[number];
  kind: (typeof KINDS)[number];
  message: string;
};

export type DemoCheck = { ok: true; request: DemoRequest } | { ok: false; problem: string };

// Deliberately simple: one @, something either side, a dot in the domain, no spaces.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

// Header injection guard for anything that lands in the subject line.
function oneLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ');
}

function oneOf<T extends readonly string[]>(list: T, value: string): value is T[number] {
  return (list as readonly string[]).includes(value);
}

export function checkDemoRequest(input: unknown): DemoCheck {
  const body = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const name = oneLine(text(body.name));
  const company = oneLine(text(body.company));
  const email = text(body.email);
  const country = text(body.country);
  const sites = text(body.sites);
  const kind = text(body.kind);
  const message = text(body.message);

  if (!name) return { ok: false, problem: 'Please tell us your name.' };
  if (name.length > LIMITS.name) return { ok: false, problem: `Your name can be up to ${LIMITS.name} characters.` };
  if (!company) return { ok: false, problem: 'Please tell us your company.' };
  if (company.length > LIMITS.company) return { ok: false, problem: `The company name can be up to ${LIMITS.company} characters.` };
  if (!email || email.length > LIMITS.email || !EMAIL.test(email)) return { ok: false, problem: 'Please give a work email we can reply to.' };
  if (!oneOf(COUNTRIES, country)) return { ok: false, problem: 'Please choose your country.' };
  if (!oneOf(SITES, sites)) return { ok: false, problem: 'Please choose how many warehouses you run.' };
  if (!oneOf(KINDS, kind)) return { ok: false, problem: 'Please say whether you are a 3PL or a brand.' };
  if (message.length > LIMITS.message) return { ok: false, problem: `The message can be up to ${LIMITS.message} characters.` };

  return { ok: true, request: { name, company, email, country, sites, kind, message } };
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}

/** The email the sales inbox receives. Reply goes straight to the visitor. */
export function demoEmail(r: DemoRequest, brand: string) {
  const rows: [string, string][] = [
    ['Name', r.name],
    ['Company', r.company],
    ['Work email', r.email],
    ['Country', r.country],
    ['We are', r.kind],
    ['Warehouses', r.sites === '6+' ? '6 or more' : r.sites],
  ];
  const subject = `Demo request — ${r.company}`;
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), '', r.message || '(no message)', '', `Sent from the ${brand} website. Reply to this email to answer ${r.name}.`].join('\n');
  const html = `<div style="font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;font-size:15px;color:#1d1d1f">
<h2 style="font-size:20px;margin:0 0 16px">New demo request</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#6e6e73;padding-right:16px">${k}</td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table>
<p style="margin:20px 0 6px;color:#6e6e73">What they would like to see</p>
<p style="margin:0;white-space:pre-wrap">${r.message ? escapeHtml(r.message) : '<em>No message</em>'}</p>
<p style="margin-top:24px;font-size:13px;color:#6e6e73">Sent from the ${escapeHtml(brand)} website. Reply to this email to answer ${escapeHtml(r.name)}.</p>
</div>`;
  return { subject, text, html };
}
