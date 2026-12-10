import { Resend } from 'resend';

import { checkDemoRequest, demoEmail } from '@/lib/demo-request';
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

const MAX_BODY_BYTES = 16 * 1024;
const FALLBACK = `Please try again, or write to ${SITE.contactEmail}.`;

function answer(status: number, body: { ok: boolean; problem?: string }) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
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

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return answer(413, { ok: false, problem: 'That message is too long. Please shorten it.' });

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
