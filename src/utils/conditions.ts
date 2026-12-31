import type { AmidahServiceOption, SeasonOption, SegmentCondition, SpecialDay } from '../types/prayer';

export const SPECIAL_DAY_OPTIONS: { id: SpecialDay; label: string }[] = [
  { id: 'none', label: 'Regular Weekday' },
  { id: 'motzaei-shabbat', label: 'Motzaei Shabbat (Havdalah)' },
  { id: 'rosh-chodesh', label: 'Rosh Chodesh (Ya’aleh V’yavo)' },
  { id: 'chol-pesach', label: 'Chol HaMoed Pesach' },
  { id: 'chol-sukkot', label: 'Chol HaMoed Sukkot' },
  { id: 'chanukah', label: 'Chanukah (Al HaNissim)' },
  { id: 'purim', label: 'Purim (Al HaNissim)' },
  { id: 'fast-day', label: 'Fast Day (Aneinu)' },
  { id: 'aseret-yemei', label: 'Ten Days of Repentance' },
];

/**
 * Regular weekday study keeps unconditional text plus both summer and winter variations,
 * excluding holiday / fast-day / Motzaei Shabbat / Ten Days of Repentance insertions.
 */
export function isRegularWeekdayCondition(when: SegmentCondition | undefined): boolean {
  if (!when) return true;
  return (
    when === 'summer' ||
    when === 'winter' ||
    when === 'regular-only' ||
    when === 'shacharit-only' ||
    when === 'minchah-maariv-only'
  );
}

export function isConditionActive(
  when: SegmentCondition | undefined,
  season: SeasonOption,
  specialDay: SpecialDay,
  service: AmidahServiceOption = 'shacharit',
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
    case 'shacharit-only':
      return service === 'shacharit';
    case 'minchah-maariv-only':
      return service === 'minchah-maariv';
  }
}
