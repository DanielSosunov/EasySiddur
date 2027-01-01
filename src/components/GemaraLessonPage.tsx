import {
  BookOpenText,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  List,
  RotateCcw,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import type { GemaraLesson } from '../data/gemara/types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  GemaraStoryStage,
  STORY_PAGES,
  type GemaraStoryStageHandle,
  type PageTimingSpec,
  type StoryAudioEvent,
} from './GemaraStoryStage';
import { GemaraThreeKeysStage, THREE_KEYS_PAGES } from './GemaraThreeKeysStage';
import { SourcesFooter } from './SourcesFooter';

export interface GemaraLessonPageHandle {
  skip: () => void;
  replay: () => void;
}

interface GemaraLessonPageProps {
  lesson: GemaraLesson;
  darkMode: boolean;
  showHebrew: boolean;
  soundOn: boolean;
  onPageDoneChange: (done: boolean) => void;
  onBackToLibrary?: () => void;
}

interface PendingSound {
  ev: StoryAudioEvent;
  at: number;
}

function createAudioPlayer() {
  let ctx: AudioContext | null = null;
  let comp: DynamicsCompressorNode | null = null;
  let master: GainNode | null = null;
  let bus: GainNode | null = null;
  let noiseBuf: AudioBuffer | null = null;
  let pending: PendingSound[] = [];
  let stateListeners = new Set<(running: boolean) => void>();

  const notifyState = () => {
    const running = !!ctx && ctx.state === 'running';
    for (const cb of stateListeners) cb(running);
  };

  const resetBus = () => {
    if (!ctx || !master) return;
    if (bus) {
      const oldBus = bus;
      try {
        oldBus.gain.cancelScheduledValues(ctx.currentTime);
        oldBus.gain.setValueAtTime(oldBus.gain.value, ctx.currentTime);
        oldBus.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.03);
      } catch {
        // ignore gain automation errors during state transitions
      }
      window.setTimeout(() => {
        try {
          oldBus.disconnect();
        } catch {
          // ignore
        }
      }, 60);
    }
    bus = ctx.createGain();
    bus.gain.value = 1;
    bus.connect(master);
  };

  const enablePlaybackSession = () => {
    try {
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession && nav.audioSession.type !== 'playback') {
        nav.audioSession.type = 'playback';
      }
    } catch {
      // ignore on browsers without AudioSession API
    }
  };

  const initContext = () => {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    if (!ctx || ctx.state === 'closed') {
      enablePlaybackSession();
      ctx = new AC();
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      master = ctx.createGain();
      master.gain.value = 0.58;
      master.connect(comp);
      comp.connect(ctx.destination);
      bus = ctx.createGain();
      bus.gain.value = 1;
      bus.connect(master);

      const len = ctx.sampleRate * 2;
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

      ctx.onstatechange = () => {
        notifyState();
        if (ctx && ctx.state === 'running') {
          flushPending();
        }
      };
      notifyState();
    }
    return true;
  };

  // iOS Safari unlock helper: play a 1-sample silent buffer inside a trusted user gesture
  const primeSilentBuffer = () => {
    if (!ctx) return;
    try {
      const buf = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore
    }
  };

  const tone = (
    freq: number,
    start = 0,
    dur = 0.55,
    vol = 0.2,
    type: OscillatorType = 'sine',
    filter = 1800,
    slideTo?: number,
  ) => {
    if (!ctx || !bus || ctx.state !== 'running') return;
    const t0 = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(filter, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(lp);
    lp.connect(g);
    g.connect(bus);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  };

  const noise = (
    start = 0,
    dur = 0.35,
    vol = 0.12,
    freq = 1200,
    freqEnd?: number,
    q = 1.6,
  ) => {
    if (!ctx || !bus || !noiseBuf || ctx.state !== 'running') return;
    const t0 = ctx.currentTime + start;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = q;
    bp.frequency.setValueAtTime(freq, t0);
    if (freqEnd) bp.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.06, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(bus);
    src.start(t0, Math.random() * 0.5, dur + 0.04);
  };

  const renderEvent = (ev: StoryAudioEvent) => {
    switch (ev.kind) {
      case 'act_chime':
        tone(293.66, 0, 1.0, 0.16, 'triangle', 1200);
        tone(440.0, 0.08, 1.1, 0.14, 'sine', 1600);
        break;
      case 'card_pop':
        noise(0, 0.09, 0.1, 950, 1500, 2.0);
        tone(523.25, 0, 0.18, 0.05, 'sine', 1400);
        break;
      case 'whoosh_soft':
        noise(0, 0.38, 0.11, 380, 1400, 1.4);
        break;
      case 'upgrade_whoosh':
        noise(0, 0.6, 0.13, 500, 2500, 1.5);
        tone(369.99, 0.12, 0.75, 0.08, 'triangle', 1800);
        tone(440.0, 0.24, 0.85, 0.08, 'sine', 2000);
        break;
      case 'scroll_open':
        noise(0, 0.25, 0.1, 1300, 2600, 1.2);
        tone(440.0, 0.02, 0.42, 0.09, 'triangle', 1500);
        tone(587.33, 0.1, 0.55, 0.09, 'sine', 1800);
        break;
      case 'quill_write': {
        const dur = ev.dur ?? 1.0;
        let cur = 0;
        while (cur < dur - 0.04) {
          if (Math.random() > 0.16) {
            const sd = 0.042 + Math.random() * 0.025;
            noise(cur, sd, 0.055 + Math.random() * 0.035, 1900 + Math.random() * 900, undefined, 2.1);
          }
          cur += 0.072 + Math.random() * 0.025;
        }
        break;
      }
      case 'row_tick': {
        const notes = [392.0, 440.0, 349.23, 523.25, 587.33];
        tone(notes[(ev.idx ?? 0) % notes.length], 0, 0.45, 0.1, 'triangle', 1600);
        break;
      }
      case 'note_chime':
        tone(659.25, 0, 0.6, 0.075, 'sine', 2400);
        tone(880.0, 0.08, 0.7, 0.05, 'sine', 2600);
        break;
      case 'warn_soft':
        tone(220.0, 0, 0.7, 0.11, 'triangle', 680);
        tone(233.08, 0.06, 0.65, 0.08, 'sine', 600, 207.65);
        break;
      case 'warn_tone':
        tone(196.0, 0, 0.85, 0.14, 'triangle', 650);
        tone(207.65, 0.07, 0.8, 0.1, 'sine', 580, 185.0);
        break;
      case 'good_chime':
        [293.66, 369.99, 440.0, 587.33].forEach((f, i) => {
          tone(f, i * 0.08, 1.15, 0.1, 'sine', 2400);
        });
        break;
      case 'bad_bell':
        [329.63, 261.63, 196.0, 146.83].forEach((f, i) => {
          tone(f, i * 0.16, 1.35, 0.11, 'triangle', 680);
        });
        break;
      case 'water_pour':
        noise(0, 1.25, 0.12, 1050, 2300, 2.6);
        tone(740, 0.3, 0.2, 0.045, 'sine', 2600, 960);
        tone(880, 0.56, 0.18, 0.04, 'sine', 2800, 1120);
        break;
      case 'sling_whoosh':
        noise(0, 0.68, 0.15, 360, 1850, 2.2);
        tone(126, 0.58, 0.28, 0.18, 'sine', 260, 58);
        break;
      case 'door_creak':
        tone(152, 0, 0.6, 0.06, 'sawtooth', 380, 110);
        noise(0, 0.42, 0.08, 400, 250, 3.0);
        break;
      case 'standoff':
        tone(196, 0, 1.3, 0.12, 'triangle', 740);
        tone(293.66, 0.08, 1.25, 0.1, 'sine', 820);
        break;
      case 'clause': {
        const fs = [392.0, 440.0, 523.25];
        tone(fs[(ev.idx ?? 0) % 3], 0, 0.85, 0.13, 'triangle', 1700);
        break;
      }
      case 'rain_patter':
        noise(0, 1.6, 0.11, 1800, 3600, 0.9);
        break;
      case 'dew_sparkle':
        [880.0, 1108.73, 1318.5, 1760.0].forEach((f, i) => {
          tone(f, i * 0.14, 0.75, 0.075, 'sine', 3800);
        });
        break;
      case 'cloth_rustle':
        noise(0, 0.32, 0.065, 680, 1250, 1.4);
        break;
      case 'palm_glow':
        [293.66, 440.0, 587.33, 739.99, 880.0].forEach((f, i) => {
          tone(f, i * 0.11, 1.5, 0.085, 'sine', 2600);
        });
        break;
      case 'final_chord':
        [146.83, 220.0, 293.66, 369.99, 440.0, 587.33].forEach((f, i) => {
          tone(f, i * 0.12, 2.6, 0.085, 'sine', 2200);
        });
        break;
    }
  };

  const flushPending = () => {
    if (!ctx || ctx.state !== 'running' || pending.length === 0) return;
    const now = performance.now();
    const toPlay = pending.filter((p) => now - p.at <= 900);
    pending = [];
    for (const item of toPlay) renderEvent(item.ev);
  };

  const unlock = (fromGesture = false) => {
    try {
      if (!initContext() || !ctx) return false;
      if (ctx.state === 'running') {
        notifyState();
        flushPending();
        return true;
      }
      if (fromGesture) {
        enablePlaybackSession();
        primeSilentBuffer();
      }
      // Handles both 'suspended' and iOS Safari 'interrupted' states.
      // Safe to call repeatedly: in Chromium a non-gesture resume() stays pending
      // until a gesture-backed resume() resolves it.
      ctx
        .resume()
        .then(() => {
          notifyState();
          flushPending();
        })
        .catch(() => {
          notifyState();
        });
      return false;
    } catch {
      return false;
    }
  };

  return {
    isRunning: () => !!ctx && ctx.state === 'running',
    onStateChange(cb: (running: boolean) => void) {
      stateListeners.add(cb);
      cb(!!ctx && ctx.state === 'running');
      return () => {
        stateListeners.delete(cb);
      };
    },
    unlock,
    stopAll() {
      pending = [];
      resetBus();
    },
    play(ev: StoryAudioEvent) {
      if (unlock(false)) {
        renderEvent(ev);
      } else {
        const now = performance.now();
        pending = pending.filter((p) => now - p.at <= 900).slice(-3);
        pending.push({ ev, at: now });
      }
    },
  };
}

let sharedAudioPlayer: ReturnType<typeof createAudioPlayer> | null = null;
function getSharedAudioPlayer() {
  if (!sharedAudioPlayer && typeof window !== 'undefined') {
    sharedAudioPlayer = createAudioPlayer();
  }
  return sharedAudioPlayer;
}

const STAGE_MAP: Record<
  string,
  {
    pages: readonly PageTimingSpec[];
    Component: typeof GemaraStoryStage;
  }
> = {
  'why-rain-is-power': {
    pages: THREE_KEYS_PAGES,
    Component: GemaraThreeKeysStage,
  },
  'careful-what-you-wish-for': {
    pages: STORY_PAGES,
    Component: GemaraStoryStage,
  },
};

export const GemaraLessonPage = forwardRef<GemaraLessonPageHandle, GemaraLessonPageProps>(
  function GemaraLessonPage({ lesson, darkMode, showHebrew, soundOn, onPageDoneChange, onBackToLibrary }, ref) {
  const stageEntry = STAGE_MAP[lesson.id] ?? STAGE_MAP['careful-what-you-wish-for'];
  const pages = stageEntry.pages;
  const StageComponent = stageEntry.Component;
  const totalPages = pages.length;
  const [savedPages, setSavedPages] = useLocalStorage<Record<string, number>>(
    'siddur-learner-gemara-progress-v1',
    {},
  );

  const initialIndex = Math.min(totalPages - 1, Math.max(0, savedPages[lesson.id] ?? 0));
  const [pageIndex, setPageIndex] = useState(initialIndex);
  const [pageDone, setPageDone] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [showSources, setShowSources] = useState(false);
  const [audioRunning, setAudioRunning] = useState(true);

  const stageRef = useRef<GemaraStoryStageHandle | null>(null);
  const playerRef = useRef<ReturnType<typeof createAudioPlayer> | null>(null);
  const soundOnRef = useRef(soundOn);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  soundOnRef.current = soundOn;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lesson.id]);

  useEffect(() => {
    onPageDoneChange(pageDone);
  }, [pageDone, onPageDoneChange]);

  useImperativeHandle(ref, () => ({
    skip() {
      playerRef.current?.stopAll();
      stageRef.current?.skipToEnd();
    },
    replay() {
      playerRef.current?.stopAll();
      if (soundOnRef.current) playerRef.current?.unlock(true);
      stageRef.current?.restartPage();
    },
  }));

  if (!playerRef.current && typeof window !== 'undefined') {
    playerRef.current = getSharedAudioPlayer();
  }

  // Silence cleanly when muted; attempt resume when unmuted
  useEffect(() => {
    if (!soundOn) {
      playerRef.current?.stopAll();
    } else {
      playerRef.current?.unlock(true);
    }
  }, [soundOn]);

  // Keep AudioContext reliably unlocked across tab switches, app backgrounds, and route returns
  useEffect(() => {
    const player = playerRef.current;
    const unsubscribeState = player ? player.onStateChange(setAudioRunning) : undefined;

    const unlockFromGesture = () => {
      if (soundOnRef.current && !playerRef.current?.isRunning()) {
        playerRef.current?.unlock(true);
      }
    };
    const unlockPassive = () => {
      if (soundOnRef.current && !playerRef.current?.isRunning()) {
        playerRef.current?.unlock(false);
      }
    };
    const onVisibility = () => {
      if (document.hidden) {
        playerRef.current?.stopAll();
      } else {
        unlockPassive();
      }
    };

    window.addEventListener('pointerdown', unlockFromGesture, { capture: true, passive: true });
    window.addEventListener('pointerup', unlockFromGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', unlockFromGesture, { capture: true, passive: true });
    window.addEventListener('touchend', unlockFromGesture, { capture: true, passive: true });
    window.addEventListener('click', unlockFromGesture, { capture: true, passive: true });
    window.addEventListener('keydown', unlockFromGesture, { capture: true, passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pageshow', unlockPassive);
    window.addEventListener('focus', unlockPassive);

    // Attempt resume immediately on mount (succeeds after in-app navigation clicks!)
    unlockPassive();

    return () => {
      unsubscribeState?.();
      window.removeEventListener('pointerdown', unlockFromGesture, { capture: true });
      window.removeEventListener('pointerup', unlockFromGesture, { capture: true });
      window.removeEventListener('touchstart', unlockFromGesture, { capture: true });
      window.removeEventListener('touchend', unlockFromGesture, { capture: true });
      window.removeEventListener('click', unlockFromGesture, { capture: true });
      window.removeEventListener('keydown', unlockFromGesture, { capture: true });
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pageshow', unlockPassive);
      window.removeEventListener('focus', unlockPassive);
      // Cut off lingering page sounds when leaving the lesson (singleton context stays healthy!)
      playerRef.current?.stopAll();
    };
  }, []);

  const handleFireEvent = useCallback((ev: StoryAudioEvent) => {
    if (soundOnRef.current && !document.hidden) {
      playerRef.current?.play(ev);
    }
  }, []);

  const goToPage = useCallback(
    (nextIdx: number) => {
      const clamped = Math.min(totalPages - 1, Math.max(0, nextIdx));
      if (clamped === pageIndex) return;
      playerRef.current?.stopAll();
      if (soundOnRef.current) playerRef.current?.unlock(true);
      setPageIndex(clamped);
      setNoteOpen(false);
      setTocOpen(false);
      setSavedPages((prev) => ({ ...prev, [lesson.id]: clamped }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [totalPages, pageIndex, lesson.id, setSavedPages],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Escape' && tocOpen) {
        setTocOpen(false);
        return;
      }
      if (e.key === 'ArrowRight') goToPage(pageIndex + 1);
      else if (e.key === 'ArrowLeft') goToPage(pageIndex - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pageIndex, goToPage, tocOpen]);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      if (dx < 0) goToPage(pageIndex + 1);
      else goToPage(pageIndex - 1);
    }
  };

  const activeSpec = pages[pageIndex] ?? pages[0];
  const activeDataPage = lesson.pages.find((p) => p.id === activeSpec.dataPageId) ?? lesson.pages[0];
  const showNotesDrawer = activeSpec.id !== 'hook' && activeSpec.id !== 'summary';
  const activeFootnote =
    showNotesDrawer && activeDataPage && 'footnote' in activeDataPage
      ? activeDataPage.footnote
      : undefined;
  const activeVerses: { ref: string; edition?: string; text: string }[] = [];
  if (showNotesDrawer && activeDataPage) {
    if (activeDataPage.verses?.length) {
      activeVerses.push(...activeDataPage.verses);
    } else if ('verse' in activeDataPage && activeDataPage.verse) {
      activeVerses.push(activeDataPage.verse);
    }
    if ('asked' in activeDataPage && activeDataPage.asked) {
      activeVerses.push({
        ref: activeDataPage.asked.ref,
        edition: 'JPS 1917',
        text: activeDataPage.asked.quote,
      });
    }
    if ('promised' in activeDataPage && activeDataPage.promised) {
      activeVerses.push({
        ref: activeDataPage.promised.ref,
        edition: 'JPS 1917',
        text: activeDataPage.promised.quote,
      });
    }
  }
  const hasDrawer = Boolean(activeFootnote || activeVerses.length > 0);
  const progressPct = ((pageIndex + 1) / totalPages) * 100;

  return (
    <main className="flex-1 mx-auto w-full max-w-[500px] px-3 sm:px-4 pt-2.5 pb-24 sm:pb-28">
      {/* Animated SVG Storytelling Stage (controls live cleanly in top-right app bar!) */}
      <div
        className="rounded-2xl sm:rounded-3xl border border-parchment-200 dark:border-white/10 overflow-hidden shadow-[0_12px_36px_rgba(20,16,10,0.10)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <StageComponent
          key={lesson.id}
          ref={stageRef}
          pageIndex={pageIndex}
          darkMode={darkMode}
          onFireEvent={handleFireEvent}
          onCompleteChange={setPageDone}
        />
      </div>

      {/* Expandable Source Verse & Classic Commentary Drawer (matches app parchment/charcoal palette) */}
      {hasDrawer && (
        <div className="mt-3 rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] overflow-hidden">
          <button
            type="button"
            onClick={() => setNoteOpen((prev) => !prev)}
            aria-expanded={noteOpen}
            className="w-full px-3.5 py-2.5 flex items-center gap-2.5 text-left hover:bg-parchment-100/70 dark:hover:bg-white/[0.04] transition-colors"
          >
            <BookOpenText className="h-4 w-4 shrink-0 text-brass-600 dark:text-[#E2B869]" />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.11em] text-brass-600 dark:text-[#E2B869] leading-tight">
                {activeVerses.length > 0 && activeFootnote
                  ? `Source Verse & Note · ${activeFootnote.source}`
                  : activeFootnote
                    ? `Classic Note · ${activeFootnote.source}`
                    : 'Source Verse'}
              </div>
              {!noteOpen && activeFootnote && (
                <div className="text-[13px] font-medium text-ink-900 dark:text-[#F1ECE2] truncate mt-0.5">
                  {activeFootnote.question}
                </div>
              )}
            </div>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-brass-600 dark:text-[#E2B869] transition-transform duration-200 ${
                noteOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {noteOpen && (
            <div className="px-3.5 pb-3.5 pt-2.5 border-t border-parchment-200 dark:border-white/10 space-y-3 text-[14px] leading-relaxed text-ink-700 dark:text-[#F1ECE2]/85">
              {activeVerses.length > 0 && (
                <div className="space-y-2">
                  {activeVerses.map((v, idx) => (
                    <blockquote
                      key={idx}
                      className="border-l-2 border-brass-500/70 dark:border-[#E2B869]/70 pl-3 py-0.5"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brass-600 dark:text-[#E2B869]">
                        {v.ref}{v.edition ? ` (${v.edition})` : ''}
                      </div>
                      <p className="font-translit italic text-[14.5px] text-ink-900 dark:text-[#F2EDE3] mt-0.5">
                        {v.text}
                      </p>
                    </blockquote>
                  ))}
                </div>
              )}
              {activeFootnote && (
                <div className="space-y-1.5">
                  <p className="font-semibold text-ink-900 dark:text-[#F2EDE3]">
                    {activeFootnote.question}
                  </p>
                  <p>{activeFootnote.answer}</p>
                  {activeFootnote.extraPoints?.map((pt, idx) => (
                    <p key={idx} className="text-[13.5px] text-ink-700 dark:text-[#F1ECE2]/78">
                      &bull; {pt}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Optional Hebrew / Aramaic Source Bar (OFF by default) */}
      {showHebrew && activeDataPage && 'hebrewSource' in activeDataPage && activeDataPage.hebrewSource && (
        <div className="mt-3 rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] px-4 py-3 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-500 dark:text-white/50">
            Original Text · {activeSpec.ref} (Wikisource, CC-BY-SA)
          </div>
          <p
            className="hebrew-text font-he-frank text-base sm:text-lg leading-relaxed text-ink-900 dark:text-[#F1ECE2]"
            lang="he"
          >
            {activeDataPage.hebrewSource}
          </p>
        </div>
      )}

      {/* Subtle status / hint */}
      <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-ink-500 dark:text-white/45 px-1">
        {soundOn && !audioRunning ? (
          <button
            type="button"
            onClick={() => playerRef.current?.unlock(true)}
            className="inline-flex items-center gap-1.5 font-semibold text-brass-600 dark:text-[#EBCA7E] hover:opacity-80"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brass-500 dark:bg-[#EBCA7E] animate-pulse" />
            <span>Tap to enable sound</span>
          </button>
        ) : (
          <span>
            {pageDone
              ? pageIndex < totalPages - 1
                ? 'Animation complete — flip when ready.'
                : 'End of lesson — tap Start Over to replay.'
              : 'Playing page step by step…'}
          </span>
        )}
        <div className="flex items-center gap-3 shrink-0">
          {onBackToLibrary && (
            <button
              type="button"
              onClick={onBackToLibrary}
              className="underline underline-offset-4 hover:text-brass-600 dark:hover:text-[#E2B869]"
            >
              All lessons
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowSources((prev) => !prev)}
            className="underline underline-offset-4 hover:text-brass-600 dark:hover:text-[#E2B869]"
          >
            {showSources ? 'Hide sources' : 'Sources'}
          </button>
        </div>
      </div>
      {showSources && (
        <SourcesFooter
          sections={lesson.sources}
          fallbackAttribution={lesson.sourceDisclaimer}
        />
      )}

      {/* TOC Bottom Sheet */}
      {tocOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setTocOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Lesson pages"
        >
          <div
            className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-2xl p-4 space-y-2 max-h-[80dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-1 pb-2 border-b border-parchment-200 dark:border-white/10">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                Jump to Page
              </span>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-500 dark:text-white/60 hover:bg-parchment-100 dark:hover:bg-white/10"
                aria-label="Close page list"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1">
              {pages.map((p, idx) => {
                const active = idx === pageIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => goToPage(idx)}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      active
                        ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-white font-semibold'
                        : 'text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10'
                    }`}
                  >
                    <span className="truncate">
                      {idx + 1}. {p.name}
                    </span>
                    <span className={`text-[11px] shrink-0 ${active ? 'text-white/75' : 'text-ink-500 dark:text-white/45'}`}>
                      {p.ref}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Manual Page-Flip Bar */}
      <div className="no-print fixed bottom-0 left-0 right-0 z-20 border-t border-parchment-200 dark:border-white/12 bg-parchment-50/95 dark:bg-[#141311]/95 backdrop-blur-md">
        <div
          className="h-0.5 bg-brass-500 dark:bg-[#E2B869] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
        <div className="mx-auto max-w-[540px] px-4 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={pageIndex === 0}
            onClick={() => goToPage(pageIndex - 1)}
            className="inline-flex items-center gap-1 rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-sm font-semibold text-ink-900 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10 tabular-nums transition-colors"
            aria-label="Open page contents"
          >
            <List className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
            <span>
              Page {pageIndex + 1} / {totalPages}
            </span>
          </button>

          {pageIndex < totalPages - 1 ? (
            <button
              type="button"
              onClick={() => goToPage(pageIndex + 1)}
              className={`inline-flex items-center gap-1 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2 text-sm font-semibold text-parchment-50 hover:opacity-90 shadow-sm transition-all ${
                pageDone ? 'ig-next-ready' : ''
              }`}
            >
              <span>Next Page</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goToPage(0)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-brass-500 bg-brass-500/15 px-3.5 py-2 text-sm font-semibold text-brass-600 dark:text-[#E2B869] hover:bg-brass-500/25 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Start Over</span>
            </button>
          )}
        </div>
      </div>
    </main>
  );
});
