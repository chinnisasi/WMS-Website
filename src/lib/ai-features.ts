import type { IconName } from '@/components/icon';

/**
 * The AI capabilities, in the order the site tells them. Every one of these is
 * built in the product (ChatWMS stories cw-1 … cw-13); the copy describes what a
 * person experiences, never how it is wired.
 */
export type AiFeature = {
  id: string;
  title: string;
  lead: string;
  body: string;
  ask?: string;
  icon: IconName;
};

export const AI_FEATURES: AiFeature[] = [
  {
    id: 'ask',
    title: 'Ask your warehouse anything.',
    lead: 'In plain words.',
    body: 'Which orders miss today’s cutoff? How much of Brand A’s stock expires this month? The answer streams back in seconds — as tables and charts drawn from your live data, with the next questions already suggested.',
    ask: 'Which orders are at risk of missing today’s cutoff?',
    icon: 'sparkle',
  },
  {
    id: 'act',
    title: 'Act from the conversation.',
    lead: 'AI proposes. You confirm.',
    body: 'When the answer is “release that wave” or “hold that lot”, the assistant lays out an action card with exactly what will change. Nothing happens until a person taps confirm — and every action is switched off until the owner turns it on.',
    ask: 'Put lot B-2291 on QC hold.',
    icon: 'check',
  },
  {
    id: 'why',
    title: 'Every number, explained.',
    lead: 'Why is this what it is?',
    body: 'Point at a stock figure, a variance or an invoice line and ask why. The assistant walks the history behind it step by step — each step linked to the real receipt, pick or count it came from.',
    ask: 'Why does bin A-04-02 show 46 units?',
    icon: 'question',
  },
  {
    id: 'unbilled',
    title: 'Find work you did but never billed.',
    lead: 'Revenue, recovered.',
    body: 'Labour with no card line. A client using a service their rate card forgets. Returns and re-boxing never charged. The checks are exact; the assistant explains each gap and drafts the charge for you to approve.',
    ask: 'What did we do for Brand B last month that we didn’t bill?',
    icon: 'coins',
  },
  {
    id: 'receiving',
    title: 'Receiving that reads the paperwork.',
    lead: 'Point. Shoot. Matched.',
    body: 'Photograph the invoice, packing list or product label on the handheld. SKUs, quantities, batches and expiry dates are read and matched to the purchase order — mismatches flagged before anything is booked. Offline? It falls back to scanning, and nothing is lost.',
    icon: 'camera',
  },
  {
    id: 'cutoff',
    title: 'See the cutoff miss before it happens.',
    lead: 'Hours of work. Hours left.',
    body: 'Supervisors see the orders at risk, the work remaining against the time remaining, and tomorrow’s volume per client from channel history — early enough to do something about it.',
    icon: 'clock',
  },
  {
    id: 'recall',
    title: 'A recall, from the supplier’s notice.',
    lead: 'Paste it. We’ll draft the rest.',
    body: 'Paste the notice. The assistant pulls out the lots and dates, finds every affected bin, order, brand and end customer, and drafts the recall and the notices. A person reviews and starts it.',
    icon: 'flag',
  },
  {
    id: 'damage',
    title: 'Damage becomes a claim, not a note.',
    lead: 'Photos in. Claim pack out.',
    body: 'Damage photos taken at receipt are classified on the spot, a QC hold is suggested, and the carrier or vendor claim pack is assembled — ready to send.',
    icon: 'shield',
  },
  {
    id: 'counts',
    title: 'Cycle counts go where the errors are.',
    lead: 'Count smarter, not more.',
    body: 'Bins likely to be wrong are predicted from count history and stock movement, and counted first. It scores bins — never people.',
    icon: 'grid',
  },
  {
    id: 'quote',
    title: 'Quote a prospect in an hour.',
    lead: 'From order history to rate card.',
    body: 'Upload a prospect’s order history. Personal data is stripped on the way in; cost, space and labour are simulated from your own assumptions, and a rate card is suggested.',
    icon: 'doc',
  },
  {
    id: 'portal',
    title: 'Your clients can ask, too.',
    lead: 'An assistant in the client portal.',
    body: 'Brands ask about their own stock, orders and shipments in the portal — and only ever see their own. Fewer emails to your team, faster answers for theirs.',
    icon: 'chat',
  },
];
