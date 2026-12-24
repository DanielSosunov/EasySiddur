import { Info, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import type {
  HebrewFont,
  Prayer,
  ReaderSettings,
  SeasonOption,
  SpecialDay,
  TextScale,
  WordToken,
} from '../types/prayer';
import { isConditionActive } from '../utils/conditions';
import { formatHebrew } from '../utils/hebrew';
import { formatTranslit } from '../utils/translit';
import { AmidahOptionsBar } from './AmidahOptionsBar';

interface PrayerReaderProps {
  prayer: Prayer;
  settings: ReaderSettings;
  onChangeSeason: (season: SeasonOption) => void;
  onChangeSpecialDay: (day: SpecialDay) => void;
}

const FONT_CLASS: Record<HebrewFont, string> = {
  frank: 'font-he-frank',
  noto: 'font-he-noto',
  heebo: 'font-he-heebo',
};

const HEBREW_SIZE: Record<TextScale, string> = {
  sm: 'text-[1.45rem] leading-[2.1]',
  md: 'text-[1.75rem] sm:text-[1.95rem] leading-[2.15]',
  lg: 'text-[2.1rem] sm:text-[2.35rem] leading-[2.2]',
  xl: 'text-[2.45rem] sm:text-[2.75rem] leading-[2.25]',
};

const VOCAB_HEBREW_SIZE: Record<TextScale, string> = {
  sm: 'text-[1.35rem] leading-[1.9]',
  md: 'text-[1.6rem] leading-[1.95]',
  lg: 'text-[1.9rem] leading-[2.0]',
  xl: 'text-[2.2rem] leading-[2.05]',
};

const TRANSLIT_SIZE: Record<TextScale, string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-[15px] leading-relaxed',
  lg: 'text-base leading-relaxed',
  xl: 'text-lg leading-relaxed',
};

const ENGLISH_SIZE: Record<TextScale, string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-[15px] leading-relaxed',
  lg: 'text-base leading-relaxed',
  xl: 'text-lg leading-relaxed',
};

export function PrayerReader({
  prayer,
  settings,
  onChangeSeason,
  onChangeSpecialDay,
}: PrayerReaderProps) {
  const [peekWord, setPeekWord] = useState<WordToken | null>(null);

  const fontClass = FONT_CLASS[settings.hebrewFont];
  const heSize = HEBREW_SIZE[settings.textScale];
  const vocabHeSize = VOCAB_HEBREW_SIZE[settings.textScale];
  const trSize = TRANSLIT_SIZE[settings.textScale];
  const enSize = ENGLISH_SIZE[settings.textScale];

  const isPeekHelpful = !settings.showTranslit || !settings.showEnglish;

  return (
    <main className="print-container mx-auto max-w-4xl px-4 py-8 sm:py-10 pb-28">
      {/* Prayer Header */}
      <div className="mb-8 sm:mb-10 pb-6 border-b border-parchment-200 dark:border-white/10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="ltr-text">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brass-500/10 text-brass-600 dark:text-[#E2B869] px-2.5 py-0.5 text-xs font-semibold tracking-wide mb-2">
              Edot HaMizrach · עֵדוֹת הַמִּזְרָח
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900 dark:text-[#F6F2EA]">
              {prayer.titleEn}
            </h1>
            <p className="text-sm text-ink-500 dark:text-white/60 mt-1 max-w-xl leading-relaxed">
              {prayer.subtitle}
            </p>
          </div>
          <div
            className={`hebrew-text ${fontClass} text-3xl sm:text-4xl font-medium text-ink-900 dark:text-[#F6F2EA] leading-relaxed`}
            lang="he"
          >
            {formatHebrew(prayer.titleHe, settings.showNikud)}
          </div>
        </div>

        {/* Helpful tap-to-peek hint when user hides translit or English */}
        {isPeekHelpful && settings.showHebrew && (
          <div className="no-print mt-4 inline-flex items-center gap-1.5 text-xs text-ink-500 dark:text-white/55 bg-parchment-100 dark:bg-white/5 px-3 py-1.5 rounded-lg">
            <Info className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869] shrink-0" />
            <span>Tip: Tap any Hebrew word to peek at its pronunciation and meaning.</span>
          </div>
        )}
      </div>

      {/* Seasonal / Holiday & Quick-Jump Bar */}
      <AmidahOptionsBar
        prayer={prayer}
        season={settings.season}
        specialDay={settings.specialDay}
        onChangeSeason={onChangeSeason}
        onChangeSpecialDay={onChangeSpecialDay}
      />

      {/* Sections */}
      <div className="space-y-12">
        {prayer.sections
          .filter((section) => isConditionActive(section.when, settings.season, settings.specialDay))
          .map((section) => {
            const visibleSegments = section.segments.filter((segment) =>
              isConditionActive(segment.when, settings.season, settings.specialDay),
            );

            return (
              <section
                key={section.id}
                id={`sec-${section.id}`}
                className="scroll-mt-40"
                aria-labelledby={`heading-${section.id}`}
              >
                {/* Section Header */}
                <div className="mb-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2
                      id={`heading-${section.id}`}
                      className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]"
                    >
                      {section.titleEn}
                    </h2>
                    <span
                      className={`hebrew-text ${fontClass} text-lg text-ink-700 dark:text-white/75 leading-relaxed`}
                      lang="he"
                    >
                      {formatHebrew(section.titleHe, settings.showNikud)}
                    </span>
                  </div>

                  {settings.showCues && section.cue && (
                    <div className="mt-2 inline-flex items-start gap-2 rounded-lg bg-brass-500/10 border border-brass-500/25 px-3 py-1.5 text-xs font-medium text-brass-600 dark:text-[#E5C17B]">
                      <Sparkles className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                      <span>{section.cue}</span>
                    </div>
                  )}

                  {settings.showCues && section.kavanah && (
                    <p className="mt-1.5 text-xs sm:text-[13px] italic text-ink-500 dark:text-white/55 max-w-2xl leading-relaxed">
                      {section.kavanah}
                    </p>
                  )}

                  {settings.showCues && section.note && (
                    <p className="ltr-text mt-1.5 text-xs text-ink-500 dark:text-white/50 flex items-start gap-1.5">
                      <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 opacity-70" />
                      <span>{section.note}</span>
                    </p>
                  )}
                </div>

                {/* Segments */}
                <div className="divide-y divide-parchment-200/80 dark:divide-white/10">
                  {visibleSegments.map((segment) => {
                    const fullTranslit = segment.words
                      .map((w) => formatTranslit(w.tr, settings.translitStyle))
                      .join(' ');

                    return (
                      <article
                        key={segment.id}
                        className={`print-segment py-5 first:pt-2 ${
                          segment.badge
                            ? 'my-2 rounded-xl border border-brass-500/30 bg-brass-500/[0.04] px-4 -mx-4'
                            : ''
                        }`}
                      >
                        {/* Seasonal / Holiday Insert Badge */}
                        {segment.badge && (
                          <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-brass-500/15 border border-brass-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-brass-600 dark:text-[#E5C17B]">
                            {segment.badge}
                          </div>
                        )}

                        {/* Posture / Physical Cue */}
                        {settings.showCues && segment.cue && (
                          <div className="mb-3 flex items-start gap-2 rounded-lg bg-brass-500/10 border border-brass-500/25 px-3 py-1.5 text-xs font-medium text-brass-600 dark:text-[#E5C17B]">
                            <Sparkles className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                            <span>{segment.cue}</span>
                          </div>
                        )}

                    {settings.displayMode === 'sentence' ? (
                      /* === FULL SENTENCE INTERLINEAR MODE === */
                      <div className="space-y-2.5">
                        {settings.showHebrew && (
                          <p
                            className={`hebrew-text ${fontClass} ${heSize} text-right text-ink-900 dark:text-[#F6F2EA]`}
                            lang="he"
                          >
                            {segment.words.map((word, idx) => (
                              <span key={`${segment.id}-w-${idx}`}>
                                <button
                                  type="button"
                                  onClick={() => setPeekWord(word)}
                                  className="inline rounded-md px-0.5 -mx-0.5 transition-colors hover:bg-brass-500/15 focus:outline-none focus:ring-1 focus:ring-brass-500/40"
                                  title="Tap for pronunciation & meaning"
                                >
                                  {formatHebrew(word.he, settings.showNikud)}
                                </button>
                                {idx < segment.words.length - 1 ? ' ' : ''}
                              </span>
                            ))}
                          </p>
                        )}

                        {settings.showTranslit && (
                          <p
                            className={`ltr-text font-translit ${trSize} font-normal tracking-[0.01em] text-brass-600 dark:text-[#E2B869]`}
                          >
                            {fullTranslit}
                          </p>
                        )}

                        {settings.showEnglish && (
                          <p className={`ltr-text ${enSize} text-ink-700 dark:text-white/80`}>
                            {segment.en}
                            {segment.sourceRef && (
                              <span className="ml-2 text-xs text-ink-500 dark:text-white/45 whitespace-nowrap">
                                ({segment.sourceRef})
                              </span>
                            )}
                          </p>
                        )}
                      </div>
                    ) : (
                      /* === VOCAB (WORD-BY-WORD) INTERLINEAR MODE === */
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-x-2.5 gap-y-3.5" dir="rtl">
                          {segment.words.map((word, idx) => (
                            <button
                              key={`${segment.id}-vw-${idx}`}
                              type="button"
                              onClick={() => setPeekWord(word)}
                              className="group flex flex-col items-center text-center rounded-xl border border-parchment-200/90 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] hover:border-brass-500/50 hover:bg-white dark:hover:bg-white/[0.08] px-3 py-2 min-w-[4.25rem] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                            >
                              {settings.showHebrew && (
                                <span
                                  className={`hebrew-text ${fontClass} ${vocabHeSize} text-ink-900 dark:text-[#F6F2EA]`}
                                  lang="he"
                                >
                                  {formatHebrew(word.he, settings.showNikud)}
                                </span>
                              )}

                              {settings.showTranslit && (
                                <span
                                  className="ltr-text font-translit text-[12px] font-normal tracking-[0.01em] text-brass-600 dark:text-[#E2B869] mt-0.5 leading-snug"
                                  dir="ltr"
                                >
                                  {formatTranslit(word.tr, settings.translitStyle)}
                                </span>
                              )}

                              {settings.showEnglish && (
                                <span
                                  className="ltr-text text-[11px] text-ink-500 dark:text-white/65 mt-0.5 leading-tight max-w-[10rem]"
                                  dir="ltr"
                                >
                                  {word.en}
                                </span>
                              )}

                              {word.note && (
                                <span
                                  className="mt-1 h-1.5 w-1.5 rounded-full bg-brass-500"
                                  title={word.note}
                                />
                              )}
                            </button>
                          ))}
                        </div>

                        {settings.showEnglish && (
                          <p className="ltr-text text-xs text-ink-500 dark:text-white/50 italic leading-relaxed">
                            {segment.en}
                            {segment.sourceRef ? ` (${segment.sourceRef})` : ''}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Subtle Edot HaMizrach Note */}
                    {settings.showCues && segment.note && (
                      <p className="ltr-text mt-2.5 text-xs text-ink-500 dark:text-white/50 flex items-start gap-1.5">
                        <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 opacity-70" />
                        <span>{segment.note}</span>
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
            );
          })}
      </div>

      {/* Footer Attribution */}
      <footer className="mt-14 pt-6 border-t border-parchment-200 dark:border-white/10 text-xs text-ink-500 dark:text-white/45 leading-relaxed">
        {prayer.attribution}
      </footer>

      {/* Tap-to-Peek Word Card */}
      {peekWord && (
        <div className="no-print fixed bottom-4 inset-x-4 z-40 flex justify-center pointer-events-none">
          <div className="pointer-events-auto w-full max-w-md rounded-2xl border border-parchment-200 dark:border-white/15 bg-white/95 dark:bg-[#221F1B]/95 backdrop-blur-md shadow-2xl p-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-3">
                <span
                  className={`hebrew-text ${fontClass} text-3xl text-ink-900 dark:text-[#F6F2EA] leading-normal`}
                  lang="he"
                >
                  {formatHebrew(peekWord.he, true)}
                </span>
                <span className="ltr-text font-translit text-base font-bold tracking-[0.01em] text-brass-600 dark:text-[#E2B869]">
                  {formatTranslit(peekWord.tr, settings.translitStyle)}
                </span>
              </div>
              <p className="ltr-text text-sm text-ink-700 dark:text-white/85 mt-1">
                {peekWord.en}
              </p>
              {peekWord.note && (
                <p className="ltr-text text-xs text-brass-600 dark:text-[#E5C17B] mt-1.5 bg-brass-500/10 rounded-md px-2 py-1 inline-block">
                  {peekWord.note}
                </p>
              )}
            </div>
            <button
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setPeekWord(null);
              }}
              className="h-8 w-8 shrink-0 rounded-lg flex items-center justify-center text-ink-500 hover:bg-parchment-100 dark:hover:bg-white/10"
              aria-label="Close word details"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
