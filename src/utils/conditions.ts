import type { SeasonOption, SegmentCondition, SpecialDay } from '../types/prayer';

export function isConditionActive(
  when: SegmentCondition | undefined,
  season: SeasonOption,
  specialDay: SpecialDay,
): boolean {
  if (!when) return true;

  switch (when) {
    case 'summer':
      return season === 'summer';
    case 'winter':
      return season === 'winter';
    case 'motzaei-shabbat':
      return specialDay === 'motzaei-shabbat';
    case 'rosh-chodesh':
      return specialDay === 'rosh-chodesh';
    case 'chol-pesach':
      return specialDay === 'chol-pesach';
    case 'chol-sukkot':
      return specialDay === 'chol-sukkot';
    case 'yaaleh-veyavo':
      return (
        specialDay === 'rosh-chodesh' ||
        specialDay === 'chol-pesach' ||
        specialDay === 'chol-sukkot'
      );
    case 'chanukah':
      return specialDay === 'chanukah';
    case 'purim':
      return specialDay === 'purim';
    case 'al-hanissim':
      return specialDay === 'chanukah' || specialDay === 'purim';
    case 'fast-day':
      return specialDay === 'fast-day';
    case 'aseret-yemei':
      return specialDay === 'aseret-yemei';
    case 'regular-only':
      return specialDay !== 'aseret-yemei';
  }
}
