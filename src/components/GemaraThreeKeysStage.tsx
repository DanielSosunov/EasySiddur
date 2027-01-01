import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import type {
  GemaraStoryStageHandle,
  PageTimingSpec,
  StoryAudioEvent,
} from './GemaraStoryStage';

export const THREE_KEYS_PAGES: readonly PageTimingSpec[] = [
  {
    id: 'hook',
    dataPageId: 'why-power',
    name: 'Why Rain Is “Power”',
    sectionLabel: 'INTRO',
    ref: 'Taanit 2a',
    duration: 5.6,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, dur: 0.95, kind: 'quill_write' },
      { t: 1.45, dur: 0.9, kind: 'quill_write' },
      { t: 2.55, kind: 'card_pop' },
      { t: 3.15, kind: 'rain_patter' },
      { t: 3.9, kind: 'note_chime' },
    ],
  },
  {
    id: 'why-power',
    dataPageId: 'why-power',
    name: 'Why Say “Might”?',
    sectionLabel: 'THE QUESTION',
    ref: 'Taanit 2a:8',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.4, kind: 'card_pop' },
      { t: 1.35, kind: 'upgrade_whoosh' },
      { t: 2.2, kind: 'card_pop' },
      { t: 2.85, dur: 0.95, kind: 'quill_write' },
      { t: 3.85, dur: 0.9, kind: 'quill_write' },
    ],
  },
  {
    id: 'word-link',
    dataPageId: 'why-power',
    name: 'One Clue Phrase',
    sectionLabel: 'STEP 1 · CLUE',
    ref: 'Taanit 2a:9',
    duration: 6.8,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.7, kind: 'card_pop' },
      { t: 1.65, kind: 'whoosh_soft' },
      { t: 2.2, kind: 'card_pop' },
      { t: 3.35, kind: 'note_chime' },
    ],
  },
  {
    id: 'creation-might',
    dataPageId: 'why-power',
    name: 'Rain = Creation Power',
    sectionLabel: 'STEP 2 · LINK',
    ref: 'Taanit 2a:10',
    duration: 6.8,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, kind: 'row_tick', idx: 0 },
      { t: 1.2, kind: 'row_tick', idx: 1 },
      { t: 1.95, kind: 'row_tick', idx: 2 },
      { t: 2.9, dur: 0.95, kind: 'quill_write' },
      { t: 4.1, kind: 'good_chime' },
    ],
  },
  {
    id: 'heart-service',
    dataPageId: 'heart-service',
    name: 'Why Inside Prayer?',
    sectionLabel: 'STEP 3 · PRAYER',
    ref: 'Taanit 2a:11',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, kind: 'card_pop' },
      { t: 1.8, kind: 'whoosh_soft' },
      { t: 2.35, dur: 0.95, kind: 'quill_write' },
      { t: 3.65, kind: 'note_chime' },
    ],
  },
  {
    id: 'rain-promised',
    dataPageId: 'heart-service',
    name: 'The Very Next Verse',
    sectionLabel: 'THE ANSWER',
    ref: 'Taanit 2a:11',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, kind: 'card_pop' },
      { t: 1.4, kind: 'whoosh_soft' },
      { t: 2.0, kind: 'rain_patter' },
      { t: 3.05, dur: 0.95, kind: 'quill_write' },
      { t: 4.2, kind: 'good_chime' },
    ],
  },
  {
    id: 'keys-intro',
    dataPageId: 'three-keys',
    name: 'Three Keys God Keeps',
    sectionLabel: 'THE 3 KEYS',
    ref: 'Taanit 2a:12',
    duration: 6.2,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, dur: 1.0, kind: 'quill_write' },
      { t: 1.5, dur: 0.95, kind: 'quill_write' },
      { t: 2.8, kind: 'row_tick', idx: 0 },
      { t: 3.1, kind: 'row_tick', idx: 1 },
      { t: 3.4, kind: 'row_tick', idx: 2 },
    ],
  },
  {
    id: 'key-rain',
    dataPageId: 'three-keys',
    name: 'Key #1: Rain',
    sectionLabel: 'KEY 1 OF 3',
    ref: 'Taanit 2a:13',
    duration: 6.6,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.65, kind: 'door_creak' },
      { t: 1.15, kind: 'rain_patter' },
      { t: 2.25, dur: 0.95, kind: 'quill_write' },
      { t: 3.25, dur: 0.95, kind: 'quill_write' },
    ],
  },
  {
    id: 'key-birth',
    dataPageId: 'three-keys',
    name: 'Key #2: Birth',
    sectionLabel: 'KEY 2 OF 3',
    ref: 'Taanit 2a:13–2b:1',
    duration: 6.6,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.65, kind: 'upgrade_whoosh' },
      { t: 1.45, kind: 'dew_sparkle' },
      { t: 2.25, dur: 0.95, kind: 'quill_write' },
      { t: 3.25, dur: 0.95, kind: 'quill_write' },
    ],
  },
  {
    id: 'key-revival',
    dataPageId: 'three-keys',
    name: 'Key #3: Resurrection',
    sectionLabel: 'KEY 3 OF 3',
    ref: 'Taanit 2b:1',
    duration: 6.6,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.65, kind: 'palm_glow' },
      { t: 2.25, dur: 0.95, kind: 'quill_write' },
      { t: 3.25, dur: 0.95, kind: 'quill_write' },
    ],
  },
  {
    id: 'pattern',
    dataPageId: 'three-keys',
    name: 'Notice the Pattern?',
    sectionLabel: 'BIG PICTURE',
    ref: 'Taanit 2a–2b',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.55, kind: 'row_tick', idx: 0 },
      { t: 1.15, kind: 'row_tick', idx: 1 },
      { t: 1.75, kind: 'row_tick', idx: 2 },
      { t: 2.75, kind: 'good_chime' },
    ],
  },
  {
    id: 'fourth-key',
    dataPageId: 'fourth-key',
    name: 'Wait — A 4th Key?',
    sectionLabel: 'BONUS KEY',
    ref: 'Taanit 2b:2',
    duration: 6.6,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.5, kind: 'card_pop' },
      { t: 1.45, kind: 'note_chime' },
      { t: 2.2, dur: 0.95, kind: 'quill_write' },
      { t: 3.2, dur: 0.9, kind: 'quill_write' },
    ],
  },
  {
    id: 'rain-is-food',
    dataPageId: 'fourth-key',
    name: 'Rain IS Livelihood',
    sectionLabel: 'THE ANSWER',
    ref: 'Taanit 2b:2',
    duration: 6.4,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.45, kind: 'row_tick', idx: 0 },
      { t: 1.15, kind: 'row_tick', idx: 1 },
      { t: 1.85, kind: 'row_tick', idx: 2 },
      { t: 2.8, dur: 1.0, kind: 'quill_write' },
      { t: 4.1, kind: 'good_chime' },
    ],
  },
  {
    id: 'summary',
    dataPageId: 'summary',
    name: 'The Takeaway',
    sectionLabel: 'RECAP',
    ref: 'Taanit 2a:8–2b:2',
    duration: 6.8,
    events: [
      { t: 0.05, kind: 'act_chime' },
      { t: 0.5, kind: 'row_tick', idx: 0 },
      { t: 1.0, kind: 'row_tick', idx: 1 },
      { t: 1.5, kind: 'row_tick', idx: 2 },
      { t: 2.45, kind: 'card_pop' },
      { t: 2.8, dur: 1.0, kind: 'quill_write' },
      { t: 4.3, kind: 'final_chord' },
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
  { elId: 'tk-tw-0-1', pageIdx: 0, start: 0.45, dur: 0.95 },
  { elId: 'tk-tw-0-2', pageIdx: 0, start: 1.45, dur: 0.9 },
  // P1 why-power
  { elId: 'tk-tw-1-1', pageIdx: 1, start: 2.85, dur: 0.95 },
  { elId: 'tk-tw-1-2', pageIdx: 1, start: 3.85, dur: 0.9 },
  // P3 creation-might
  { elId: 'tk-tw-3-1', pageIdx: 3, start: 2.9, dur: 0.95 },
  // P4 heart-service
  { elId: 'tk-tw-4-1', pageIdx: 4, start: 2.35, dur: 0.95 },
  // P5 rain-promised
  { elId: 'tk-tw-5-1', pageIdx: 5, start: 3.05, dur: 0.95 },
  // P6 keys-intro
  { elId: 'tk-tw-6-1', pageIdx: 6, start: 0.45, dur: 1.0 },
  { elId: 'tk-tw-6-2', pageIdx: 6, start: 1.5, dur: 0.95 },
  // P7 key-rain
  { elId: 'tk-tw-7-1', pageIdx: 7, start: 2.25, dur: 0.95 },
  { elId: 'tk-tw-7-2', pageIdx: 7, start: 3.25, dur: 0.95 },
  // P8 key-birth
  { elId: 'tk-tw-8-1', pageIdx: 8, start: 2.25, dur: 0.95 },
  { elId: 'tk-tw-8-2', pageIdx: 8, start: 3.25, dur: 0.95 },
  // P9 key-revival
  { elId: 'tk-tw-9-1', pageIdx: 9, start: 2.25, dur: 0.95 },
  { elId: 'tk-tw-9-2', pageIdx: 9, start: 3.25, dur: 0.95 },
  // P11 fourth-key
  { elId: 'tk-tw-11-1', pageIdx: 11, start: 2.2, dur: 0.95 },
  { elId: 'tk-tw-11-2', pageIdx: 11, start: 3.2, dur: 0.9 },
  // P12 rain-is-food
  { elId: 'tk-tw-12-1', pageIdx: 12, start: 2.8, dur: 1.0 },
  // P13 summary
  { elId: 'tk-tw-13-1', pageIdx: 13, start: 2.8, dur: 1.0 },
];

const SVG_NS = 'http://www.w3.org/2000/svg';
const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

const MOTES_SEED = [
  [60, 185, 2.2, 0.3],
  [660, 235, 2.4, 1.5],
  [46, 625, 2.0, 2.7],
  [672, 705, 2.1, 0.9],
  [124, 938, 1.9, 1.9],
  [606, 916, 2.1, 3.1],
];

const VAULT_RAIN = [-72, -44, -16, 12, 40, 68];

const PATTERN_ROWS = [
  { key: '1. Rain', opens: 'Opens the sky', y: 214 },
  { key: '2. Birth', opens: 'Opens new life', y: 374 },
  { key: '3. Revival', opens: 'Opens the graves', y: 534 },
];

const SUMMARY_ROWS = [
  { label: 'Key 1 · Rain', note: 'Includes livelihood', y: 210 },
  { label: 'Key 2 · Birth', note: 'Opens new life', y: 344 },
  { label: 'Key 3 · Revival', note: 'Raises the dead', y: 478 },
];

interface GemaraThreeKeysStageProps {
  pageIndex: number;
  darkMode: boolean;
  onFireEvent?: (ev: StoryAudioEvent) => void;
  onCompleteChange?: (done: boolean) => void;
}

/**
 * Animated SVG storybook for "Why rain is power" (Taanit 2a:8–2b:2).
 * Uses the exact same Easy Siddur palette, IBM Plex Sans + Atkinson Hyperlegible fonts,
 * and flash-free [visible][hidden] <tspan> typewriter engine.
 */
export const GemaraThreeKeysStage = forwardRef<GemaraStoryStageHandle, GemaraThreeKeysStageProps>(
  function GemaraThreeKeysStage({ pageIndex, darkMode, onFireEvent, onCompleteChange }, ref) {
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
      const actEls = THREE_KEYS_PAGES.map((_, i) => byId(`tk-p-${i}`));

      // Flash-free typewriter setup using [visible][hidden] tspans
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
        const spec = THREE_KEYS_PAGES[pIdx] ?? THREE_KEYS_PAGES[0];

        const aura = byId('tk-aura');
        if (aura) aura.setAttribute('opacity', (0.72 + 0.24 * Math.sin(local * 0.7)).toFixed(3));
        MOTES_SEED.forEach(([x, y, , ph], i) => {
          const m = byId(`tk-mote-${i}`);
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

        const hudRef = byId('tk-hud-ref');
        const hudSec = byId('tk-hud-sec');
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
              // ignore before layout
            }
          }
        }
        const cursor = byId('tk-type-cursor');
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
          reveal('tk-0-amidah', seg(local, 2.45, 3.15), 52, 510, 14);
          reveal('tk-0-emblem', seg(local, 2.95, 3.65), 360, 746, 14);
          reveal('tk-0-foot', seg(local, 3.85, 4.45), 0, 0, 10);
        } else if (pIdx === 1) {
          reveal('tk-1-plain', seg(local, 0.3, 0.9), 52, 206);
          byId('tk-1-arrow')?.setAttribute('opacity', easeOut(seg(local, 1.25, 1.75)).toFixed(3));
          reveal('tk-1-mishnah', seg(local, 1.6, 2.2), 52, 424);
          reveal('tk-1-ans', seg(local, 2.55, 3.15), 52, 650);
        } else if (pIdx === 2) {
          reveal('tk-2-lead', seg(local, 0.15, 0.7), 0, 0, 10);
          reveal('tk-2-top', seg(local, 0.7, 1.3), 52, 246);
          byId('tk-2-link')?.setAttribute('opacity', easeOut(seg(local, 1.65, 2.2)).toFixed(3));
          reveal('tk-2-bot', seg(local, 2.2, 2.8), 52, 552);
          reveal('tk-2-pill', seg(local, 3.3, 3.9), 52, 782);
        } else if (pIdx === 3) {
          reveal('tk-3-s0', seg(local, 0.35, 0.9), 52, 208);
          byId('tk-3-a0')?.setAttribute('opacity', easeOut(seg(local, 0.85, 1.2)).toFixed(3));
          reveal('tk-3-s1', seg(local, 1.05, 1.6), 52, 370);
          byId('tk-3-a1')?.setAttribute('opacity', easeOut(seg(local, 1.55, 1.9)).toFixed(3));
          reveal('tk-3-s2', seg(local, 1.75, 2.3), 52, 532);
          reveal('tk-3-ans', seg(local, 2.65, 3.25), 52, 710);
        } else if (pIdx === 4) {
          reveal('tk-4-lead', seg(local, 0.25, 0.75), 0, 0, 10);
          reveal('tk-4-top', seg(local, 0.45, 1.05), 52, 282);
          byId('tk-4-arrow')?.setAttribute('opacity', easeOut(seg(local, 1.65, 2.15)).toFixed(3));
          reveal('tk-4-bot', seg(local, 2.05, 2.65), 52, 588);
        } else if (pIdx === 5) {
          reveal('tk-5-top', seg(local, 0.3, 0.9), 52, 214);
          byId('tk-5-link')?.setAttribute('opacity', easeOut(seg(local, 1.3, 1.85)).toFixed(3));
          reveal('tk-5-mid', seg(local, 1.85, 2.45), 52, 496);
          reveal('tk-5-bot', seg(local, 2.85, 3.45), 52, 722);
        } else if (pIdx === 6) {
          reveal('tk-6-ring', seg(local, 2.05, 2.7), 360, 522, 16);
          reveal('tk-6-k0', seg(local, 2.7, 3.2), 204, 650, 14);
          reveal('tk-6-k1', seg(local, 3.0, 3.5), 360, 650, 14);
          reveal('tk-6-k2', seg(local, 3.3, 3.8), 516, 650, 14);
          reveal('tk-6-foot', seg(local, 3.9, 4.5), 0, 0, 10);
        } else if (pIdx === 7) {
          reveal('tk-7-scene', seg(local, 0.25, 0.85), 52, 198);
          const op = easeOut(seg(local, 0.65, 1.7));
          byId('tk-7-door-l')?.setAttribute('transform', `translate(${lerp(0, -68, op).toFixed(1)} 0)`);
          byId('tk-7-door-r')?.setAttribute('transform', `translate(${lerp(0, 68, op).toFixed(1)} 0)`);
          VAULT_RAIN.forEach((ox, i) => {
            const rn = byId(`tk-vrain-${i}`);
            if (!rn) return;
            const rp = (local * 1.15 + i * 0.16) % 1;
            const y = -28 + rp * 98;
            rn.setAttribute('x1', String(ox));
            rn.setAttribute('x2', String(ox - 6));
            rn.setAttribute('y1', y.toFixed(1));
            rn.setAttribute('y2', (y + 18).toFixed(1));
            rn.setAttribute('opacity', (op * Math.sin(rp * Math.PI) * 0.9).toFixed(2));
          });
          reveal('tk-7-card', seg(local, 1.85, 2.45), 52, 576);
        } else if (pIdx === 8) {
          reveal('tk-8-scene', seg(local, 0.25, 0.85), 52, 198);
          const bp = easeOut(seg(local, 0.7, 1.9));
          const bloom = byId('tk-8-bloom');
          if (bloom) {
            bloom.setAttribute('opacity', bp.toFixed(3));
            bloom.setAttribute('transform', `translate(308 164) scale(${lerp(0.6, 1, bp).toFixed(3)})`);
          }
          reveal('tk-8-card', seg(local, 1.85, 2.45), 52, 576);
        } else if (pIdx === 9) {
          reveal('tk-9-scene', seg(local, 0.25, 0.85), 52, 198);
          const rp = easeOut(seg(local, 0.7, 2.0));
          byId('tk-9-rays')?.setAttribute('opacity', (rp * 0.85).toFixed(3));
          const orb = byId('tk-9-orb');
          if (orb) {
            orb.setAttribute('cy', lerp(56, -24, rp).toFixed(1));
            orb.setAttribute('opacity', rp.toFixed(3));
          }
          reveal('tk-9-card', seg(local, 1.85, 2.45), 52, 576);
        } else if (pIdx === 10) {
          PATTERN_ROWS.forEach((r, i) => {
            reveal(`tk-pat-${i}`, seg(local, 0.45 + i * 0.55, 1.0 + i * 0.55), 52, r.y);
          });
          reveal('tk-10-foot', seg(local, 2.55, 3.2), 52, 718);
        } else if (pIdx === 11) {
          reveal('tk-11-scene', seg(local, 0.25, 0.85), 52, 198);
          const wp = 1 + 0.04 * Math.sin(local * 1.8);
          byId('tk-11-hand')?.setAttribute('transform', `translate(308 158) scale(${wp.toFixed(3)})`);
          reveal('tk-11-card', seg(local, 1.75, 2.35), 52, 576);
        } else if (pIdx === 12) {
          reveal('tk-12-s0', seg(local, 0.35, 0.9), 52, 224);
          reveal('tk-12-s1', seg(local, 1.05, 1.6), 52, 356);
          reveal('tk-12-s2', seg(local, 1.75, 2.3), 52, 488);
          reveal('tk-12-ans', seg(local, 2.55, 3.2), 52, 656);
        } else if (pIdx === 13) {
          SUMMARY_ROWS.forEach((r, i) => {
            reveal(`tk-sum-${i}`, seg(local, 0.4 + i * 0.45, 0.95 + i * 0.45), 52, r.y);
          });
          reveal('tk-13-close', seg(local, 2.45, 3.1), 52, 634);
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
        const spec = THREE_KEYS_PAGES[pIdx] ?? THREE_KEYS_PAGES[0];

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
        const spec = THREE_KEYS_PAGES[pageIndexRef.current] ?? THREE_KEYS_PAGES[0];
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
        id="gemara-svg-why-rain-is-power"
        viewBox="0 0 720 1000"
        className={`block w-full h-auto select-none ig-stage ${darkMode ? 'ig-dark' : 'ig-light'}`}
        role="img"
        aria-label={THREE_KEYS_PAGES[pageIndex]?.name ?? 'Gemara story animation'}
      >
        <defs id="tk-defs">
          <radialGradient id="tk-bg-dark" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#1e1c18" />
            <stop offset="60%" stopColor="#151310" />
            <stop offset="100%" stopColor="#11100d" />
          </radialGradient>
          <radialGradient id="tk-bg-light" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="60%" stopColor="#f7f3ea" />
            <stop offset="100%" stopColor="#eee7d8" />
          </radialGradient>
          <radialGradient id="tk-aura-grad" cx="50%" cy="40%" r="52%">
            <stop offset="0%" stopColor="#e2b869" stopOpacity="0.11" />
            <stop offset="55%" stopColor="#c49540" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#c49540" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tk-key-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e2b869" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#c49540" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#c49540" stopOpacity="0" />
          </radialGradient>
          <filter id="tk-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Backdrop */}
        <rect x="0" y="0" width="720" height="1000" fill={darkMode ? 'url(#tk-bg-dark)' : 'url(#tk-bg-light)'} />
        <ellipse id="tk-aura" cx="360" cy="460" rx="400" ry="440" fill="url(#tk-aura-grad)" />
        <g>
          {MOTES_SEED.map(([x, y, r], i) => (
            <circle key={i} id={`tk-mote-${i}`} cx={x} cy={y} r={r} fill="#e2b869" opacity="0" />
          ))}
        </g>

        {/* Top hairline progress & quiet eyebrow */}
        <rect x="0" y="0" width="720" height="7" className="ig-prog-track" />
        <rect id="ig-hud-prog" x="0" y="0" width="0" height="7" className="ig-gold" />
        <text id="tk-hud-ref" x="52" y="64" className="ig-sans ig-dim" fontSize="22" fontWeight="600" letterSpacing="1.8">
          TAANIT 2A
        </text>
        <text id="tk-hud-sec" x="668" y="64" textAnchor="end" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.8">
          INTRO
        </text>

        {/* ==================== P0: HOOK ==================== */}
        <g id="tk-p-0" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="218" textAnchor="middle" className="ig-sans ig-gold" fontSize="23" fontWeight="700" letterSpacing="3">
            TRACTATE TAANIT 2A
          </text>
          <text id="tk-tw-0-1" x="360" y="330" textAnchor="middle" className="ig-serif ig-ink" fontSize="56" fontWeight="700" opacity="0">
            Why do we call
          </text>
          <text id="tk-tw-0-2" x="360" y="402" textAnchor="middle" className="ig-serif ig-ink" fontSize="56" fontWeight="700" opacity="0">
            rain “might”?
          </text>

          <g id="tk-0-amidah" transform="translate(52 510)" opacity="0">
            <rect width="616" height="156" rx="24" className="ig-card" />
            <text x="308" y="44" textAnchor="middle" className="ig-sans ig-gold" fontSize="20" fontWeight="700" letterSpacing="1.6">
              TAANIT 2A:5 (QUOTING MISHNAH BERAKHOT)
            </text>
            <text x="308" y="92" textAnchor="middle" className="ig-serif ig-ink" fontSize="28" fontWeight="700">
              “We mention the might of rain in
            </text>
            <text x="308" y="128" textAnchor="middle" className="ig-serif ig-gold" fontSize="28" fontWeight="700">
              the Resurrection of the Dead.”
            </text>
          </g>

          <g id="tk-0-emblem" transform="translate(360 746)" opacity="0">
            <circle r="60" fill="url(#tk-key-glow)" />
            <circle r="40" className="ig-card-alt ig-gold-stroke" strokeWidth="2.2" />
            <path d="M0 -20 C10 -5 14 4 14 10 A14 14 0 0 1 -14 10 C-14 4 -10 -5 0 -20 Z" fill="rgba(125,170,196,0.28)" stroke="#7daac4" strokeWidth="2.8" />
          </g>
          <text id="tk-0-foot" x="360" y="874" textAnchor="middle" className="ig-sans ig-gold" fontSize="25" fontWeight="600" opacity="0">
            Here’s Taanit’s step-by-step answer &rarr;
          </text>
        </g>

        {/* ==================== P1: WHY SAY "MIGHT"? ==================== */}
        <g id="tk-p-1" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="148" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Why Say “Might”?
          </text>

          <g id="tk-1-plain" transform="translate(52 206)" opacity="0">
            <rect width="616" height="126" rx="24" className="ig-card" />
            <text x="308" y="44" textAnchor="middle" className="ig-sans ig-dim" fontSize="20" fontWeight="700" letterSpacing="1.6">
              THE MISHNAH COULD HAVE SAID
            </text>
            <text x="308" y="92" textAnchor="middle" className="ig-serif ig-dim" fontSize="34" fontWeight="600">
              “When do we mention rain?”
            </text>
          </g>

          <g id="tk-1-arrow" transform="translate(360 368)" opacity="0">
            <line x1="0" y1="-22" x2="0" y2="20" className="ig-gold-stroke" strokeWidth="4" strokeLinecap="round" />
            <polygon points="0,32 -12,12 12,12" className="ig-gold" />
          </g>

          <g id="tk-1-mishnah" transform="translate(52 424)" opacity="0">
            <rect width="616" height="156" rx="24" className="ig-card-alt ig-gold-stroke" strokeWidth="2" />
            <text x="308" y="46" textAnchor="middle" className="ig-sans ig-gold" fontSize="20" fontWeight="700" letterSpacing="1.6">
              INSTEAD, TAANIT 2A:1 SAYS
            </text>
            <text x="308" y="102" textAnchor="middle" className="ig-serif ig-ink" fontSize="34" fontWeight="700">
              “When do we mention the
            </text>
            <text x="308" y="138" textAnchor="middle" className="ig-serif ig-gold" fontSize="34" fontWeight="700">
              might of rain?”
            </text>
          </g>

          <g id="tk-1-ans" transform="translate(52 650)" opacity="0">
            <rect width="616" height="238" rx="26" className="ig-card" />
            <rect x="0" y="22" width="8" height="194" rx="4" className="ig-gold" />
            <text x="38" y="52" className="ig-sans ig-gold" fontSize="21" fontWeight="700" letterSpacing="1.6">
              RABBI YOCHANAN &middot; TAANIT 2A:8
            </text>
            <text id="tk-tw-1-1" x="38" y="114" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “Because rain comes down
            </text>
            <text id="tk-tw-1-2" x="38" y="162" className="ig-serif ig-gold" fontSize="34" fontWeight="700" opacity="0">
              with mighty power.”
            </text>
            <text x="38" y="208" className="ig-sans ig-dim" fontSize="23">
              How? Next: link rain to Creation via one phrase.
            </text>
          </g>
        </g>

        {/* ==================== P2: ONE CLUE PHRASE ==================== */}
        <g id="tk-p-2" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="138" textAnchor="middle" className="ig-serif ig-ink" fontSize="44" fontWeight="700">
            One Clue Phrase
          </text>
          <g id="tk-2-lead" opacity="0">
            <text x="360" y="182" textAnchor="middle" className="ig-sans ig-dim" fontSize="23">
              To prove rain is “might,” Taanit checks
            </text>
            <text x="360" y="214" textAnchor="middle" className="ig-sans ig-gold" fontSize="23" fontWeight="600">
              two verses that share one Hebrew phrase:
            </text>
          </g>

          <g id="tk-2-top" transform="translate(52 246)" opacity="0">
            <rect width="616" height="186" rx="26" className="ig-card" />
            <circle cx="64" cy="93" r="30" fill="rgba(125,170,196,0.20)" stroke="#7daac4" strokeWidth="2.6" />
            <path d="M64 73 C74 87 77 95 77 100 A13 13 0 0 1 51 100 C51 95 54 87 64 73 Z" fill="#7daac4" />
            <text x="118" y="44" className="ig-sans ig-gold" fontSize="19" fontWeight="700" letterSpacing="1.3">
              VERSE 1 &middot; ABOUT RAIN (JOB 5:9–10)
            </text>
            <text x="118" y="88" className="ig-serif ig-ink" fontSize="29" fontWeight="700">
              “Great things, <tspan className="ig-gold">unsearchable</tspan>”
            </text>
            <text x="118" y="126" className="ig-sans ig-dim" fontSize="22">
              …giving rain upon the earth.
            </text>
            <text x="118" y="160" className="ig-sans ig-gold" fontSize="21" fontWeight="600">
              Hebrew: “ein cheker” (no limit)
            </text>
          </g>

          <g id="tk-2-link" transform="translate(360 492)" opacity="0">
            <line x1="0" y1="-60" x2="0" y2="60" className="ig-gold-stroke" strokeWidth="3.2" strokeDasharray="7 6" />
            <rect x="-214" y="-42" width="428" height="84" rx="42" className="ig-card-alt ig-gold-stroke" strokeWidth="2.2" />
            <text y="-10" textAnchor="middle" className="ig-sans ig-gold" fontSize="17" fontWeight="700" letterSpacing="1.8">
              SAME HEBREW PHRASE
            </text>
            <text x="-70" y="25" textAnchor="middle" className="ig-ink" fontFamily="'Frank Ruhl Libre', serif" fontSize="29" fontWeight="700" direction="rtl" lang="he">
              אֵין חֵקֶר
            </text>
            <text x="0" y="23" textAnchor="middle" className="ig-sans ig-dim" fontSize="23">
              &middot;
            </text>
            <text x="80" y="24" textAnchor="middle" className="ig-serif ig-gold" fontSize="25" fontWeight="700">
              ein cheker
            </text>
          </g>

          <g id="tk-2-bot" transform="translate(52 552)" opacity="0">
            <rect width="616" height="186" rx="26" className="ig-card" />
            <circle cx="64" cy="93" r="30" className="ig-emerald-soft ig-emerald-stroke" strokeWidth="2.6" />
            <circle cx="64" cy="93" r="15" fill="none" className="ig-emerald-stroke" strokeWidth="2.4" />
            <ellipse cx="64" cy="93" rx="7" ry="15" fill="none" className="ig-emerald-stroke" strokeWidth="2" />
            <line x1="49" y1="93" x2="79" y2="93" className="ig-emerald-stroke" strokeWidth="2" />
            <text x="118" y="44" className="ig-sans ig-emerald" fontSize="19" fontWeight="700" letterSpacing="1.3">
              VERSE 2 &middot; ABOUT CREATION (ISAIAH 40:28)
            </text>
            <text x="118" y="88" className="ig-serif ig-ink" fontSize="28" fontWeight="700">
              “Creator of the earth…
            </text>
            <text x="118" y="124" className="ig-serif ig-ink" fontSize="28" fontWeight="700">
              wisdom is <tspan className="ig-gold">unsearchable</tspan>.”
            </text>
            <text x="118" y="158" className="ig-sans ig-gold" fontSize="21" fontWeight="600">
              Hebrew: “ein cheker” (same phrase!)
            </text>
          </g>

          <g id="tk-2-pill" transform="translate(52 782)" opacity="0">
            <rect width="616" height="114" rx="22" className="ig-card-alt ig-gold-stroke" strokeWidth="1.6" />
            <text x="308" y="40" textAnchor="middle" className="ig-sans ig-gold" fontSize="19" fontWeight="700" letterSpacing="1.4">
              RABBAH BAR SHILA &middot; TAANIT 2A:9
            </text>
            <text x="308" y="72" textAnchor="middle" className="ig-sans ig-ink" fontSize="23" fontWeight="600">
              Same phrase links rain to Creation.
            </text>
            <text x="308" y="99" textAnchor="middle" className="ig-sans ig-dim" fontSize="20">
              Next: Creation is called “might” &rarr;
            </text>
          </g>
        </g>

        {/* ==================== P3: RAIN = CREATION POWER ==================== */}
        <g id="tk-p-3" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="148" textAnchor="middle" className="ig-serif ig-ink" fontSize="46" fontWeight="700">
            Rain = Creation Power
          </text>

          <g id="tk-3-s0" transform="translate(52 208)" opacity="0">
            <rect width="616" height="116" rx="22" className="ig-card" />
            <circle cx="64" cy="58" r="26" fill="rgba(125,170,196,0.20)" stroke="#7daac4" strokeWidth="2.6" />
            <path d="M64 41 C72 52 75 59 75 64 A11 11 0 0 1 53 64 C53 59 56 52 64 41 Z" fill="#7daac4" />
            <text x="116" y="54" className="ig-serif ig-ink" fontSize="32" fontWeight="700">
              1. Rain
            </text>
            <text x="116" y="88" className="ig-sans ig-dim" fontSize="23">
              Job 5: “ein cheker” (unsearchable)
            </text>
          </g>

          <g id="tk-3-a0" transform="translate(360 347)" opacity="0">
            <line x1="0" y1="-15" x2="0" y2="8" className="ig-gold-stroke" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="0,16 -9,3 9,3" className="ig-gold" />
          </g>

          <g id="tk-3-s1" transform="translate(52 370)" opacity="0">
            <rect width="616" height="116" rx="22" className="ig-card" />
            <circle cx="64" cy="58" r="26" className="ig-emerald-soft ig-emerald-stroke" strokeWidth="2.6" />
            <circle cx="64" cy="58" r="13" fill="none" className="ig-emerald-stroke" strokeWidth="2.2" />
            <ellipse cx="64" cy="58" rx="6" ry="13" fill="none" className="ig-emerald-stroke" strokeWidth="1.9" />
            <line x1="51" y1="58" x2="77" y2="58" className="ig-emerald-stroke" strokeWidth="1.9" />
            <text x="116" y="54" className="ig-serif ig-ink" fontSize="32" fontWeight="700">
              2. Creation
            </text>
            <text x="116" y="88" className="ig-sans ig-dim" fontSize="23">
              Isaiah 40: same “ein cheker”
            </text>
          </g>

          <g id="tk-3-a1" transform="translate(360 509)" opacity="0">
            <line x1="0" y1="-15" x2="0" y2="8" className="ig-gold-stroke" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="0,16 -9,3 9,3" className="ig-gold" />
          </g>

          <g id="tk-3-s2" transform="translate(52 532)" opacity="0">
            <rect width="616" height="116" rx="22" className="ig-card" />
            <circle cx="64" cy="58" r="26" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.6" />
            <polygon points="64,41 81,70 47,70" fill="none" className="ig-gold-stroke" strokeWidth="2.6" strokeLinejoin="round" />
            <text x="116" y="54" className="ig-serif ig-ink" fontSize="32" fontWeight="700">
              3. “Might”
            </text>
            <text x="116" y="88" className="ig-sans ig-dim" fontSize="23">
              Psalm 65:7 calls Creation “might”
            </text>
          </g>

          <g id="tk-3-ans" transform="translate(52 710)" opacity="0">
            <rect width="616" height="192" rx="26" className="ig-emerald-box" />
            <text x="308" y="48" textAnchor="middle" className="ig-sans ig-emerald" fontSize="21" fontWeight="700" letterSpacing="1.6">
              THEREFORE
            </text>
            <text id="tk-tw-3-1" x="308" y="108" textAnchor="middle" className="ig-serif ig-ink" fontSize="38" fontWeight="700" opacity="0">
              Rain is called “might.”
            </text>
            <text x="308" y="156" textAnchor="middle" className="ig-sans ig-dim" fontSize="24">
              It shares Creation’s own word.
            </text>
          </g>
        </g>

        {/* ==================== P4: WHY INSIDE PRAYER? ==================== */}
        <g id="tk-p-4" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="146" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Why Inside Prayer?
          </text>
          <g id="tk-4-lead" opacity="0">
            <text x="360" y="198" textAnchor="middle" className="ig-sans ig-dim" fontSize="24">
              Next, Taanit 2a:11 asks: how do we know
            </text>
            <text x="360" y="232" textAnchor="middle" className="ig-sans ig-dim" fontSize="24">
              to mention rain inside prayer?
            </text>
          </g>

          <g id="tk-4-top" transform="translate(52 282)" opacity="0">
            <rect width="616" height="206" rx="26" className="ig-card" />
            <circle cx="308" cy="50" r="24" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.2" />
            <path d="M308 61 C308 61 294 52 294 44 A7 7 0 0 1 308 42 A7 7 0 0 1 322 44 C322 52 308 61 308 61 Z" className="ig-gold" />
            <text x="308" y="102" textAnchor="middle" className="ig-sans ig-gold" fontSize="20" fontWeight="700" letterSpacing="1.6">
              DEUTERONOMY 11:13
            </text>
            <text x="308" y="146" textAnchor="middle" className="ig-serif ig-ink" fontSize="31" fontWeight="700">
              “Serve Him with all your heart.”
            </text>
            <text x="308" y="182" textAnchor="middle" className="ig-sans ig-dim" fontSize="23">
              What service happens in the heart?
            </text>
          </g>

          <g id="tk-4-arrow" transform="translate(360 536)" opacity="0">
            <line x1="0" y1="-26" x2="0" y2="20" className="ig-gold-stroke" strokeWidth="4" strokeLinecap="round" />
            <polygon points="0,32 -12,12 12,12" className="ig-gold" />
          </g>

          <g id="tk-4-bot" transform="translate(52 588)" opacity="0">
            <rect width="616" height="214" rx="26" className="ig-card-alt ig-gold-stroke" strokeWidth="2" />
            <text x="308" y="50" textAnchor="middle" className="ig-sans ig-gold" fontSize="20" fontWeight="700" letterSpacing="1.6">
              TAANIT 2A:11 ANSWERS
            </text>
            <text id="tk-tw-4-1" x="308" y="122" textAnchor="middle" className="ig-serif ig-gold" fontSize="54" fontWeight="700" opacity="0">
              Prayer.
            </text>
            <text x="308" y="172" textAnchor="middle" className="ig-sans ig-dim" fontSize="24">
              That is what “service of the heart” means.
            </text>
          </g>
        </g>

        {/* ==================== P5: THE VERY NEXT VERSE ==================== */}
        <g id="tk-p-5" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="148" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            The Very Next Verse
          </text>

          <g id="tk-5-top" transform="translate(52 214)" opacity="0">
            <rect width="616" height="172" rx="26" className="ig-card" />
            <circle cx="66" cy="86" r="28" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.4" />
            <path d="M66 96 C66 96 53 88 53 80 A6.5 6.5 0 0 1 66 78 A6.5 6.5 0 0 1 79 80 C79 88 66 96 66 96 Z" className="ig-gold" />
            <text x="118" y="54" className="ig-sans ig-gold" fontSize="20" fontWeight="700" letterSpacing="1.5">
              DEUTERONOMY 11:13
            </text>
            <text x="118" y="102" className="ig-serif ig-ink" fontSize="32" fontWeight="700">
              “Serve Him with all your heart”
            </text>
            <text x="118" y="138" className="ig-sans ig-dim" fontSize="23">
              = Prayer
            </text>
          </g>

          <g id="tk-5-link" transform="translate(360 443)" opacity="0">
            <line x1="0" y1="-54" x2="0" y2="54" className="ig-gold-stroke" strokeWidth="3.2" strokeDasharray="7 6" />
            <rect x="-152" y="-26" width="304" height="52" rx="26" className="ig-card-alt ig-gold-stroke" strokeWidth="2" />
            <text y="7" textAnchor="middle" className="ig-sans ig-gold" fontSize="20" fontWeight="700">
              FOLLOWED RIGHT AWAY BY
            </text>
          </g>

          <g id="tk-5-mid" transform="translate(52 496)" opacity="0">
            <rect width="616" height="172" rx="26" className="ig-card" />
            <circle cx="66" cy="86" r="28" fill="rgba(125,170,196,0.20)" stroke="#7daac4" strokeWidth="2.4" />
            <path d="M66 67 C75 80 78 87 78 92 A12 12 0 0 1 54 92 C54 87 57 80 66 67 Z" fill="#7daac4" />
            <text x="118" y="54" className="ig-sans ig-emerald" fontSize="20" fontWeight="700" letterSpacing="1.5">
              DEUTERONOMY 11:14
            </text>
            <text x="118" y="102" className="ig-serif ig-ink" fontSize="32" fontWeight="700">
              “I will give rain in its season”
            </text>
            <text x="118" y="138" className="ig-sans ig-dim" fontSize="23">
              Early rain and late rain
            </text>
          </g>

          <g id="tk-5-bot" transform="translate(52 722)" opacity="0">
            <rect width="616" height="176" rx="26" className="ig-emerald-box" />
            <text id="tk-tw-5-1" x="308" y="76" textAnchor="middle" className="ig-serif ig-ink" fontSize="33" fontWeight="700" opacity="0">
              Prayer and rain sit side by side.
            </text>
            <text x="308" y="126" textAnchor="middle" className="ig-sans ig-dim" fontSize="24">
              That’s why Taanit links rain to prayer.
            </text>
          </g>
        </g>

        {/* ==================== P6: THREE KEYS INTRO ==================== */}
        <g id="tk-p-6" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="160" textAnchor="middle" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="2.4">
            TAANIT 2A:12
          </text>
          <text id="tk-tw-6-1" x="360" y="250" textAnchor="middle" className="ig-serif ig-ink" fontSize="52" fontWeight="700" opacity="0">
            Three keys God
          </text>
          <text id="tk-tw-6-2" x="360" y="316" textAnchor="middle" className="ig-serif ig-ink" fontSize="52" fontWeight="700" opacity="0">
            keeps Himself.
          </text>

          <g id="tk-6-ring" transform="translate(360 522)" opacity="0">
            <circle r="110" fill="url(#tk-key-glow)" />
            <circle r="54" fill="none" className="ig-gold-stroke" strokeWidth="6" />
            <circle cx="0" cy="-54" r="10" className="ig-card ig-gold-stroke" strokeWidth="3" />
            <text y="8" textAnchor="middle" className="ig-sans ig-gold" fontSize="22" fontWeight="700">
              3 KEYS
            </text>
          </g>

          <g id="tk-6-k0" transform="translate(204 650)" opacity="0">
            <rect x="-56" y="-42" width="112" height="84" rx="22" className="ig-card" />
            <text y="12" textAnchor="middle" className="ig-serif ig-gold" fontSize="40" fontWeight="700">?</text>
          </g>
          <g id="tk-6-k1" transform="translate(360 650)" opacity="0">
            <rect x="-56" y="-42" width="112" height="84" rx="22" className="ig-card" />
            <text y="12" textAnchor="middle" className="ig-serif ig-gold" fontSize="40" fontWeight="700">?</text>
          </g>
          <g id="tk-6-k2" transform="translate(516 650)" opacity="0">
            <rect x="-56" y="-42" width="112" height="84" rx="22" className="ig-card" />
            <text y="12" textAnchor="middle" className="ig-serif ig-gold" fontSize="40" fontWeight="700">?</text>
          </g>

          <g id="tk-6-foot" opacity="0">
            <text x="360" y="794" textAnchor="middle" className="ig-sans ig-dim" fontSize="28">
              Not handed over to a messenger.
            </text>
            <text x="360" y="834" textAnchor="middle" className="ig-sans ig-dim" fontSize="24">
              Rabbi Yochanan &middot; Taanit 2a:12
            </text>
          </g>
        </g>

        {/* ==================== P7: KEY #1 RAIN ==================== */}
        <g id="tk-p-7" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Key #1: Rain
          </text>

          <g id="tk-7-scene" transform="translate(52 198)" opacity="0">
            <rect width="616" height="330" rx="28" className="ig-card" />
            <g transform="translate(308 164)">
              {/* Rain falling through opened vault */}
              <g stroke="#7daac4" strokeWidth="4.4" strokeLinecap="round">
                {VAULT_RAIN.map((_, i) => (
                  <line key={i} id={`tk-vrain-${i}`} x1="0" y1="0" x2="-6" y2="18" opacity="0" />
                ))}
              </g>
              {/* Vault frame */}
              <rect x="-112" y="-76" width="224" height="156" rx="14" fill="none" className="ig-gold-stroke" strokeWidth="3" strokeOpacity="0.65" />
              {/* Parting vault doors */}
              <rect id="tk-7-door-l" x="-110" y="-74" width="108" height="152" rx="10" className="ig-card-alt ig-gold-stroke" strokeWidth="2.4" />
              <rect id="tk-7-door-r" x="2" y="-74" width="108" height="152" rx="10" className="ig-card-alt ig-gold-stroke" strokeWidth="2.4" />
              {/* Small brass key */}
              <g transform="translate(0 112)">
                <circle cx="-26" cy="0" r="14" fill="none" className="ig-gold-stroke" strokeWidth="3.5" />
                <line x1="-12" y1="0" x2="36" y2="0" className="ig-gold-stroke" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="20" y1="0" x2="20" y2="12" className="ig-gold-stroke" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="32" y1="0" x2="32" y2="10" className="ig-gold-stroke" strokeWidth="3.5" strokeLinecap="round" />
              </g>
            </g>
          </g>

          <g id="tk-7-card" transform="translate(52 576)" opacity="0">
            <rect width="616" height="296" rx="26" className="ig-card-alt" />
            <rect x="0" y="24" width="8" height="248" rx="4" className="ig-gold" />
            <text x="38" y="52" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.6">
              DEUTERONOMY 28:12
            </text>
            <text id="tk-tw-7-1" x="38" y="114" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “God will open for you
            </text>
            <text id="tk-tw-7-2" x="38" y="166" className="ig-serif ig-gold" fontSize="34" fontWeight="700" opacity="0">
              His good treasure — the sky.”
            </text>
            <text x="38" y="232" className="ig-sans ig-dim" fontSize="27">
              Only God unlocks the rain vault.
            </text>
          </g>
        </g>

        {/* ==================== P8: KEY #2 BIRTH ==================== */}
        <g id="tk-p-8" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Key #2: Birth
          </text>

          <g id="tk-8-scene" transform="translate(52 198)" opacity="0">
            <rect width="616" height="330" rx="28" className="ig-card" />
            <g id="tk-8-bloom" transform="translate(308 164)" opacity="0">
              <circle r="102" fill="url(#tk-key-glow)" />
              <circle r="60" className="ig-emerald-soft ig-emerald-stroke" strokeWidth="2.8" />
              {/* Gentle blooming sprout emblem */}
              <line x1="0" y1="30" x2="0" y2="-20" className="ig-emerald-stroke" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M0 0 C-34 -4 -40 -34 -10 -34 C0 -34 0 -10 0 0 Z" className="ig-emerald-soft ig-emerald-stroke" strokeWidth="3" />
              <path d="M0 -8 C34 -12 40 -42 10 -42 C0 -42 0 -18 0 -8 Z" className="ig-emerald-soft ig-emerald-stroke" strokeWidth="3" />
              <circle cx="0" cy="-42" r="7" className="ig-gold" />
            </g>
          </g>

          <g id="tk-8-card" transform="translate(52 576)" opacity="0">
            <rect width="616" height="296" rx="26" className="ig-card-alt" />
            <rect x="0" y="24" width="8" height="248" rx="4" className="ig-emerald" />
            <text x="38" y="52" className="ig-sans ig-emerald" fontSize="22" fontWeight="700" letterSpacing="1.6">
              GENESIS 30:22
            </text>
            <text id="tk-tw-8-1" x="38" y="114" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “God remembered Rachel
            </text>
            <text id="tk-tw-8-2" x="38" y="166" className="ig-serif ig-emerald" fontSize="34" fontWeight="700" opacity="0">
              and opened her womb.”
            </text>
            <text x="38" y="232" className="ig-sans ig-dim" fontSize="27">
              Every new life starts with God.
            </text>
          </g>
        </g>

        {/* ==================== P9: KEY #3 RESURRECTION ==================== */}
        <g id="tk-p-9" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Key #3: Resurrection
          </text>

          <g id="tk-9-scene" transform="translate(52 198)" opacity="0">
            <rect width="616" height="330" rx="28" className="ig-card" />
            <g transform="translate(308 188)">
              <g id="tk-9-rays" opacity="0" className="ig-gold-stroke" strokeWidth="3.2" strokeLinecap="round">
                <line x1="0" y1="-26" x2="0" y2="-112" />
                <line x1="-22" y1="-22" x2="-78" y2="-84" />
                <line x1="22" y1="-22" x2="78" y2="-84" />
                <line x1="-42" y1="-4" x2="-104" y2="-40" />
                <line x1="42" y1="-4" x2="104" y2="-40" />
              </g>
              <circle id="tk-9-orb" cx="0" cy="56" r="24" className="ig-gold" filter="url(#tk-glow)" opacity="0" />
              {/* Horizon line */}
              <path d="M-160 54 Q-50 38 0 52 Q50 38 160 54" fill="none" className="ig-gold-stroke" strokeWidth="3.4" strokeLinecap="round" strokeOpacity="0.65" />
            </g>
          </g>

          <g id="tk-9-card" transform="translate(52 576)" opacity="0">
            <rect width="616" height="296" rx="26" className="ig-card-alt" />
            <rect x="0" y="24" width="8" height="248" rx="4" className="ig-gold" />
            <text x="38" y="52" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.6">
              EZEKIEL 37:13
            </text>
            <text id="tk-tw-9-1" x="38" y="114" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “When I have opened
            </text>
            <text id="tk-tw-9-2" x="38" y="166" className="ig-serif ig-gold" fontSize="34" fontWeight="700" opacity="0">
              your graves, O My people.”
            </text>
            <text x="38" y="232" className="ig-sans ig-dim" fontSize="27">
              Bringing life back is God’s own act.
            </text>
          </g>
        </g>

        {/* ==================== P10: NOTICE THE PATTERN? ==================== */}
        <g id="tk-p-10" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Notice the Pattern?
          </text>

          {PATTERN_ROWS.map((r, i) => (
            <g key={r.key} id={`tk-pat-${i}`} transform={`translate(52 ${r.y})`} opacity="0">
              <rect width="616" height="132" rx="24" className="ig-card" />
              <rect x="0" y="20" width="8" height="92" rx="4" className="ig-gold" />
              <text x="38" y="64" className="ig-serif ig-ink" fontSize="36" fontWeight="700">
                {r.key}
              </text>
              <text x="38" y="102" className="ig-sans ig-dim" fontSize="25">
                Same verb: God <tspan className="ig-gold" fontWeight="700">“opens”</tspan>
              </text>
              <rect x="358" y="40" width="226" height="52" rx="26" className="ig-emerald-box" />
              <text x="471" y="74" textAnchor="middle" className="ig-sans ig-emerald" fontSize="22" fontWeight="700">
                {r.opens}
              </text>
            </g>
          ))}

          <g id="tk-10-foot" transform="translate(52 718)" opacity="0">
            <rect width="616" height="176" rx="26" className="ig-card-alt ig-gold-stroke" strokeWidth="1.8" />
            <text x="308" y="70" textAnchor="middle" className="ig-serif ig-ink" fontSize="32" fontWeight="700">
              All three stay in God’s hand.
            </text>
            <text x="308" y="122" textAnchor="middle" className="ig-sans ig-dim" fontSize="24">
              All three verses use the verb “open” —
            </text>
            <text x="308" y="154" textAnchor="middle" className="ig-sans ig-gold" fontSize="24" fontWeight="700">
              not handed to a messenger (Taanit 2a:12).
            </text>
          </g>
        </g>

        {/* ==================== P11: BONUS 4TH KEY ==================== */}
        <g id="tk-p-11" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            Wait — A 4th Key?
          </text>

          <g id="tk-11-scene" transform="translate(52 198)" opacity="0">
            <rect width="616" height="330" rx="28" className="ig-card" />
            <g id="tk-11-hand" transform="translate(308 158)">
              <circle r="96" fill="url(#tk-key-glow)" />
              {/* Stylized open palm holding wheat stalk */}
              <path d="M-74 28 Q-36 58 26 52 Q68 48 92 22 Q78 8 42 20 L-12 22 L-46 -4 Q-72 2 -74 28 Z" className="ig-gold-soft ig-gold-stroke" strokeWidth="3.2" strokeLinejoin="round" />
              <line x1="0" y1="16" x2="0" y2="-66" className="ig-gold-stroke" strokeWidth="3.5" strokeLinecap="round" />
              <ellipse cx="-14" cy="-36" rx="8" ry="15" transform="rotate(-24 -14 -36)" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.4" />
              <ellipse cx="14" cy="-36" rx="8" ry="15" transform="rotate(24 14 -36)" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.4" />
              <ellipse cx="-14" cy="-60" rx="7" ry="13" transform="rotate(-20 -14 -60)" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.4" />
              <ellipse cx="14" cy="-60" rx="7" ry="13" transform="rotate(20 14 -60)" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.4" />
              <text y="98" textAnchor="middle" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.6">
                KEY #4: LIVELIHOOD
              </text>
            </g>
          </g>

          <g id="tk-11-card" transform="translate(52 576)" opacity="0">
            <rect width="616" height="296" rx="26" className="ig-card-alt" />
            <rect x="0" y="24" width="8" height="248" rx="4" className="ig-gold" />
            <text x="38" y="52" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="1.4">
              “THE WEST” (ISRAEL) &middot; PSALM 145:16
            </text>
            <text id="tk-tw-11-1" x="38" y="114" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              “You open Your hand and
            </text>
            <text id="tk-tw-11-2" x="38" y="166" className="ig-serif ig-gold" fontSize="34" fontWeight="700" opacity="0">
              satisfy every living thing.”
            </text>
            <text x="38" y="232" className="ig-sans ig-dim" fontSize="26">
              Shouldn’t livelihood be #4?
            </text>
          </g>
        </g>

        {/* ==================== P12: RAIN IS LIVELIHOOD ==================== */}
        <g id="tk-p-12" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="152" textAnchor="middle" className="ig-serif ig-ink" fontSize="46" fontWeight="700">
            Why Only Three Keys?
          </text>

          <g id="tk-12-s0" transform="translate(52 224)" opacity="0">
            <rect width="616" height="106" rx="22" className="ig-card" />
            <circle cx="64" cy="53" r="24" fill="rgba(125,170,196,0.22)" stroke="#7daac4" strokeWidth="2.6" />
            <path d="M64 38 C72 48 74 54 74 58 A10 10 0 0 1 54 58 C54 54 56 48 64 38 Z" fill="#7daac4" />
            <text x="114" y="62" className="ig-serif ig-ink" fontSize="34" fontWeight="700">
              Rain falls
            </text>
          </g>

          <g id="tk-12-s1" transform="translate(52 356)" opacity="0">
            <rect width="616" height="106" rx="22" className="ig-card" />
            <circle cx="64" cy="53" r="24" className="ig-emerald-box" />
            <line x1="64" y1="68" x2="64" y2="38" className="ig-emerald-stroke" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M64 52 C52 50 50 38 62 38" fill="none" className="ig-emerald-stroke" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M64 52 C76 50 78 38 66 38" fill="none" className="ig-emerald-stroke" strokeWidth="2.6" strokeLinecap="round" />
            <text x="114" y="62" className="ig-serif ig-ink" fontSize="34" fontWeight="700">
              Crops grow
            </text>
          </g>

          <g id="tk-12-s2" transform="translate(52 488)" opacity="0">
            <rect width="616" height="106" rx="22" className="ig-card" />
            <circle cx="64" cy="53" r="24" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.4" />
            <rect x="48" y="45" width="32" height="18" rx="8" className="ig-gold-soft ig-gold-stroke" strokeWidth="2.4" />
            <text x="114" y="62" className="ig-serif ig-ink" fontSize="34" fontWeight="700">
              Food on the table
            </text>
          </g>

          <g id="tk-12-ans" transform="translate(52 656)" opacity="0">
            <rect width="616" height="224" rx="26" className="ig-emerald-box" />
            <text x="308" y="54" textAnchor="middle" className="ig-sans ig-emerald" fontSize="22" fontWeight="700" letterSpacing="1.8">
              RABBI YOCHANAN REPLIES &middot; TAANIT 2B:2
            </text>
            <text id="tk-tw-12-1" x="308" y="122" textAnchor="middle" className="ig-serif ig-ink" fontSize="42" fontWeight="700" opacity="0">
              “Rain IS livelihood.”
            </text>
            <text x="308" y="178" textAnchor="middle" className="ig-sans ig-dim" fontSize="26">
              Key #1 already covers sustenance.
            </text>
          </g>
        </g>

        {/* ==================== P13: SUMMARY & TAKEAWAY ==================== */}
        <g id="tk-p-13" opacity="0" style={{ display: 'none' }}>
          <text x="360" y="150" textAnchor="middle" className="ig-serif ig-ink" fontSize="48" fontWeight="700">
            The Three Keys
          </text>

          {SUMMARY_ROWS.map((r, i) => (
            <g key={r.label} id={`tk-sum-${i}`} transform={`translate(52 ${r.y})`} opacity="0">
              <rect width="616" height="106" rx="22" className="ig-card" />
              <rect x="0" y="20" width="8" height="66" rx="4" className="ig-gold" />
              <text x="38" y="62" className="ig-serif ig-ink" fontSize="32" fontWeight="700">
                {r.label}
              </text>
              <text x="580" y="61" textAnchor="end" className="ig-sans ig-emerald" fontSize="23" fontWeight="700">
                {r.note}
              </text>
            </g>
          ))}

          <g id="tk-13-close" transform="translate(52 634)" opacity="0">
            <rect width="616" height="278" rx="26" className="ig-card-alt ig-gold-stroke" strokeWidth="1.8" />
            <text x="308" y="54" textAnchor="middle" className="ig-sans ig-gold" fontSize="22" fontWeight="700" letterSpacing="2">
              TAANIT 2A:8–2B:2
            </text>
            <text id="tk-tw-13-1" x="308" y="120" textAnchor="middle" className="ig-serif ig-ink" fontSize="34" fontWeight="700" opacity="0">
              Rain is Creation-level power.
            </text>
            <text x="308" y="176" textAnchor="middle" className="ig-sans ig-dim" fontSize="25">
              Mentioned in prayer (Deut. 11:13–14),
            </text>
            <text x="308" y="214" textAnchor="middle" className="ig-sans ig-emerald" fontSize="25" fontWeight="700">
              and kept directly in God’s own hand.
            </text>
          </g>
        </g>

        {/* Glowing brass writing cursor */}
        <circle id="tk-type-cursor" cx="-40" cy="-40" r="9" className="ig-gold" filter="url(#tk-glow)" opacity="0" />
      </svg>
    );
  },
);
