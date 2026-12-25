export type NusachId = 'edot-hamizrach' | 'ashkenaz' | 'sefard' | 'chabad';

export type PrayerId = 'birkat-hatorah' | 'shema' | 'aleinu' | 'ashrei' | 'amidah';

export type DisplayMode = 'sentence' | 'vocab';

export type TranslitStyle = 'beginner' | 'advanced';

export type HebrewFont = 'frank' | 'noto' | 'heebo';

export type TextScale = 'sm' | 'md' | 'lg' | 'xl';

export type SeasonOption = 'summer' | 'winter';

export type SpecialDay =
  | 'none'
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
  | 'rosh-chodesh'
  | 'chol-pesach'
  | 'chol-sukkot'
  | 'yaaleh-veyavo'
  | 'chanukah'
  | 'purim'
  | 'al-hanissim'
  | 'fast-day'
  | 'aseret-yemei'
  | 'regular-only';

export interface WordToken {
  he: string;
  tr: string;
  en: string;
  note?: string;
}

export interface PrayerSegment {
  id: string;
  en: string;
  cue?: string;
  note?: string;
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
  kavanah?: string;
  cue?: string;
  note?: string;
  when?: SegmentCondition;
  segments: PrayerSegment[];
}

export interface Prayer {
  id: PrayerId;
  nusach: NusachId;
  titleHe: string;
  titleTr: string;
  titleEn: string;
  subtitle: string;
  attribution: string;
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
  showCues: boolean;
  displayMode: DisplayMode;
  translitStyle: TranslitStyle;
  hebrewFont: HebrewFont;
  textScale: TextScale;
  englishTextScale: TextScale;
  darkMode: boolean;
  season: SeasonOption;
  specialDay: SpecialDay;
}
