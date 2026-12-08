'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { SITE } from '@/lib/site';

/**
 * A scripted assistant conversation that plays itself: the question types in,
 * the working steps tick, the answer streams, a card draws, follow-ups appear.
 * Three scenes loop while the demo is on screen. Reduced-motion users see each
 * scene complete, advanced by the scene pills.
 */

type Card =
  | { kind: 'table'; cols: string[]; rows: string[][]; align?: ('l' | 'r')[] }
  | { kind: 'steps'; items: { label: string; delta: string; total: string }[] }
  | { kind: 'action'; title: string; lines: [string, string][]; total: string };

type Scene = {
  pill: string;
  question: string;
  steps: string[];
  answer: string;
  card: Card;
  followUps: string[];
};

const SCENES: Scene[] = [
  {
    pill: 'Cutoff risk',
    question: 'Which orders could miss today’s 4 pm cutoff?',
    steps: ['Reading orders due today', 'Comparing work left with time left'],
    answer: '12 orders across 3 clients are at risk. About 3.4 hours of picking and packing remain, and 2 h 10 min are left before the cutoff.',
    card: {
      kind: 'table',
      cols: ['Client', 'Orders', 'Work left'],
      align: ['l', 'r', 'r'],
      rows: [
        ['Lumen Skincare', '7', '1.9 h'],
        ['Northwind Coffee', '3', '0.9 h'],
        ['Harbor Goods', '2', '0.6 h'],
      ],
    },
    followUps: ['Release a wave for these', 'Show tomorrow’s volume'],
  },
  {
    pill: 'Explain a number',
    question: 'Why does bin A-04-02 show 46 of Cold Brew 250 ml?',
    steps: ['Walking the history of this bin', 'Matching each change to its record'],
    answer: 'It started December at zero. One receipt, four picks and a count bring it to 46:',
    card: {
      kind: 'steps',
      items: [
        { label: 'Received from Northwind · 2 Dec', delta: '+60', total: '60' },
        { label: 'Picked for 4 orders · 3–5 Dec', delta: '−18', total: '42' },
        { label: 'Cycle count found 4 more · 6 Dec', delta: '+4', total: '46' },
      ],
    },
    followUps: ['Who counted it?', 'Open the receipt'],
  },
  {
    pill: 'Unbilled work',
    question: 'What did we do for Lumen last month that we didn’t bill?',
    steps: ['Checking every movement against the rate card', 'Pricing the gaps'],
    answer: 'I found 3 kinds of work with no charge. I’ve drafted them — nothing is billed until you confirm.',
    card: {
      kind: 'action',
      title: 'Draft charges · Lumen Skincare · November',
      lines: [
        ['Re-boxing, 38 cartons', '£190.00'],
        ['Returns processed, 22', '£154.00'],
        ['Kitting labour, 2.3 h', '£68.60'],
      ],
      total: '£412.60',
    },
    followUps: ['Add re-boxing to the rate card', 'Same check for all clients'],
  },
];

type Phase = 'typing' | 'thinking' | 'streaming' | 'card' | 'done';

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

export function ChatDemo({ dark = true }: { dark?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [scene, setScene] = useState(0);
  const [phase, setPhaseRaw] = useState<Phase>('typing');
  const [typedRaw, setTyped] = useState(0);
  const [stepsRaw, setStepsDone] = useState(0);
  const [wordsRaw, setWords] = useState(0);

  const s = SCENES[scene]!;
  const answerWords = s.answer.split(' ');

  const goTo = (i: number) => {
    setScene(i);
    setTyped(0);
    setStepsDone(0);
    setWords(0);
    setPhaseRaw('typing');
  };

  // Reduced motion: every scene is shown complete.
  const typed = reduced ? s.question.length : typedRaw;
  const stepsDone = reduced ? s.steps.length : stepsRaw;
  const words = reduced ? answerWords.length : wordsRaw;
  const shownPhase: Phase = reduced ? 'done' : phase;

  // Play only while on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The timeline: each tick is scheduled, never set synchronously.
  useEffect(() => {
    if (!visible || reduced) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === 'typing') {
      if (typedRaw < s.question.length) t = setTimeout(() => setTyped((n) => n + 1), 28);
      else t = setTimeout(() => setPhaseRaw('thinking'), 350);
    } else if (phase === 'thinking') {
      if (stepsRaw < s.steps.length) t = setTimeout(() => setStepsDone((n) => n + 1), 750);
      else t = setTimeout(() => setPhaseRaw('streaming'), 300);
    } else if (phase === 'streaming') {
      if (wordsRaw < answerWords.length) t = setTimeout(() => setWords((n) => n + 1), 45);
      else t = setTimeout(() => setPhaseRaw('card'), 200);
    } else if (phase === 'card') {
      t = setTimeout(() => setPhaseRaw('done'), 600);
    } else {
      t = setTimeout(() => goTo((scene + 1) % SCENES.length), 4200);
    }
    return () => clearTimeout(t);
  }, [visible, reduced, phase, typedRaw, stepsRaw, wordsRaw, s, scene, answerWords.length]);

  const tone = dark
    ? { shell: 'bg-[#1c1c1e] text-white', sub: 'text-white/55', bubble: 'bg-link-dark text-white', panel: 'bg-white/[0.06]', line: 'border-white/10', chip: 'border-white/15 text-white/85 hover:bg-white/10', solid: 'bg-[#2c2c2e]' }
    : { shell: 'bg-white text-ink', sub: 'text-ink-2', bubble: 'bg-link text-white', panel: 'bg-canvas', line: 'border-black/10', chip: 'border-black/10 text-ink hover:bg-black/5', solid: 'bg-canvas' };

  const showCard = shownPhase === 'card' || shownPhase === 'done';

  return (
    <div ref={rootRef} className="w-full">
      <div className="ai-glow rounded-[28px]">
        <div className={`relative overflow-hidden rounded-[28px] ${tone.shell} shadow-2xl`}>
          {/* title bar */}
          <div className={`flex items-center justify-between border-b ${tone.line} px-5 py-3`}>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#2997ff] via-[#7d5cff] to-[#e0569b] text-[11px] text-white">✦</span>
              <span className="text-[13px] font-semibold">{SITE.assistant}</span>
            </div>
            <span className={`text-[11px] ${tone.sub}`}>Main warehouse · Manchester</span>
          </div>

          <div className="flex min-h-[430px] flex-col gap-4 px-5 py-5 text-[14px] leading-relaxed sm:min-h-[400px]" aria-live="off">
            {/* question */}
            <div className="flex justify-end">
              <p className={`max-w-[85%] rounded-[20px] rounded-br-md px-4 py-2.5 ${tone.bubble}`}>
                {s.question.slice(0, typed)}
                {shownPhase === 'typing' && <span className="caret">▍</span>}
              </p>
            </div>

            {/* working steps */}
            {shownPhase !== 'typing' && (
              <ul className={`space-y-1 text-[12.5px] ${tone.sub}`}>
                {s.steps.slice(0, Math.max(stepsDone, shownPhase === 'thinking' ? stepsDone + 1 : stepsDone)).map((step, i) => {
                  const done = i < stepsDone;
                  return (
                    <li key={step} className="rise flex items-center gap-2">
                      {done ? (
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#30d158]" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                          <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
                      )}
                      {step}
                    </li>
                  );
                })}
              </ul>
            )}

            {/* answer */}
            {(shownPhase === 'streaming' || showCard) && (
              <p className="max-w-[95%]">
                {answerWords.slice(0, words).join(' ')}
                {shownPhase === 'streaming' && <span className="caret">▍</span>}
              </p>
            )}

            {showCard && <DemoCard card={s.card} tone={tone} />}

            {shownPhase === 'done' && (
              <div className="mt-auto flex flex-wrap gap-2">
                {s.followUps.map((f, i) => (
                  <span key={f} className={`rise rounded-full border px-3 py-1.5 text-[12.5px] ${tone.chip}`} style={{ animationDelay: `${i * 90}ms` }}>
                    {f}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* composer */}
          <div className={`border-t ${tone.line} px-5 py-3`}>
            <div className={`flex items-center justify-between rounded-full ${tone.panel} px-4 py-2 text-[13px] ${tone.sub}`}>
              <span>Ask about stock, orders, clients…</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-link-dark text-white" aria-hidden="true">
                ↑
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* scene picker */}
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Example questions">
        {SCENES.map((sc, i) => (
          <button
            key={sc.pill}
            type="button"
            role="tab"
            aria-selected={i === scene}
            onClick={() => goTo(i)}
            className={`rounded-full px-4 py-1.5 text-[13px] transition ${
              i === scene
                ? dark
                  ? 'bg-white text-ink'
                  : 'bg-ink text-white'
                : dark
                  ? 'bg-white/10 text-white/80 hover:bg-white/15'
                  : 'bg-black/5 text-ink hover:bg-black/10'
            }`}
          >
            {sc.pill}
          </button>
        ))}
      </div>
    </div>
  );
}

function DemoCard({ card, tone }: { card: Card; tone: { panel: string; sub: string; line: string; solid: string } }) {
  if (card.kind === 'table') {
    return (
      <div className={`rise overflow-hidden rounded-2xl ${tone.panel}`}>
        <table className="w-full text-[13px]">
          <thead>
            <tr className={`text-left text-[11.5px] ${tone.sub}`}>
              {card.cols.map((c, i) => (
                <th key={c} className={`px-4 pt-3 pb-2 font-medium ${card.align?.[i] === 'r' ? 'text-right' : ''}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {card.rows.map((r) => (
              <tr key={r[0]} className={`border-t ${tone.line}`}>
                {r.map((cell, i) => (
                  <td key={i} className={`px-4 py-2.5 tabular-nums ${card.align?.[i] === 'r' ? 'text-right' : ''}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (card.kind === 'steps') {
    return (
      <ol className={`rise space-y-0 overflow-hidden rounded-2xl ${tone.panel}`}>
        {card.items.map((it, i) => (
          <li key={it.label} className={`flex items-center gap-3 px-4 py-2.5 text-[13px] ${i ? `border-t ${tone.line}` : ''}`}>
            <span className="flex-1">{it.label}</span>
            <span className={`tabular-nums ${it.delta.startsWith('+') ? 'text-[#30d158]' : 'text-[#ff9f0a]'}`}>{it.delta}</span>
            <span className="w-8 text-right font-semibold tabular-nums">{it.total}</span>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div className="ai-ring rise rounded-2xl">
      <div className={`rounded-2xl ${tone.solid}`}>
        <div className={`px-4 pt-3 pb-2 text-[11.5px] font-medium ${tone.sub}`}>{card.title}</div>
        {card.lines.map(([label, amount]) => (
          <div key={label} className={`flex justify-between border-t ${tone.line} px-4 py-2 text-[13px]`}>
            <span>{label}</span>
            <span className="tabular-nums">{amount}</span>
          </div>
        ))}
        <div className={`flex items-center justify-between border-t ${tone.line} px-4 py-3`}>
          <span className="text-[13px] font-semibold tabular-nums">Total {card.total}</span>
          <span className="flex gap-2">
            <span className="rounded-full px-3 py-1 text-[12.5px] opacity-70">Edit</span>
            <span className="rounded-full bg-link-dark px-3 py-1 text-[12.5px] font-medium text-white">Confirm</span>
          </span>
        </div>
      </div>
    </div>
  );
}
