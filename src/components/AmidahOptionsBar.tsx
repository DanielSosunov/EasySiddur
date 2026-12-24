import { Calendar, CloudRain, Sun } from 'lucide-react';
import type { Prayer, SeasonOption, SpecialDay } from '../types/prayer';

interface AmidahOptionsBarProps {
  prayer: Prayer;
  season: SeasonOption;
  specialDay: SpecialDay;
  onChangeSeason: (season: SeasonOption) => void;
  onChangeSpecialDay: (day: SpecialDay) => void;
}

const SPECIAL_DAY_OPTIONS: { id: SpecialDay; label: string }[] = [
  { id: 'none', label: 'Regular Weekday' },
  { id: 'rosh-chodesh', label: 'Rosh Chodesh (Ya’aleh V’yavo)' },
  { id: 'chol-pesach', label: 'Chol HaMoed Pesach' },
  { id: 'chol-sukkot', label: 'Chol HaMoed Sukkot' },
  { id: 'chanukah', label: 'Chanukah (Al HaNissim)' },
  { id: 'purim', label: 'Purim (Al HaNissim)' },
  { id: 'fast-day', label: 'Fast Day (Aneinu)' },
  { id: 'aseret-yemei', label: 'Ten Days of Repentance' },
];

export function AmidahOptionsBar({
  prayer,
  season,
  specialDay,
  onChangeSeason,
  onChangeSpecialDay,
}: AmidahOptionsBarProps) {
  if (!prayer.supportsSeasons && !prayer.showJumpNav) return null;

  return (
    <div className="no-print mb-7 rounded-2xl border border-parchment-200 dark:border-white/10 bg-white/85 dark:bg-[#1C1A17] p-3.5 sm:p-4 shadow-sm space-y-3.5">
      {prayer.supportsSeasons && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Season toggle */}
          <div className="flex items-center gap-1 rounded-xl bg-parchment-100 dark:bg-white/10 p-1">
            <button
              type="button"
              onClick={() => onChangeSeason('summer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                season === 'summer'
                  ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                  : 'text-ink-700 dark:text-white/65 hover:text-ink-900'
              }`}
            >
              <Sun className="h-3.5 w-3.5 text-amber-500" />
              <span>Summer (Dew)</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeSeason('winter')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                season === 'winter'
                  ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                  : 'text-ink-700 dark:text-white/65 hover:text-ink-900'
              }`}
            >
              <CloudRain className="h-3.5 w-3.5 text-sky-500" />
              <span>Winter (Rain)</span>
            </button>
          </div>

          {/* Special day selector */}
          <label className="flex items-center gap-2 text-xs font-semibold text-ink-700 dark:text-white/75">
            <Calendar className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869] shrink-0" />
            <span className="sr-only">Special day or holiday</span>
            <select
              value={specialDay}
              onChange={(e) => onChangeSpecialDay(e.target.value as SpecialDay)}
              className="rounded-lg border border-parchment-300 dark:border-white/15 bg-parchment-50 dark:bg-[#26231F] px-2.5 py-1.5 text-xs font-medium text-ink-900 dark:text-[#F1ECE2] focus:outline-none focus:ring-2 focus:ring-brass-500/40"
            >
              {SPECIAL_DAY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {prayer.showJumpNav && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mb-1">
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-ink-500 dark:text-white/45 pr-1">
            Jump:
          </span>
          {prayer.sections.map((section) => (
            <a
              key={section.id}
              href={`#sec-${section.id}`}
              className="shrink-0 rounded-full border border-parchment-200 dark:border-white/10 bg-parchment-50 dark:bg-white/5 hover:border-brass-500/50 hover:text-brass-600 dark:hover:text-[#E2B869] px-2.5 py-1 text-[11px] font-medium text-ink-700 dark:text-white/75 transition-colors"
            >
              {section.shortLabel ?? section.titleEn}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
