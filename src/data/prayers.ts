import type { NusachId, Prayer, PrayerId } from '../types/prayer';
import { ALEINU_EDOT_HAMIZRACH } from './edot-hamizrach/aleinu';
import { AMIDAH_WEEKDAY_EDOT_HAMIZRACH } from './edot-hamizrach/amidah-weekday';
import { ASHREI_EDOT_HAMIZRACH } from './edot-hamizrach/ashrei';
import { BIRKAT_HATORAH_EDOT_HAMIZRACH } from './edot-hamizrach/birkat-hatorah';
import { SHEMA_EDOT_HAMIZRACH } from './edot-hamizrach/shema';

const PRAYER_REGISTRY: Record<NusachId, Record<PrayerId, Prayer>> = {
  'edot-hamizrach': {
    'birkat-hatorah': BIRKAT_HATORAH_EDOT_HAMIZRACH,
    shema: SHEMA_EDOT_HAMIZRACH,
    aleinu: ALEINU_EDOT_HAMIZRACH,
    ashrei: ASHREI_EDOT_HAMIZRACH,
    amidah: AMIDAH_WEEKDAY_EDOT_HAMIZRACH,
  },
};

export function getPrayer(nusach: NusachId, prayer: PrayerId): Prayer {
  return (
    PRAYER_REGISTRY[nusach]?.[prayer] ??
    PRAYER_REGISTRY['edot-hamizrach'][prayer] ??
    PRAYER_REGISTRY['edot-hamizrach'].aleinu
  );
}
