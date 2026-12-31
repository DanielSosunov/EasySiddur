export type NusachId = 'edot-hamizrach' | 'ashkenaz';

export type PrayerId = 'birkat-hatorah' | 'shema' | 'aleinu' | 'ashrei' | 'amidah';

export type DisplayMode = 'sentence' | 'vocab';

export type HebrewFont = 'frank' | 'noto' | 'heebo';

export type BetRafePronunciation = 'v' | 'b' | 'ashkenazi';

export type TextScale = 'sm' | 'md' | 'lg' | 'xl';

export type SeasonOption = 'summer' | 'winter';

export type AmidahServiceOption = 'shacharit' | 'minchah-maariv';

export type SpecialDay =
  | 'none'
  | 'motzaei-shabbat'
  | 'rosh-chodesh'
  | 'chol-pesach'
  | 'chol-sukkot'
  | 'chanukah'
  | 'purim'
  | 'fast-day'
  | 'aseret-yemei';

export type SegmentCondition =
  | 'summer'
  | 'winter'
  | 'motzaei-shabbat'
  | 'rosh-chodesh'
  | 'chol-pesach'
  | 'chol-sukkot'
  | 'yaaleh-veyavo'
  | 'chanukah'
  | 'purim'
  | 'al-hanissim'
  | 'fast-day'
  | 'aseret-yemei'
  | 'regular-only'
  | 'shacharit-only'
  | 'minchah-maariv-only';

export interface WordToken {
  he: string;
  tr: string;
  trAshk?: string;
  en: string;
}

export interface PrayerSegment {
  id: string;
  tr?: string;
  trAshk?: string;
  en: string;
  sourceRef?: string;
  /** Only show this segment when the matching season / special day is active */
  when?: SegmentCondition;
  /** Badge label shown for seasonal/holiday inserts */
  badge?: string;
  words: WordToken[];
}

export interface PrayerSection {
  id: string;
  shortLabel?: string;
  titleHe: string;
  titleEn: string;
  when?: SegmentCondition;
  segments: PrayerSegment[];
}

export interface PrayerSourceEntry {
  title: string;
  url?: string;
  edition?: string;
  license?: string;
  licenseUrl?: string;
  notes?: string;
}

export interface PrayerSources {
  hebrew?: PrayerSourceEntry[];
  englishSentence?: PrayerSourceEntry[];
  englishWordByWord?: PrayerSourceEntry[];
  transliterationSentence?: PrayerSourceEntry[];
  transliterationWordByWord?: PrayerSourceEntry[];
}

export interface Prayer {
  id: PrayerId;
  nusach: NusachId;
  titleHe: string;
  titleTr: string;
  titleEn: string;
  subtitle: string;
  attribution: string;
  sources?: PrayerSources;
  supportsSeasons?: boolean;
  showJumpNav?: boolean;
  sections: PrayerSection[];
}

export interface NusachMeta {
  id: NusachId;
  label: string;
  hebrewLabel: string;
  description: string;
  available: boolean;
}

export interface PrayerMeta {
  id: PrayerId;
  label: string;
  hebrewLabel: string;
  available: boolean;
}

export interface ReaderSettings {
  nusach: NusachId;
  prayer: PrayerId;
  showHebrew: boolean;
  showTranslit: boolean;
  showEnglish: boolean;
  showNikud: boolean;
  betRafePronunciation: BetRafePronunciation;
  displayMode: DisplayMode;
  hebrewFont: HebrewFont;
  textScale: TextScale;
  englishTextScale: TextScale;
  darkMode: boolean;
  season: SeasonOption;
  amidahService?: AmidahServiceOption;
  specialDay: SpecialDay;
}
