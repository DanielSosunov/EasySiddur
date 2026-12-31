import { ExternalLink, X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { formatHebrew } from '../utils/hebrew';

export interface AleinuSourceQuote {
  label: string;
  url: string;
  license: 'CC0' | 'Public Domain';
  quote: string;
}

export const ALEINU_SOURCE_MODALS = {
  stand: {
    title: 'Stand',
    items: [
      {
        label: 'Shulchan Arukh, Orach Chayim 132:2 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.132.2',
        license: 'CC0',
        quote:
          'After the conclusion of the prayer, we say Aleinu L\'shabbei-ach while standing (Kol Bo), and one should be careful to say it with concentration; and when he reaches [the words] "Lo Yoshia", he should pause a moment before saying "Va-anachnu Kor\'im etc." (Tur).',
      },
      {
        label: 'Seder HaYom, Kavanah of Aleinu · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Aleinu',
        license: 'CC0',
        quote:
          'And one should say [Aleinu LeShabeach]; and he needs to say it standing up (the numerical count of aleinu is the same as, and standing (oumeumad); and he needs to say it with great intention.',
      },
    ],
  },
  pause: {
    title: 'Pause Before Va’anachnu',
    items: [
      {
        label: 'Shulchan Arukh, Orach Chayim 132:2 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.132.2',
        license: 'CC0',
        quote:
          'and when he reaches [the words] "Lo Yoshia", he should pause a moment before saying "Va-anachnu Kor\'im etc." (Tur).',
      },
    ],
  },
  bow: {
    title: 'Bow',
    items: [
      {
        label: 'Ibn Ezra on Isaiah 45:23 · trans. M. Friedlander, 1873',
        url: 'https://www.sefaria.org/Ibn_Ezra_on_Isaiah.45.23',
        license: 'Public Domain',
        quote:
          'These things here foretold I shall do, till unto me every knee shall bow and every tongue shall swear to belong to me.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 132:2 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.132.2',
        license: 'CC0',
        quote:
          'and when he reaches [the words] "Lo Yoshia", he should pause a moment before saying "Va-anachnu Kor\'im etc." (Tur).',
      },
    ],
  },
  letters: {
    title: 'Witness (עֵד) Pattern — Same as Shema',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Aleinu · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Aleinu',
        license: 'CC0',
        quote:
          'And one must intend with it to accept the Kingdom of the Heavens and [God\'s] unification and divinity. And just like in the verse, Shema Yisrael, there is a large ayin and a large dalet (spelling out, witness), the ayin [at the end of the word], shema, and the dalet [at the end of the word, echad, to hint that it is necessary to testify about His unification, may He blessed and may His name be blessed; so too is it hinted in the praise which begins with an ayin and ends with a dalet (aleinu leshabeach, etc. ein od.',
      },
      {
        label: 'Seder HaYom, Kavanah of Aleinu · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Aleinu',
        license: 'CC0',
        quote:
          'And Yehoshua arranged this great praise when he conquered Yericho. … And he hinted to the name, Yehoshua, at the beginning of the ideas [there]. But due to his great humility, he did not hint to his full name, but rather Hoshea; and he did not inscribe it in order, but rather backwards in this way: The ayin of aleinu, the shin of she\'lo samenu, the vav of ve\'anachnu mistachavim, etc., the hay of hu Eloheinu, etc.',
      },
    ],
    note: 'Seder HaYom cites the closing dalet of Al Ken from “Timlokh bekavod.” In Edot HaMizrach, Al Ken ends with “u-shemo Echad” (also ending in dalet), followed by Shema ending in “Echad.” In Ashkenaz, Al Ken ends right at “u-shemo Echad.”',
  },
  zechariah: {
    title: 'One God · One Name',
    items: [
      {
        label: 'Radak on Zechariah 14:9 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Radak_on_Zechariah.14.9',
        license: 'CC0',
        quote:
          'That is, all will recognize that God is one, and there is no other divinity; and so God’s name will be one - that is, they will not call by name another divinity throughout the world, only God’s name, God alone will they call.',
      },
      {
        label: 'Rashi on Deuteronomy 6:4 · Rosenbaum & Silbermann, 1929–1934',
        url: 'https://www.sefaria.org/Rashi_on_Deuteronomy.6.4',
        license: 'Public Domain',
        quote:
          'ה׳ אלהינו ה\' אחד means, The Lord who is now our God and not the God of the other peoples of the world, He will at some future time be the One (sole) ה׳, as it is said, (Zephaniah 3:9) “For then I will turn to the peoples a pure language that they may all call upon the name of the Lord", and it is further said, (Zechariah 14:9) “In that day shall the Lord be One (אחד) and His name One" (cf. Sifrei Devarim 31:10).',
      },
    ],
  },
} as const satisfies Record<
  string,
  { title: string; items: readonly AleinuSourceQuote[]; note?: string }
>;

export type AleinuSourceKey = keyof typeof ALEINU_SOURCE_MODALS;

export type AleinuLetterHighlight = 'first' | 'last' | null;

/**
 * Highlights only the clear Witness (עֵד) endpoints directly on the real text:
 * - Paragraph 1: ע of עָלֵינוּ (aleinu-1) ... ד of עוֹד (aleinu-8)
 * - Paragraph 2: ע of עַל (alken-1) ... ד of אֶחָד (alken-8)
 */
export function getAleinuWordHighlight(
  segmentId: string,
  wordIdx: number,
  totalWords: number,
): AleinuLetterHighlight {
  if (wordIdx === 0 && (segmentId === 'aleinu-1' || segmentId === 'alken-1')) {
    return 'first';
  }
  if (wordIdx === totalWords - 1 && (segmentId === 'aleinu-8' || segmentId === 'alken-8')) {
    return 'last';
  }
  return null;
}

const FIRST_LETTER_RE = /^([\u05D0-\u05EA][\u0591-\u05C7]*)(.*)$/s;
const LAST_LETTER_RE = /^(.*?)([\u05D0-\u05EA][\u0591-\u05C7]*)([^\u05D0-\u05EA\u0591-\u05C7]*)$/s;

export function renderAleinuHebrewWord(
  formattedHebrew: string,
  highlight: AleinuLetterHighlight,
): ReactNode {
  if (!highlight) return formattedHebrew;

  if (highlight === 'first') {
    const match = formattedHebrew.match(FIRST_LETTER_RE);
    if (!match) return formattedHebrew;
    return (
      <>
        <span className="text-brass-600 dark:text-[#E2B869] font-bold underline decoration-brass-500/60 underline-offset-4">
          {match[1]}
        </span>
        {match[2]}
      </>
    );
  }

  const match = formattedHebrew.match(LAST_LETTER_RE);
  if (!match) return formattedHebrew;
  return (
    <>
      {match[1]}
      <span className="text-brass-600 dark:text-[#E2B869] font-bold underline decoration-brass-500/60 underline-offset-4">
        {match[2]}
      </span>
      {match[3]}
    </>
  );
}

/** Beginner-friendly posture row with custom SVG icon */
export function AleinuPostureCue({
  kind,
  onOpenSource,
}: {
  kind: 'stand' | 'bow';
  onOpenSource: () => void;
}) {
  const isStand = kind === 'stand';
  return (
    <div className="no-print mb-3 inline-flex items-center gap-2.5 rounded-xl border border-brass-500/35 bg-brass-500/[0.06] dark:bg-brass-500/10 px-3 py-2">
      <div className="h-8 w-8 rounded-lg bg-brass-500/15 dark:bg-brass-500/20 flex items-center justify-center shrink-0">
        {isStand ? (
          <svg
            className="h-5 w-5 text-brass-600 dark:text-[#E2B869]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="4.5" r="2.1" />
            <path d="M12 7v8m-3.5-5h7m-3.5 5-2 6m2-6 2 6" />
          </svg>
        ) : (
          <svg
            className="h-5 w-5 text-brass-600 dark:text-[#E2B869]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="16.5" cy="7.5" r="2.1" />
            <path d="M14.5 9.5 9 12.5v4.5m0 0-3 4m3-4h3.5l2 4" />
          </svg>
        )}
      </div>
      <div className="leading-tight">
        <div className="text-xs font-bold text-ink-900 dark:text-[#F6F2EA]">
          {isStand ? 'Stand' : 'Bow'}
        </div>
        <div className="text-[11px] text-ink-500 dark:text-white/60">
          {isStand ? 'Rise for Aleinu' : 'Before the King'}
        </div>
      </div>
      <button
        type="button"
        onClick={onOpenSource}
        className="ml-1 text-[11px] font-medium text-brass-600 dark:text-[#E2B869] underline decoration-brass-500/40 underline-offset-2 hover:opacity-80"
      >
        Source
      </button>
    </div>
  );
}

/** Clear pause divider between lo yoshia and va'anachnu */
export function AleinuPauseDivider({ onClick }: { onClick: () => void }) {
  return (
    <div className="no-print flex items-center gap-2.5 py-3">
      <div className="h-px flex-1 bg-brass-500/35" />
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-2 rounded-full border border-brass-500/45 bg-brass-500/10 dark:bg-brass-500/15 px-3.5 py-1 text-xs font-semibold text-ink-900 dark:text-[#F6F2EA] hover:bg-brass-500/20 transition-colors"
      >
        <svg
          className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869]"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="3" y="2.5" width="3.2" height="11" rx="1" />
          <rect x="9.8" y="2.5" width="3.2" height="11" rx="1" />
        </svg>
        <span>Pause a moment</span>
        <span className="text-[10px] font-normal text-brass-600 dark:text-[#E2B869] underline underline-offset-2">
          Source
        </span>
      </button>
      <div className="h-px flex-1 bg-brass-500/35" />
    </div>
  );
}

/** Visual comparison graphic: Aleinu & Shema both spell עֵד ("Witness") */
export function AleinuWitnessGraphic({
  showNikud,
  hebrewFontClass,
  onOpenSource,
}: {
  showNikud: boolean;
  hebrewFontClass: string;
  onOpenSource: () => void;
}) {
  const he = (s: string) => formatHebrew(s, showNikud);

  return (
    <div className="no-print mt-4 rounded-xl border border-brass-500/30 bg-brass-500/[0.05] dark:bg-white/[0.03] p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-brass-600 dark:text-[#E2B869]">
          First &amp; Last Letters Spell “Witness”
        </div>
        <button
          type="button"
          onClick={onOpenSource}
          className="text-[11px] text-ink-500 dark:text-white/55 hover:text-brass-600 dark:hover:text-[#E2B869] underline underline-offset-2"
        >
          Seder HaYom · CC0
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-center">
        {/* Aleinu */}
        <div className="rounded-lg border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] px-3 py-2 text-center">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-1">
            Aleinu
          </div>
          <div className={`hebrew-text ${hebrewFontClass} text-base text-ink-900 dark:text-[#F6F2EA]`} dir="rtl">
            <span className="text-brass-600 dark:text-[#E2B869] font-bold underline decoration-brass-500/60 underline-offset-4">
              {he('עָ')}
            </span>
            {he('לֵינוּ')}
            <span className="mx-2 text-ink-400 dark:text-white/30">···</span>
            {he('עוֹ')}
            <span className="text-brass-600 dark:text-[#E2B869] font-bold underline decoration-brass-500/60 underline-offset-4">
              {he('ד')}
            </span>
          </div>
          <div className="text-[10px] text-ink-500 dark:text-white/50 mt-0.5">
            First letter · Last letter
          </div>
        </div>

        {/* Equals Witness */}
        <div className="flex flex-col items-center justify-center px-2">
          <div className="flex items-center gap-1.5 rounded-full border border-brass-500/45 bg-brass-500/15 px-3 py-1">
            <span className={`hebrew-text ${hebrewFontClass} text-lg font-bold text-brass-600 dark:text-[#E2B869]`}>
              {he('עֵד')}
            </span>
            <span className="text-[11px] font-semibold text-ink-800 dark:text-[#F1ECE2]">
              = Witness
            </span>
          </div>
        </div>

        {/* Shema */}
        <div className="rounded-lg border border-parchment-200 dark:border-white/10 bg-white dark:bg-[#1C1A17] px-3 py-2 text-center">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-1">
            Same as Shema
          </div>
          <div className={`hebrew-text ${hebrewFontClass} text-base text-ink-900 dark:text-[#F6F2EA]`} dir="rtl">
            {he('שְׁמַ')}
            <span className="text-brass-600 dark:text-[#E2B869] font-bold underline decoration-brass-500/60 underline-offset-4">
              {he('ע')}
            </span>
            <span className="mx-2 text-ink-400 dark:text-white/30">···</span>
            {he('אֶחָ')}
            <span className="text-brass-600 dark:text-[#E2B869] font-bold underline decoration-brass-500/60 underline-offset-4">
              {he('ד')}
            </span>
          </div>
          <div className="text-[10px] text-ink-500 dark:text-white/50 mt-0.5">
            Large Ayin · Large Dalet
          </div>
        </div>
      </div>
    </div>
  );
}

/** Visual converging-rays graphic for Zechariah 14:9 ("One") */
export function AleinuOneGraphic({
  onOpenZechariah,
}: {
  onOpenZechariah: () => void;
}) {
  return (
    <div className="no-print mt-4 rounded-xl border border-brass-500/30 bg-brass-500/[0.05] dark:bg-white/[0.03] p-3.5 sm:p-4 flex flex-col sm:flex-row items-center gap-3.5">
      <svg
        viewBox="0 0 110 56"
        className="w-28 h-14 shrink-0"
        aria-hidden="true"
      >
        <g stroke="#C59B38" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round">
          <line x1="12" y1="8" x2="55" y2="28" />
          <line x1="8" y1="28" x2="55" y2="28" />
          <line x1="12" y1="48" x2="55" y2="28" />
          <line x1="98" y1="8" x2="55" y2="28" />
          <line x1="102" y1="28" x2="55" y2="28" />
          <line x1="98" y1="48" x2="55" y2="28" />
        </g>
        <circle cx="55" cy="28" r="15" fill="#D4AF37" fillOpacity="0.2" />
        <circle cx="55" cy="28" r="9" fill="#D4AF37" />
        <text
          x="55"
          y="32"
          textAnchor="middle"
          fill="#1C1A17"
          fontSize="10"
          fontWeight="800"
        >
          1
        </text>
      </svg>

      <div className="min-w-0 flex-1 text-center sm:text-left">
        <div className="text-xs font-bold text-ink-900 dark:text-[#F6F2EA]">
          One God · One Name
        </div>
        <div className="text-[11px] text-ink-500 dark:text-white/60 mt-0.5">
          Zechariah 14:9
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenZechariah}
        className="shrink-0 rounded-full border border-brass-500/40 bg-white dark:bg-[#1C1A17] px-3 py-1 text-[11px] font-semibold text-brass-600 dark:text-[#E2B869] hover:bg-brass-500/10 transition-colors"
      >
        Sources
      </button>
    </div>
  );
}

export function AleinuCuePill({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="no-print inline-flex items-center gap-1 rounded-full border border-brass-500/40 bg-brass-500/[0.08] dark:bg-brass-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-brass-600 dark:text-[#E2B869] hover:bg-brass-500/20 transition-colors"
    >
      <span>{label}</span>
    </button>
  );
}

export function AleinuSourceModal({
  sourceKey,
  onClose,
}: {
  sourceKey: AleinuSourceKey | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!sourceKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sourceKey, onClose]);

  if (!sourceKey) return null;
  const entry = ALEINU_SOURCE_MODALS[sourceKey];

  return createPortal(
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={entry.title}
    >
      <div
        className="w-full max-w-md max-h-[82dvh] overflow-y-auto rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-bold text-ink-900 dark:text-[#F6F2EA]">
            {entry.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close source"
            className="rounded-lg p-1 text-ink-500 hover:bg-parchment-100 dark:text-white/60 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3">
          {entry.items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-parchment-200 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5 space-y-2"
            >
              <blockquote className="text-xs sm:text-[13px] text-ink-800 dark:text-[#F1ECE2] leading-relaxed italic">
                “{item.quote}”
              </blockquote>
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brass-600 dark:text-[#E2B869] hover:underline underline-offset-2"
                >
                  <span>{item.label}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
                <span className="inline-block rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 px-1.5 py-0.5 text-[10px] font-semibold">
                  {item.license}
                </span>
              </div>
            </div>
          ))}
        </div>

        {'note' in entry && entry.note && (
          <p className="text-[11px] text-ink-500 dark:text-white/55 leading-relaxed border-t border-parchment-200 dark:border-white/10 pt-3">
            {entry.note}
          </p>
        )}
      </div>
    </div>,
    document.body,
  );
}
