import type { Metadata } from 'next';

import { ChapterBar, FeatureBand, PageHero } from '@/components/feature-band';
import { AppWindow } from '@/components/mocks';
import { Reveal } from '@/components/reveal';
import { ClosingCta } from '@/components/section';

export const metadata: Metadata = {
  alternates: { canonical: '/platform/' },
  title: 'Platform',
  description: 'Receiving, putaway, inventory, picking, packing, shipping, returns, work orders, recalls and compliance — one warehouse system from the dock door to the carrier.',
};

const CHAPTERS = [
  { id: 'receive', label: 'Receive' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'outbound', label: 'Pick, pack & ship' },
  { id: 'returns', label: 'Returns & work orders' },
  { id: 'compliance', label: 'Recalls & compliance' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'insight', label: 'Reports' },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero eyebrow="The platform" title="From the dock door to the doorstep." lead="Every step of the warehouse in one system — on the web for the office, on the handheld for the floor, and in a portal for your clients." />
      <Reveal className="mx-auto max-w-[1100px] px-4 pb-24 sm:px-6">
        <AppWindow />
      </Reveal>

      <ChapterBar items={CHAPTERS} />

      <FeatureBand
        id="receive"
        tone="canvas"
        eyebrow="Receive & put away"
        title="Goods in, right first time."
        lead="Purchase orders, scan-based receiving and directed putaway — with every exception caught at the door, not discovered in the aisle."
        features={[
          { icon: 'inbound', title: 'Scan-based receiving', body: 'Receive against the purchase order by scan. Batches, serials and expiry dates captured as the goods arrive.' },
          { icon: 'check', title: 'Over-receipt approval', body: 'More arrived than was ordered? It waits for a manager’s approval instead of quietly inflating stock.' },
          { icon: 'shield', title: 'QC hold and release', body: 'Hold doubtful stock where it stands. Held units can’t be picked until someone releases them.' },
          { icon: 'camera', title: 'Damage photos', body: 'Photograph damage on the receipt line. The photos travel with the receipt and into the claim.' },
          { icon: 'box', title: 'Directed putaway', body: 'The handheld tells the operator where each pallet goes, and confirms it by scanning the bin.' },
          { icon: 'grid', title: 'Bins your way', body: 'Zones and bins that match your floor. Merge and retire bins without losing a unit of history.' },
        ]}
      />

      <FeatureBand
        id="inventory"
        eyebrow="Inventory"
        title="Stock you can prove."
        lead="Every movement is written once to an append-only ledger. The numbers on screen are the sum of what really happened — and you can trace any one of them back."
        features={[
          { icon: 'layers', title: 'An append-only ledger', body: 'Receipts, moves, picks, counts and adjustments are recorded as events and never overwritten.' },
          { icon: 'chart', title: 'Available to promise', body: 'Reservations and holds are taken into account, so sales channels only ever sell what can ship.' },
          { icon: 'doc', title: 'Batches, serials, expiry', body: 'Lot and serial tracking with expiry dates and shelf-life rules, first-expiry-first-out picking.' },
          { icon: 'refresh', title: 'Cycle counts', body: 'Count by bin, review variances, and approve adjustments — with AI pointing you at the bins most likely to be wrong.' },
          { icon: 'truck', title: 'Transfers', body: 'Move stock between warehouses with in-transit stock tracked on its way.' },
          { icon: 'inbound', title: 'Replenishment', body: 'Reorder points per warehouse raise alerts and draft purchase orders for a person to submit.' },
        ]}
      />

      <FeatureBand
        id="outbound"
        tone="canvas"
        eyebrow="Pick, pack & ship"
        title="Out the door, on time."
        lead="Orders flow from your channels into waves, picks, packing benches and carrier labels — with every scan checked along the way."
        features={[
          { icon: 'layers', title: 'Waves and picklists', body: 'Group orders into waves by cutoff, carrier or client, and send the picks to the handheld.' },
          { icon: 'barcode', title: 'Scan-verified picking', body: 'Each pick is confirmed by scan. Short picks are re-planned on the spot from other bins.' },
          { icon: 'box', title: 'Packing', body: 'A packing bench that checks every item into the carton and prints the label when it’s right.' },
          { icon: 'truck', title: 'Dispatch and labels', body: 'Carrier labels, manifests and tracking numbers for parcel carriers in the UK, the US and India.' },
          { icon: 'clock', title: 'Cutoff risk', body: 'See which orders could miss the carrier’s cutoff while there’s still time to save them.' },
          { icon: 'doc', title: 'Documents that comply', body: 'Invoices, e-way bills, commercial documents and customs data generated from what actually shipped.' },
        ]}
      />

      <FeatureBand
        id="returns"
        eyebrow="Returns & work orders"
        title="The work in between."
        lead="Returns, kitting, assembly and repacking — the jobs that eat margin when they live in spreadsheets."
        features={[
          { icon: 'refresh', title: 'Return authorisations', body: 'Authorise part of an order for return, line by line, with reasons and serials.' },
          { icon: 'check', title: 'Inspect and restock', body: 'Returned goods are inspected and either restocked, held or written off — every outcome recorded.' },
          { icon: 'wrench', title: 'Work orders', body: 'Assembly, disassembly, kitting and repacking for a client, staged at a work station on the handheld.' },
          { icon: 'doc', title: 'Recipes', body: 'Bills of materials that say what goes into each kit, so components and finished goods always balance.' },
          { icon: 'coins', title: 'Charged when finished', body: 'Each finished work order becomes a client charge — no re-keying into billing.' },
          { icon: 'camera', title: 'Damage claims', body: 'Damage becomes a carrier or vendor claim pack, with the photos and records attached.' },
        ]}
      />

      <FeatureBand
        id="compliance"
        tone="canvas"
        eyebrow="Recalls & compliance"
        title="Ready for the bad day."
        lead="When a supplier recalls a batch or a freezer fails, you need answers in minutes. They’re already in the ledger."
        features={[
          { icon: 'flag', title: 'Batch recalls', body: 'Block every affected lot in every warehouse at once. Picks, dispatch and receiving refuse it automatically.' },
          { icon: 'link', title: 'Full trace', body: 'From a lot to every bin, order, client and end customer it touched — and a report to close it out.' },
          { icon: 'thermo', title: 'Temperature excursions', body: 'Record an excursion and the affected stock goes on hold until it’s reviewed.' },
          { icon: 'key', title: 'Licences', body: 'The licences each country requires for food, pharma and more, with expiry reminders.' },
          { icon: 'doc', title: 'Food traceability', body: 'Traceability lot codes and the key data the US FDA can ask for — exported within 24 hours.' },
          { icon: 'shield', title: 'Dangerous goods', body: 'Dangerous goods rules for road and air carriers, checked before a label is printed.' },
        ]}
      />

      <FeatureBand
        id="integrations"
        eyebrow="Integrations"
        title="Plugged into your world."
        lead="Orders come in from your channels, labels go out to your carriers, and invoices land in your accounting."
        features={[
          { icon: 'plug', title: 'Sales channels', body: 'Shopify, Amazon, Walmart and Flipkart — orders in, stock levels out, with buffers you control.' },
          { icon: 'truck', title: 'Parcel carriers', body: 'UPS, FedEx and USPS; Royal Mail, DPD and Evri; Delhivery, Blue Dart and Ecom Express.' },
          { icon: 'doc', title: 'EDI for retail', body: 'X12 940, 945 and 856, GS1-128 carton labels and retailer compliance labels for US B2B.' },
          { icon: 'receipt', title: 'Accounting', body: 'VAT-ready exports for Xero, QuickBooks and Sage.' },
          { icon: 'link', title: 'Webhooks', body: 'Signed webhooks tell your clients’ systems the moment goods are received or dispatched.' },
          { icon: 'chat', title: 'Client emails', body: 'Receipt and dispatch emails to each client’s chosen contacts, automatically.' },
        ]}
      />

      <FeatureBand
        id="insight"
        tone="canvas"
        eyebrow="Reports"
        title="See the whole operation."
        lead="Live dashboards for the floor, service reports for your clients, and an audit trail for everything."
        features={[
          { icon: 'chart', title: 'Operational dashboard', body: 'Orders, throughput, fill rate and work at risk — today and over time.' },
          { icon: 'users', title: 'Client service reports', body: 'On-time dispatch, accuracy and turnaround per client, ready to share.' },
          { icon: 'eye', title: 'Audit trail', body: 'Who changed what, and when, across the whole account.' },
          { icon: 'sparkle', title: 'Ask instead', body: 'Any report you don’t have, ask the assistant for — it draws the table or chart on the spot.' },
          { icon: 'chat', title: 'Notifications', body: 'Alerts reach the person who can act on them, on the web and on the handheld.' },
          { icon: 'doc', title: 'Exports', body: 'Reports and registers download as spreadsheets when you need them elsewhere.' },
        ]}
      />

      <ClosingCta />
    </>
  );
}
