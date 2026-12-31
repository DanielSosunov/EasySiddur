import type { NusachId, NusachMeta, PrayerMeta } from '../types/prayer';

export const NUSACH_OPTIONS: NusachMeta[] = [
  {
    id: 'edot-hamizrach',
    label: 'Edot HaMizrach',
    hebrewLabel: 'עדות המזרח',
    description: 'Sephardic / Mizrahi rite',
    available: true,
  },
  {
    id: 'ashkenaz',
    label: 'Ashkenaz',
    hebrewLabel: 'אַשְׁכְּנַז',
    description: 'Ashkenazi rite',
    available: true,
  },
];

export const PRAYER_OPTIONS: PrayerMeta[] = [
  { id: 'birkat-hatorah', label: 'Birkat HaTorah', hebrewLabel: 'בִּרְכוֹת הַתּוֹרָה', available: true },
  { id: 'shema', label: 'Shema', hebrewLabel: 'שְׁמַע', available: true },
  { id: 'ashrei', label: 'Ashrei', hebrewLabel: 'אַשְׁרֵי', available: true },
  { id: 'amidah', label: 'Amidah', hebrewLabel: 'עֲמִידָה', available: true },
  { id: 'aleinu', label: 'Aleinu', hebrewLabel: 'עָלֵינוּ', available: true },
];

export function getNusachMeta(nusach: NusachId): NusachMeta {
  return NUSACH_OPTIONS.find((n) => n.id === nusach) ?? NUSACH_OPTIONS[0];
}
