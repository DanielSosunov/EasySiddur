import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface StoryAudioEvent {
  t: number; // local seconds inside this page (0..duration)
  dur?: number;
  kind:
    | 'act_chime'
    | 'card_pop'
    | 'whoosh_soft'
    | 'upgrade_whoosh'
    | 'scroll_open'
    | 'quill_write'
    | 'row_tick'
    | 'note_chime'
    | 'warn_soft'
    | 'warn_tone'
    | 'good_chime'
    | 'bad_bell'
    | 'water_pour'
    | 'sling_whoosh'
    | 'door_creak'
    | 'standoff'
    | 'clause'
    | 'rain_patter'
    | 'dew_sparkle'
    | 'cloth_rustle'
    | 'palm_glow'
    | 'final_chord';
  idx?: number;
}

export interface PageTimingSpec {
  id: string;
  dataPageId: string;
  name: string;
  sectionLabel: string;
  ref: string;
  duration: number;
  events: StoryAudioEvent[];
}

export const STORY_PAGES: readonly PageTimingSpec[] = [
  {
    id: 'hook',
    dataPageId: 'setup',
    name: 'A Wish With a Loophole',
    sectionLabel: 'INTRO',
    ref: 'Taanit 4a',
    duration: 5.2,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, dur: 0.95, kind: 'quill_write' },
      { t: 1.45, dur: 0.95, kind: 'quill_write' },
      { t: 2.7, kind: 'card_pop' },
      { t: 3.4, kind: 'row_tick', idx: 0 },
      { t: 3.65, kind: 'row_tick', idx: 1 },
      { t: 3.9, kind: 'row_tick', idx: 2 },
    ],
  },
  {
    id: 'claim',
    dataPageId: 'setup',
    name: 'Three Wishes in the Bible',
    sectionLabel: 'THE CLAIM',
    ref: 'Taanit 4a:4',
    duration: 6.2,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.35, kind: 'card_pop' },
      { t: 1.15, kind: 'whoosh_soft' },
      { t: 1.9, kind: 'card_pop' },
      { t: 2.8, dur: 1.15, kind: 'quill_write' },
      { t: 4.3, kind: 'note_chime' },
    ],
  },
  {
    id: 'eliezer-ask',
    dataPageId: 'eliezer',
    name: '1. Eliezer’s Test',
    sectionLabel: 'STORY 1 OF 3',
    ref: 'Taanit 4a:5',
    duration: 7.0,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.6, kind: 'water_pour' },
      { t: 1.9, kind: 'scroll_open' },
      { t: 2.1, dur: 0.95, kind: 'quill_write' },
      { t: 3.1, dur: 0.95, kind: 'quill_write' },
      { t: 4.1, dur: 0.95, kind: 'quill_write' },
    ],
  },
  {
    id: 'eliezer-end',
    dataPageId: 'eliezer',
    name: '1. Eliezer: Flaw & Ending',
    sectionLabel: 'STORY 1 OF 3',
    ref: 'Taanit 4a:5',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, kind: 'warn_tone' },
      { t: 0.75, dur: 0.9, kind: 'quill_write' },
      { t: 2.4, kind: 'whoosh_soft' },
      { t: 2.95, kind: 'good_chime' },
    ],
  },
  {
    id: 'saul-ask',
    dataPageId: 'saul',
    name: '2. Saul’s Reward',
    sectionLabel: 'STORY 2 OF 3',
    ref: 'Taanit 4a:6',
    duration: 7.0,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.6, kind: 'sling_whoosh' },
      { t: 1.9, kind: 'scroll_open' },
      { t: 2.1, dur: 0.95, kind: 'quill_write' },
      { t: 3.1, dur: 0.95, kind: 'quill_write' },
      { t: 4.1, dur: 0.85, kind: 'quill_write' },
    ],
  },
  {
    id: 'saul-end',
    dataPageId: 'saul',
    name: '2. Saul: Flaw & Ending',
    sectionLabel: 'STORY 2 OF 3',
    ref: 'Taanit 4a:6',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, kind: 'warn_tone' },
      { t: 0.75, dur: 0.95, kind: 'quill_write' },
      { t: 2.45, kind: 'whoosh_soft' },
      { t: 3.0, kind: 'good_chime' },
    ],
  },
  {
    id: 'jephthah-ask',
    dataPageId: 'jephthah',
    name: '3. Jephthah’s Vow',
    sectionLabel: 'STORY 3 OF 3',
    ref: 'Taanit 4a:7',
    duration: 7.0,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.65, kind: 'door_creak' },
      { t: 1.9, kind: 'scroll_open' },
      { t: 2.1, dur: 0.95, kind: 'quill_write' },
      { t: 3.1, dur: 0.95, kind: 'quill_write' },
      { t: 4.1, dur: 0.9, kind: 'quill_write' },
    ],
  },
  {
    id: 'jephthah-end',
    dataPageId: 'jephthah',
    name: '3. Jephthah: The Twist',
    sectionLabel: 'STORY 3 OF 3',
    ref: 'Taanit 4a:7',
    duration: 7.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, kind: 'warn_tone' },
      { t: 0.75, dur: 0.95, kind: 'quill_write' },
      { t: 2.55, kind: 'door_creak' },
      { t: 3.2, kind: 'bad_bell' },
    ],
  },
  {
    id: 'standoff',
    dataPageId: 'standoff',
    name: 'Couldn’t Someone Stop It?',
    sectionLabel: 'WHY IT HAPPENED',
    ref: 'Taanit 4a:8',
    duration: 7.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.5, kind: 'card_pop' },
      { t: 1.8, kind: 'card_pop' },
      { t: 2.75, kind: 'standoff' },
      { t: 3.65, kind: 'warn_soft' },
    ],
  },
  {
    id: 'no-sacrifice',
    dataPageId: 'sacrifice',
    name: 'Did God Want This?',
    sectionLabel: 'CLEAR IT UP',
    ref: 'Taanit 4a:9–10',
    duration: 7.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.7, kind: 'card_pop' },
      { t: 1.65, kind: 'clause', idx: 0 },
      { t: 2.95, kind: 'clause', idx: 1 },
      { t: 4.25, kind: 'clause', idx: 2 },
    ],
  },
  {
    id: 'bridge',
    dataPageId: 'setup',
    name: 'Why Is This About Rain?',
    sectionLabel: 'THE TWIST',
    ref: 'Taanit 4a',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.5, dur: 1.0, kind: 'quill_write' },
      { t: 1.55, dur: 0.9, kind: 'quill_write' },
      { t: 2.95, kind: 'upgrade_whoosh' },
      { t: 3.85, kind: 'good_chime' },
    ],
  },
  {
    id: 'rain-ask',
    dataPageId: 'rain-dew',
    name: 'Wish 1: “Like Rain”',
    sectionLabel: 'WISH 1 OF 2',
    ref: 'Taanit 4a:11',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.6, kind: 'rain_patter' },
      { t: 1.85, kind: 'scroll_open' },
      { t: 2.1, dur: 1.0, kind: 'quill_write' },
      { t: 3.15, dur: 0.95, kind: 'quill_write' },
    ],
  },
  {
    id: 'rain-upgrade',
    dataPageId: 'rain-dew',
    name: 'Wish 1 Upgrade: Rain → Dew',
    sectionLabel: 'WISH 1 OF 2',
    ref: 'Taanit 4a:12',
    duration: 6.8,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.5, kind: 'warn_soft' },
      { t: 2.15, kind: 'upgrade_whoosh' },
      { t: 2.8, kind: 'dew_sparkle' },
      { t: 3.3, dur: 1.05, kind: 'quill_write' },
    ],
  },
  {
    id: 'seal-ask',
    dataPageId: 'seal-palms',
    name: 'Wish 2: “Like a Seal”',
    sectionLabel: 'WISH 2 OF 2',
    ref: 'Taanit 4a:13',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.55, kind: 'card_pop' },
      { t: 1.85, kind: 'scroll_open' },
      { t: 2.1, dur: 0.95, kind: 'quill_write' },
      { t: 3.1, dur: 0.95, kind: 'quill_write' },
    ],
  },
  {
    id: 'seal-upgrade',
    dataPageId: 'seal-palms',
    name: 'Wish 2 Upgrade: Seal → Palms',
    sectionLabel: 'WISH 2 OF 2',
    ref: 'Taanit 4a:13',
    duration: 7.0,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.5, kind: 'cloth_rustle' },
      { t: 2.15, kind: 'upgrade_whoosh' },
      { t: 2.8, kind: 'palm_glow' },
      { t: 3.3, dur: 0.95, kind: 'quill_write' },
      { t: 4.3, dur: 0.9, kind: 'quill_write' },
    ],
  },
  {
    id: 'summary',
    dataPageId: 'summary',
    name: 'The Takeaway',
    sectionLabel: 'RECAP',
    ref: 'Taanit 4a:4–13',
    duration: 7.0,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.5, kind: 'row_tick', idx: 0 },
      { t: 0.95, kind: 'row_tick', idx: 1 },
      { t: 1.4, kind: 'row_tick', idx: 2 },
      { t: 1.85, kind: 'row_tick', idx: 3 },
      { t: 2.3, kind: 'row_tick', idx: 4 },
      { t: 3.1, kind: 'card_pop' },
      { t: 3.4, dur: 1.0, kind: 'quill_write' },
      { t: 4.75, kind: 'final_chord' },
    ],
  },
];

interface TypeLineCfg {
  elId: string;
  pageIdx: number;
  start: number;
  dur: number;
}

const TYPE_LINES: readonly TypeLineCfg[] = [
  // P0 hook
  { elId: 'gs-tw-0-1', pageIdx: 0, start: 0.45, dur: 0.95 },
  { elId: 'gs-tw-0-2', pageIdx: 0, start: 1.45, dur: 0.95 },
  // P1 claim
  { elId: 'gs-tw-1-1', pageIdx: 1, start: 2.8, dur: 1.15 },
  // P2 eliezer-ask
  { elId: 'gs-tw-2-1', pageIdx: 2, start: 2.1, dur: 0.95 },
  { elId: 'gs-tw-2-2', pageIdx: 2, start: 3.1, dur: 0.95 },
  { elId: 'gs-tw-2-3', pageIdx: 2, start: 4.1, dur: 0.95 },
  // P3 eliezer-end
  { elId: 'gs-tw-3-1', pageIdx: 3, start: 0.75, dur: 0.9 },
  // P4 saul-ask
  { elId: 'gs-tw-4-1', pageIdx: 4, start: 2.1, dur: 0.95 },
  { elId: 'gs-tw-4-2', pageIdx: 4, start: 3.1, dur: 0.95 },
  { elId: 'gs-tw-4-3', pageIdx: 4, start: 4.1, dur: 0.85 },
  // P5 saul-end
  { elId: 'gs-tw-5-1', pageIdx: 5, start: 0.75, dur: 0.95 },
  // P6 jephthah-ask
  { elId: 'gs-tw-6-1', pageIdx: 6, start: 2.1, dur: 0.95 },
  { elId: 'gs-tw-6-2', pageIdx: 6, start: 3.1, dur: 0.95 },
  { elId: 'gs-tw-6-3', pageIdx: 6, start: 4.1, dur: 0.9 },
  // P7 jephthah-end
  { elId: 'gs-tw-7-1', pageIdx: 7, start: 0.75, dur: 0.95 },
  // P10 bridge
  { elId: 'gs-tw-10-1', pageIdx: 10, start: 0.5, dur: 1.0 },
  { elId: 'gs-tw-10-2', pageIdx: 10, start: 1.55, dur: 0.9 },
  // P11 rain-ask
  { elId: 'gs-tw-11-1', pageIdx: 11, start: 2.1, dur: 1.0 },
  { elId: 'gs-tw-11-2', pageIdx: 11, start: 3.15, dur: 0.95 },
  // P12 rain-upgrade
  { elId: 'gs-tw-12-1', pageIdx: 12, start: 3.3, dur: 1.05 },
  // P13 seal-ask
  { elId: 'gs-tw-13-1', pageIdx: 13, start: 2.1, dur: 0.95 },
  { elId: 'gs-tw-13-2', pageIdx: 13, start: 3.1, dur: 0.95 },
  // P14 seal-upgrade
  { elId: 'gs-tw-14-1', pageIdx: 14, start: 3.3, dur: 0.95 },
  { elId: 'gs-tw-14-2', pageIdx: 14, start: 4.3, dur: 0.9 },
  // P15 summary
  { elId: 'gs-tw-15-1', pageIdx: 15, start: 3.4, dur: 1.0 },
];

const SVG_NS = 'http://www.w3.org/2000/svg';
const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

const MOTES_SEED = [
  [58, 190, 2.2, 0.2],
  [664, 240, 2.4, 1.4],
  [44, 620, 2.0, 2.6],
  [672, 710, 2.2, 0.9],
  [120, 940, 1.9, 1.8],
  [610, 920, 2.1, 3.0],
];

const RAIN_OFFSETS = [-56, -34, -12, 10, 32, 54];
const DEW_ITEMS = [
  { dx: -102, baseY: -12, ph: 0 },
  { dx: -51, baseY: 2, ph: 0.9 },
  { dx: 0, baseY: -14, ph: 1.8 },
  { dx: 51, baseY: 2, ph: 2.7 },
  { dx: 102, baseY: -12, ph: 3.6 },
];

const SUMMARY_ROWS = [
  { who: 'Eliezer', out: '✓ Rebecca', tone: 'good' as const, y: 196 },
  { who: 'King Saul', out: '✓ David', tone: 'good' as const, y: 292 },
  { who: 'Jephthah', out: '✗ Daughter', tone: 'bad' as const, y: 388 },
  { who: 'Rain wish', out: '★ Dew', tone: 'good' as const, y: 484 },
  { who: 'Seal wish', out: '★ Palms', tone: 'good' as const, y: 580 },
];

export interface GemaraStoryStageHandle {
  restartPage: () => void;
  skipToEnd: () => void;
}

interface GemaraStoryStageProps {
  pageIndex: number;
  darkMode: boolean;
  onFireEvent?: (ev: StoryAudioEvent) => void;
  onCompleteChange?: (done: boolean) => void;
}

/**
 * Plain-English animated SVG storybook (720×1000).
 * - Linear "wish with a loophole" narrative: every slide sets up the next with zero spoilers
 * - Conversational modern English on stage (exact verbatim JPS 1917 verses live cleanly below)
 * - Huge phone-readable typography (≥22 SVG ≈ 11px+ on 390px screens)
 * - Zero auto-advance: rests peacefully with gentle ambient motion until the reader flips
 */
export const GemaraStoryStage = forwardRef<GemaraStoryStageHandle, GemaraStoryStageProps>(
  function GemaraStoryStage({ pageIndex, darkMode, onFireEvent, onCompleteChange }, ref) {
    const svgRef = useRef<SVGSVGElement | null>(null);
    const localTimeRef = useRef(0);
    const prevTimeRef = useRef(-0.01);
    const completedRef = useRef(false);
    const pageIndexRef = useRef(pageIndex);
    const onFireRef = useRef(onFireEvent);
    const onCompleteRef = useRef(onCompleteChange);
    const typeStateRef = useRef<
      {
        cfg: TypeLineCfg;
        node: SVGTextElement;
        full: string;
        vis: SVGTSpanElement;
        hid: SVGTSpanElement;
        lastCount: number;
      }[]
    >([]);
    const renderFnRef = useRef<(pIdx: number, t: number) => void>(() => {});

    pageIndexRef.current = pageIndex;
    onFireRef.current = onFireEvent;
    onCompleteRef.current = onCompleteChange;

    useEffect(() => {
      const svg = svgRef.current;
      if (!svg) return;

      const byId = (id: string) => svg.querySelector(`[id="${id}"]`) as SVGElement | null;
      const actEls = STORY_PAGES.map((_, i) => byId(`gs-p-${i}`));

      // Flash-free typewriter setup: split each line into [visible][hidden] tspans.
      // Hidden tspan keeps full layout width (so centered text never shifts!) while
      // painting zero pixels via fill-opacity="0" + visibility="hidden".
      // Zero <clipPath> DOM mutations, zero GPU compositor flash, crisp whole-letter typing!
      const nextState: {
        cfg: TypeLineCfg;
        node: SVGTextElement;
        full: string;
        vis: SVGTSpanElement;
        hid: SVGTSpanElement;
        lastCount: number;
      }[] = [];

      TYPE_LINES.forEach((cfg) => {
        const node = byId(cfg.elId) as SVGTextElement | null;
        if (!node) return;
        const full = (node.dataset.fullText ?? node.textContent ?? '').trim();
        node.dataset.fullText = full;
        node.textContent = '';

        const vis = document.createElementNS(SVG_NS, 'tspan');
        const hid = document.createElementNS(SVG_NS, 'tspan');
        hid.setAttribute('fill-opacity', '0');
        hid.setAttribute('visibility', 'hidden');
        hid.textContent = full;

        node.appendChild(vis);
        node.appendChild(hid);
        node.removeAttribute('clip-path');
        node.setAttribute('opacity', '1');

        nextState.push({ cfg, node, full, vis, hid, lastCount: 0 });
      });
      typeStateRef.current = nextState;

      const reveal = (id: string, p: number, bx = 0, by = 0, dy = 18) => {
        const n = byId(id);
        if (!n) return;
        const e = easeOut(p);
        n.setAttribute('opacity', e.toFixed(3));
        n.setAttribute('transform', `translate(${bx} ${(by + lerp(dy, 0, e)).toFixed(1)})`);
      };

      const renderFrame = (pIdx: number, local: number) => {
        const spec = STORY_PAGES[pIdx] ?? STORY_PAGES[0];

        const aura = byId('gs-aura');
        if (aura) aura.setAttribute('opacity', (0.72 + 0.24 * Math.sin(local * 0.7)).toFixed(3));
        MOTES_SEED.forEach(([x, y, , ph], i) => {
          const m = byId(`gs-mote-${i}`);
          if (!m) return;
          const sp = 0.28 + (i % 3) * 0.1;
          m.setAttribute('cx', (x + Math.cos(local * 0.4 + ph) * 12).toFixed(1));
          m.setAttribute('cy', (y + Math.sin(local * 0.5 * sp + ph) * 18).toFixed(1));
          m.setAttribute('opacity', (0.14 + 0.22 * Math.sin(local * 0.6 + ph)).toFixed(3));
        });

        actEls.forEach((g, i) => {
          if (!g) return;
          if (i === pIdx) {
            g.style.display = 'inline';
            g.setAttribute('opacity', easeOut(seg(local, 0, 0.32)).toFixed(3));
          } else {
            g.style.display = 'none';
            g.setAttribute('opacity', '0');
          }
        });

        const hudRef = byId('gs-hud-ref');
        const hudSec = byId('gs-hud-sec');
        const hudProg = byId('ig-hud-prog');
        if (hudRef) hudRef.textContent = spec.ref.toUpperCase();
        if (hudSec) hudSec.textContent = spec.sectionLabel;
        if (hudProg) hudProg.setAttribute('width', (720 * clamp(local / spec.duration)).toFixed(1));

        let cursorX: number | null = null;
        let cursorY: number | null = null;
        const rootCtm = svg.getCTM();

        for (const tw of typeStateRef.current) {
          if (tw.cfg.pageIdx !== pIdx) {
            if (tw.lastCount !== 0) {
              tw.vis.textContent = '';
              tw.hid.textContent = tw.full;
              tw.lastCount = 0;
            }
            continue;
          }
          const p = seg(local, tw.cfg.start, tw.cfg.start + tw.cfg.dur);
          const count = p <= 0 ? 0 : p >= 1 ? tw.full.length : Math.floor(tw.full.length * p);
          if (count !== tw.lastCount) {
            tw.vis.textContent = tw.full.slice(0, count);
            tw.hid.textContent = tw.full.slice(count);
            tw.lastCount = count;
          }
          if (count > 0 && count < tw.full.length && rootCtm) {
            try {
              const endPt = tw.node.getEndPositionOfChar(count - 1);
              const ctm = tw.node.getCTM();
              if (ctm) {
                const inv = rootCtm.inverse().multiply(ctm);
                const px = endPt.x + 6;
                const py = endPt.y - parseFloat(tw.node.getAttribute('font-size') || '32') * 0.34;
                cursorX = inv.a * px + inv.c * py + inv.e;
                cursorY = inv.b * px + inv.d * py + inv.f;
              }
            } catch {
              // ignore char measurement errors before layout
            }
          }
        }
        const cursor = byId('gs-type-cursor');
        if (cursor) {
          if (cursorX !== null && cursorY !== null) {
            cursor.setAttribute('cx', cursorX.toFixed(1));
            cursor.setAttribute('cy', cursorY.toFixed(1));
            cursor.setAttribute('opacity', '0.95');
          } else {
            cursor.setAttribute('opacity', '0');
          }
        }

        if (pIdx === 0) {
          // Hook (no spoilers!)
          reveal('gs-0-sub', seg(local, 2.55, 3.25), 0, 0, 14);
          reveal('gs-0-q0', seg(local, 3.3, 3.75), 268, 728, 12);
          reveal('gs-0-q1', seg(local, 3.55, 4.0), 360, 728, 12);
          reveal('gs-0-q2', seg(local, 3.8, 4.25), 452, 728, 12);
          reveal('gs-0-foot', seg(local, 4.1, 4.7), 0, 0, 10);
        } else if (pIdx === 1) {
          // Claim + rabbi chain
          reveal('gs-1-n1', seg(local, 0.25, 0.85), 52, 206);
          byId('gs-1-arrow')?.setAttribute('stroke-dashoffset', (90 * (1 - easeOut(seg(local, 0.95, 1.55)))).toFixed(1));
          byId('gs-1-arrow-hd')?.setAttribute('opacity', easeOut(seg(local, 1.45, 1.75)).toFixed(3));
          byId('gs-1-pill')?.setAttribute('opacity', easeOut(seg(local, 1.1, 1.55)).toFixed(3));
          reveal('gs-1-n2', seg(local, 1.75, 2.35), 52, 434);
          reveal('gs-1-claim', seg(local, 2.6, 3.25), 52, 626);
        } else if (pIdx === 2) {
          // Eliezer setup + request
          reveal('gs-2-scene', seg(local, 0.2, 0.8), 52, 196);
          const sp = easeOut(seg(local, 0.6, 2.1));
          byId('gs-2-stream')?.setAttribute('stroke-dashoffset', (150 * (1 - sp)).toFixed(1));
          const rp = (local * 0.75) % 1;
          const rip = byId('gs-2-ripple');
          if (rip) {
            rip.setAttribute('rx', lerp(10, 52, rp).toFixed(1));
            rip.setAttribute('ry', lerp(3, 12, rp).toFixed(1));
            rip.setAttribute('opacity', sp > 0.55 ? ((1 - rp) * 0.78).toFixed(2) : '0');
          }
          reveal('gs-2-lead', seg(local, 1.35, 1.9), 0, 0, 10);
          reveal('gs-2-quote', seg(local, 1.85, 2.45), 52, 636);
        } else if (pIdx === 3) {
          // Eliezer flaw -> Rebecca
          reveal('gs-3-flaw', seg(local, 0.3, 0.9), 52, 218);
          byId('gs-3-arrow')?.setAttribute('opacity', easeOut(seg(local, 2.2, 2.7)).toFixed(3));
          reveal('gs-3-out', seg(local, 2.8, 3.4), 52, 608);
          const cp = easeOut(seg(local, 3.25, 3.9));
          byId('gs-3-check')?.setAttribute('stroke-dashoffset', (60 * (1 - cp)).toFixed(1));
        } else if (pIdx === 4) {
          // Saul setup + promise
          reveal('gs-4-scene', seg(local, 0.2, 0.8), 52, 196);
          const ap = easeInOut(seg(local, 0.6, 2.0));
          byId('gs-4-arc')?.setAttribute('stroke-dashoffset', (480 * (1 - ap)).toFixed(1));
          const st = byId('gs-4-stone');
          if (st) {
            if (ap > 0.02 && ap < 0.99) {
              const bx = (1 - ap) * (1 - ap) * 468 + 2 * (1 - ap) * ap * 308 + ap * ap * 158;
              const by = (1 - ap) * (1 - ap) * 204 + 2 * (1 - ap) * ap * 16 + ap * ap * 124;
              st.setAttribute('cx', bx.toFixed(1));
              st.setAttribute('cy', by.toFixed(1));
              st.setAttribute('opacity', '1');
            } else {
              st.setAttribute('cx', '158');
              st.setAttribute('cy', '124');
              st.setAttribute('opacity', ap >= 0.99 ? '0.78' : '0');
            }
          }
          reveal('gs-4-lead', seg(local, 1.35, 1.9), 0, 0, 10);
          reveal('gs-4-quote', seg(local, 1.85, 2.45), 52, 636);
        } else if (pIdx === 5) {
          // Saul flaw -> David
          reveal('gs-5-flaw', seg(local, 0.3, 0.9), 52, 218);
          byId('gs-5-arrow')?.setAttribute('opacity', easeOut(seg(local, 2.25, 2.75)).toFixed(3));
          reveal('gs-5-out', seg(local, 2.85, 3.45), 52, 608);
          const cp = easeOut(seg(local, 3.3, 3.95));
          byId('gs-5-check')?.setAttribute('stroke-dashoffset', (60 * (1 - cp)).toFixed(1));
        } else if (pIdx === 6) {
          // Jephthah setup (CLOSED doorway — NO spoiler!)
          reveal('gs-6-scene', seg(local, 0.2, 0.8), 52, 196);
          const glowPulse = 0.22 + 0.1 * Math.sin(local * 1.4);
          byId('gs-6-seam')?.setAttribute('opacity', glowPulse.toFixed(2));
          reveal('gs-6-lead', seg(local, 1.35, 1.9), 0, 0, 10);
          reveal('gs-6-quote', seg(local, 1.85, 2.45), 52, 636);
        } else if (pIdx === 7) {
          // Jephthah flaw -> DOOR OPENS -> Daughter walks out!
          reveal('gs-7-flaw', seg(local, 0.3, 0.9), 52, 200);
          byId('gs-7-arrow')?.setAttribute('opacity', easeOut(seg(local, 2.2, 2.7)).toFixed(3));
          reveal('gs-7-out', seg(local, 2.75, 3.4), 52, 560);
          const dp = easeOut(seg(local, 3.05, 4.15));
          byId('gs-7-door-glow')?.setAttribute('opacity', dp.toFixed(3));
          const dau = byId('gs-7-daughter');
          if (dau) {
            dau.setAttribute('opacity', dp.toFixed(3));
            dau.setAttribute('transform', `translate(0 ${lerp(18, 0, dp).toFixed(1)})`);
          }
        } else if (pIdx === 8) {
          // Standoff of pride (with plain-English "doctor = rabbi who cancels vows" setup!)
          reveal('gs-8-setup', seg(local, 0.25, 0.85), 52, 192);
          reveal('gs-8-top', seg(local, 1.65, 2.3), 52, 392);
          const gp = easeOut(seg(local, 2.6, 3.2));
          const pulse = 1 + 0.035 * Math.sin(local * 2.6);
          const gap = byId('gs-8-gap');
          if (gap) {
            gap.setAttribute('opacity', gp.toFixed(3));
            gap.setAttribute('transform', `translate(360 638) scale(${pulse.toFixed(3)})`);
          }
          reveal('gs-8-bot', seg(local, 2.35, 3.0), 52, 704);
          reveal('gs-8-foot', seg(local, 3.55, 4.15), 0, 0, 10);
        } else if (pIdx === 9) {
          // Did God want human sacrifice? NO. (3 clear denials!)
          reveal('gs-9-head', seg(local, 0.2, 0.8), 0, 0, 12);
          reveal('gs-9-c1', seg(local, 1.45, 2.1), 52, 338);
          reveal('gs-9-c2', seg(local, 2.75, 3.4), 52, 534);
          reveal('gs-9-c3', seg(local, 4.05, 4.7), 52, 730);
        } else if (pIdx === 10) {
          // THE BIG BRIDGE: Why is this in Tractate Taanit (about rain)?
          byId('gs-10-arrow')?.setAttribute('opacity', easeOut(seg(local, 2.7, 3.2)).toFixed(3));
          reveal('gs-10-answer', seg(local, 3.15, 3.85), 52, 540);
          reveal('gs-10-foot', seg(local, 4.1, 4.7), 0, 0, 10);
        } else if (pIdx === 11) {
          // Wish #1 Setup: Jewish people ask for God's blessing "like rain"
          reveal('gs-11-scene', seg(local, 0.25, 0.85), 52, 200);
          RAIN_OFFSETS.forEach((ox, i) => {
            const rn = byId(`gs-rain-${i}`);
            if (!rn) return;
            const rp = (local * 1.15 + i * 0.17) % 1;
            const y = 26 + rp * 44;
            rn.setAttribute('x1', String(ox));
            rn.setAttribute('x2', String(ox - 8));
            rn.setAttribute('y1', y.toFixed(1));
            rn.setAttribute('y2', (y + 22).toFixed(1));
            rn.setAttribute('opacity', (Math.sin(rp * Math.PI) * 0.88).toFixed(2));
          });
          reveal('gs-11-lead', seg(local, 1.3, 1.85), 0, 0, 10);
          reveal('gs-11-quote', seg(local, 1.85, 2.45), 52, 620);
        } else if (pIdx === 12) {
          // Wish #1 Upgrade: Flaw -> Morning dew
          reveal('gs-12-flaw', seg(local, 0.3, 0.9), 52, 206);
          byId('gs-12-arrow')?.setAttribute('opacity', easeOut(seg(local, 2.0, 2.55)).toFixed(3));
          reveal('gs-12-out', seg(local, 2.55, 3.2), 52, 560);
          DEW_ITEMS.forEach((d, i) => {
            const dn = byId(`gs-dew-${i}`);
            if (!dn) return;
            const dy = Math.sin(local * 1.4 + d.ph) * 5;
            dn.setAttribute('transform', `translate(${d.dx} ${(d.baseY + dy).toFixed(1)})`);
          });
        } else if (pIdx === 13) {
          // Wish #2 Setup: Jewish people ask to be a seal (clear meaning, NO veil yet!)
          reveal('gs-13-scene', seg(local, 0.25, 0.85), 52, 200);
          reveal('gs-13-lead', seg(local, 1.3, 1.85), 0, 0, 10);
          reveal('gs-13-quote', seg(local, 1.85, 2.45), 52, 620);
        } else if (pIdx === 14) {
          // Wish #2 Upgrade: Clothes hide seal -> Open palms always visible
          reveal('gs-14-flaw', seg(local, 0.3, 0.9), 52, 206);
          const cycle = (Math.sin(local * 1.15 - 0.3) + 1) / 2;
          byId('gs-14-garment')?.setAttribute('opacity', clamp((cycle - 0.12) * 2.2).toFixed(3));
          byId('gs-14-arrow')?.setAttribute('opacity', easeOut(seg(local, 2.0, 2.55)).toFixed(3));
          reveal('gs-14-out', seg(local, 2.55, 3.2), 52, 560);
        } else if (pIdx === 15) {
          // Takeaway
          SUMMARY_ROWS.forEach((r, i) => {
            reveal(`gs-srow-${i}`, seg(local, 0.4 + i * 0.45, 0.9 + i * 0.45), 52, r.y);
          });
          reveal('gs-15-close', seg(local, 2.95, 3.6), 52, 706);
        }
      };

      renderFnRef.current = renderFrame;
      renderFrame(pageIndexRef.current, localTimeRef.current);

      let rafId = 0;
      let lastTs: number | null = null;

      const loop = (ts: number) => {
        if (lastTs === null) lastTs = ts;
        const dt = Math.min(0.08, (ts - lastTs) / 1000);
        lastTs = ts;

        const pIdx = pageIndexRef.current;
        const spec = STORY_PAGES[pIdx] ?? STORY_PAGES[0];

        prevTimeRef.current = localTimeRef.current;
        localTimeRef.current += dt;

        if (localTimeRef.current <= spec.duration + 0.05) {
          const from = prevTimeRef.current;
          const to = localTimeRef.current;
          if (to > from && to - from < 0.45) {
            for (const ev of spec.events) {
              if (from < ev.t && to >= ev.t) {
                onFireRef.current?.(ev);
              }
            }
          }
        }

        if (!completedRef.current && localTimeRef.current >= spec.duration) {
          completedRef.current = true;
          onCompleteRef.current?.(true);
        }

        renderFrame(pIdx, localTimeRef.current);
        rafId = requestAnimationFrame(loop);
      };

      rafId = requestAnimationFrame(loop);
      return () => {
        cancelAnimationFrame(rafId);
      };
    }, []);

    useEffect(() => {
      localTimeRef.current = 0;
      prevTimeRef.current = -0.01;
      completedRef.current = false;
      onCompleteRef.current?.(false);
      renderFnRef.current(pageIndex, 0);
    }, [pageIndex]);

    useImperativeHandle(ref, () => ({
      restartPage() {
        localTimeRef.current = 0;
        prevTimeRef.current = -0.01;
        completedRef.current = false;
        onCompleteRef.current?.(false);
        renderFnRef.current(pageIndexRef.current, 0);
      },
      skipToEnd() {
        const spec = STORY_PAGES[pageIndexRef.current] ?? STORY_PAGES[0];
        localTimeRef.current = spec.duration;
        prevTimeRef.current = spec.duration;
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current?.(true);
        }
        renderFnRef.current(pageIndexRef.current, spec.duration);
      },
    }));

    return (
      <svg
        ref={svgRef}
        id="gemara-svg-careful-what-you-wish-for"
        viewBox="0 0 720 1000"
        className={`block w-full h-auto select-none ig-stage ${darkMode ? 'ig-dark' : 'ig-light'}`}
        role="img"
        aria-label={STORY_PAGES[pageIndex]?.name ?? 'Gemara story animation'}
      >
        <defs id="gs-defs">
          <radialGradient id="gs-bg-dark" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#1e1c18" />
            <stop offset="60%" stopColor="#151310" />
            <stop offset="100%" stopColor="#11100d" />
          </radialGradient>
          <radialGradient id="gs-bg-light" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="60%" stopColor="#f7f3ea" />
            <stop offset="100%" stopColor="#eee7d8" />
          </radialGradient>
          <radialGradient id="gs-aura-grad" cx="50%" cy="40%" r="52%">
            <stop offset="0%" stopColor="#e2b869" stopOpacity="0.11" />
            <stop offset="55%" stopColor="#c49540" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#c49540" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gs-palm-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e2b869" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#c99b44" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#c99b44" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gs-water-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a9cce0" />
            <stop offset="100%" stopColor="#5884a0" />
          </linearGradient>
          <linearGradient id="gs-dew-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e4f2f8" />
            <stop offset="55%" stopColor="#8fb8d0" />
            <stop offset="100%" stopColor="#5b88a3" />
          </linearGradient>
          <filter id="gs-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Warm sanctuary backdrop */}
        <rect x="0" y="0" width="720" height="1000" fill={darkMode ? 'url(#gs-bg-dark)' : 'url(#gs-bg-light)'} />
        <ellipse id="gs-aura" cx="360" cy="460" rx="400" ry="440" fill="url(#gs-aura-grad)" />
        <g>
          {MOTES_SEED.map(([x, y, r], i) => (
            <circle key={i} id={`gs-mote-${i}`} cx={x} cy={y} r={r} fill="#e8c26d" opacity="0" />
          ))}
        </g>

        {/* Sleek top progress bar + quiet eyebrow */}
        <rect x="0" y="0" width="720" height="7" className="ig-prog-track" />
        <rect id="ig-hud-prog" x="0" y="0" width="0" height="7" className="ig-gold" />
        <text id="gs-hud-ref" x="52" y="64" className="ig-sans ig-dim" fontSize="22" fontWeight="600" letterSpacing="1.8">
          TAANIT 4A
        </text>
        <text id="gs-hud-sec" x="668" y="64" textAnchor="end" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.8">
          INTRO
        </text>

        {/* ==================== P0: HOOK (ZERO SPOILERS) ==================== */}
        <g id="gs-p-0" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="256" textAnchor="middle" className="ig-sans ig-gold" fontSize="23" fontWeight="700" letterSpacing="3">
            A TALMUD STORY
          </text>
          <text id="gs-tw-0-1" x="360" y="378" textAnchor="middle" className="ig-serif ig-ink" fontSize="60" fontWeight="700" opacity="0">
            Ever make a wish
          </text>
          <text id="gs-tw-0-2" x="360" y="454" textAnchor="middle" className="ig-serif ig-ink" fontSize="60" fontWeight="700" opacity="0">
            with a loophole?
          </text>
          <g id="gs-0-sub" opacity="0">
            <text x="360" y="556" textAnchor="middle" className="ig-sans ig-dim" fontSize="31">
              Like a genie story — word it loosely,
            </text>
            <text x="360" y="604" textAnchor="middle" className="ig-sans ig-dim" fontSize="31">
              and things can go sideways fast.
            </text>
          </g>
          <g id="gs-0-q0" transform="translate(268 728)" opacity="0">
            <circle r="30" className="ig-card-alt ig-gold-stroke" strokeWidth="2" />
            <text y="11" textAnchor="middle" className="ig-serif ig-gold" fontSize="34" fontWeight="700">?</text>
          </g>
          <g id="gs-0-q1" transform="translate(360 728)" opacity="0">
            <circle r="30" className="ig-card-alt ig-gold-stroke" strokeWidth="2" />
            <text y="11" textAnchor="middle" className="ig-serif ig-gold" fontSize="34" fontWeight="700">?</text>
          </g>
          <g id="gs-0-q2" transform="translate(452 728)" opacity="0">
            <circle r="30" className="ig-card-alt ig-gold-stroke" strokeWidth="2" />
            <text y="11" textAnchor="middle" className="ig-serif ig-gold" fontSize="34" fontWeight="700">?</text>
          </g>
          <text id="gs-0-foot" x="360" y="870" textAnchor="middle" className="ig-sans ig-gold" fontSize="26" fontWeight="600" opacity="0">
            Here are 3 famous ones from the Bible &rarr;
          </text>
        </g>

        {/* ==================== P1: THE CLAIM + WHO'S TALKING ==================== */}
        <g id="gs-p-1" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="46" fontWeight="700">
            Who says this?
          </text>

          <g id="gs-1-n1" transform="translate(52 206)" opacity="0">
            <rect width="616" height="128" rx="24" className="ig-card" />
            <text x="308" y="46" textAnchor="middle" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.8">
              EARLIER TEACHER
            </text>
            <text x="308" y="96" textAnchor="middle" className="ig-serif ig-ink" fontSize="42" fontWeight="700">
              Rabbi Yonatan
            </text>
          </g>

          <line id="gs-1-arrow" x1="360" y1="340" x2="360" y2="418" className="ig-gold-stroke" strokeWidth="4.2" strokeDasharray="90" strokeDashoffset="90" />
          <polygon id="gs-1-arrow-hd" points="360,428 346,406 374,406" className="ig-gold" opacity="0" />
          <g id="gs-1-pill" opacity="0">
            <rect x="256" y="356" width="208" height="44" rx="22" className="ig-card-alt" />
            <text x="360" y="386" textAnchor="middle" className="ig-sans ig-dim" fontSize="23" fontWeight="600">
              quoted by
            </text>
          </g>

          <g id="gs-1-n2" transform="translate(52 434)" opacity="0">
            <rect width="616" height="128" rx="24" className="ig-card" />
            <text x="308" y="46" textAnchor="middle" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.8">
              LATER RABBI
            </text>
            <text x="308" y="96" textAnchor="middle" className="ig-serif ig-ink" fontSize="38" fontWeight="700">
              R’ Shmuel bar Nachmani
            </text>
          </g>

          <g id="gs-1-claim" transform="translate(52 626)" opacity="0">
            <rect width="616" height="278" rx="26" className="ig-card-alt" />
            <rect x="0" y="24" width="8" height="230" rx="4" className="ig-gold" />
            <text x="38" y="54" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.6">
              WHAT HE SAID
            </text>
            <text id="gs-tw-1-1" x="38" y="114" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “3 people asked carelessly.”
            </text>
            <text x="38" y="176" className="ig-sans ig-dim" fontSize="28">
              Not wicked — just left a bad option open.
            </text>
            <text x="38" y="228" className="ig-sans ig-dim" fontSize="28">
              <tspan className="ig-emerald" fontWeight="700">Two</tspan> turned out great.  <tspan className="ig-crimson" fontWeight="700">One</tspan> did not.
            </text>
          </g>
        </g>

        {/* ==================== P2: ELIEZER — STORY + REQUEST ==================== */}
        <g id="gs-p-2" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Eliezer’s Test
          </text>

          <g id="gs-2-scene" transform="translate(52 196)" opacity="0">
            <rect width="616" height="330" rx="28" className="ig-card" />
            <path d="M52 276 Q308 238 564 276" fill="none" className="ig-gold-stroke" strokeOpacity="0.32" strokeWidth="2.4" />
            <g transform="translate(114 260)" opacity="0.68" className="ig-gold-stroke" fill="none" strokeLinecap="round">
              <path d="M0 0 Q-6 -84 -14 -150" strokeWidth="7" />
              <path d="M-14 -150 Q-58 -164 -76 -128 M-14 -150 Q-44 -190 -14 -200 M-14 -150 Q22 -190 48 -154 M-14 -150 Q32 -146 58 -114" strokeWidth="4" />
            </g>
            <g transform="translate(308 198)">
              <rect x="-106" y="0" width="212" height="76" rx="12" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.8" />
              <line x1="-106" y1="26" x2="106" y2="26" className="ig-gold-stroke" strokeOpacity="0.35" strokeWidth="1.6" />
              <line x1="-106" y1="52" x2="106" y2="52" className="ig-gold-stroke" strokeOpacity="0.35" strokeWidth="1.6" />
              <ellipse cx="0" cy="0" rx="106" ry="20" fill="rgba(130,190,224,0.22)" className="ig-gold-stroke" strokeWidth="2.8" />
              <ellipse cx="0" cy="2" rx="88" ry="13" fill="url(#gs-water-grad)" opacity="0.78" />
              <path d="M-86 -2 V-132 H86 V-2" fill="none" className="ig-gold-stroke" strokeWidth="3.8" strokeOpacity="0.65" />
            </g>
            <g transform="translate(248 92) rotate(24)" className="ig-gold-soft ig-gold-stroke" strokeWidth="3">
              <path d="M-22 -40 H22 L28 -20 Q34 20 16 40 H-16 Q-34 20 -28 -20 Z" />
              <path d="M-28 -16 Q-44 -4 -24 14" fill="none" />
            </g>
            <path id="gs-2-stream" d="M278 118 Q302 158 304 200" fill="none" stroke="#7daac4" strokeWidth="8" strokeLinecap="round" strokeDasharray="150" strokeDashoffset="150" />
            <ellipse id="gs-2-ripple" cx="304" cy="198" rx="18" ry="5" fill="none" stroke="#d0eeff" strokeWidth="2.4" opacity="0" />
            <g transform="translate(502 232)" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.5" strokeLinejoin="round">
              <path d="M-46 24 L-40 -12 Q-22 -46 4 -28 Q22 -44 38 -16 L50 -48 Q58 -60 70 -54 L66 -40 L54 -34 L48 8 L54 36 M-40 -12 L-46 36 M-22 6 L-22 36 M30 6 L30 36" />
            </g>
          </g>

          <g id="gs-2-lead" opacity="0">
            <text x="360" y="576" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              Abraham sent his servant Eliezer
            </text>
            <text x="360" y="612" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              to find a wife for his son Isaac.
            </text>
          </g>

          <g id="gs-2-quote" transform="translate(52 636)" opacity="0">
            <rect width="616" height="266" rx="26" className="ig-card" />
            <rect x="0" y="24" width="8" height="218" rx="4" className="ig-gold" />
            <text x="38" y="50" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.6">
              SO ELIEZER PRAYED
            </text>
            <text id="gs-tw-2-1" x="38" y="112" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “Whichever woman offers
            </text>
            <text id="gs-tw-2-2" x="38" y="164" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              water to me and my camels —
            </text>
            <text id="gs-tw-2-3" x="38" y="216" className="ig-serif ig-gold" fontSize="34" fontWeight="700" opacity="0">
              let her marry Isaac.”
            </text>
          </g>
        </g>

        {/* ==================== P3: ELIEZER — FLAW & ENDING ==================== */}
        <g id="gs-p-3" opacity="0">
          <text x="360" y="156" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Spot the flaw?
          </text>

          <g id="gs-3-flaw" transform="translate(52 218)" opacity="0">
            <rect width="616" height="278" rx="28" className="ig-crimson-box" />
            <text x="308" y="56" textAnchor="middle" className="ig-sans ig-crimson" fontSize="23" fontWeight="700" letterSpacing="2">
              THE LOOPHOLE
            </text>
            <text id="gs-tw-3-1" x="308" y="122" textAnchor="middle" className="ig-serif ig-ink" fontSize="40" fontWeight="700" opacity="0">
              He only checked kindness.
            </text>
            <text x="308" y="182" textAnchor="middle" className="ig-sans ig-dim" fontSize="28">
              What if she were blind
            </text>
            <text x="308" y="222" textAnchor="middle" className="ig-sans ig-dim" fontSize="28">
              or couldn’t walk?
            </text>
          </g>

          <g id="gs-3-arrow" transform="translate(360 552)" opacity="0">
            <line x1="0" y1="-34" x2="0" y2="24" className="ig-gold-stroke" strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="0,36 -14,14 14,14" className="ig-gold" />
          </g>

          <g id="gs-3-out" transform="translate(52 608)" opacity="0">
            <rect width="616" height="292" rx="28" className="ig-emerald-box" />
            <circle cx="308" cy="76" r="34" className="ig-emerald-box" />
            <path id="gs-3-check" d="M292 77 L303 88 L325 65" fill="none" className="ig-emerald-stroke" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset="60" />
            <text x="308" y="144" textAnchor="middle" className="ig-sans ig-emerald" fontSize="23" fontWeight="700" letterSpacing="2">
              STILL, GOD WAS KIND
            </text>
            <text x="308" y="206" textAnchor="middle" className="ig-serif ig-ink" fontSize="46" fontWeight="700">
              Rebecca arrived.
            </text>
            <text x="308" y="256" textAnchor="middle" className="ig-sans ig-dim" fontSize="28">
              The perfect wife for Isaac.
            </text>
          </g>
        </g>

        {/* ==================== P4: SAUL — STORY + PROMISE ==================== */}
        <g id="gs-p-4" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            King Saul’s Reward
          </text>

          <g id="gs-4-scene" transform="translate(52 196)" opacity="0">
            <rect width="616" height="330" rx="28" className="ig-card" />
            <path d="M36 274 Q180 202 308 274 Q436 202 580 274" fill="none" className="ig-gold-stroke" strokeOpacity="0.32" strokeWidth="2.4" />
            <g transform="translate(148 164)">
              <line x1="-26" y1="104" x2="-26" y2="-104" className="ig-crimson-stroke" strokeWidth="6" strokeLinecap="round" />
              <path d="M-26 -128 L-38 -100 H-14 Z" className="ig-crimson" />
              <path d="M8 -52 H78 V52 Q43 96 8 52 Z" className="ig-crimson-box" />
              <text x="24" y="132" textAnchor="middle" className="ig-sans ig-crimson" fontSize="22" fontWeight="700">GOLIATH</text>
            </g>
            <path id="gs-4-arc" d="M468 204 Q308 16 158 124" fill="none" className="ig-emerald-stroke" strokeWidth="4.5" strokeDasharray="480" strokeDashoffset="480" />
            <circle id="gs-4-stone" cx="468" cy="204" r="12" className="ig-emerald" filter="url(#gs-glow)" opacity="0" />
            <g transform="translate(468 214)">
              <path d="M-32 -16 C-12 20 12 20 32 -16" fill="none" className="ig-emerald-stroke" strokeWidth="4.4" strokeLinecap="round" />
              <path d="M0 -110 L12 -82 L40 -96 L32 -60 H-32 L-40 -96 L-12 -82 Z" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.8" strokeLinejoin="round" />
              <text x="0" y="64" textAnchor="middle" className="ig-sans ig-emerald" fontSize="22" fontWeight="700">BIG PRIZE</text>
            </g>
          </g>

          <g id="gs-4-lead" opacity="0">
            <text x="360" y="576" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              Goliath terrified the army.
            </text>
            <text x="360" y="612" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              No one dared to fight him.
            </text>
          </g>

          <g id="gs-4-quote" transform="translate(52 636)" opacity="0">
            <rect width="616" height="266" rx="26" className="ig-card" />
            <rect x="0" y="24" width="8" height="218" rx="4" className="ig-gold" />
            <text x="38" y="50" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.6">
              SO KING SAUL PROMISED
            </text>
            <text id="gs-tw-4-1" x="38" y="112" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “Whoever kills Goliath
            </text>
            <text id="gs-tw-4-2" x="38" y="164" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              gets huge riches — and
            </text>
            <text id="gs-tw-4-3" x="38" y="216" className="ig-serif ig-gold" fontSize="34" fontWeight="700" opacity="0">
              marries my daughter!”
            </text>
          </g>
        </g>

        {/* ==================== P5: SAUL — FLAW & ENDING ==================== */}
        <g id="gs-p-5" opacity="0">
          <text x="360" y="156" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Spot the flaw?
          </text>

          <g id="gs-5-flaw" transform="translate(52 218)" opacity="0">
            <rect width="616" height="278" rx="28" className="ig-crimson-box" />
            <text x="308" y="56" textAnchor="middle" className="ig-sans ig-crimson" fontSize="23" fontWeight="700" letterSpacing="2">
              THE LOOPHOLE
            </text>
            <text id="gs-tw-5-1" x="308" y="122" textAnchor="middle" className="ig-serif ig-ink" fontSize="40" fontWeight="700" opacity="0">
              No rules on who wins!
            </text>
            <text x="308" y="182" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              What if it were a slave — or someone
            </text>
            <text x="308" y="222" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              barred by law from marrying her?
            </text>
          </g>

          <g id="gs-5-arrow" transform="translate(360 552)" opacity="0">
            <line x1="0" y1="-34" x2="0" y2="24" className="ig-gold-stroke" strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="0,36 -14,14 14,14" className="ig-gold" />
          </g>

          <g id="gs-5-out" transform="translate(52 608)" opacity="0">
            <rect width="616" height="292" rx="28" className="ig-emerald-box" />
            <circle cx="308" cy="76" r="34" className="ig-emerald-box" />
            <path id="gs-5-check" d="M292 77 L303 88 L325 65" fill="none" className="ig-emerald-stroke" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset="60" />
            <text x="308" y="144" textAnchor="middle" className="ig-sans ig-emerald" fontSize="23" fontWeight="700" letterSpacing="2">
              STILL, GOD WAS KIND
            </text>
            <text x="308" y="206" textAnchor="middle" className="ig-serif ig-ink" fontSize="46" fontWeight="700">
              David stepped up.
            </text>
            <text x="308" y="256" textAnchor="middle" className="ig-sans ig-dim" fontSize="28">
              Israel’s future king.
            </text>
          </g>
        </g>

        {/* ==================== P6: JEPHTHAH — CLOSED DOOR (NO SPOILER!) ==================== */}
        <g id="gs-p-6" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Jephthah’s Vow
          </text>

          <g id="gs-6-scene" transform="translate(52 196)" opacity="0">
            <rect width="616" height="330" rx="28" className="ig-card" />
            <g transform="translate(308 184)">
              {/* Closed wooden/stone door inside arch */}
              <path d="M-112 118 V-74 A112 72 0 0 1 112 -74 V118" className="ig-card-alt ig-gold-stroke" strokeWidth="4.2" />
              <line x1="-142" y1="118" x2="142" y2="118" className="ig-gold-stroke" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
              <rect x="-86" y="-44" width="172" height="160" rx="4" className="ig-card ig-gold-stroke" strokeWidth="2" />
              <line id="gs-6-seam" x1="0" y1="-44" x2="0" y2="116" className="ig-crimson-stroke" strokeWidth="3" opacity="0.25" />
              <circle cx="-18" cy="40" r="6" className="ig-gold" opacity="0.7" />
              <circle cx="18" cy="40" r="6" className="ig-gold" opacity="0.7" />
              <text y="-78" textAnchor="middle" className="ig-sans ig-dim" fontSize="22" fontWeight="700" letterSpacing="1.6">
                ?
              </text>
            </g>
          </g>

          <g id="gs-6-lead" opacity="0">
            <text x="360" y="576" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              Before heading into battle,
            </text>
            <text x="360" y="612" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              this leader made a wild vow:
            </text>
          </g>

          <g id="gs-6-quote" transform="translate(52 636)" opacity="0">
            <rect width="616" height="266" rx="26" className="ig-card" />
            <rect x="0" y="24" width="8" height="218" rx="4" className="ig-crimson" />
            <text x="38" y="50" className="ig-sans ig-crimson" fontSize="22" fontWeight="700" letterSpacing="1.6">
              JEPHTHAH PROMISED GOD
            </text>
            <text id="gs-tw-6-1" x="38" y="112" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “Whatever walks out my
            </text>
            <text id="gs-tw-6-2" x="38" y="164" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              front door to greet me —
            </text>
            <text id="gs-tw-6-3" x="38" y="216" className="ig-serif ig-crimson" fontSize="34" fontWeight="700" opacity="0">
              I’ll offer it as a sacrifice.”
            </text>
          </g>
        </g>

        {/* ==================== P7: JEPHTHAH — FLAW + DOOR OPENS! ==================== */}
        <g id="gs-p-7" opacity="0">
          <text x="360" y="148" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Spot the flaw?
          </text>

          <g id="gs-7-flaw" transform="translate(52 200)" opacity="0">
            <rect width="616" height="292" rx="28" className="ig-crimson-box" />
            <text x="308" y="52" textAnchor="middle" className="ig-sans ig-crimson" fontSize="23" fontWeight="700" letterSpacing="2">
              THE LOOPHOLE
            </text>
            <text id="gs-tw-7-1" x="308" y="114" textAnchor="middle" className="ig-serif ig-ink" fontSize="38" fontWeight="700" opacity="0">
              A dog or a pig?
            </text>
            <text x="308" y="168" textAnchor="middle" className="ig-sans ig-dim" fontSize="26">
              Non-kosher animals are forbidden
            </text>
            <text x="308" y="206" textAnchor="middle" className="ig-sans ig-dim" fontSize="26">
              on God’s altar — it showed disrespect.
            </text>
            <text x="308" y="252" textAnchor="middle" className="ig-sans ig-crimson" fontSize="25" fontWeight="700">
              So unlike the first two, he got no pass.
            </text>
          </g>

          <g id="gs-7-arrow" transform="translate(360 526)" opacity="0">
            <line x1="0" y1="-22" x2="0" y2="18" className="ig-crimson-stroke" strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="0,28 -13,8 13,8" className="ig-crimson" />
          </g>

          <g id="gs-7-out" transform="translate(52 560)" opacity="0">
            <rect width="616" height="362" rx="28" className="ig-crimson-box-strong" />
            {/* Doorway opens right here on the twist! */}
            <g transform="translate(308 116)">
              <path d="M-74 72 V-36 A74 48 0 0 1 74 -36 V72" className="ig-card ig-gold-stroke" strokeWidth="3.2" />
              <line x1="-96" y1="72" x2="96" y2="72" className="ig-gold-stroke" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" />
              <rect id="gs-7-door-glow" x="-56" y="-22" width="112" height="92" rx="4" className="ig-crimson-soft" opacity="0" />
              <g id="gs-7-daughter" opacity="0">
                <circle cx="0" cy="4" r="14" className="ig-crimson" />
                <path d="M-20 68 L-10 20 H10 L20 68 Z" className="ig-crimson" opacity="0.88" />
              </g>
            </g>
            <text x="308" y="232" textAnchor="middle" className="ig-sans ig-crimson" fontSize="22" fontWeight="700" letterSpacing="2">
              WHEN HE CAME HOME
            </text>
            <text x="308" y="286" textAnchor="middle" className="ig-serif ig-ink" fontSize="42" fontWeight="700">
              His daughter walked out.
            </text>
            <text x="308" y="330" textAnchor="middle" className="ig-sans ig-dim" fontSize="26">
              A heartbreaking tragedy.
            </text>
          </g>
        </g>

        {/* ==================== P8: PRIDE STANDOFF ==================== */}
        <g id="gs-p-8" opacity="0">
          <text x="360" y="146" textAnchor="middle" className="ig-serif ig-ink" fontSize="44" fontWeight="700">
            Couldn’t someone stop it?
          </text>

          <g id="gs-8-setup" transform="translate(52 192)" opacity="0">
            <rect width="616" height="162" rx="24" className="ig-card-alt" />
            <rect x="0" y="22" width="8" height="118" rx="4" className="ig-gold" />
            <text x="36" y="54" className="ig-sans ig-ink" fontSize="28" fontWeight="700">
              Yes! A sage can cancel a bad vow.
            </text>
            <text x="36" y="100" className="ig-sans ig-dim" fontSize="24.5">
              Jeremiah asks: “Is there no physician?”
            </text>
            <text x="36" y="134" className="ig-sans ig-dim" fontSize="24.5">
              (a healer — meaning the High Priest nearby!)
            </text>
          </g>

          <g id="gs-8-top" transform="translate(52 392)" opacity="0">
            <rect width="616" height="178" rx="26" className="ig-card ig-crimson-stroke" strokeWidth="1.8" />
            <circle cx="82" cy="89" r="40" className="ig-crimson-box" />
            <path d="M62 102 L68 74 L82 86 L96 74 L102 102 Z" fill="none" className="ig-crimson-stroke" strokeWidth="3.2" strokeLinejoin="round" />
            <text x="148" y="66" className="ig-serif ig-ink" fontSize="36" fontWeight="700">Jephthah</text>
            <text x="148" y="100" className="ig-sans ig-dim" fontSize="22" fontWeight="600">LEADER OF ISRAEL</text>
            <text x="148" y="144" className="ig-serif ig-crimson" fontSize="28" fontWeight="700" fontStyle="italic">
              “Let Pinchas come to ME.”
            </text>
          </g>

          <g id="gs-8-gap" transform="translate(360 638)" opacity="0">
            <rect x="-126" y="-42" width="252" height="84" rx="42" className="ig-crimson-box" />
            <text y="-3" textAnchor="middle" className="ig-sans ig-crimson" fontSize="26" fontWeight="800" letterSpacing="2">PRIDE</text>
            <text y="26" textAnchor="middle" className="ig-sans ig-dim" fontSize="21">Neither man moved</text>
          </g>

          <g id="gs-8-bot" transform="translate(52 704)" opacity="0">
            <rect width="616" height="178" rx="26" className="ig-card ig-gold-stroke" strokeWidth="1.8" />
            <circle cx="82" cy="89" r="40" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.4" />
            <rect x="62" y="69" width="40" height="40" rx="6" fill="none" className="ig-gold-stroke" strokeWidth="3" />
            <line x1="62" y1="89" x2="102" y2="89" className="ig-gold-stroke" strokeWidth="2" />
            <line x1="82" y1="69" x2="82" y2="109" className="ig-gold-stroke" strokeWidth="2" />
            <text x="148" y="66" className="ig-serif ig-ink" fontSize="36" fontWeight="700">Pinchas</text>
            <text x="148" y="100" className="ig-sans ig-dim" fontSize="22" fontWeight="600">HIGH PRIEST</text>
            <text x="148" y="144" className="ig-serif ig-gold" fontSize="28" fontWeight="700" fontStyle="italic">
              “Let Jephthah come to ME.”
            </text>
          </g>

          <text id="gs-8-foot" x="360" y="940" textAnchor="middle" className="ig-sans ig-dim" fontSize="25" opacity="0">
            Both men paid a heavy price for their ego.
          </text>
        </g>

        {/* ==================== P9: DID GOD WANT THIS? NO! ==================== */}
        <g id="gs-p-9" opacity="0">
          <g id="gs-9-head" opacity="0">
            <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="46" fontWeight="700">
              Wait — did God want this?
            </text>
            <text x="360" y="226" textAnchor="middle" className="ig-sans ig-emerald" fontSize="54" fontWeight="800" letterSpacing="3">
              NO.
            </text>
            <text x="360" y="286" textAnchor="middle" className="ig-sans ig-dim" fontSize="26">
              Jeremiah 19:5 gives 3 clear denials:
            </text>
          </g>

          <g id="gs-9-c1" transform="translate(52 338)" opacity="0">
            <rect width="616" height="168" rx="24" className="ig-card" />
            <rect x="0" y="22" width="8" height="124" rx="4" className="ig-gold" />
            <text x="38" y="48" className="ig-sans ig-gold" fontSize="22" fontWeight="700">1. “I NEVER COMMANDED IT”</text>
            <text x="38" y="102" className="ig-serif ig-ink" fontSize="36" fontWeight="700">Mesha, King of Moab</text>
            <text x="38" y="140" className="ig-sans ig-dim" fontSize="25">Sacrificed his son in a desperate siege.</text>
          </g>

          <g id="gs-9-c2" transform="translate(52 534)" opacity="0">
            <rect width="616" height="168" rx="24" className="ig-card" />
            <rect x="0" y="22" width="8" height="124" rx="4" className="ig-crimson" />
            <text x="38" y="48" className="ig-sans ig-crimson" fontSize="22" fontWeight="700">2. “I NEVER EVEN HINTED IT”</text>
            <text x="38" y="102" className="ig-serif ig-ink" fontSize="36" fontWeight="700">Jephthah</text>
            <text x="38" y="140" className="ig-sans ig-dim" fontSize="25">God never asked for his daughter.</text>
          </g>

          <g id="gs-9-c3" transform="translate(52 730)" opacity="0">
            <rect width="616" height="168" rx="24" className="ig-card" />
            <rect x="0" y="22" width="8" height="124" rx="4" className="ig-emerald" />
            <text x="38" y="48" className="ig-sans ig-emerald" fontSize="22" fontWeight="700">3. “IT NEVER CROSSED MY MIND”</text>
            <text x="38" y="102" className="ig-serif ig-ink" fontSize="36" fontWeight="700">Isaac, son of Abraham</text>
            <text x="38" y="140" className="ig-sans ig-emerald" fontSize="25" fontWeight="600">Purely a test — never meant to happen.</text>
          </g>
        </g>

        {/* ==================== P10: THE BIG AHA BRIDGE TO RAIN ==================== */}
        <g id="gs-p-10" opacity="0">
          <text x="360" y="206" textAnchor="middle" className="ig-sans ig-gold" fontSize="23" fontWeight="700" letterSpacing="2.4">
            HOLD ON — ONE BIG QUESTION
          </text>
          <text id="gs-tw-10-1" x="360" y="308" textAnchor="middle" className="ig-serif ig-ink" fontSize="50" fontWeight="700" opacity="0">
            Why is this in a chapter
          </text>
          <text id="gs-tw-10-2" x="360" y="376" textAnchor="middle" className="ig-serif ig-ink" fontSize="50" fontWeight="700" opacity="0">
            about rain?
          </text>

          <g id="gs-10-arrow" transform="translate(360 472)" opacity="0">
            <line x1="0" y1="-34" x2="0" y2="26" className="ig-emerald-stroke" strokeWidth="4.5" strokeLinecap="round" />
            <polygon points="0,38 -14,16 14,16" className="ig-emerald" />
          </g>

          <g id="gs-10-answer" transform="translate(52 540)" opacity="0">
            <rect width="616" height="290" rx="28" className="ig-emerald-box" />
            <text x="308" y="56" textAnchor="middle" className="ig-sans ig-emerald" fontSize="23" fontWeight="700" letterSpacing="2">
              THE SURPRISE TWIST
            </text>
            <text x="308" y="118" textAnchor="middle" className="ig-serif ig-ink" fontSize="40" fontWeight="700">
              The Jewish people
            </text>
            <text x="308" y="166" textAnchor="middle" className="ig-serif ig-ink" fontSize="40" fontWeight="700">
              did it too — twice!
            </text>
            <text x="308" y="218" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              Two poetic wishes left loopholes.
            </text>
            <text x="308" y="258" textAnchor="middle" className="ig-sans ig-emerald" fontSize="27" fontWeight="700">
              God gently upgraded both.
            </text>
          </g>

          <text id="gs-10-foot" x="360" y="902" textAnchor="middle" className="ig-sans ig-dim" fontSize="25" opacity="0">
            (Told by Rabbi Berekhya · Taanit 4a:11)
          </text>
        </g>

        {/* ==================== P11: WISH #1 SETUP — "LIKE RAIN" ==================== */}
        <g id="gs-p-11" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Wish #1: “Like Rain”
          </text>

          <g id="gs-11-scene" transform="translate(52 200)" opacity="0">
            <rect width="616" height="312" rx="28" className="ig-card" />
            <g transform="translate(308 148)">
              <path d="M-112 20 A48 44 0 0 1 -58 -36 A68 60 0 0 1 56 -38 A48 44 0 0 1 112 20 Z" fill="rgba(143,184,208,0.22)" stroke="#7daac4" strokeWidth="3.4" />
              <g stroke="#7daac4" strokeWidth="4.6" strokeLinecap="round">
                {RAIN_OFFSETS.map((_, i) => (
                  <line key={i} id={`gs-rain-${i}`} x1="0" y1="26" x2="-8" y2="48" />
                ))}
              </g>
            </g>
          </g>

          <g id="gs-11-lead" opacity="0">
            <text x="360" y="562" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              In Hosea, the Jewish people prayed
            </text>
            <text x="360" y="598" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              for God’s closeness and blessing:
            </text>
          </g>

          <g id="gs-11-quote" transform="translate(52 620)" opacity="0">
            <rect width="616" height="278" rx="26" className="ig-card" />
            <rect x="0" y="24" width="8" height="230" rx="4" className="ig-gold" />
            <text x="38" y="52" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.6">
              WHAT THEY ASKED
            </text>
            <text id="gs-tw-11-1" x="38" y="114" className="ig-serif ig-ink" fontSize="36" fontWeight="700" opacity="0">
              “May God come to us
            </text>
            <text id="gs-tw-11-2" x="38" y="168" className="ig-serif ig-gold" fontSize="36" fontWeight="700" opacity="0">
              like the rain.”
            </text>
            <text x="38" y="226" className="ig-sans ig-dim" fontSize="26">
              Sounds wonderful — right?
            </text>
          </g>
        </g>

        {/* ==================== P12: WISH #1 UPGRADE — RAIN -> DEW ==================== */}
        <g id="gs-p-12" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Rain &rarr; Morning Dew
          </text>

          <g id="gs-12-flaw" transform="translate(52 206)" opacity="0">
            <rect width="616" height="270" rx="28" className="ig-crimson-box" />
            <text x="308" y="52" textAnchor="middle" className="ig-sans ig-crimson" fontSize="23" fontWeight="700" letterSpacing="2">
              THE HIDDEN FLAW
            </text>
            <text x="308" y="112" textAnchor="middle" className="ig-serif ig-ink" fontSize="36" fontWeight="700">
              Rain isn’t always good!
            </text>
            <rect x="30" y="142" width="268" height="90" rx="18" className="ig-emerald-box" />
            <text x="164" y="182" textAnchor="middle" className="ig-sans ig-emerald" fontSize="25" fontWeight="700">✓ Winter</text>
            <text x="164" y="214" textAnchor="middle" className="ig-sans ig-dim" fontSize="22">Helps crops</text>
            <rect x="318" y="142" width="268" height="90" rx="18" className="ig-crimson-box" />
            <text x="452" y="182" textAnchor="middle" className="ig-sans ig-crimson" fontSize="25" fontWeight="700">✗ Summer</text>
            <text x="452" y="214" textAnchor="middle" className="ig-sans ig-dim" fontSize="22">Ruins crops</text>
          </g>

          <g id="gs-12-arrow" transform="translate(360 518)" opacity="0">
            <rect x="-152" y="-26" width="304" height="52" rx="26" className="ig-emerald-box" />
            <text y="8" textAnchor="middle" className="ig-sans ig-emerald" fontSize="22" fontWeight="800" letterSpacing="1.3">
              ↓ GOD ANSWERED ↓
            </text>
          </g>

          <g id="gs-12-out" transform="translate(52 560)" opacity="0">
            <rect width="616" height="360" rx="28" className="ig-card ig-emerald-stroke" strokeWidth="2.2" />
            <text x="308" y="48" textAnchor="middle" className="ig-sans ig-emerald" fontSize="22" fontWeight="700" letterSpacing="1.6">
              “MY DAUGHTER, EVEN BETTER…”
            </text>
            <g transform="translate(308 118)">
              <path d="M-142 36 Q-44 -4 0 22 Q44 -4 142 36" fill="none" className="ig-emerald-stroke" strokeWidth="4" strokeLinecap="round" />
              {DEW_ITEMS.map((d, i) => (
                <g key={i} id={`gs-dew-${i}`} transform={`translate(${d.dx} ${d.baseY})`}>
                  <path d="M0 -18 C8 -6 11 2 11 7 A11 11 0 0 1 -11 7 C-11 2 -8 -6 0 -18 Z" fill="url(#gs-dew-grad)" stroke="#e8f7ff" strokeWidth="1.2" />
                </g>
              ))}
            </g>
            <text id="gs-tw-12-1" x="308" y="216" textAnchor="middle" className="ig-serif ig-ink" fontSize="38" fontWeight="700" opacity="0">
              “I’ll be like morning dew.”
            </text>
            <rect x="44" y="250" width="528" height="66" rx="33" className="ig-emerald-box" />
            <text x="308" y="292" textAnchor="middle" className="ig-sans ig-emerald" fontSize="25" fontWeight="700">
              ✓ Gentle &amp; good every day of the year
            </text>
          </g>
        </g>

        {/* ==================== P13: WISH #2 SETUP — "LIKE A SEAL" ==================== */}
        <g id="gs-p-13" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Wish #2: “Like a Seal”
          </text>

          <g id="gs-13-scene" transform="translate(52 200)" opacity="0">
            <rect width="616" height="312" rx="28" className="ig-card" />
            <g transform="translate(216 146)">
              <path d="M0 40 C-52 6 -62 -46 -26 -56 C-6 -62 0 -36 0 -36 C0 -36 6 -62 26 -56 C62 -46 52 6 0 40 Z" className="ig-gold-soft ig-gold-stroke" strokeWidth="3.6" />
              <text y="84" textAnchor="middle" className="ig-sans ig-dim" fontSize="24" fontWeight="600">On the Heart</text>
            </g>
            <g transform="translate(404 146)">
              <rect x="-28" y="-56" width="56" height="92" rx="18" className="ig-gold-soft ig-gold-stroke" strokeWidth="3.6" />
              <circle cx="0" cy="-10" r="16" fill="none" className="ig-gold-stroke" strokeWidth="3.2" />
              <text y="84" textAnchor="middle" className="ig-sans ig-dim" fontSize="24" fontWeight="600">On the Arm</text>
            </g>
          </g>

          <g id="gs-13-lead" opacity="0">
            <text x="360" y="562" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              In Song of Songs, the Jewish people
            </text>
            <text x="360" y="598" textAnchor="middle" className="ig-sans ig-dim" fontSize="27">
              asked God to never forget them:
            </text>
          </g>

          <g id="gs-13-quote" transform="translate(52 620)" opacity="0">
            <rect width="616" height="278" rx="26" className="ig-card" />
            <rect x="0" y="24" width="8" height="230" rx="4" className="ig-gold" />
            <text x="38" y="52" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.6">
              WHAT THEY ASKED
            </text>
            <text id="gs-tw-13-1" x="38" y="114" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “Wear me like a seal
            </text>
            <text id="gs-tw-13-2" x="38" y="166" className="ig-serif ig-gold" fontSize="34" fontWeight="700" opacity="0">
              on Your heart and arm.”
            </text>
            <text x="38" y="226" className="ig-sans ig-dim" fontSize="25">
              (A personal stamp showing someone is dear.)
            </text>
          </g>
        </g>

        {/* ==================== P14: WISH #2 UPGRADE — SEAL -> OPEN PALMS ==================== */}
        <g id="gs-p-14" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Seal &rarr; Open Palms
          </text>

          <g id="gs-14-flaw" transform="translate(52 206)" opacity="0">
            <rect width="616" height="270" rx="28" className="ig-crimson-box" />
            <text x="308" y="48" textAnchor="middle" className="ig-sans ig-crimson" fontSize="23" fontWeight="700" letterSpacing="2">
              THE HIDDEN FLAW
            </text>
            <rect x="64" y="68" width="488" height="118" rx="18" className="ig-card-alt" />
            <g transform="translate(226 126)">
              <path d="M0 24 C-30 4 -36 -28 -16 -34 C-4 -38 0 -22 0 -22 C0 -22 4 -38 16 -34 C36 -28 30 4 0 24 Z" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.8" />
            </g>
            <g transform="translate(390 126)">
              <rect x="-18" y="-34" width="36" height="58" rx="12" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.8" />
              <circle cx="0" cy="-4" r="10" fill="none" className="ig-gold-stroke" strokeWidth="2.6" />
            </g>
            <g id="gs-14-garment">
              <rect x="64" y="68" width="488" height="118" rx="18" className="ig-veil ig-crimson-stroke" strokeDasharray="10 7" strokeWidth="2.2" />
              <text x="308" y="135" textAnchor="middle" className="ig-sans ig-crimson" fontSize="26" fontWeight="700">
                Covered by clothing!
              </text>
            </g>
            <text x="308" y="228" textAnchor="middle" className="ig-sans ig-dim" fontSize="26">
              Heart and arm aren’t always visible.
            </text>
          </g>

          <g id="gs-14-arrow" transform="translate(360 518)" opacity="0">
            <rect x="-152" y="-26" width="304" height="52" rx="26" className="ig-emerald-box" />
            <text y="8" textAnchor="middle" className="ig-sans ig-emerald" fontSize="22" fontWeight="800" letterSpacing="1.3">
              ↓ GOD ANSWERED ↓
            </text>
          </g>

          <g id="gs-14-out" transform="translate(52 560)" opacity="0">
            <rect width="616" height="360" rx="28" className="ig-card ig-emerald-stroke" strokeWidth="2.2" />
            <text x="308" y="48" textAnchor="middle" className="ig-sans ig-emerald" fontSize="22" fontWeight="700" letterSpacing="1.6">
              “MY DAUGHTER, EVEN BETTER…”
            </text>
            <circle cx="308" cy="136" r="88" fill="url(#gs-palm-glow)" />
            <g transform="translate(308 142)" className="ig-gold-soft ig-gold-stroke" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
              <g transform="translate(-80 2) scale(1.22)">
                <path d="M0 44 Q-20 42 -32 24 L-48 -6 Q-52 -15 -45 -18 Q-39 -20 -33 -8 L-26 6 L-28 -28 Q-28 -36 -21 -36 Q-15 -36 -13 -26 L-10 2 L-8 -36 Q-6 -44 1 -44 Q8 -44 8 -34 L6 2 L14 -28 Q18 -36 24 -32 Q28 -28 22 -10 L18 18 Q16 42 0 44 Z" />
              </g>
              <g transform="translate(80 2) scale(-1.22 1.22)">
                <path d="M0 44 Q-20 42 -32 24 L-48 -6 Q-52 -15 -45 -18 Q-39 -20 -33 -8 L-26 6 L-28 -28 Q-28 -36 -21 -36 Q-15 -36 -13 -26 L-10 2 L-8 -36 Q-6 -44 1 -44 Q8 -44 8 -34 L6 2 L14 -28 Q18 -36 24 -32 Q28 -28 22 -10 L18 18 Q16 42 0 44 Z" />
              </g>
              <g transform="translate(0 -16) scale(1.22)" className="ig-emerald-soft ig-emerald-stroke" strokeWidth="2" filter="url(#gs-glow)">
                <path d="M-26 14 V-4 H-19 V-11 H-11 V-4 H-5 V-14 H5 V-4 H11 V-11 H19 V-4 H26 V14 Z" />
                <path d="M-6 14 V5 A6 6 0 0 1 6 5 V14" fill="none" />
              </g>
            </g>
            <text id="gs-tw-14-1" x="308" y="240" textAnchor="middle" className="ig-serif ig-ink" fontSize="31" fontWeight="700" opacity="0">
              “You’re engraved on the
            </text>
            <text id="gs-tw-14-2" x="308" y="278" textAnchor="middle" className="ig-serif ig-ink" fontSize="31" fontWeight="700" opacity="0">
              palms of My open hands.”
            </text>
            <text x="308" y="322" textAnchor="middle" className="ig-sans ig-emerald" fontSize="24" fontWeight="700">
              ✓ Always uncovered — always in view
            </text>
          </g>
        </g>

        {/* ==================== P15: SUMMARY & TAKEAWAY ==================== */}
        <g id="gs-p-15" opacity="0">
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            The Whole Story
          </text>

          {SUMMARY_ROWS.map((r, i) => (
            <g key={r.who} id={`gs-srow-${i}`} transform={`translate(52 ${r.y})`} opacity="0">
              <rect width="616" height="80" rx="20" className="ig-card" />
              <rect x="0" y="15" width="8" height="50" rx="4" className={r.tone === 'good' ? 'ig-emerald' : 'ig-crimson'} />
              <text x="34" y="51" className="ig-serif ig-ink" fontSize="33" fontWeight="700">
                {r.who}
              </text>
              <rect
                x="378"
                y="15"
                width="210"
                height="50"
                rx="25"
                className={r.tone === 'good' ? 'ig-emerald-box' : 'ig-crimson-box'}
              />
              <text
                x="483"
                y="48"
                textAnchor="middle"
                className={`ig-sans ${r.tone === 'good' ? 'ig-emerald' : 'ig-crimson'}`}
                fontSize="24"
                fontWeight="700"
              >
                {r.out}
              </text>
            </g>
          ))}

          <g id="gs-15-close" transform="translate(52 706)" opacity="0">
            <rect width="616" height="224" rx="26" className="ig-card-alt ig-gold-stroke" strokeWidth="1.8" />
            <text x="308" y="48" textAnchor="middle" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="2">
              THE TAKEAWAY
            </text>
            <text id="gs-tw-15-1" x="308" y="108" textAnchor="middle" className="ig-serif ig-ink" fontSize="36" fontWeight="700" opacity="0">
              Our words have blind spots.
            </text>
            <text x="308" y="156" textAnchor="middle" className="ig-sans ig-dim" fontSize="26">
              When we pray honestly, God answers
            </text>
            <text x="308" y="192" textAnchor="middle" className="ig-sans ig-emerald" fontSize="27" fontWeight="700">
              with something even better.
            </text>
          </g>
        </g>

        {/* Live glowing golden writing cursor */}
        <circle id="gs-type-cursor" cx="-40" cy="-40" r="9" className="ig-gold" filter="url(#gs-glow)" opacity="0" />
      </svg>
    );
  },
);
