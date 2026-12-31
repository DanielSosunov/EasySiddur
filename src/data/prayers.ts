import type { NusachId, Prayer, PrayerId } from '../types/prayer';
import { ALEINU_ASHKENAZ } from './ashkenaz/aleinu';
import { AMIDAH_WEEKDAY_ASHKENAZ } from './ashkenaz/amidah-weekday';
import { ASHREI_ASHKENAZ } from './ashkenaz/ashrei';
import { BIRKAT_HATORAH_ASHKENAZ } from './ashkenaz/birkat-hatorah';
import { SHEMA_ASHKENAZ } from './ashkenaz/shema';
import { ALEINU_EDOT_HAMIZRACH } from './edot-hamizrach/aleinu';
import { AMIDAH_WEEKDAY_EDOT_HAMIZRACH } from './edot-hamizrach/amidah-weekday';
import { ASHREI_EDOT_HAMIZRACH } from './edot-hamizrach/ashrei';
import { BIRKAT_HATORAH_EDOT_HAMIZRACH } from './edot-hamizrach/birkat-hatorah';
import { SHEMA_EDOT_HAMIZRACH } from './edot-hamizrach/shema';

const PRAYER_REGISTRY: Record<NusachId, Partial<Record<PrayerId, Prayer>>> = {
  'edot-hamizrach': {
    'birkat-hatorah': BIRKAT_HATORAH_EDOT_HAMIZRACH,
    shema: SHEMA_EDOT_HAMIZRACH,
    aleinu: ALEINU_EDOT_HAMIZRACH,
    ashrei: ASHREI_EDOT_HAMIZRACH,
    amidah: AMIDAH_WEEKDAY_EDOT_HAMIZRACH,
  },
  ashkenaz: {
    'birkat-hatorah': BIRKAT_HATORAH_ASHKENAZ,
    shema: SHEMA_ASHKENAZ,
    ashrei: ASHREI_ASHKENAZ,
    amidah: AMIDAH_WEEKDAY_ASHKENAZ,
    aleinu: ALEINU_ASHKENAZ,
  },
};

export function isPrayerAvailable(nusach: NusachId, prayer: PrayerId): boolean {
  return Boolean(PRAYER_REGISTRY[nusach]?.[prayer]);
}

export function getFirstAvailablePrayer(nusach: NusachId): PrayerId {
  const registry = PRAYER_REGISTRY[nusach];
  const order: PrayerId[] = ['shema', 'birkat-hatorah', 'ashrei', 'amidah', 'aleinu'];
  return order.find((id) => Boolean(registry?.[id])) ?? 'shema';
}

export function hasAshkenaziTranslit(prayer: Prayer): boolean {
  return prayer.sections.some((sec) =>
    sec.segments.some(
      (seg) => Boolean(seg.trAshk) || seg.words.some((w) => Boolean(w.trAshk)),
    ),
  );
}

export function getPrayer(nusach: NusachId, prayer: PrayerId): Prayer {
  return (
    PRAYER_REGISTRY[nusach]?.[prayer] ??
    PRAYER_REGISTRY['edot-hamizrach'][prayer] ??
    PRAYER_REGISTRY['edot-hamizrach'].aleinu!
  );
}
