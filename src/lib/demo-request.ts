/**
 * The demo request: its fields, their limits and the check both the form and
 * the server run. The server never trusts the browser's check — it runs this
 * again before anything is sent.
 */

import { COUNTRIES } from './countries';

export { COUNTRIES };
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

// ── The product's email rule (story iv-1, D20) ───────────────────────────────
// A small local copy of `emailClean` / `emailProblem` from the product's
// input-sanity module (wms-be `src/shared/primitives/input-sanity.ts`, mirrored
// in wms-fe and wms-mobile `src/lib/input-sanity.ts`). The site does not share
// the product's vectors, so keep this in step by hand if that rule changes.
const EMAIL_ASCII = /^[\x21-\x7e]+$/;
/** A pragmatic mirror of class-validator's `isEmail` (no UTF-8 local part, a dotted domain). */
const EMAIL_SHAPE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

/** Trimmed and lower-cased — the product's stored form of an email address. */
export function emailClean(value: string): string {
  return value.trim().toLowerCase();
}

/** Whether a cleaned address meets the product's rule (at most 254, printable ASCII, the isEmail shape). */
export function emailOk(value: string): boolean {
  return value !== '' && value.length <= LIMITS.email && EMAIL_ASCII.test(value) && EMAIL_SHAPE.test(value);
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * A one-line field (name, company — the company lands in the subject line):
 * every control character (C0, DEL, C1 — CR, LF, TAB and NEL among them) and
 * the Unicode line and paragraph separators (U+2028, U+2029) are dropped —
 * those that break a line become a space, so words stay apart — and runs of
 * spaces collapse to one.
 */
export function oneLine(value: string): string {
  let out = '';
  for (const ch of value) {
    const cp = ch.codePointAt(0) as number;
    if (LINE_BREAKS.has(cp)) out += ' ';
    else if (!isControl(cp)) out += ch;
  }
  return out.replace(/ {2,}/g, ' ').trim();
}

/** CR, LF, TAB, VT, FF, NEL and the Unicode line and paragraph separators. */
const LINE_BREAKS = new Set([0x0d, 0x0a, 0x09, 0x0b, 0x0c, 0x85, 0x2028, 0x2029]);

/** A C0 or C1 control, or DEL. */
function isControl(cp: number): boolean {
  return cp < 0x20 || (cp >= 0x7f && cp <= 0x9f);
}

/** The message: Windows line ends become a newline; every other control but newline and tab is dropped. */
function multiLine(value: string): string {
  let out = '';
  for (const ch of value.replace(/\r\n?/g, '\n')) {
    const cp = ch.codePointAt(0) as number;
    if (cp === 0x0a || cp === 0x09 || !isControl(cp)) out += ch;
  }
  return out.trim();
}

function oneOf<T extends readonly string[]>(list: T, value: string): value is T[number] {
  return (list as readonly string[]).includes(value);
}

export function checkDemoRequest(input: unknown): DemoCheck {
  const body = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const name = oneLine(text(body.name));
  const company = oneLine(text(body.company));
  const email = emailClean(text(body.email));
  const country = text(body.country);
  const sites = text(body.sites);
  const kind = text(body.kind);
  const message = multiLine(text(body.message));

  if (!name) return { ok: false, problem: 'Please tell us your name.' };
  if (name.length > LIMITS.name) return { ok: false, problem: `Your name can be up to ${LIMITS.name} characters.` };
  if (!company) return { ok: false, problem: 'Please tell us your company.' };
  if (company.length > LIMITS.company) return { ok: false, problem: `The company name can be up to ${LIMITS.company} characters.` };
  if (!emailOk(email)) return { ok: false, problem: 'Please give a work email we can reply to, like name@company.com.' };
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

// ── Whole-request guards (story iv-1, D20) ───────────────────────────────────

/** The request body's ceiling, in bytes (UTF-8), not characters. */
export const MAX_BODY_BYTES = 16 * 1024;

/** A body's size in UTF-8 bytes. */
export function utf8Bytes(raw: string): number {
  return new TextEncoder().encode(raw).length;
}

/** Requests one client IP may send in a rolling hour. */
export const RATE_LIMIT = 5;
export const RATE_WINDOW_MS = 60 * 60 * 1000;
/** A ceiling on the addresses remembered, so the map cannot grow without end. */
const RATE_MAX_KEYS = 10_000;

/**
 * The client's IP, for the rate limit.
 *
 * - On Vercel (`VERCEL` set): Vercel's `x-vercel-forwarded-for`, else the
 *   first entry of `x-forwarded-for` — Vercel's edge writes these itself, so
 *   the first entry is the real client.
 * - Anywhere else: the RIGHT-most `x-forwarded-for` entry — the one the last
 *   proxy in front of us added. A client can put anything in the header's
 *   left-hand entries (and send its own `x-vercel-forwarded-for`), which would
 *   give it a fresh bucket per request.
 * - No header: `unknown` (every such request then shares a bucket).
 */
export function clientIp(headers: Headers, env: Readonly<Record<string, string | undefined>> = process.env): string {
  const forwarded = (headers.get('x-forwarded-for') ?? '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
  if (env.VERCEL) {
    const vercel = headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
    if (vercel) return vercel;
    return forwarded[0] ?? 'unknown';
  }
  return forwarded[forwarded.length - 1] ?? 'unknown';
}

export type BodyRead = { ok: true; text: string } | { ok: false; tooLarge: true };

/**
 * A request body read as a stream with a running byte count, stopping (and
 * cancelling the stream) as soon as it passes `maxBytes` — a chunked body
 * that declares no Content-Length is never buffered whole. Decoded as UTF-8
 * the way `Request.text()` decodes it.
 */
export async function readBodyCapped(body: ReadableStream<Uint8Array> | null, maxBytes: number): Promise<BodyRead> {
  if (body === null) return { ok: true, text: '' };
  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => undefined);
      return { ok: false, tooLarge: true };
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let at = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, at);
    at += chunk.byteLength;
  }
  return { ok: true, text: new TextDecoder().decode(bytes) };
}

export type RateDecision = { ok: true } | { ok: false; retryAfterSeconds: number };

/**
 * A best-effort limit of `RATE_LIMIT` requests per rolling hour per client IP.
 * Kept in memory, per server instance — a cold start or another instance
 * starts afresh. No new service or setting; it only slows a script down.
 */
export function createRateLimiter(limit = RATE_LIMIT, windowMs = RATE_WINDOW_MS) {
  const hits = new Map<string, number[]>();
  /**
   * Hands back the slot `take(key, at)` spent — for a request that failed on
   * our side (the mail provider down), which the visitor should not pay for.
   */
  function giveBack(key: string, at: number): void {
    const recent = hits.get(key);
    if (recent === undefined) return;
    const index = recent.lastIndexOf(at);
    if (index === -1) return;
    recent.splice(index, 1);
    if (recent.length === 0) hits.delete(key);
  }
  function take(key: string, now: number): RateDecision {
    const recent = (hits.get(key) ?? []).filter((at) => now - at < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      const oldest = recent[0] ?? now;
      return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)) };
    }
    recent.push(now);
    hits.delete(key);
    hits.set(key, recent);
    // The oldest-touched addresses go first once the map is full.
    while (hits.size > RATE_MAX_KEYS) {
      const first = hits.keys().next().value;
      if (first === undefined) break;
      hits.delete(first);
    }
    return { ok: true };
  }
  return Object.assign(take, { giveBack });
}

/** The 429's words — plain, with the address to write to instead. */
export function tooManyWords(contactEmail: string): string {
  return `You've sent several requests in the last hour. Please try again later, or write to ${contactEmail}.`;
}
