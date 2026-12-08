# OptivaWMS Website

The marketing website for OptivaWMS, the warehouse management software, and its AI assistant, ChatWMS.

A fully static Next.js site (App Router, `output: 'export'`) styled with Tailwind CSS 4 and the Geist typeface — the same stack and visual language as the product (`wms-fe`). `bun run build` writes plain HTML, CSS and JS to `out/`, which any static host can serve (S3 + CloudFront, Netlify, GitHub Pages, nginx).

## Commands

Bun only — never npm, yarn or pnpm.

```bash
bun install
bun run dev        # http://localhost:3005
bun run lint
bun run typecheck
bun run build      # static export to out/
bun run start      # serve out/ on :3005
```

## Pages

| Route | What it says |
| --- | --- |
| `/` | The headline: the warehouse that thinks with you. The AI conversation, six AI capabilities, the "AI proposes, a person confirms" rule, the platform, UK/US/India, integrations |
| `/ai/` | ChatWMS in depth: the live demo, AI receiving, all eleven capabilities, how we use AI |
| `/platform/` | Receive, inventory, pick-pack-ship, returns and work orders, recalls and compliance, integrations, reports |
| `/handheld/` | The floor app: offline with no scan lost, the four sync states, scan/camera/typing, English and Spanish |
| `/3pl/` | Clients kept apart, rate cards and billing, the client portal, local in each country |
| `/security/` | Isolation, the tamper-evident ledger, regional hosting, access, privacy tools |
| `/contact/` | The demo request form |

## Where things live

- `src/lib/site.ts` — the brand name, tagline, contact inbox, canonical URL and navigation. **Change the brand or the inbox here.**
- `src/lib/ai-features.ts` — the AI capabilities, in the order the site tells them.
- `src/components/chat-demo.tsx` — the self-playing ChatWMS conversation (three scenes; plays only on screen; complete and still under reduced motion).
- `src/components/mocks.tsx` — product illustrations drawn in HTML (app window, phone, pick and receive screens) — no screenshots to go stale.
- `src/app/globals.css` — the design tokens, the AI gradient (used only on AI words and the AI glow), scroll reveal and motion, with `prefers-reduced-motion` honoured everywhere.

## Rules for copy

- Describe only what the product does today (check `docs/design/` in the meta repo before adding a claim).
- No codes, ids or internals in illustrations — names, numbers and words only, as in the product.
- Every AI claim keeps the product's rule: **AI proposes, a person confirms.**
- Don't claim certifications (SOC 2, ISO 27001) until they are held.

## Before launch

- Set the real domain in `SITE.url` and the real sales inbox in `SITE.contactEmail` (both placeholders today).
- The demo form opens the visitor's mail app (static site); point it at a form endpoint if one is wanted.
