import { ArrowRight, Clock, KeyRound, Layers, ScrollText, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GEMARA_LESSONS } from '../data/gemara/lessons';
import type { GemaraLesson } from '../data/gemara/types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface GemaraLibraryPageProps {
  onSelectLesson: (slug: string) => void;
}

function LessonEmblem({ lessonId }: { lessonId: string }) {
  if (lessonId === 'why-rain-is-power') {
    return (
      <div className="h-11 w-11 shrink-0 rounded-xl border border-brass-500/25 dark:border-[#E2B869]/25 bg-brass-500/10 dark:bg-[#E2B869]/10 flex items-center justify-center text-brass-600 dark:text-[#E2B869]">
        <KeyRound className="h-5 w-5" strokeWidth={1.9} />
      </div>
    );
  }
  return (
    <div className="h-11 w-11 shrink-0 rounded-xl border border-[#356F4F]/25 dark:border-[#89BC9E]/25 bg-[#356F4F]/10 dark:bg-[#89BC9E]/10 flex items-center justify-center text-[#356F4F] dark:text-[#89BC9E]">
      <Sparkles className="h-5 w-5" strokeWidth={1.9} />
    </div>
  );
}

function getLessonProgress(lesson: GemaraLesson, savedPages: Record<string, number>) {
  const total = lesson.pageCount ?? lesson.pages.length;
  const savedIdx = savedPages[lesson.id];
  if (typeof savedIdx !== 'number' || savedIdx <= 0) {
    return { started: false, currentPage: 1, total, pct: 0 };
  }
  const clamped = Math.min(total - 1, Math.max(0, savedIdx));
  return {
    started: true,
    currentPage: clamped + 1,
    total,
    pct: Math.round(((clamped + 1) / total) * 100),
  };
}

export function GemaraLibraryPage({ onSelectLesson }: GemaraLibraryPageProps) {
  const [savedPages] = useLocalStorage<Record<string, number>>(
    'siddur-learner-gemara-progress-v1',
    {},
  );
  const [selectedTractate, setSelectedTractate] = useState<string>('All');

  const tractates = useMemo(() => {
    const counts = new Map<string, number>();
    for (const lesson of GEMARA_LESSONS) {
      counts.set(lesson.tractate, (counts.get(lesson.tractate) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, []);

  const filteredLessons = useMemo(() => {
    if (selectedTractate === 'All') return GEMARA_LESSONS;
    return GEMARA_LESSONS.filter((l) => l.tractate === selectedTractate);
  }, [selectedTractate]);

  return (
    <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-6 sm:py-10 pb-16">
      {/* Header */}
      <section className="space-y-3 pb-6 border-b border-parchment-200 dark:border-white/10">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-brass-500/25 dark:border-[#E2B869]/25 bg-brass-500/10 dark:bg-[#E2B869]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
          <ScrollText className="h-3.5 w-3.5" />
          <span>Talmud Bavli &middot; Visual Stories</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900 dark:text-[#F2EDE3]">
          Lessons in Gemara
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-ink-700 dark:text-[#F2EDE3]/75 max-w-xl">
          Short, animated stories in plain English — flip at your own pace, with optional Aramaic/Hebrew text, verbatim verses, and classic commentaries tucked neatly below each slide.
        </p>
      </section>

      {/* Tractate filter pills (ready to grow across tractates) */}
      <div
        className="mt-5 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter lessons by tractate"
      >
        <button
          type="button"
          onClick={() => setSelectedTractate('All')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors border ${
            selectedTractate === 'All'
              ? 'border-ink-900 bg-ink-900 text-parchment-50 dark:border-[#E2B869] dark:bg-[#E2B869] dark:text-[#141311]'
              : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-700 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10'
          }`}
        >
          All ({GEMARA_LESSONS.length})
        </button>
        {tractates.map(([name, count]) => {
          const active = selectedTractate === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setSelectedTractate(name)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors border ${
                active
                  ? 'border-ink-900 bg-ink-900 text-parchment-50 dark:border-[#E2B869] dark:bg-[#E2B869] dark:text-[#141311]'
                  : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] text-ink-700 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10'
              }`}
            >
              {name} ({count})
            </button>
          );
        })}
      </div>

      {/* Lesson cards grid */}
      <section className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredLessons.map((lesson) => {
          const progress = getLessonProgress(lesson, savedPages);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onSelectLesson(lesson.slug)}
              className="group text-left rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-5 flex flex-col gap-4 shadow-sm hover:border-brass-500/45 dark:hover:border-[#E2B869]/45 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <LessonEmblem lessonId={lesson.id} />
                <span className="inline-flex items-center rounded-full border border-parchment-200 dark:border-white/12 bg-parchment-100 dark:bg-white/[0.06] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-brass-600 dark:text-[#E2B869] shrink-0">
                  {lesson.tractateRef}
                </span>
              </div>

              <div className="space-y-1.5 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500 dark:text-white/45">
                  Tractate {lesson.tractate}{lesson.category ? ` · ${lesson.category}` : ''}
                </div>
                <h2 className="text-lg font-bold text-ink-900 dark:text-[#F2EDE3] leading-snug group-hover:text-brass-600 dark:group-hover:text-[#E2B869] transition-colors">
                  {lesson.title}
                </h2>
                <p className="text-sm leading-relaxed text-ink-700 dark:text-[#F2EDE3]/70">
                  {lesson.subtitle}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-parchment-200/80 dark:border-white/10">
                {progress.started && (
                  <div className="h-1 w-full rounded-full bg-parchment-200 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brass-500 dark:bg-[#E2B869] transition-all"
                      style={{ width: `${progress.pct}%` }}
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3 text-ink-500 dark:text-white/50">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Layers className="h-3.5 w-3.5" />
                      {progress.started
                        ? `Page ${progress.currentPage} / ${progress.total}`
                        : `${progress.total} pages`}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      ~{lesson.estimatedMinutes} min
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-brass-600 dark:text-[#E2B869] group-hover:translate-x-0.5 transition-transform">
                    <span>{progress.started ? 'Continue' : 'Open'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </section>

      <p className="mt-8 text-center text-xs text-ink-500 dark:text-white/40">
        Built from Sefaria open-licensed texts &amp; Public Domain classic commentaries (Rashi, Tosafot, Maharsha, Ben Yehoyada).
      </p>
    </main>
  );
}
