import { describe, expect, test } from 'bun:test';

import {
  MAX_BODY_BYTES,
  RATE_LIMIT,
  RATE_WINDOW_MS,
  checkDemoRequest,
  clientIp,
  createRateLimiter,
  readBodyCapped,
  demoEmail,
  emailClean,
  emailOk,
  oneLine,
  tooManyWords,
  utf8Bytes,
} from './demo-request';

const valid = {
  name: 'Asha Rao',
  company: 'Blue Fern Logistics',
  email: 'asha@bluefern.co.uk',
  country: 'United Kingdom',
  sites: '1',
  kind: 'A 3PL',
  message: 'Returns and billing, please.',
};

describe('story iv-1 (D20) — the demo request', () => {
  test('a valid request passes, its email cleaned the product way (trimmed, lower-cased)', () => {
    const checked = checkDemoRequest({ ...valid, email: '  Asha@BlueFern.co.uk ' });
    expect(checked).toEqual({ ok: true, request: { ...valid, email: 'asha@bluefern.co.uk' } } as never);
  });

  test("email follows the product's rule: the isEmail shape, printable ASCII, at most 254", () => {
    for (const bad of ['"x"<a@b.co>', 'a,b@c.d', 'name@company', 'name@@company.com', 'námé@company.com', 'a b@c.com', 'a@b.c']) {
      expect(emailOk(emailClean(bad))).toBe(false);
    }
    for (const good of ['name@company.com', 'first.last+tag@sub.example.co.uk', "o'brien@example.ie"]) {
      expect(emailOk(emailClean(good))).toBe(true);
    }
    expect(emailOk(`${'a'.repeat(64)}@${'b'.repeat(185)}.com`)).toBe(false);
    const refused = checkDemoRequest({ ...valid, email: 'a,b@c.d' });
    expect(refused).toEqual({ ok: false, problem: 'Please give a work email we can reply to, like name@company.com.' });
  });

  test('one-line fields drop every control and line-separator character', () => {
    expect(oneLine('Blue\r\nFern Logistics Ltd')).toBe('Blue Fern Logistics Ltd');
    expect(oneLine('Blue\u0000Fern\u0007\u0085Ltd\u009b')).toBe('BlueFern Ltd');
    expect(oneLine('  Asha \t  Rao  ')).toBe('Asha Rao');
    const checked = checkDemoRequest({ ...valid, company: 'Evil Bcc: x@y.z\r\nCorp' });
    expect(checked.ok && checked.request.company).toBe('Evil Bcc: x@y.z Corp');
    expect(checked.ok && demoEmail(checked.request, 'OptivaWMS').subject).toBe('Demo request — Evil Bcc: x@y.z Corp');
  });

  test('the message keeps its lines but drops other controls', () => {
    const checked = checkDemoRequest({ ...valid, message: 'Line one\r\nLine two\u0000\u0007\tend' });
    expect(checked.ok && checked.request.message).toBe('Line one\nLine two\tend');
  });

  test('the body cap is counted in bytes, not characters', () => {
    const emoji = '😀'.repeat(MAX_BODY_BYTES / 4 + 1);
    expect(emoji.length).toBeLessThan(MAX_BODY_BYTES);
    expect(utf8Bytes(emoji)).toBeGreaterThan(MAX_BODY_BYTES);
    expect(utf8Bytes('abc')).toBe(3);
  });

  test('the client IP on Vercel: Vercel header first, then the first x-forwarded-for entry', () => {
    const onVercel = { VERCEL: '1' };
    expect(clientIp(new Headers({ 'x-vercel-forwarded-for': '203.0.113.7', 'x-forwarded-for': '10.0.0.1' }), onVercel)).toBe('203.0.113.7');
    expect(clientIp(new Headers({ 'x-forwarded-for': '198.51.100.2, 10.0.0.1' }), onVercel)).toBe('198.51.100.2');
    expect(clientIp(new Headers(), onVercel)).toBe('unknown');
  });

  test('the client IP off Vercel: the right-most x-forwarded-for entry (the last proxy’s view) — spoofed headers buy no fresh bucket', () => {
    const elsewhere = {};
    expect(clientIp(new Headers({ 'x-forwarded-for': '1.2.3.4, 198.51.100.2' }), elsewhere)).toBe('198.51.100.2');
    expect(clientIp(new Headers({ 'x-forwarded-for': 'spoof-9, 198.51.100.2 ' }), elsewhere)).toBe('198.51.100.2');
    expect(clientIp(new Headers({ 'x-vercel-forwarded-for': '9.9.9.9', 'x-forwarded-for': '198.51.100.2' }), elsewhere)).toBe('198.51.100.2');
    expect(clientIp(new Headers({ 'x-vercel-forwarded-for': '9.9.9.9' }), elsewhere)).toBe('unknown');
    expect(clientIp(new Headers(), elsewhere)).toBe('unknown');
  });

  test('a slot given back (a failure on our side) is free again', () => {
    const take = createRateLimiter(2);
    const t0 = Date.parse('2026-12-16T10:00:00Z');
    expect(take('203.0.113.7', t0)).toEqual({ ok: true });
    expect(take('203.0.113.7', t0 + 1)).toEqual({ ok: true });
    expect(take('203.0.113.7', t0 + 2).ok).toBe(false);
    take.giveBack('203.0.113.7', t0 + 1);
    expect(take('203.0.113.7', t0 + 3)).toEqual({ ok: true });
    // Giving back a slot never taken changes nothing.
    take.giveBack('203.0.113.7', t0 + 999);
    expect(take('203.0.113.7', t0 + 4).ok).toBe(false);
  });

  test('the body is read as a stream and stops past the cap (no Content-Length needed)', async () => {
    const stream = (parts: string[]) =>
      new ReadableStream<Uint8Array>({
        start(controller) {
          for (const part of parts) controller.enqueue(new TextEncoder().encode(part));
          controller.close();
        },
      });
    expect(await readBodyCapped(stream(['{"a":', '"é"}']), 100)).toEqual({ ok: true, text: '{"a":"é"}' });
    expect(await readBodyCapped(stream(['x'.repeat(60), 'y'.repeat(60)]), 100)).toEqual({ ok: false, tooLarge: true });
    // Counted in bytes: 26 two-byte letters are 52 bytes.
    expect(await readBodyCapped(stream(['é'.repeat(26)]), 51)).toEqual({ ok: false, tooLarge: true });
    expect(await readBodyCapped(null, 100)).toEqual({ ok: true, text: '' });
    // A stream that never ends is cancelled at the cap, not read to the end.
    let pulled = 0;
    const endless = new ReadableStream<Uint8Array>({
      pull(controller) {
        pulled += 1;
        controller.enqueue(new Uint8Array(1024));
      },
    });
    expect(await readBodyCapped(endless, 16 * 1024)).toEqual({ ok: false, tooLarge: true });
    expect(pulled).toBeLessThan(40);
  });

  test('5 requests an hour per IP; the sixth waits; another IP is apart; the hour rolls', () => {
    const take = createRateLimiter();
    const t0 = Date.parse('2026-12-16T10:00:00Z');
    for (let i = 0; i < RATE_LIMIT; i += 1) expect(take('203.0.113.7', t0 + i * 1000)).toEqual({ ok: true });
    const sixth = take('203.0.113.7', t0 + 10_000);
    expect(sixth.ok).toBe(false);
    expect(!sixth.ok && sixth.retryAfterSeconds).toBe(3600 - 10);
    expect(take('198.51.100.2', t0 + 10_000)).toEqual({ ok: true });
    expect(take('203.0.113.7', t0 + RATE_WINDOW_MS)).toEqual({ ok: true });
  });

  test('the 429 words are plain and give the address to write to', () => {
    expect(tooManyWords('hello@optivawms.com')).toBe(
      "You've sent several requests in the last hour. Please try again later, or write to hello@optivawms.com.",
    );
  });
});
