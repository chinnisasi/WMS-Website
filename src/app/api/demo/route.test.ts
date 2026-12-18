import { beforeAll, beforeEach, describe, expect, mock, test } from 'bun:test';

import { MAX_BODY_BYTES, RATE_LIMIT } from '@/lib/demo-request';

// The mail provider, stubbed: each test says whether the send works.
let sendResult: 'sent' | 'refused' | 'throws' = 'sent';
let sends = 0;
mock.module('resend', () => ({
  Resend: class {
    emails = {
      send: async () => {
        sends += 1;
        if (sendResult === 'throws') throw new Error('unreachable');
        if (sendResult === 'refused') return { error: { name: 'provider_error', message: 'down' } };
        return { error: null };
      },
    };
  },
}));

let POST: (request: Request) => Promise<Response>;

beforeAll(async () => {
  delete process.env.VERCEL;
  process.env.RESEND_API_KEY = 'test-key';
  ({ POST } = await import('./route'));
});

beforeEach(() => {
  sendResult = 'sent';
  sends = 0;
});

const valid = {
  name: 'Asha Rao',
  company: 'Blue Fern Logistics',
  email: 'asha@bluefern.co.uk',
  country: 'United Kingdom',
  sites: '1',
  kind: 'A 3PL',
  message: 'Returns and billing, please.',
};

function post(ip: string, body: BodyInit, headers: Record<string, string> = {}): Request {
  return new Request('https://optivawms.com/api/demo', {
    method: 'POST',
    headers: { origin: 'https://optivawms.com', host: 'optivawms.com', 'x-forwarded-for': ip, 'content-type': 'application/json', ...headers },
    body,
    // A stream body needs this in fetch's Request.
    ...(body instanceof ReadableStream ? { duplex: 'half' } : {}),
  } as RequestInit);
}

describe('story iv-1 (D20) — POST /api/demo', () => {
  test('a valid request is sent', async () => {
    const response = await POST(post('192.0.2.1', JSON.stringify(valid)));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(sends).toBe(1);
  });

  test('413 on a declared length over the cap, before the body is read', async () => {
    const response = await POST(post('192.0.2.2', JSON.stringify(valid), { 'content-length': String(MAX_BODY_BYTES + 1) }));
    expect(response.status).toBe(413);
    expect((await response.json()).problem).toBe('That message is too long. Please shorten it.');
    expect(sends).toBe(0);
  });

  test('413 on a streamed (chunked) body past the cap that declares no length', async () => {
    let pulled = 0;
    const endless = new ReadableStream<Uint8Array>({
      pull(controller) {
        pulled += 1;
        controller.enqueue(new TextEncoder().encode('x'.repeat(1024)));
      },
    });
    const request = post('192.0.2.3', endless);
    expect(request.headers.get('content-length')).toBeNull();
    const response = await POST(request);
    expect(response.status).toBe(413);
    expect(pulled).toBeLessThan(40);
    expect(sends).toBe(0);
  });

  test('429 with Retry-After and plain words once an IP has sent its hour’s requests', async () => {
    for (let i = 0; i < RATE_LIMIT; i += 1) expect((await POST(post('192.0.2.4', JSON.stringify(valid)))).status).toBe(200);
    const response = await POST(post('192.0.2.4', JSON.stringify(valid)));
    expect(response.status).toBe(429);
    expect(Number(response.headers.get('retry-after'))).toBeGreaterThan(0);
    expect((await response.json()).problem).toContain('write to hello@optivawms.com');
    // Another IP is apart.
    expect((await POST(post('192.0.2.5', JSON.stringify(valid)))).status).toBe(200);
  });

  test('off Vercel a spoofed left-hand x-forwarded-for entry buys no fresh bucket', async () => {
    for (let i = 0; i < RATE_LIMIT; i += 1) {
      expect((await POST(post(`10.9.9.${i}, 192.0.2.6`, JSON.stringify(valid)))).status).toBe(200);
    }
    expect((await POST(post('10.9.9.99, 192.0.2.6', JSON.stringify(valid)))).status).toBe(429);
  });

  test('a 5xx (mail provider down) gives the slot back', async () => {
    sendResult = 'refused';
    for (let i = 0; i < RATE_LIMIT + 2; i += 1) expect((await POST(post('192.0.2.7', JSON.stringify(valid)))).status).toBe(502);
    sendResult = 'throws';
    expect((await POST(post('192.0.2.7', JSON.stringify(valid)))).status).toBe(502);
    // None of those failures spent the visitor's hour.
    sendResult = 'sent';
    for (let i = 0; i < RATE_LIMIT; i += 1) expect((await POST(post('192.0.2.7', JSON.stringify(valid)))).status).toBe(200);
    expect((await POST(post('192.0.2.7', JSON.stringify(valid)))).status).toBe(429);
  });

  test('a 4xx (a bad request) still spends the slot', async () => {
    for (let i = 0; i < RATE_LIMIT; i += 1) expect((await POST(post('192.0.2.8', '{not json'))).status).toBe(400);
    expect((await POST(post('192.0.2.8', JSON.stringify(valid)))).status).toBe(429);
  });
});
