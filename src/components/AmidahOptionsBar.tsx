import { Calendar, CloudRain, Sun } from 'lucide-react';
import type {
  AmidahServiceOption,
  BetRafePronunciation,
  Prayer,
  SeasonOption,
  SpecialDay,
} from '../types/prayer';
import { SPECIAL_DAY_OPTIONS } from '../utils/conditions';
import { formatLabelTranslit } from '../utils/hebrew';

interface AmidahOptionsBarProps {
  prayer: Prayer;
  season: SeasonOption;
  amidahService?: AmidahServiceOption;
  specialDay: SpecialDay;
  betRafePronunciation?: BetRafePronunciation;
  onChangeSeason: (season: SeasonOption) => void;
  onChangeAmidahService?: (service: AmidahServiceOption) => void;
  onChangeSpecialDay: (day: SpecialDay) => void;
}

export function AmidahOptionsBar({
  prayer,
  season,
  amidahService = 'shacharit',
  specialDay,
  betRafePronunciation = 'v',
  onChangeSeason,
  onChangeAmidahService,
  onChangeSpecialDay,
}: AmidahOptionsBarProps) {
  if (!prayer.supportsSeasons) return null;

  const showServiceToggle =
    prayer.nusach === 'ashkenaz' && prayer.id === 'amidah' && Boolean(onChangeAmidahService);

  return (
    <div className="no-print mb-7 rounded-2xl border border-parchment-200 dark:border-white/10 bg-white/85 dark:bg-[#1C1A17] p-3.5 sm:p-4 shadow-sm space-y-3">
      {prayer.supportsSeasons && (
        <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
          {/* Season toggle */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-parchment-100 dark:bg-white/10 p-1 max-w-full">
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
          <label className="flex items-center gap-2 text-xs font-semibold text-ink-700 dark:text-white/75 min-w-0 max-w-full">
            <Calendar className="h-3.5 w-3.5 text-brass-600 dark:text-[#E2B869] shrink-0" />
            <span className="sr-only">Special day or holiday</span>
            <select
              value={specialDay}
              onChange={(e) => onChangeSpecialDay(e.target.value as SpecialDay)}
              className="max-w-full min-w-0 rounded-lg border border-parchment-300 dark:border-white/15 bg-parchment-50 dark:bg-[#26231F] px-2.5 py-1.5 text-xs font-medium text-ink-900 dark:text-[#F1ECE2] focus:outline-none focus:ring-2 focus:ring-brass-500/40"
            >
              {SPECIAL_DAY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {formatLabelTranslit(opt.label, betRafePronunciation)}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {/* Ashkenaz-only service toggle for Sim Shalom vs Shalom Rav */}
      {showServiceToggle && (
        <div className="pt-2.5 border-t border-parchment-200/80 dark:border-white/10 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
            Service
          </span>
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-parchment-100 dark:bg-white/10 p-1 max-w-full"
            role="group"
            aria-label="Ashkenaz Amidah service"
          >
            <button
              type="button"
              onClick={() => onChangeAmidahService!('shacharit')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                amidahService === 'shacharit'
                  ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                  : 'text-ink-700 dark:text-white/65 hover:text-ink-900'
              }`}
            >
              Shacharit (Sim Shalom)
            </button>
            <button
              type="button"
              onClick={() => onChangeAmidahService!('minchah-maariv')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                amidahService === 'minchah-maariv'
                  ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                  : 'text-ink-700 dark:text-white/65 hover:text-ink-900'
              }`}
            >
              Minchah &amp; Maariv (Shalom Rav)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
