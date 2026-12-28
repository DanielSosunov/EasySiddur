import { ArrowRight, Info, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  ALEF_BET_SOURCES,
  HARD_SOFT_ENTRIES,
  HEBREW_LETTERS,
  NIKKUD_ITEMS,
  READING_RULES,
  VOWEL_GROUPS,
  type HebrewLetterItem,
  type NikkudItem,
} from '../data/alefBet';
import type { HebrewFont, ReaderSettings } from '../types/prayer';
import { SourcesFooter } from './SourcesFooter';

interface AlefBetPageProps {
  settings: ReaderSettings;
  onGoToPray?: () => void;
}

const FONT_CLASS: Record<HebrewFont, string> = {
  frank: 'font-he-frank',
  noto: 'font-he-noto',
  heebo: 'font-he-heebo',
};

const FONT_CHOICES: { id: HebrewFont; label: string }[] = [
  { id: 'frank', label: 'Frank Ruhl' },
  { id: 'noto', label: 'Noto Serif' },
  { id: 'heebo', label: 'Heebo' },
];

const QUICK_JUMP_LINKS = [
  { id: 'ab-letters', label: '22 Letters' },
  { id: 'ab-sofit', label: 'Final (Sofit)' },
  { id: 'ab-hard-soft', label: 'Hard vs. Soft' },
  { id: 'ab-vowels', label: 'Vowels (Nikkudot)' },
  { id: 'ab-rules', label: 'Reading Rules' },
];

export function AlefBetPage({ settings, onGoToPray }: AlefBetPageProps) {
  const [previewFont, setPreviewFont] = useState<HebrewFont>(settings.hebrewFont);
  const [selectedLetter, setSelectedLetter] = useState<HebrewLetterItem | null>(null);
  const [selectedNikkud, setSelectedNikkud] = useState<NikkudItem | null>(null);

  useEffect(() => {
    setPreviewFont(settings.hebrewFont);
  }, [settings.hebrewFont]);

  useEffect(() => {
    if (!selectedLetter && !selectedNikkud) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedLetter(null);
        setSelectedNikkud(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedLetter, selectedNikkud]);

  const fontClass = FONT_CLASS[previewFont];

  const sofitLetters = useMemo(
    () => HEBREW_LETTERS.filter((letter) => letter.sofit),
    [],
  );

  return (
    <main className="print-container w-full min-w-0 mx-auto max-w-4xl px-4 py-8 sm:py-10 pb-28">
      {/* Page Header */}
      <div className="mb-7 pb-6 border-b border-parchment-200 dark:border-white/10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="ltr-text min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900 dark:text-[#F6F2EA]">
              Learn the Hebrew Alphabet
            </h1>
            <p className="text-sm text-ink-500 dark:text-white/60 mt-1 max-w-xl leading-relaxed">
              Master the 22 letters, 5 final forms, hard vs. soft letters (including hard &amp; soft Tav), and nikkudot vowels step by step.
            </p>
          </div>
          <div
            className={`hebrew-text ${fontClass} text-3xl sm:text-4xl font-medium text-ink-900 dark:text-[#F6F2EA] leading-relaxed`}
            lang="he"
          >
            אָלֶף־בֵּית
          </div>
        </div>

        {/* Font preview selector */}
        <div className="no-print mt-4 flex flex-wrap items-center justify-end gap-3">
          <div className="inline-flex items-center gap-1 rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-1">
            <span className="px-2 text-[11px] font-medium text-ink-500 dark:text-white/50">
              Font:
            </span>
            {FONT_CHOICES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setPreviewFont(f.id)}
                className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors ${
                  previewFont === f.id
                    ? 'bg-brass-500/15 text-brass-600 dark:text-[#E2B869]'
                    : 'text-ink-600 dark:text-white/65 hover:bg-parchment-100 dark:hover:bg-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Guide */}
      <div className="space-y-12">
          {/* Quick-jump navigation pills */}
          <nav
            aria-label="Alphabet sections"
            className="no-print -mt-2 w-full max-w-full flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {QUICK_JUMP_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 rounded-full border border-parchment-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-ink-700 dark:text-white/75 hover:border-brass-500/50 hover:text-brass-600 dark:hover:text-[#E2B869] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* 1. The 22 Letters */}
          <section id="ab-letters" className="scroll-mt-32">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                1. The 22 Hebrew Letters
              </h2>
              <span className="text-xs text-ink-500 dark:text-white/55">
                Tap any letter for look-alikes &amp; Aleinu examples
              </span>
            </div>

            <div
              className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5"
              dir="rtl"
            >
              {HEBREW_LETTERS.map((letter) => (
                <button
                  key={letter.id}
                  type="button"
                  onClick={() => setSelectedLetter(letter)}
                  className="group text-center rounded-2xl border border-parchment-200/90 dark:border-white/10 bg-white/90 dark:bg-[#1C1A17] hover:border-brass-500/60 dark:hover:border-brass-500/50 px-3 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all flex flex-col items-center justify-between gap-1.5"
                >
                  <div className="w-full flex items-center justify-between text-[10px] text-ink-400 dark:text-white/40 ltr-text">
                    <span>#{letter.order}</span>
                    {letter.sofit && (
                      <span className="rounded bg-parchment-100 dark:bg-white/10 px-1.5 py-0.5 font-medium text-ink-600 dark:text-white/70">
                        final {letter.sofit.char}
                      </span>
                    )}
                  </div>

                  <div
                    className={`hebrew-text ${fontClass} text-4xl sm:text-[2.6rem] text-ink-900 dark:text-[#F6F2EA] leading-tight py-1 group-hover:scale-105 transition-transform`}
                    lang="he"
                  >
                    {letter.displayChar}
                  </div>

                  <div className="ltr-text">
                    <div className="text-xs font-semibold text-ink-900 dark:text-[#F1ECE2]">
                      {letter.name}
                    </div>
                    <div className="font-translit text-[11px] font-medium text-brass-600 dark:text-[#E2B869]">
                      {letter.shortSound}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 2. Final Letters (Otiyot Sofiyot) */}
          <section id="ab-sofit" className="scroll-mt-32">
            <div className="mb-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                2. Five Final Letters (Sofit · סוֹפִית)
              </h2>
              <p className="text-xs sm:text-sm text-ink-600 dark:text-white/65 mt-1">
                Five letters change shape when they appear as the very last letter of a word (same sound, new ending shape).
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sofitLetters.map((letter) => {
                const sofitExample =
                  letter.examples.find((ex) => ex.note?.toLowerCase().includes('final')) ??
                  letter.examples[0];
                return (
                  <button
                    key={`sofit-card-${letter.id}`}
                    type="button"
                    onClick={() => setSelectedLetter(letter)}
                    className="text-left rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] hover:border-brass-500/60 p-4 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`hebrew-text ${fontClass} text-3xl text-ink-500 dark:text-white/55`}
                          lang="he"
                        >
                          {letter.char}
                        </span>
                        <span className="text-xs text-ink-400">→</span>
                        <span
                          className={`hebrew-text ${fontClass} text-4xl font-medium text-brass-600 dark:text-[#E2B869]`}
                          lang="he"
                        >
                          {letter.sofit!.char}
                        </span>
                      </div>
                      <span className="rounded-full bg-parchment-100 dark:bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-ink-700 dark:text-white/75">
                        {letter.shortSound}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
                      {letter.sofit!.name}
                    </div>
                    <p className="text-xs text-ink-600 dark:text-white/65 mt-1 leading-relaxed">
                      {letter.sofit!.note}
                    </p>
                    {sofitExample && (
                      <div className="mt-2.5 pt-2 border-t border-parchment-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                        <span className="font-translit text-brass-600 dark:text-[#E2B869]">
                          {sofitExample.tr} — {sofitExample.en}
                        </span>
                        <span
                          className={`hebrew-text ${fontClass} text-lg text-ink-900 dark:text-[#F6F2EA]`}
                          lang="he"
                        >
                          {sofitExample.he}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Hard vs. Soft Letters (Begadkefat, Tav, & Dots) */}
          <section id="ab-hard-soft" className="scroll-mt-32">
            <div className="mb-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                3. Hard vs. Soft Letters (Dagesh &amp; Dots)
              </h2>
              <p className="text-xs sm:text-sm text-ink-600 dark:text-white/65 mt-1 leading-relaxed">
                Six letters (<strong>ב ג ד כ פ ת</strong>, known as <em>Begadkefat</em>) appear both with a center dot (<strong>dagesh</strong> = hard) and without one (soft). In Easy Siddur’s <strong>Edot HaMizrach</strong> pronunciation, <strong>בּ/ב</strong>, <strong>כּ/כ</strong>, and <strong>פּ/פ</strong> change sound, while <strong>תּ/ת</strong>, <strong>גּ/ג</strong>, and <strong>דּ/ד</strong> keep the same consonant sound.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {HARD_SOFT_ENTRIES.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <h3 className="text-sm font-bold text-ink-900 dark:text-[#F1ECE2]">
                        {entry.title}
                      </h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          entry.category === 'begadkefat-changes'
                            ? 'bg-brass-500/15 text-brass-600 dark:text-[#E2B869]'
                            : entry.category === 'begadkefat-same'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-parchment-100 dark:bg-white/10 text-ink-600 dark:text-white/70'
                        }`}
                      >
                        {entry.category === 'begadkefat-changes'
                          ? 'Changes Sound'
                          : entry.category === 'begadkefat-same'
                            ? 'Same in Edot HaMizrach'
                            : 'Dot Rule'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-2.5 text-center">
                        <div
                          className={`hebrew-text ${fontClass} text-3xl text-ink-900 dark:text-[#F6F2EA]`}
                          lang="he"
                        >
                          {entry.hardHe}
                        </div>
                        <div className="text-[11px] font-semibold text-ink-800 dark:text-white/85 mt-1">
                          {entry.hardName}
                        </div>
                        <div className="font-translit text-xs font-bold text-brass-600 dark:text-[#E2B869]">
                          “{entry.hardSound}”
                        </div>
                        <div className="mt-1.5 pt-1.5 border-t border-parchment-200/60 dark:border-white/10">
                          <span
                            className={`hebrew-text ${fontClass} text-base text-ink-900 dark:text-[#F6F2EA] block`}
                            lang="he"
                          >
                            {entry.examples.hard.he}
                          </span>
                          <span className="text-[10px] text-ink-500 dark:text-white/55">
                            {entry.examples.hard.tr} ({entry.examples.hard.en})
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-2.5 text-center">
                        <div
                          className={`hebrew-text ${fontClass} text-3xl text-ink-900 dark:text-[#F6F2EA]`}
                          lang="he"
                        >
                          {entry.softHe}
                        </div>
                        <div className="text-[11px] font-semibold text-ink-800 dark:text-white/85 mt-1">
                          {entry.softName}
                        </div>
                        <div className="font-translit text-xs font-bold text-brass-600 dark:text-[#E2B869]">
                          “{entry.softSound}”
                        </div>
                        <div className="mt-1.5 pt-1.5 border-t border-parchment-200/60 dark:border-white/10">
                          <span
                            className={`hebrew-text ${fontClass} text-base text-ink-900 dark:text-[#F6F2EA] block`}
                            lang="he"
                          >
                            {entry.examples.soft.he}
                          </span>
                          <span className="text-[10px] text-ink-500 dark:text-white/55">
                            {entry.examples.soft.tr} ({entry.examples.soft.en})
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-ink-600 dark:text-white/70 space-y-1 leading-relaxed">
                    <p>{entry.edotNote}</p>
                    {entry.traditionNote && (
                      <p className="text-[11px] text-ink-500 dark:text-white/50">
                        {entry.traditionNote}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Dagesh Chazak note */}
            <div className="mt-4 rounded-xl border border-brass-500/25 bg-brass-500/[0.05] dark:bg-brass-500/10 p-3.5 text-xs text-ink-700 dark:text-white/80 flex items-start gap-2.5">
              <Info className="h-4 w-4 text-brass-600 dark:text-[#E2B869] shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong>What about dots inside other letters (Dagesh Chazak)?</strong> A center dot inside letters like{' '}
                <span className={`hebrew-text ${fontClass} text-sm mx-0.5`} lang="he">
                  לּ
                </span>
                ,{' '}
                <span className={`hebrew-text ${fontClass} text-sm mx-0.5`} lang="he">
                  מּ
                </span>
                , or{' '}
                <span className={`hebrew-text ${fontClass} text-sm mx-0.5`} lang="he">
                  קּ
                </span>{' '}
                (e.g.,{' '}
                <span className={`hebrew-text ${fontClass} text-sm`} lang="he">
                  הַמְּלָכִים
                </span>{' '}
                <em>ha-me-la-CHIM</em>) does not change the letter’s basic sound, but signals grammatical doubling and makes a Shva underneath it vocal (<em>Shva Na</em>).
              </div>
            </div>
          </section>

          {/* 4. Nikkudot (Vowels) */}
          <section id="ab-vowels" className="scroll-mt-32">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                  4. The Nikkudot (Vowel Points)
                </h2>
                <p className="text-xs sm:text-sm text-ink-600 dark:text-white/65 mt-1">
                  Grouped by the 5 vowel sounds plus Shva. Tap any vowel card for rules and prayer examples.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {VOWEL_GROUPS.map((group) => {
                const items = NIKKUD_ITEMS.filter((item) => item.groupId === group.id);
                return (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-parchment-200 dark:border-white/10 bg-white/75 dark:bg-[#1C1A17]/80 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-sm font-bold text-ink-900 dark:text-[#F1ECE2]">
                          {group.title}
                        </h3>
                        <p className="text-xs text-ink-500 dark:text-white/55 mt-0.5">
                          {group.summary}
                        </p>
                      </div>
                      <span className="rounded-full bg-brass-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-brass-600 dark:text-[#E2B869]">
                        {group.soundBadge}
                      </span>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((nikkud) => (
                        <button
                          key={nikkud.id}
                          type="button"
                          onClick={() => setSelectedNikkud(nikkud)}
                          className="text-left rounded-xl border border-parchment-200/90 dark:border-white/10 bg-white dark:bg-[#171512] hover:border-brass-500/60 p-3 transition-colors flex items-start gap-3"
                        >
                          <div
                            className={`hebrew-text ${fontClass} text-4xl w-12 shrink-0 text-center text-ink-900 dark:text-[#F6F2EA] leading-tight pt-0.5`}
                            lang="he"
                          >
                            {nikkud.sample}
                          </div>
                          <div className="min-w-0 flex-1 ltr-text">
                            <div className="flex items-baseline justify-between gap-1">
                              <span className="text-xs font-bold text-ink-900 dark:text-[#F1ECE2]">
                                {nikkud.name}
                              </span>
                              <span className="font-translit text-[11px] font-semibold text-brass-600 dark:text-[#E2B869]">
                                {nikkud.soundLabel}
                              </span>
                            </div>
                            <p className="text-[11px] text-ink-500 dark:text-white/60 mt-1 line-clamp-2 leading-snug">
                              {nikkud.description}
                            </p>
                            {nikkud.examples[0] && (
                              <div className="mt-1.5 text-[11px] text-ink-700 dark:text-white/75 flex items-center gap-1.5">
                                <span className={`hebrew-text ${fontClass} text-sm`} lang="he">
                                  {nikkud.examples[0].he}
                                </span>
                                <span className="opacity-70">({nikkud.examples[0].tr})</span>
                              </div>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. Siddur Reading Rules */}
          <section id="ab-rules" className="scroll-mt-32">
            <div className="mb-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                5. Essential Siddur Reading Rules
              </h2>
              <p className="text-xs sm:text-sm text-ink-600 dark:text-white/65 mt-1">
                Four small rules explain almost every surprise you will meet when reading prayers.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {READING_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="rounded-2xl border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-sm font-bold text-ink-900 dark:text-[#F1ECE2]">
                        {rule.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-parchment-100 dark:bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-ink-600 dark:text-white/70">
                        {rule.badge}
                      </span>
                    </div>
                    <p className="text-xs text-ink-600 dark:text-white/70 leading-relaxed">
                      {rule.summary}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-parchment-200/70 dark:border-white/10">
                    {rule.examples.map((ex, idx) => (
                      <div
                        key={`${rule.id}-ex-${idx}`}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-translit font-semibold text-brass-600 dark:text-[#E2B869]">
                            {ex.tr}
                          </span>
                          <span className="text-ink-500 dark:text-white/55">
                            {' '}
                            — {ex.en}
                          </span>
                          {ex.note && (
                            <span className="block text-[10px] text-ink-400 dark:text-white/45">
                              {ex.note}
                            </span>
                          )}
                        </div>
                        <span
                          className={`hebrew-text ${fontClass} text-lg text-ink-900 dark:text-[#F6F2EA] shrink-0`}
                          lang="he"
                        >
                          {ex.he}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA strip to Pray */}
          {onGoToPray && (
            <div className="no-print rounded-2xl border border-brass-500/30 bg-brass-500/[0.06] dark:bg-brass-500/10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-ink-900 dark:text-[#F1ECE2] flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
                  <span>Ready to read prayers?</span>
                </div>
                <p className="text-xs text-ink-600 dark:text-white/70">
                  Apply what you learned inside the Prayer Reader with Hebrew, transliteration, and word-by-word English.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoToPray}
                className="inline-flex items-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brass-500 px-3.5 py-2 text-xs font-semibold text-parchment-50 dark:text-[#141311] hover:opacity-90 transition-opacity"
              >
                <span>Open Prayer Reader</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

      {/* Footer Attribution (exact same format as /pray/aleinu) */}
      <SourcesFooter sections={ALEF_BET_SOURCES} />

      {/* Letter Detail Modal */}
      {selectedLetter && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[1px] p-4"
          onClick={() => setSelectedLetter(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedLetter.name} details`}
            className="w-full max-w-md max-h-[85dvh] overflow-y-auto rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <div
                  className={`hebrew-text ${fontClass} text-5xl text-ink-900 dark:text-[#F6F2EA] leading-tight`}
                  lang="he"
                >
                  {selectedLetter.displayChar}
                </div>
                <div className="ltr-text">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-brass-600 dark:text-[#E2B869]">
                    Letter #{selectedLetter.order} · {selectedLetter.nameHe}
                  </div>
                  <h3 className="text-xl font-bold text-ink-900 dark:text-[#F1ECE2]">
                    {selectedLetter.name}
                  </h3>
                  <p className="text-xs font-medium text-ink-600 dark:text-white/75 mt-0.5">
                    {selectedLetter.pronunciation}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLetter(null)}
                aria-label="Close letter details"
                className="rounded-lg p-1 text-ink-400 hover:text-ink-700 dark:text-white/50 dark:hover:text-white hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-ink-700 dark:text-white/80 leading-relaxed">
              {selectedLetter.notes}
            </p>

            {selectedLetter.variants && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500 dark:text-white/50">
                  Hard vs. Soft / Dot Variants
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {selectedLetter.variants.map((v) => (
                    <div
                      key={v.label}
                      className="rounded-xl border border-parchment-200 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`hebrew-text ${fontClass} text-2xl text-ink-900 dark:text-[#F6F2EA]`}
                          lang="he"
                        >
                          {v.he}
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-ink-900 dark:text-[#F1ECE2]">
                            {v.label}
                          </div>
                          <div className="font-translit text-[11px] font-bold text-brass-600 dark:text-[#E2B869]">
                            {v.sound}
                          </div>
                        </div>
                      </div>
                      <p className="text-[11px] text-ink-600 dark:text-white/65 mt-1 leading-snug">
                        {v.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedLetter.sofit && (
              <div className="rounded-xl border border-parchment-200 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3 flex items-center gap-3">
                <span
                  className={`hebrew-text ${fontClass} text-3xl text-brass-600 dark:text-[#E2B869] shrink-0`}
                  lang="he"
                >
                  {selectedLetter.sofit.char}
                </span>
                <div>
                  <div className="text-xs font-bold text-ink-900 dark:text-[#F1ECE2]">
                    {selectedLetter.sofit.name} ({selectedLetter.sofit.nameHe})
                  </div>
                  <p className="text-[11px] text-ink-600 dark:text-white/65 mt-0.5 leading-snug">
                    {selectedLetter.sofit.note}
                  </p>
                </div>
              </div>
            )}

            {selectedLetter.lookAlikes && selectedLetter.lookAlikes.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500 dark:text-white/50">
                  Do Not Confuse With
                </div>
                <div className="space-y-1.5">
                  {selectedLetter.lookAlikes.map((la) => (
                    <div
                      key={la.name}
                      className="rounded-xl border border-parchment-200/80 dark:border-white/10 px-3 py-2 flex items-start gap-2.5 text-xs"
                    >
                      <span
                        className={`hebrew-text ${fontClass} text-2xl text-ink-700 dark:text-white/80 shrink-0 leading-none mt-0.5`}
                        lang="he"
                      >
                        {la.char}
                      </span>
                      <div>
                        <span className="font-semibold text-ink-900 dark:text-[#F1ECE2]">
                          {la.name}:{' '}
                        </span>
                        <span className="text-ink-600 dark:text-white/65">{la.tip}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500 dark:text-white/50">
                Word Examples
              </div>
              <div className="space-y-1.5">
                {selectedLetter.examples.map((ex, idx) => (
                  <div
                    key={`${selectedLetter.id}-ex-${idx}`}
                    className="rounded-xl border border-parchment-200/80 dark:border-white/10 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-translit font-semibold text-brass-600 dark:text-[#E2B869]">
                        {ex.tr}
                      </span>
                      <span className="text-ink-700 dark:text-white/80"> — {ex.en}</span>
                      {(ex.note || ex.source) && (
                        <span className="block text-[10px] text-ink-400 dark:text-white/45">
                          {[ex.note, ex.source ? `from ${ex.source}` : undefined]
                            .filter(Boolean)
                            .join(' · ')}
                        </span>
                      )}
                    </div>
                    <span
                      className={`hebrew-text ${fontClass} text-xl text-ink-900 dark:text-[#F6F2EA]`}
                      lang="he"
                    >
                      {ex.he}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Nikkud Detail Modal */}
      {selectedNikkud && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[1px] p-4"
          onClick={() => setSelectedNikkud(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedNikkud.name} details`}
            className="w-full max-w-md max-h-[85dvh] overflow-y-auto rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <div
                  className={`hebrew-text ${fontClass} text-5xl text-ink-900 dark:text-[#F6F2EA] leading-tight`}
                  lang="he"
                >
                  {selectedNikkud.sample}
                </div>
                <div className="ltr-text">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-brass-600 dark:text-[#E2B869]">
                    Nikkud · {selectedNikkud.nameHe}
                  </div>
                  <h3 className="text-xl font-bold text-ink-900 dark:text-[#F1ECE2]">
                    {selectedNikkud.name}
                  </h3>
                  <p className="font-translit text-xs font-bold text-brass-600 dark:text-[#E2B869] mt-0.5">
                    Sound: {selectedNikkud.soundLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNikkud(null)}
                aria-label="Close vowel details"
                className="rounded-lg p-1 text-ink-400 hover:text-ink-700 dark:text-white/50 dark:hover:text-white hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-ink-700 dark:text-white/80 leading-relaxed">
              {selectedNikkud.description}
            </p>

            {selectedNikkud.specialRule && (
              <div className="rounded-xl border border-brass-500/30 bg-brass-500/[0.06] dark:bg-brass-500/10 p-3 text-xs text-ink-700 dark:text-white/80 leading-relaxed">
                {selectedNikkud.specialRule}
              </div>
            )}

            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-500 dark:text-white/50">
                Word Examples
              </div>
              <div className="space-y-1.5">
                {selectedNikkud.examples.map((ex, idx) => (
                  <div
                    key={`${selectedNikkud.id}-ex-${idx}`}
                    className="rounded-xl border border-parchment-200/80 dark:border-white/10 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-translit font-semibold text-brass-600 dark:text-[#E2B869]">
                        {ex.tr}
                      </span>
                      <span className="text-ink-700 dark:text-white/80"> — {ex.en}</span>
                      {(ex.note || ex.source) && (
                        <span className="block text-[10px] text-ink-400 dark:text-white/45">
                          {[ex.note, ex.source ? `from ${ex.source}` : undefined]
                            .filter(Boolean)
                            .join(' · ')}
                        </span>
                      )}
                    </div>
                    <span
                      className={`hebrew-text ${fontClass} text-xl text-ink-900 dark:text-[#F6F2EA]`}
                      lang="he"
                    >
                      {ex.he}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}
