# OptivaWMS Website

The marketing website for OptivaWMS, the warehouse management software and its built-in AI assistant (also shown as OptivaWMS — `SITE.assistant`).

A Next.js site (App Router) styled with Tailwind CSS 4 and the Geist typeface — the same stack and visual language as the product (`wms-fe`). It is hosted on **Vercel**: every page is prerendered at build time, and the one server route, `POST /api/demo`, sends the demo request form to the sales inbox through **Resend**.

## Commands

Bun only — never npm, yarn or pnpm.

```bash
bun install
bun run dev        # http://localhost:3005
bun run lint
bun run typecheck
bun run test       # bun test — the demo request checks
bun run build      # production build
bun run start      # serve the build on :3005
```

## Pages

| Route | What it says |
| --- | --- |
| `/` | The headline: the warehouse that thinks with you. The AI conversation, six AI capabilities, the "AI proposes, a person confirms" rule, the platform, UK/US/India, integrations |
| `/ai/` | The AI assistant in depth: the live demo, AI receiving, all eleven capabilities, how we use AI |
| `/platform/` | Receive, inventory, pick-pack-ship, returns and work orders, recalls and compliance, integrations, reports |
| `/handheld/` | The floor app: offline with no scan lost, the four sync states, scan/camera/typing, English and Spanish |
| `/3pl/` | Clients kept apart, rate cards and billing, the client portal, local in each country |
| `/security/` | Isolation, the tamper-evident ledger, regional hosting, access, privacy tools |
| `/contact/` | The demo request form (posts to `/api/demo`) |

## Where things live

- `src/lib/site.ts` — the brand name, tagline, contact inbox, canonical URL and navigation. **Change the brand or the inbox here.**
- `src/lib/ai-features.ts` — the AI capabilities, in the order the site tells them.
- `src/components/chat-demo.tsx` — the self-playing assistant conversation (three scenes; plays only on screen; complete and still under reduced motion).
- `src/components/mocks.tsx` — product illustrations drawn in HTML (app window, phone, pick and receive screens) — no screenshots to go stale.
- `src/app/globals.css` — the design tokens, the AI gradient (used only on AI words and the AI glow), scroll reveal and motion, with `prefers-reduced-motion` honoured everywhere.

## Rules for copy

- Describe only what the product does today (check `docs/design/` in the meta repo before adding a claim).
- No codes, ids or internals in illustrations — names, numbers and words only, as in the product.
- Every AI claim keeps the product's rule: **AI proposes, a person confirms.**
- Don't claim certifications (SOC 2, ISO 27001) until they are held.

## Address and redirects

The one canonical address is **https://optivawms.com**. Every other host redirects there permanently, keeping the path and query:

| Visitor goes to | Gets |
| --- | --- |
| `optivawms.co.uk/…`, `www.optivawms.co.uk/…`, `www.optivawms.com/…` | `301` → `https://optivawms.com/…` |

- **Vercel** does it: add all four names under Project → Settings → Domains, with `optivawms.com` as the primary and the other three set to redirect to it (308/301). `next.config.ts` carries the same host redirects as a 301, so they hold even if a domain is added without the redirect setting.
- **DNS:** follow the records Vercel shows for each domain (an A record for the apex names, a CNAME for the `www.` names).
- **Belt and braces:** every page carries `<link rel="canonical">` on optivawms.com, the sitemap and robots.txt list only optivawms.com, and `layout.tsx` sends a visitor on any redirect host to the same path on .com before the page paints (in case the site is ever served there without the 301).

## Demo request emails (Resend)

`src/app/api/demo/route.ts` checks the request again on the server (`src/lib/demo-request.ts`), then sends it with Resend to the sales inbox, with **Reply-To set to the visitor** so answering is one click. Requests from other sites are refused (Origin check), a hidden honeypot field drops bot posts, and every field has a length limit. No confirmation email goes to the visitor — the form would otherwise send mail to any address typed into it; the page confirms instead.

Environment variables (Vercel → Project → Settings → Environment Variables; `.env.example` lists them):

| Variable | What |
| --- | --- |
| `RESEND_API_KEY` | Required. A Resend API key with sending access |
| `DEMO_TO_EMAIL` | Where requests go. Default `info@chillexion.com`; comma-separate for several |
| `DEMO_FROM_EMAIL` | The sender, on a domain verified in Resend. Default `OptivaWMS <demo@optivawms.com>` |

Without `RESEND_API_KEY` the form says it couldn't send and shows the contact address.

## Deploy to Vercel

1. Vercel → Add New → Project → import the `WMS-Website` GitHub repo. Framework: Next.js (detected). Install command `bun install`, build command `bun run build` (Vercel detects Bun from `bun.lock`).
2. Add the three environment variables above (Production and Preview).
3. Resend → Domains → add `optivawms.com` and create the DNS records it shows (SPF/DKIM), so mail from `demo@optivawms.com` is accepted and not marked as spam. Until then, set `DEMO_FROM_EMAIL` to `OptivaWMS <onboarding@resend.dev>` for testing — Resend then only delivers to your own Resend account's address.
4. Deploy, then add the domains (see Address and redirects).
5. Send a test request from `/contact/` and check it arrives at `DEMO_TO_EMAIL`.

## Before launch

- Confirm the sales inbox `hello@optivawms.com` exists (`SITE.contactEmail`).
- Verify `optivawms.com` in Resend and set the Vercel environment variables (see above).
