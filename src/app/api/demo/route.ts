import { Resend } from 'resend';

import { MAX_BODY_BYTES, checkDemoRequest, clientIp, createRateLimiter, demoEmail, readBodyCapped, tooManyWords } from '@/lib/demo-request';
import { SITE } from '@/lib/site';

/**
 * POST /api/demo — the demo request form. Checks the request again on the
 * server, then sends it to the sales inbox through Resend with Reply-To set
 * to the visitor, so answering is one click.
 *
 * Env (Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY   required — a Resend API key with send access
 *   DEMO_TO_EMAIL    where requests go (default info@chillexion.com)
 *   DEMO_FROM_EMAIL  sender on a domain verified in Resend
 *                    (default "OptivaWMS <demo@optivawms.com>")
 *
 * No confirmation email goes to the visitor: the form would then send mail to
 * any address typed into it, which spammers use. The page confirms instead.
 */

const FALLBACK = `Please try again, or write to ${SITE.contactEmail}.`;
const TOO_LONG = 'That message is too long. Please shorten it.';

// Story iv-1 (D20) — at most 5 requests an hour per client IP, best effort:
// kept in this instance's memory (a cold start or another instance starts
// afresh). No new service or setting.
const takeRequest = createRateLimiter();

function answer(status: number, body: { ok: boolean; problem?: string }, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

// Same-site posts only: a page on another site can't make our server send mail.
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return answer(403, { ok: false, problem: 'This form can only be sent from our website.' });

  const ip = clientIp(request.headers);
  const takenAt = Date.now();
  const rate = takeRequest(ip, takenAt);
  if (!rate.ok) {
    return answer(429, { ok: false, problem: tooManyWords(SITE.contactEmail) }, { 'Retry-After': String(rate.retryAfterSeconds) });
  }

  const response = await handle(request);
  // A failure on our side (5xx: the mail provider, a missing key) gives the
  // visitor's slot back — they should not run out of tries for our fault.
  if (response.status >= 500) takeRequest.giveBack(ip, takenAt);
  return response;
}

async function handle(request: Request): Promise<Response> {
  // The cap is counted in bytes: a declared length over it is refused before
  // the body is read, and the body is read as a stream with a running byte
  // count, so a chunked body with no Content-Length stops at the cap too.
  const declared = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return answer(413, { ok: false, problem: TOO_LONG });
  const body = await readBodyCapped(request.body, MAX_BODY_BYTES);
  if (!body.ok) return answer(413, { ok: false, problem: TOO_LONG });
  const raw = body.text;

  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return answer(400, { ok: false, problem: FALLBACK });
  }

  // Honeypot: people never see the "website" field; bots fill it in. Pretend it worked.
  if (input && typeof input === 'object' && String((input as Record<string, unknown>).website ?? '').trim()) {
    return answer(200, { ok: true });
  }

  const checked = checkDemoRequest(input);
  if (!checked.ok) return answer(400, { ok: false, problem: checked.problem });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('demo request: RESEND_API_KEY is not set');
    return answer(503, { ok: false, problem: `We couldn't send your request just now. ${FALLBACK}` });
  }

  const to = process.env.DEMO_TO_EMAIL || 'info@chillexion.com';
  const from = process.env.DEMO_FROM_EMAIL || `${SITE.name} <demo@${SITE.host}>`;
  const mail = demoEmail(checked.request, SITE.name);

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: to.split(',').map((s) => s.trim()).filter(Boolean),
      replyTo: checked.request.email,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    });
    if (error) {
      console.error('demo request: Resend refused the send', error.name, error.message);
      return answer(502, { ok: false, problem: `We couldn't send your request just now. ${FALLBACK}` });
    }
  } catch (e) {
    console.error('demo request: Resend could not be reached', e instanceof Error ? e.message : e);
    return answer(502, { ok: false, problem: `We couldn't send your request just now. ${FALLBACK}` });
  }

  return answer(200, { ok: true });
}
