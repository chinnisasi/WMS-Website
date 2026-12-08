/**
 * Product illustrations drawn in HTML — crisp at every size, no screenshots to
 * go stale. They follow the product's own look (Apple neutrals, one blue) and,
 * like the product, never show codes or ids: names, numbers and words only.
 */

export function AppWindow({ className = '' }: { className?: string }) {
  const bars = [42, 58, 51, 66, 72, 61, 84, 78, 69, 88, 93, 81];
  return (
    <div className={`overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-[0_40px_120px_-30px_rgba(0,0,0,0.35)] ${className}`}>
      {/* chrome */}
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f6f6f8] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-4 text-[11px] text-ink-3">Overview</span>
      </div>
      <div className="grid grid-cols-[150px_1fr] text-left max-sm:grid-cols-1">
        {/* sidebar */}
        <aside className="hidden border-r border-black/5 bg-[#fafafa] p-3 text-[11.5px] text-ink-2 sm:block">
          {['Overview', 'Inbound', 'Inventory', 'Outbound', 'Returns', 'Clients', 'Billing', 'Reports'].map((x, i) => (
            <div key={x} className={`rounded-md px-2.5 py-1.5 ${i === 0 ? 'bg-black/[0.06] font-medium text-ink' : ''}`}>
              {x}
            </div>
          ))}
        </aside>
        <div className="space-y-4 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Orders today', '1,284'],
              ['Shipped', '1,036'],
              ['Fill rate', '99.6%'],
              ['At risk', '12'],
            ].map(([k, v], i) => (
              <div key={k} className="rounded-xl bg-canvas p-3">
                <div className="text-[10.5px] text-ink-2">{k}</div>
                <div className={`mt-0.5 text-[19px] font-semibold tracking-tight tabular-nums ${i === 3 ? 'text-[#b45309]' : ''}`}>{v}</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-canvas p-4">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-[11.5px] font-medium">Units shipped · last 12 weeks</span>
              <span className="text-[10.5px] text-ink-2">All clients</span>
            </div>
            <div className="flex h-24 items-end gap-1.5">
              {bars.map((h, i) => (
                <div key={i} className={`flex-1 rounded-t-[4px] ${i === bars.length - 1 ? 'bg-link' : 'bg-link/25'}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-black/5">
            {[
              ['Lumen Skincare', 'Picking', '4:00 pm'],
              ['Northwind Coffee', 'Packed', '4:00 pm'],
              ['Harbor Goods', 'Shipped', '2:00 pm'],
            ].map(([c, s, t], i) => (
              <div key={c} className={`flex items-center justify-between px-3.5 py-2 text-[11.5px] ${i ? 'border-t border-black/5' : ''}`}>
                <span className="font-medium">{c}</span>
                <span className="flex items-center gap-4 text-ink-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10.5px] ${
                      s === 'Shipped' ? 'bg-[#16794c]/10 text-[#16794c]' : s === 'Packed' ? 'bg-link/10 text-link' : 'bg-black/5 text-ink'
                    }`}
                  >
                    {s}
                  </span>
                  <span className="tabular-nums">{t}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** A phone outline holding any screen. */
export function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto aspect-[9/19.2] w-[260px] rounded-[46px] bg-[#1d1d1f] p-[9px] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.5)] ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-white">
        <div className="absolute top-2.5 left-1/2 z-10 h-[22px] w-[76px] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

/** The handheld's scan-to-pick screen, with the offline banner. */
export function PickScreen({ offline = true }: { offline?: boolean }) {
  return (
    <div className="flex h-full flex-col bg-[#f2f2f7] pt-11 text-left text-ink">
      {offline ? (
        <div className="mx-3 flex items-center gap-2 rounded-xl bg-[#b45309] px-3 py-2 text-[11px] font-medium text-white">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M3 3l18 18M8.5 16.4a5 5 0 017 0M12 20h.01" strokeLinecap="round" />
          </svg>
          Offline · 14 scans saved, will send
        </div>
      ) : (
        <div className="mx-3 flex items-center gap-2 rounded-xl bg-[#16794c] px-3 py-2 text-[11px] font-medium text-white">✓ All scans sent</div>
      )}
      <div className="px-4 pt-4">
        <div className="text-[11px] text-ink-2">Pick · Wave 3 of 5</div>
        <div className="text-[22px] font-semibold tracking-tight">Bin A-04-02</div>
      </div>
      <div className="mx-3 mt-3 rounded-2xl bg-white p-4">
        <div className="text-[13px] font-semibold">Cold Brew 250 ml</div>
        <div className="text-[11px] text-ink-2">Northwind Coffee · Best before Mar 2027</div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <div className="text-[10px] text-ink-2">Picked</div>
            <div className="text-[34px] leading-none font-semibold tabular-nums">
              4<span className="text-[18px] text-ink-3"> / 6</span>
            </div>
          </div>
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-black/10">
            <div className="h-full w-2/3 rounded-full bg-link" />
          </div>
        </div>
      </div>
      <div className="mx-3 mt-3 space-y-0 overflow-hidden rounded-2xl bg-white">
        {['Oat Milk 1 L · B-11-03', 'Filter Papers · C-02-07'].map((x, i) => (
          <div key={x} className={`px-4 py-2.5 text-[11.5px] ${i ? 'border-t border-black/5' : ''}`}>
            <span className="text-ink-2">Next · </span>
            {x}
          </div>
        ))}
      </div>
      <div className="mt-auto p-3">
        <div className="rounded-2xl bg-link py-3 text-center text-[13px] font-semibold text-white">Scan item</div>
      </div>
    </div>
  );
}

/** The handheld reading a delivery note: AI receiving. */
export function ReceiveScreen() {
  return (
    <div className="flex h-full flex-col bg-black pt-11 text-left text-white">
      <div className="relative mx-3 h-[46%] overflow-hidden rounded-2xl bg-[#e9e4da]">
        {/* the paper */}
        <div className="absolute inset-4 rotate-[-2deg] rounded-sm bg-white p-3 shadow-lg">
          <div className="h-2 w-16 rounded bg-black/70" />
          <div className="mt-1 h-1.5 w-24 rounded bg-black/20" />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="mt-2.5 flex gap-2">
              <div className="h-1.5 flex-1 rounded bg-black/25" />
              <div className="h-1.5 w-6 rounded bg-black/40" />
            </div>
          ))}
        </div>
        {/* the camera's reading frame */}
        {['top-3 left-3 border-t-2 border-l-2 rounded-tl-lg', 'top-3 right-3 border-t-2 border-r-2 rounded-tr-lg', 'bottom-3 left-3 border-b-2 border-l-2 rounded-bl-lg', 'bottom-3 right-3 border-b-2 border-r-2 rounded-br-lg'].map((c) => (
          <span key={c} className={`absolute h-6 w-6 border-white ${c}`} />
        ))}
        <span className="absolute inset-x-3 top-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#7d5cff] to-transparent opacity-80" />
      </div>
      <div className="px-4 pt-4 text-[11px] text-white/60">Read from the delivery note</div>
      <div className="mx-3 mt-2 overflow-hidden rounded-2xl bg-white/10">
        {[
          ['Cold Brew 250 ml', '60', '✓'],
          ['Oat Milk 1 L', '48', '✓'],
          ['Filter Papers', '20', '!'],
        ].map(([n, q, s], i) => (
          <div key={n} className={`flex items-center justify-between px-3.5 py-2.5 text-[12px] ${i ? 'border-t border-white/10' : ''}`}>
            <span>{n}</span>
            <span className="flex items-center gap-2 tabular-nums">
              {q}
              <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] ${s === '✓' ? 'bg-[#30d158]' : 'bg-[#ff9f0a]'}`}>{s}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="mx-3 mt-2 text-[10.5px] text-[#ffb340]">Filter Papers: ordered 24, note says 20</div>
      <div className="mt-auto p-3">
        <div className="rounded-2xl bg-white py-3 text-center text-[13px] font-semibold text-black">Review & receive</div>
      </div>
    </div>
  );
}
