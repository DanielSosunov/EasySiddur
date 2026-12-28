import {
  ArrowRight,
  BookOpen,
  Flame,
  GraduationCap,
  Share2,
  Trophy,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FlashcardProgressMap } from '../types/flashcard';
import type { Prayer, PrayerSection, ReaderSettings } from '../types/prayer';
import {
  buildFlashcardDeck,
  getSectionStudyStats,
  type SectionStudyStats,
} from '../utils/flashcards';
import { formatHebrew } from '../utils/hebrew';
import type { StreakSummary } from '../utils/studyStreak';
import type { ShareMilestone } from './ShareStoryModal';

interface MemorizeAmidahGameProps {
  prayer: Prayer;
  settings: ReaderSettings;
  progressMap: FlashcardProgressMap;
  streakSummary: StreakSummary;
  onStudySection: (sectionId: string) => void;
  onReadSection: (sectionId: string) => void;
  onShareMilestone: (milestone: ShareMilestone) => void;
}

interface SectionGroupDef {
  id: string;
  title: string;
  subtitle: string;
  sectionIds: string[];
}

const SECTION_GROUPS: SectionGroupDef[] = [
  {
    id: 'opening',
    title: 'Opening',
    subtitle: 'Preparing to stand before God',
    sectionIds: ['amidah-opening'],
  },
  {
    id: 'first-three',
    title: 'First 3 Blessings · Praise (Shevach)',
    subtitle: 'Avot, Gevurot, and Kedushat HaShem',
    sectionIds: ['avot', 'gevurot', 'kedushat-hashem'],
  },
  {
    id: 'middle-thirteen',
    title: 'Middle 13 Blessings · Petitions (Bakashot)',
    subtitle: 'Personal & communal requests (4–16)',
    sectionIds: [
      'daat',
      'teshuvah',
      'selichah',
      'geulah',
      'refuah',
      'shanim',
      'kibbutz-galuyot',
      'din',
      'minim',
      'tzaddikim',
      'yerushalayim',
      'mashiach',
      'shema-koleinu',
    ],
  },
  {
    id: 'last-three',
    title: 'Last 3 & Closing · Gratitude & Peace',
    subtitle: 'Retzei, Modim, Sim Shalom, and Elohai Netzor',
    sectionIds: ['retzei', 'modim', 'sim-shalom', 'amidah-closing'],
  },
];

type ProgressFilter = 'all' | 'needs-study' | 'due' | 'mastered';

function cleanBlessingName(titleEn: string): string {
  return titleEn.replace(/^\d+\.\s*/, '').replace(/\s*\([^)]*\)$/, '').trim();
}

const FONT_CLASS: Record<ReaderSettings['hebrewFont'], string> = {
  frank: 'font-he-frank',
  noto: 'font-he-noto',
  heebo: 'font-he-heebo',
};

export function MemorizeAmidahGame({
  prayer,
  settings,
  progressMap,
  streakSummary,
  onStudySection,
  onReadSection,
  onShareMilestone,
}: MemorizeAmidahGameProps) {
  const [filter, setFilter] = useState<ProgressFilter>('all');

  const fontClass = FONT_CLASS[settings.hebrewFont];

  const sectionEntries = useMemo(() => {
    return prayer.sections.map((section) => {
      const deck = buildFlashcardDeck(prayer, section.id);
      const stats = getSectionStudyStats(deck, progressMap);
      return { section, stats };
    });
  }, [prayer, progressMap]);

  const entryById = useMemo(() => {
    const map = new Map<string, { section: PrayerSection; stats: SectionStudyStats }>();
    for (const entry of sectionEntries) {
      map.set(entry.section.id, entry);
    }
    return map;
  }, [sectionEntries]);

  const overallWordStats = useMemo(() => {
    const fullDeck = buildFlashcardDeck(prayer);
    return getSectionStudyStats(fullDeck, progressMap);
  }, [prayer, progressMap]);

  const pieceCounts = useMemo(() => {
    let mastered = 0;
    let practiced = 0;
    let inProgress = 0;
    let duePieces = 0;
    for (const { stats } of sectionEntries) {
      if (stats.status === 'mastered') mastered += 1;
      else if (stats.status === 'practiced') practiced += 1;
      else if (stats.status === 'in-progress') inProgress += 1;
      if (stats.dueCount > 0) duePieces += 1;
    }
    const completed = mastered + practiced;
    return {
      total: sectionEntries.length,
      mastered,
      practiced,
      completed,
      inProgress,
      duePieces,
    };
  }, [sectionEntries]);

  const nextRecommendedSection = useMemo(() => {
    const withDue = sectionEntries.find((e) => e.stats.dueCount > 0);
    if (withDue) return withDue.section;
    const unfinished = sectionEntries.find(
      (e) => e.stats.status === 'in-progress' || e.stats.status === 'not-started',
    );
    return unfinished?.section ?? prayer.sections[0];
  }, [sectionEntries, prayer.sections]);

  const overallStudiedPct =
    overallWordStats.total > 0
      ? Math.round((overallWordStats.studiedCount / overallWordStats.total) * 100)
      : 0;
  const overallMasteredPct =
    overallWordStats.total > 0
      ? Math.round((overallWordStats.masteredCount / overallWordStats.total) * 100)
      : 0;

  const groupedSections = useMemo(() => {
    const assigned = new Set<string>();
    const groups = SECTION_GROUPS.map((group) => {
      const items = group.sectionIds
        .map((id) => {
          assigned.add(id);
          return entryById.get(id);
        })
        .filter((x): x is { section: PrayerSection; stats: SectionStudyStats } => Boolean(x));

      const filtered = items.filter(({ stats }) => {
        if (filter === 'needs-study') return stats.status === 'not-started' || stats.status === 'in-progress';
        if (filter === 'due') return stats.dueCount > 0;
        if (filter === 'mastered') return stats.status === 'mastered';
        return true;
      });

      const doneInGroup = items.filter(
        ({ stats }) => stats.status === 'mastered' || stats.status === 'practiced',
      ).length;

      return { ...group, totalInGroup: items.length, doneInGroup, items: filtered };
    });

    const leftovers = sectionEntries.filter((e) => !assigned.has(e.section.id));
    if (leftovers.length > 0) {
      groups.push({
        id: 'other',
        title: 'Additional Sections',
        subtitle: '',
        sectionIds: leftovers.map((e) => e.section.id),
        totalInGroup: leftovers.length,
        doneInGroup: leftovers.filter(
          (e) => e.stats.status === 'mastered' || e.stats.status === 'practiced',
        ).length,
        items: leftovers,
      });
    }

    return groups;
  }, [entryById, filter, sectionEntries]);

  const handleShareOverall = () => {
    onShareMilestone({
      badgeLabel: 'AMIDAH PROGRESS',
      englishHeadline:
        pieceCounts.completed > 0
          ? `${pieceCounts.completed} of ${pieceCounts.total} Amidah Pieces Practiced`
          : `Studying Weekday Amidah (${overallStudiedPct}%)`,
      hebrewTitle: formatHebrew(prayer.titleHe, settings.showNikud),
      progressText: `${overallWordStats.studiedCount} / ${overallWordStats.total} words studied · ${overallWordStats.masteredCount} mastered`,
      progressPercent: overallStudiedPct,
      streakDays: streakSummary.currentStreak,
      sharePath: '/game/amidah',
    });
  };

  const handleSharePiece = (section: PrayerSection, stats: SectionStudyStats) => {
    const shortName = cleanBlessingName(section.titleEn);
    const pct = stats.total > 0 ? Math.round((stats.studiedCount / stats.total) * 100) : 0;
    onShareMilestone({
      badgeLabel: stats.status === 'mastered' ? 'BLESSING MASTERED' : 'STUDY MILESTONE',
      englishHeadline: `Studied ${shortName} (Amidah)`,
      hebrewTitle: formatHebrew(section.titleHe, settings.showNikud),
      hebrewSubtitle: formatHebrew('עֲמִידָה', settings.showNikud),
      progressText: `${stats.studiedCount} / ${stats.total} words studied${
        stats.masteredCount > 0 ? ` · ${stats.masteredCount} mastered` : ''
      }`,
      progressPercent: pct,
      streakDays: streakSummary.currentStreak,
      sharePath: `/study/amidah?section=${encodeURIComponent(section.id)}`,
    });
  };

  const rankLabel =
    pieceCounts.mastered >= 19
      ? 'Amidah Master'
      : pieceCounts.completed >= 10
        ? 'Devoted Scholar'
        : pieceCounts.completed >= 3
          ? 'Rising Learner'
          : overallWordStats.seenCount > 0
            ? 'Apprentice'
            : 'Seeker';

  return (
    <main className="w-full min-w-0 mx-auto max-w-4xl px-4 py-6 sm:py-8 pb-20">
      {/* Hero Summary */}
      <section className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-5 sm:p-6 shadow-sm mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brass-500/12 text-brass-600 dark:text-[#E2B869] px-2.5 py-0.5 text-xs font-semibold mb-2">
              <Trophy className="h-3.5 w-3.5" />
              <span>Rank: {rankLabel}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900 dark:text-[#F6F2EA]">
              Game - Amidah
            </h1>
            <p className="text-xs sm:text-sm text-ink-500 dark:text-white/60 mt-1 max-w-xl leading-relaxed">
              Track your recall across every piece of the Weekday Amidah, jump directly into focused
              flashcard practice, and share milestones with friends.
            </p>
          </div>
          <div
            className={`hebrew-text ${fontClass} text-2xl sm:text-3xl text-ink-900 dark:text-[#F6F2EA]`}
            lang="he"
          >
            {formatHebrew('עֲמִידָה', settings.showNikud)}
          </div>
        </div>

        {/* Stat Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          <div className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
              Pieces Practiced
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-xl font-bold text-ink-900 dark:text-[#F6F2EA]">
                {pieceCounts.completed} / {pieceCounts.total}
              </span>
              {pieceCounts.mastered > 0 && (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  ({pieceCounts.mastered} mastered)
                </span>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
              Unique Words
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-xl font-bold text-ink-900 dark:text-[#F6F2EA]">
                {overallWordStats.studiedCount} / {overallWordStats.total}
              </span>
              <span className="text-xs text-ink-500 dark:text-white/55">
                ({overallStudiedPct}%)
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
              Study Streak
            </div>
            <div className="mt-1 flex items-center gap-2">
              <Flame
                className={`h-5 w-5 ${
                  streakSummary.currentStreak > 0
                    ? 'text-amber-500'
                    : 'text-ink-400 dark:text-white/30'
                }`}
              />
              <span className="text-xl font-bold text-ink-900 dark:text-[#F6F2EA]">
                {streakSummary.currentStreak > 0
                  ? `${streakSummary.currentStreak} day${streakSummary.currentStreak === 1 ? '' : 's'}`
                  : 'Start today'}
              </span>
            </div>
          </div>
        </div>

        {/* Overall Dual Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px] text-ink-500 dark:text-white/55 mb-1.5">
            <span>Overall Word Progress</span>
            <span>
              {overallStudiedPct}% studied · {overallMasteredPct}% mastered
            </span>
          </div>
          <div className="relative h-2.5 w-full rounded-full bg-parchment-200 dark:bg-white/10 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-brass-500/85 dark:bg-[#E2B869]/85 transition-all duration-300"
              style={{ width: `${overallStudiedPct}%` }}
            />
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${overallMasteredPct}%` }}
            />
          </div>
        </div>

        {/* Primary CTAs */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {nextRecommendedSection && (
            <button
              type="button"
              onClick={() => onStudySection(nextRecommendedSection.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-parchment-50 hover:opacity-95 transition-opacity shadow-sm"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Study Next: {nextRecommendedSection.shortLabel ?? nextRecommendedSection.titleEn}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={handleShareOverall}
            className="inline-flex items-center gap-2 rounded-xl border border-parchment-200 dark:border-white/15 bg-parchment-50 dark:bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
          >
            <Share2 className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
            <span>Share Progress</span>
          </button>
        </div>
      </section>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-500 dark:text-white/55">
          Amidah Pieces
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `All (${pieceCounts.total})` },
              { id: 'needs-study', label: 'Needs Study' },
              { id: 'due', label: `Due (${pieceCounts.duePieces})` },
              { id: 'mastered', label: `Mastered (${pieceCounts.mastered})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                filter === tab.id
                  ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                  : 'bg-white dark:bg-white/[0.06] border border-parchment-200 dark:border-white/10 text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Piece Progress Map */}
      <div className="space-y-8">
        {groupedSections.every((g) => g.items.length === 0) ? (
          <div className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-8 text-center">
            <p className="text-sm text-ink-500 dark:text-white/60">
              No Amidah pieces match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-3 rounded-lg bg-parchment-100 dark:bg-white/10 px-3 py-1.5 text-xs font-semibold text-ink-800 dark:text-[#F1ECE2]"
            >
              Show All Pieces
            </button>
          </div>
        ) : (
          groupedSections.map((group) => {
            if (group.items.length === 0) return null;
            return (
              <section key={group.id} className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-parchment-200/80 dark:border-white/10 pb-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                      {group.title}
                    </h3>
                    {group.subtitle && (
                      <p className="text-xs text-ink-500 dark:text-white/50 mt-0.5">
                        {group.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-ink-600 dark:text-white/65">
                    {group.doneInGroup} / {group.totalInGroup} practiced
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {group.items.map(({ section, stats }) => {
                    const studiedPct =
                      stats.total > 0 ? Math.round((stats.studiedCount / stats.total) * 100) : 0;
                    const masteredPct =
                      stats.total > 0 ? Math.round((stats.masteredCount / stats.total) * 100) : 0;

                    const badge =
                      stats.status === 'mastered'
                        ? {
                            label: 'Mastered',
                            cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
                          }
                        : stats.status === 'practiced'
                          ? {
                              label: 'Practiced',
                              cls: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300',
                            }
                          : stats.status === 'in-progress'
                            ? {
                                label: 'In Progress',
                                cls: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
                              }
                            : {
                                label: 'Not Started',
                                cls: 'bg-parchment-100 text-ink-600 dark:bg-white/10 dark:text-white/55',
                              };

                    const studyCtaLabel =
                      stats.dueCount > 0
                        ? `Review (${stats.dueCount})`
                        : stats.status === 'not-started'
                          ? 'Study'
                          : stats.status === 'in-progress'
                            ? 'Continue'
                            : 'Practice';

                    return (
                      <article
                        key={section.id}
                        className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-4 shadow-sm flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="text-sm font-semibold text-ink-900 dark:text-[#F6F2EA] leading-snug">
                                {section.titleEn}
                              </h4>
                              <div
                                className={`hebrew-text ${fontClass} text-base text-ink-600 dark:text-white/70 mt-0.5`}
                                lang="he"
                              >
                                {formatHebrew(section.titleHe, settings.showNikud)}
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.cls}`}
                              >
                                {badge.label}
                              </span>
                              {stats.dueCount > 0 && stats.status !== 'not-started' && (
                                <span className="rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 px-2 py-0.5 text-[10px] font-semibold">
                                  {stats.dueCount} due
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Dual Progress Bar */}
                          <div className="mt-3">
                            <div className="relative h-2 w-full rounded-full bg-parchment-200/80 dark:bg-white/10 overflow-hidden">
                              <div
                                className="absolute inset-y-0 left-0 rounded-full bg-brass-500/85 dark:bg-[#E2B869]/85 transition-all duration-300"
                                style={{ width: `${studiedPct}%` }}
                              />
                              <div
                                className="absolute inset-y-0 left-0 rounded-full bg-emerald-500 transition-all duration-300"
                                style={{ width: `${masteredPct}%` }}
                              />
                            </div>
                            <div className="mt-1.5 flex items-center justify-between text-[11px] text-ink-500 dark:text-white/55">
                              <span>
                                {stats.studiedCount} / {stats.total} words studied
                              </span>
                              <span>{stats.masteredCount} mastered</span>
                            </div>
                          </div>
                        </div>

                        {/* Card Actions */}
                        <div className="pt-2 border-t border-parchment-200/70 dark:border-white/10 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onStudySection(section.id)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brass-500 px-3 py-2 text-xs font-semibold text-parchment-50 hover:opacity-95 transition-opacity"
                          >
                            <GraduationCap className="h-3.5 w-3.5" />
                            <span>{studyCtaLabel}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onReadSection(section.id)}
                            title={`Read ${section.titleEn} in Amidah`}
                            className="inline-flex items-center justify-center gap-1 rounded-xl border border-parchment-200 dark:border-white/15 px-2.5 py-2 text-xs font-medium text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Read</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSharePiece(section, stats)}
                            aria-label={`Share ${section.titleEn} progress`}
                            title="Share Story Card"
                            className="inline-flex items-center justify-center rounded-xl border border-parchment-200 dark:border-white/15 p-2 text-ink-600 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                          >
                            <Share2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}
      </div>
    </main>
  );
}
