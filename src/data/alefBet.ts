import type { SourceSection } from '../components/SourcesFooter';

export interface WordExample {
  he: string;
  tr: string;
  en: string;
  note?: string;
  source?: string;
}

export interface LookAlikeTip {
  char: string;
  name: string;
  tip: string;
}

export interface LetterVariant {
  he: string;
  label: string;
  sound: string;
  note: string;
}

export interface HebrewLetterItem {
  id: string;
  order: number;
  char: string;
  displayChar: string;
  name: string;
  nameHe: string;
  shortSound: string;
  pronunciation: string;
  isSilent?: boolean;
  isGuttural?: boolean;
  sofit?: {
    char: string;
    name: string;
    nameHe: string;
    note: string;
  };
  variants?: LetterVariant[];
  lookAlikes?: LookAlikeTip[];
  notes: string;
  examples: WordExample[];
}

export interface HardSoftEntry {
  id: string;
  title: string;
  category: 'begadkefat-changes' | 'begadkefat-same' | 'other-dots';
  hardHe: string;
  hardName: string;
  hardSound: string;
  softHe: string;
  softName: string;
  softSound: string;
  edotNote: string;
  traditionNote?: string;
  examples: {
    hard: WordExample;
    soft: WordExample;
  };
}

export type VowelSoundGroupId = 'ah' | 'eh' | 'ee' | 'oh' | 'oo' | 'shva';

export interface NikkudItem {
  id: string;
  groupId: VowelSoundGroupId;
  name: string;
  nameHe: string;
  mark: string;
  sample: string;
  soundLabel: string;
  phoneticSuffix: string;
  /** True when the mark uses a full letter like Vav or Yud after the consonant */
  materLetter?: 'vav-cholam' | 'vav-shuruk' | 'yud-chirik' | 'yud-tzere';
  isChataf?: boolean;
  isShva?: boolean;
  description: string;
  specialRule?: string;
  examples: WordExample[];
}

export interface VowelGroupMeta {
  id: VowelSoundGroupId;
  title: string;
  soundBadge: string;
  summary: string;
}

export interface ReadingRuleCard {
  id: string;
  title: string;
  badge: string;
  summary: string;
  examples: WordExample[];
}

export interface SyllableConsonant {
  id: string;
  he: string;
  label: string;
  onset: string;
  isSilent?: boolean;
  isGuttural?: boolean;
  hasDagesh?: boolean;
  altNote?: string;
}

const SEFARIA_ALEINU_URL =
  'https://www.sefaria.org/Siddur_Edot_HaMizrach,_Weekday_Shacharit,_Alenu';
const SEFARIA_ALEINU_EN_URL =
  'https://www.sefaria.org/Siddur_Edot_HaMizrach,_Weekday_Shacharit,_Alenu?ven=english|Sefaria_Community_Translation';
const CC0_URL = 'https://creativecommons.org/publicdomain/zero/1.0/';

export const HEBREW_LETTERS: HebrewLetterItem[] = [
  {
    id: 'alef',
    order: 1,
    char: 'א',
    displayChar: 'א',
    name: 'Alef',
    nameHe: 'אָלֶף',
    shortSound: 'silent',
    pronunciation: 'Silent consonant — takes the sound of its vowel',
    isSilent: true,
    isGuttural: true,
    lookAlikes: [
      {
        char: 'ע',
        name: 'Ayin',
        tip: 'Both act as silent vowel carriers in standard Sephardic reading; Alef has a diagonal crossbar with two arms, while Ayin opens upward like a Y.',
      },
    ],
    notes:
      'Alef has no consonant sound of its own. Instead, you pronounce whatever nikkud vowel sits under or beside it (for example, אָ = ah, אֶ = eh, אוֹ = oh).',
    examples: [
      { he: 'אֶחָד', tr: 'e-CHAD', en: 'One', source: 'Aleinu' },
      { he: 'אָרֶץ', tr: 'A-retz', en: 'the earth', source: 'Aleinu' },
      { he: 'אֱמֶת', tr: 'e-MET', en: 'true / truth', source: 'Aleinu' },
    ],
  },
  {
    id: 'bet',
    order: 2,
    char: 'ב',
    displayChar: 'בּ / ב',
    name: 'Bet / Vet',
    nameHe: 'בֵּית',
    shortSound: 'b / v',
    pronunciation: 'b (with dot בּ) or v (without dot ב)',
    variants: [
      {
        he: 'בּ',
        label: 'Hard Bet (with dagesh)',
        sound: 'b',
        note: 'Dot inside = hard "b" as in boy.',
      },
      {
        he: 'ב',
        label: 'Soft Vet (no dagesh)',
        sound: 'v',
        note: 'No dot inside = soft "v" as in vine.',
      },
    ],
    lookAlikes: [
      {
        char: 'כ',
        name: 'Kaf / Chaf',
        tip: 'Bet has a flat bottom extending slightly right past the vertical stroke (a heel); Kaf has a smooth, rounded right curve with no protruding base.',
      },
    ],
    notes:
      'One of the three Begadkefat letters whose sound changes depending on the center dot (dagesh). With a dot (בּ), say "b"; without a dot (ב), say "v".',
    examples: [
      { he: 'בָּרוּךְ', tr: 'ba-RUCH', en: 'Blessed be', note: 'Hard Bet (b)', source: 'Aleinu' },
      { he: 'בְּרֵאשִׁית', tr: 'be-rei-SHIT', en: 'creation', note: 'Hard Bet (b)', source: 'Aleinu' },
      { he: 'בָשָׂר', tr: 'va-SAR', en: 'flesh (humanity)', note: 'Soft Vet (v)', source: 'Aleinu' },
    ],
  },
  {
    id: 'gimel',
    order: 3,
    char: 'ג',
    displayChar: 'ג',
    name: 'Gimel',
    nameHe: 'גִּימֶל',
    shortSound: 'g',
    pronunciation: 'Hard g (as in go)',
    variants: [
      {
        he: 'גּ',
        label: 'Hard Gimel (with dagesh)',
        sound: 'g',
        note: 'Pronounced "g" as in go.',
      },
      {
        he: 'ג',
        label: 'Soft Gimel (no dagesh)',
        sound: 'g',
        note: 'Also pronounced "g" in standard Edot HaMizrach and Modern Hebrew.',
      },
    ],
    lookAlikes: [
      {
        char: 'נ',
        name: 'Nun',
        tip: 'Gimel stands on two angled "feet" split at the bottom; Nun has a single flat, continuous horizontal base.',
      },
    ],
    notes:
      'Always pronounced as a hard "g" (never "j") in Edot HaMizrach prayer reading, whether or not it carries a dagesh dot.',
    examples: [
      { he: 'גְּדֻלָּה', tr: 'ge-du-LAH', en: 'greatness', source: 'Aleinu' },
      { he: 'גִּלּוּלִים', tr: 'gi-lu-LIM', en: 'idols', source: 'Aleinu' },
    ],
  },
  {
    id: 'dalet',
    order: 4,
    char: 'ד',
    displayChar: 'ד',
    name: 'Dalet',
    nameHe: 'דָּלֶת',
    shortSound: 'd',
    pronunciation: 'd (as in door)',
    variants: [
      {
        he: 'דּ',
        label: 'Hard Dalet (with dagesh)',
        sound: 'd',
        note: 'Pronounced "d" as in door.',
      },
      {
        he: 'ד',
        label: 'Soft Dalet (no dagesh)',
        sound: 'd',
        note: 'Pronounced "d" in standard Edot HaMizrach (historically soft "dh" as in "this" in Yemenite tradition).',
      },
    ],
    lookAlikes: [
      {
        char: 'ר',
        name: 'Resh',
        tip: 'Dalet has a sharp top-right corner where the top bar extends slightly right past the vertical leg; Resh curves smoothly without an overhang.',
      },
      {
        char: 'ך',
        name: 'Kaf Sofit',
        tip: 'Dalet stays at standard line height, whereas Kaf Sofit drops well below the baseline.',
      },
    ],
    notes:
      'Pronounced "d" with or without a dagesh in standard Edot HaMizrach reading.',
    examples: [
      { he: 'לַאֲדוֹן', tr: 'la-a-DON', en: 'the Lord of', source: 'Aleinu' },
      { he: 'שַׁדַּי', tr: 'sha-DAI', en: 'the Almighty', source: 'Aleinu' },
      { he: 'וָעֶד', tr: 'va-ED', en: 'and ever', source: 'Aleinu' },
    ],
  },
  {
    id: 'heh',
    order: 5,
    char: 'ה',
    displayChar: 'ה',
    name: 'Heh',
    nameHe: 'הֵא',
    shortSound: 'h',
    pronunciation: 'h (as in hello); silent at the end of a word',
    isGuttural: true,
    variants: [
      {
        he: 'ה',
        label: 'Standard Heh',
        sound: 'h / silent at end',
        note: 'Breath "h" before a vowel; silent when ending a word (as in בַּתּוֹרָה ba-to-RAH).',
      },
      {
        he: 'הּ',
        label: 'Mappik Heh (final dot)',
        sound: 'h (at word end)',
        note: 'A dot inside final הּ (mappik) means you gently breathe out the final "h" instead of leaving it silent.',
      },
    ],
    lookAlikes: [
      {
        char: 'ח',
        name: 'Chet',
        tip: 'Heh has a clear open gap on the upper-left side; Chet is completely closed on the left.',
      },
      {
        char: 'ת',
        name: 'Tav',
        tip: 'Heh has an open upper-left gap and two straight legs; Tav is closed at the top-left and has a small left foot curving outward.',
      },
    ],
    notes:
      'Notice the open space on the upper-left corner. At the start or middle of a word it sounds like "h"; at the end of a word without a dot it simply holds the preceding vowel and is silent.',
    examples: [
      { he: 'הַכֹּל', tr: 'ha-KOL', en: 'all', source: 'Aleinu' },
      { he: 'הוּא', tr: 'hu', en: 'He', source: 'Aleinu' },
      { he: 'מְהֵרָה', tr: 'me-hei-RAH', en: 'speedily', source: 'Aleinu' },
    ],
  },
  {
    id: 'vav',
    order: 6,
    char: 'ו',
    displayChar: 'ו',
    name: 'Vav',
    nameHe: 'וָו',
    shortSound: 'v / o / u',
    pronunciation: 'Consonant v (as in vine), or part of vowels וֹ (oh) and וּ (oo)',
    lookAlikes: [
      {
        char: 'ז',
        name: 'Zayin',
        tip: 'Vav has a short top hook pointing left only; Zayin has a small crossbar extending slightly both left and right like a T.',
      },
      {
        char: 'ן',
        name: 'Nun Sofit',
        tip: 'Vav ends at the bottom baseline; Nun Sofit plunges noticeably below the baseline.',
      },
    ],
    notes:
      'Vav wears two hats: when it has a vowel under it (וָ, וֶ, וְ), it is the consonant "v". When it carries a dot on top (וֹ) or inside (וּ), it forms the vowels "o" or "u".',
    examples: [
      { he: 'וָעֶד', tr: 'va-ED', en: 'and ever', note: 'Consonant v', source: 'Aleinu' },
      { he: 'וְאֵין', tr: 've-EIN', en: 'and there is not', note: 'Consonant v', source: 'Aleinu' },
      { he: 'עוֹלָם', tr: 'o-LAM', en: 'world / forever', note: 'Vowel וֹ (o)', source: 'Aleinu' },
    ],
  },
  {
    id: 'zayin',
    order: 7,
    char: 'ז',
    displayChar: 'ז',
    name: 'Zayin',
    nameHe: 'זַיִן',
    shortSound: 'z',
    pronunciation: 'z (as in zoo)',
    lookAlikes: [
      {
        char: 'ו',
        name: 'Vav',
        tip: 'Zayin has a wider top cap reaching both left and right of its stem; Vav stays flush on the right.',
      },
      {
        char: 'ן',
        name: 'Nun Sofit',
        tip: 'Zayin sits on the line; Nun Sofit drops below the line.',
      },
    ],
    notes: 'Sounds like a crisp English "z".',
    examples: [
      { he: 'זוּלָתוֹ', tr: 'zu-la-TO', en: 'beside Him', source: 'Aleinu' },
      { he: 'עֻזּוֹ', tr: 'u-ZO', en: 'His power', source: 'Aleinu' },
    ],
  },
  {
    id: 'chet',
    order: 8,
    char: 'ח',
    displayChar: 'ח',
    name: 'Chet',
    nameHe: 'חֵית',
    shortSound: 'ch',
    pronunciation: 'Deep guttural ch (like Bach or Scottish loch)',
    isGuttural: true,
    lookAlikes: [
      {
        char: 'ה',
        name: 'Heh',
        tip: 'Chet is a closed arch on both top corners; Heh leaves an opening on the top-left.',
      },
      {
        char: 'ת',
        name: 'Tav',
        tip: 'Both legs of Chet drop straight down; Tav adds a little left foot sticking outward.',
      },
    ],
    notes:
      'Guttural "ch" produced softly at the back of the throat (never English "ch" as in chair). When a Patach sits under final ח (חַ), say "a" before the "ch" (Patach Genuvah, as in לְשַׁבֵּחַ le-sha-BEI-ach).',
    examples: [
      { he: 'חֶלְקֵנוּ', tr: 'chel-KEI-nu', en: 'our portion', source: 'Aleinu' },
      { he: 'אֶחָד', tr: 'e-CHAD', en: 'One', source: 'Aleinu' },
      { he: 'לְשַׁבֵּחַ', tr: 'le-sha-BEI-ach', en: 'to praise', source: 'Aleinu' },
    ],
  },
  {
    id: 'tet',
    order: 9,
    char: 'ט',
    displayChar: 'ט',
    name: 'Tet',
    nameHe: 'טֵית',
    shortSound: 't',
    pronunciation: 't (as in top)',
    lookAlikes: [
      {
        char: 'מ',
        name: 'Mem',
        tip: 'Tet curls inward at the top-left and is closed along the bottom; Mem is open at the bottom-left and has a roof horn.',
      },
    ],
    notes:
      'In Edot HaMizrach and Modern Hebrew, Tet sounds like a clean "t" (same sound as Tav).',
    examples: [
      { he: 'נוֹטֶה', tr: 'no-TEH', en: 'spreads out', source: 'Aleinu' },
    ],
  },
  {
    id: 'yud',
    order: 10,
    char: 'י',
    displayChar: 'י',
    name: 'Yud',
    nameHe: 'יוֹד',
    shortSound: 'y',
    pronunciation: 'Consonant y (as in yes); also helps form ee / ei vowels',
    lookAlikes: [
      {
        char: 'ו',
        name: 'Vav',
        tip: 'Yud is tiny and hangs near the top of the line; Vav reaches all the way down to the baseline.',
      },
    ],
    notes:
      'The smallest Hebrew letter, floating near the top of the line. Before a vowel it makes a "y" sound (יִשְׂרָאֵל = yis-ra-EL); after Chirik (יִ) or Tzere (יֵ), it blends into a long vowel.',
    examples: [
      { he: 'הַיּוֹם', tr: 'ha-YOM', en: 'today', source: 'Aleinu' },
      { he: 'יִשְׂרָאֵל', tr: 'yis-ra-EL', en: 'Israel', source: 'Aleinu' },
      { he: 'יְקָרוֹ', tr: 'ye-ka-RO', en: 'His glory', source: 'Aleinu' },
    ],
  },
  {
    id: 'kaf',
    order: 11,
    char: 'כ',
    displayChar: 'כּ / כ / ך',
    name: 'Kaf / Chaf',
    nameHe: 'כַּף',
    shortSound: 'k / ch',
    pronunciation: 'k (with dot כּ) or guttural ch (without dot כ / ך)',
    sofit: {
      char: 'ך',
      name: 'Kaf Sofit (Final)',
      nameHe: 'כַּף סוֹפִית',
      note: 'Appears only at the end of a word. Almost always soft "ch" (like מֶלֶךְ ME-lech or לְךָ le-CHA).',
    },
    variants: [
      {
        he: 'כּ',
        label: 'Hard Kaf (with dagesh)',
        sound: 'k',
        note: 'Dot inside = hard "k" as in kite.',
      },
      {
        he: 'כ',
        label: 'Soft Chaf (no dagesh)',
        sound: 'ch',
        note: 'No dot inside = guttural "ch" as in Bach.',
      },
    ],
    lookAlikes: [
      {
        char: 'ב',
        name: 'Bet',
        tip: 'Kaf curves smoothly at the bottom-right corner; Bet sticks out to the right with a flat heel.',
      },
      {
        char: 'ד',
        name: 'Dalet',
        tip: 'Kaf Sofit (ך) drops well below the baseline; Dalet (ד) stops on the line.',
      },
      {
        char: 'ר',
        name: 'Resh',
        tip: 'Kaf Sofit (ך) is tall and descends below the baseline; Resh (ר) stays at normal letter height.',
      },
    ],
    notes:
      'Changes sound with a center dot: כּ = "k", כ = "ch". Its final form ך is one of the rare final letters that commonly carries a vowel inside it at the end of a word, such as ךְ (-ch) or ךָ (-cha).',
    examples: [
      { he: 'הַכֹּל', tr: 'ha-KOL', en: 'all', note: 'Hard Kaf (k)', source: 'Aleinu' },
      { he: 'מַלְכֵי', tr: 'mal-CHEI', en: 'kings of', note: 'Soft Chaf (ch)', source: 'Aleinu' },
      { he: 'מֶלֶךְ', tr: 'ME-lech', en: 'the King', note: 'Final Kaf Sofit (ch)', source: 'Aleinu' },
      { he: 'לְךָ', tr: 'le-CHA', en: 'to You', note: 'Final Kaf Sofit + Kamatz', source: 'Aleinu' },
    ],
  },
  {
    id: 'lamed',
    order: 12,
    char: 'ל',
    displayChar: 'ל',
    name: 'Lamed',
    nameHe: 'לָמֶד',
    shortSound: 'l',
    pronunciation: 'l (as in light)',
    notes:
      'The tallest Hebrew letter, with a distinctive neck rising above the top line. Easy to spot when scanning a page.',
    examples: [
      { he: 'לְעוֹלָם', tr: 'le-o-LAM', en: 'forever', source: 'Aleinu' },
      { he: 'לָתֵת', tr: 'la-TET', en: 'to bestow', source: 'Aleinu' },
    ],
  },
  {
    id: 'mem',
    order: 13,
    char: 'מ',
    displayChar: 'מ / ם',
    name: 'Mem',
    nameHe: 'מֵם',
    shortSound: 'm',
    pronunciation: 'm (as in moon)',
    sofit: {
      char: 'ם',
      name: 'Mem Sofit (Final)',
      nameHe: 'מֵם סוֹפִית',
      note: 'Closed square used only at the end of a word (very common in plural endings ים -im).',
    },
    lookAlikes: [
      {
        char: 'ט',
        name: 'Tet',
        tip: 'Mem (מ) is open at the bottom-left; Tet (ט) is closed at the bottom and open at the top.',
      },
      {
        char: 'ס',
        name: 'Samech',
        tip: 'Mem Sofit (ם) is boxy with square corners; Samech (ס) has a rounded bottom.',
      },
    ],
    notes: 'Regular Mem (מ) is open at the bottom-left; Final Mem (ם) closes into a neat rectangle.',
    examples: [
      { he: 'מֶלֶךְ', tr: 'ME-lech', en: 'the King', source: 'Aleinu' },
      { he: 'שָׁמַיִם', tr: 'sha-MA-yim', en: 'the heavens', note: 'Regular + Final Mem', source: 'Aleinu' },
    ],
  },
  {
    id: 'nun',
    order: 14,
    char: 'נ',
    displayChar: 'נ / ן',
    name: 'Nun',
    nameHe: 'נוּן',
    shortSound: 'n',
    pronunciation: 'n (as in north)',
    sofit: {
      char: 'ן',
      name: 'Nun Sofit (Final)',
      nameHe: 'נוּן סוֹפִית',
      note: 'Long straight vertical stroke dropping below the line at the end of a word.',
    },
    lookAlikes: [
      {
        char: 'ג',
        name: 'Gimel',
        tip: 'Nun (נ) has a flat unbroken bottom; Gimel (ג) splits into two legs.',
      },
      {
        char: 'ו',
        name: 'Vav',
        tip: 'Nun Sofit (ן) extends well below the baseline; Vav (ו) and Zayin (ז) stop at the baseline.',
      },
    ],
    notes: 'Sounds like English "n". Its final form ן looks like an elongated Vav dipping below the line.',
    examples: [
      { he: 'נְקַוֶּה', tr: 'ne-ka-VEH', en: 'we will hope', source: 'Aleinu' },
      { he: 'אֵין', tr: 'ein', en: 'there is no', note: 'Final Nun Sofit', source: 'Aleinu' },
      { he: 'לָשׁוֹן', tr: 'la-SHON', en: 'tongue', note: 'Final Nun Sofit', source: 'Aleinu' },
    ],
  },
  {
    id: 'samech',
    order: 15,
    char: 'ס',
    displayChar: 'ס',
    name: 'Samech',
    nameHe: 'סָמֶךְ',
    shortSound: 's',
    pronunciation: 's (as in sun)',
    lookAlikes: [
      {
        char: 'ם',
        name: 'Mem Sofit',
        tip: 'Samech is rounded at the bottom and can appear anywhere in a word; Mem Sofit is square-cornered and appears only at the end.',
      },
    ],
    notes: 'Always sounds like a clean "s" (same sound as Sin שׂ).',
    examples: [
      { he: 'וְיוֹסֵד', tr: 've-yo-SED', en: 'and lays the foundation of', source: 'Aleinu' },
      { he: 'וְאֶפֶס', tr: 've-E-fes', en: 'and none', source: 'Aleinu' },
    ],
  },
  {
    id: 'ayin',
    order: 16,
    char: 'ע',
    displayChar: 'ע',
    name: 'Ayin',
    nameHe: 'עַיִן',
    shortSound: 'silent',
    pronunciation: 'Silent vowel carrier in standard Sephardic reading (traditionally a deep throat consonant)',
    isSilent: true,
    isGuttural: true,
    lookAlikes: [
      {
        char: 'צ',
        name: 'Tzadi',
        tip: 'Ayin is open at the top with one curved sweeping base; Tzadi has a sharp right-side arm and flat lower stroke.',
      },
    ],
    notes:
      'In standard Edot HaMizrach / Israeli reading, Ayin takes the sound of its vowel (just like Alef). Traditional Mizrahi / Yemenite cantors articulate a light throat constriction. With final Patach (עַ), pronounce "a" before the silent/throat release (יוֹשִׁיעַ = yo-SHI-a).',
    examples: [
      { he: 'עַל', tr: 'al', en: 'upon', source: 'Aleinu' },
      { he: 'עוֹלָם', tr: 'o-LAM', en: 'world / forever', source: 'Aleinu' },
      { he: 'יוֹשִׁיעַ', tr: 'yo-SHI-a', en: 'save', source: 'Aleinu' },
    ],
  },
  {
    id: 'peh',
    order: 17,
    char: 'פ',
    displayChar: 'פּ / פ / ף',
    name: 'Peh / Feh',
    nameHe: 'פֵּא',
    shortSound: 'p / f',
    pronunciation: 'p (with dot פּ) or f (without dot פ / ף)',
    sofit: {
      char: 'ף',
      name: 'Peh Sofit (Final)',
      nameHe: 'פֵּא סוֹפִית',
      note: 'Drops below the line at the end of a word and is almost always soft "f".',
    },
    variants: [
      {
        he: 'פּ',
        label: 'Hard Peh (with dagesh)',
        sound: 'p',
        note: 'Dot inside = hard "p" as in park.',
      },
      {
        he: 'פ',
        label: 'Soft Feh (no dagesh)',
        sound: 'f',
        note: 'No dot inside = soft "f" as in farm.',
      },
    ],
    lookAlikes: [
      {
        char: 'כ',
        name: 'Kaf',
        tip: 'Peh has an inward-curling hook inside the top-left opening; Kaf is completely open on the left.',
      },
    ],
    notes:
      'Another Begadkefat letter that shifts sound with a dagesh: פּ = "p", פ = "f". Its final form ף ends a word with an "f" sound.',
    examples: [
      { he: 'וְיִפֹּלוּ', tr: 've-yi-PO-lu', en: 'and bow down', note: 'Hard Peh (p)', source: 'Aleinu' },
      { he: 'לִפְנֵי', tr: 'lif-NEI', en: 'before', note: 'Soft Feh (f)', source: 'Aleinu' },
      { he: 'סוֹף', tr: 'sof', en: 'end', note: 'Final Peh Sofit (f)' },
    ],
  },
  {
    id: 'tzadi',
    order: 18,
    char: 'צ',
    displayChar: 'צ / ץ',
    name: 'Tzadi',
    nameHe: 'צָדִי',
    shortSound: 'tz',
    pronunciation: 'tz (as in pizza or cats)',
    sofit: {
      char: 'ץ',
      name: 'Tzadi Sofit (Final)',
      nameHe: 'צָדִי סוֹפִית',
      note: 'Straight descending stem with two upper branches at the end of a word.',
    },
    lookAlikes: [
      {
        char: 'ע',
        name: 'Ayin',
        tip: 'Tzadi has a flat bottom bar sitting on the baseline; Ayin curves smoothly underneath.',
      },
    ],
    notes: 'Always pronounced "tz" (like the "ts" in cats), both in regular (צ) and final (ץ) forms.',
    examples: [
      { he: 'לְיוֹצֵר', tr: 'le-yo-TZER', en: 'to the Molder of', source: 'Aleinu' },
      { he: 'אָרֶץ', tr: 'A-retz', en: 'the earth', note: 'Final Tzadi Sofit', source: 'Aleinu' },
    ],
  },
  {
    id: 'kuf',
    order: 19,
    char: 'ק',
    displayChar: 'ק',
    name: 'Kuf',
    nameHe: 'קוֹף',
    shortSound: 'k',
    pronunciation: 'k (as in key)',
    lookAlikes: [
      {
        char: 'ה',
        name: 'Heh',
        tip: 'Kuf’s left leg plunges well below the baseline; Heh’s legs stay on the baseline.',
      },
    ],
    notes: 'Always pronounced "k" (same sound as hard Kaf כּ). Its left stem drops below the line.',
    examples: [
      { he: 'הַקָּדוֹשׁ', tr: 'ha-ka-DOSH', en: 'the Holy One', source: 'Aleinu' },
      { he: 'נְקַוֶּה', tr: 'ne-ka-VEH', en: 'we will hope', source: 'Aleinu' },
      { he: 'וָרִיק', tr: 'va-RIK', en: 'and emptiness', source: 'Aleinu' },
    ],
  },
  {
    id: 'resh',
    order: 20,
    char: 'ר',
    displayChar: 'ר',
    name: 'Resh',
    nameHe: 'רֵישׁ',
    shortSound: 'r',
    pronunciation: 'r (rolled or smooth r)',
    isGuttural: true,
    lookAlikes: [
      {
        char: 'ד',
        name: 'Dalet',
        tip: 'Resh curves smoothly around the top-right corner; Dalet has a square corner overhang.',
      },
      {
        char: 'ך',
        name: 'Kaf Sofit',
        tip: 'Resh stops on the baseline; Kaf Sofit drops below it.',
      },
    ],
    notes:
      'Resh behaves like a guttural letter (it never takes a dagesh). Pronounced as a light tap or smooth "r".',
    examples: [
      { he: 'בָּרוּךְ', tr: 'ba-RUCH', en: 'Blessed be', source: 'Aleinu' },
      { he: 'מְהֵרָה', tr: 'me-hei-RAH', en: 'speedily', source: 'Aleinu' },
    ],
  },
  {
    id: 'shin',
    order: 21,
    char: 'ש',
    displayChar: 'שׁ / שׂ',
    name: 'Shin / Sin',
    nameHe: 'שִׁין / שִׂין',
    shortSound: 'sh / s',
    pronunciation: 'sh (dot on right שׁ) or s (dot on left שׂ)',
    variants: [
      {
        he: 'שׁ',
        label: 'Shin (dot on top-right)',
        sound: 'sh',
        note: 'Dot on the right branch = "sh" as in shoe.',
      },
      {
        he: 'שׂ',
        label: 'Sin (dot on top-left)',
        sound: 's',
        note: 'Dot on the left branch = "s" as in sun.',
      },
    ],
    notes:
      'Watch the dot above the letter: right side (שׁ) is "sh", left side (שׂ) is "s". Do not confuse the top dot with Cholam (which sits slightly off-center between letters, e.g., לָשׁוֹן).',
    examples: [
      { he: 'שְׁמַע', tr: 'she-MA', en: 'Hear', note: 'Shin (sh)', source: 'Aleinu' },
      { he: 'יִשְׂרָאֵל', tr: 'yis-ra-EL', en: 'Israel', note: 'Sin (s)', source: 'Aleinu' },
      { he: 'בָשָׂר', tr: 'va-SAR', en: 'flesh (humanity)', note: 'Sin (s)', source: 'Aleinu' },
    ],
  },
  {
    id: 'tav',
    order: 22,
    char: 'ת',
    displayChar: 'תּ / ת',
    name: 'Tav',
    nameHe: 'תָּו',
    shortSound: 't',
    pronunciation: 't (both hard תּ and soft ת are pronounced t in Edot HaMizrach)',
    variants: [
      {
        he: 'תּ',
        label: 'Hard Tav (with dagesh)',
        sound: 't',
        note: 'Pronounced "t" as in tall (e.g., בַּתּוֹרָה ba-to-RAH).',
      },
      {
        he: 'ת',
        label: 'Soft Tav (no dagesh)',
        sound: 't (s in Ashkenazi, th in Yemenite)',
        note: 'In Edot HaMizrach (Sephardic) and Modern Hebrew, soft ת is also pronounced "t" (e.g., אֱמֶת e-MET). In Ashkenazi it is "s", and in Yemenite it is "th".',
      },
    ],
    lookAlikes: [
      {
        char: 'ח',
        name: 'Chet',
        tip: 'Tav has a small foot jutting out to the bottom-left; Chet’s left leg goes straight down.',
      },
      {
        char: 'ה',
        name: 'Heh',
        tip: 'Tav is closed at the upper-left corner and has a left foot; Heh is open at the upper-left.',
      },
    ],
    notes:
      'Begadkefat letter #6. You will often see Tav with a dot (תּ) or without a dot (ת). In Easy Siddur’s Edot HaMizrach pronunciation, both hard תּ and soft ת sound like "t".',
    examples: [
      { he: 'בַּתּוֹרָה', tr: 'ba-to-RAH', en: 'in the Torah', note: 'Hard Tav (t)', source: 'Aleinu' },
      { he: 'וְיָדַעְתָּ', tr: 've-ya-da-TA', en: 'and you shall know', note: 'Soft Tav (t in Edot HaMizrach)', source: 'Aleinu' },
      { he: 'אֱמֶת', tr: 'e-MET', en: 'true / truth', note: 'Soft Tav (t in Edot HaMizrach)', source: 'Aleinu' },
    ],
  },
];

export const HARD_SOFT_ENTRIES: HardSoftEntry[] = [
  {
    id: 'bet-vet',
    title: 'Bet (בּ) vs. Vet (ב)',
    category: 'begadkefat-changes',
    hardHe: 'בּ',
    hardName: 'Bet (with dagesh)',
    hardSound: 'b',
    softHe: 'ב',
    softName: 'Vet (no dagesh)',
    softSound: 'v',
    edotNote: 'Always changes sound: dot inside = "b", no dot = "v".',
    examples: {
      hard: { he: 'בָּרוּךְ', tr: 'ba-RUCH', en: 'Blessed be', source: 'Aleinu' },
      soft: { he: 'בָשָׂר', tr: 'va-SAR', en: 'flesh (humanity)', source: 'Aleinu' },
    },
  },
  {
    id: 'kaf-chaf',
    title: 'Kaf (כּ) vs. Chaf (כ / ך)',
    category: 'begadkefat-changes',
    hardHe: 'כּ',
    hardName: 'Kaf (with dagesh)',
    hardSound: 'k',
    softHe: 'כ / ך',
    softName: 'Chaf (no dagesh)',
    softSound: 'ch',
    edotNote: 'Always changes sound: dot inside = "k", no dot = guttural "ch".',
    examples: {
      hard: { he: 'הַכֹּל', tr: 'ha-KOL', en: 'all', source: 'Aleinu' },
      soft: { he: 'מַלְכֵי', tr: 'mal-CHEI', en: 'kings of', source: 'Aleinu' },
    },
  },
  {
    id: 'peh-feh',
    title: 'Peh (פּ) vs. Feh (פ / ף)',
    category: 'begadkefat-changes',
    hardHe: 'פּ',
    hardName: 'Peh (with dagesh)',
    hardSound: 'p',
    softHe: 'פ / ף',
    softName: 'Feh (no dagesh)',
    softSound: 'f',
    edotNote: 'Always changes sound: dot inside = "p", no dot = "f".',
    examples: {
      hard: { he: 'וְיִפֹּלוּ', tr: 've-yi-PO-lu', en: 'and bow down', source: 'Aleinu' },
      soft: { he: 'לִפְנֵי', tr: 'lif-NEI', en: 'before', source: 'Aleinu' },
    },
  },
  {
    id: 'tav-hard-soft',
    title: 'Hard Tav (תּ) vs. Soft Tav (ת)',
    category: 'begadkefat-same',
    hardHe: 'תּ',
    hardName: 'Hard Tav (with dagesh)',
    hardSound: 't',
    softHe: 'ת',
    softName: 'Soft Tav (no dagesh)',
    softSound: 't',
    edotNote:
      'In Edot HaMizrach (Sephardic) and Modern Hebrew, BOTH hard תּ and soft ת are pronounced "t".',
    traditionNote:
      'Other traditions: Ashkenazi reads soft ת as "s" (e.g., Shabbos / emes); Yemenite reads soft ת as "th" (as in thin).',
    examples: {
      hard: { he: 'בַּתּוֹרָה', tr: 'ba-to-RAH', en: 'in the Torah', source: 'Aleinu' },
      soft: { he: 'אֱמֶת', tr: 'e-MET', en: 'true / truth', source: 'Aleinu' },
    },
  },
  {
    id: 'gimel-hard-soft',
    title: 'Hard Gimel (גּ) vs. Soft Gimel (ג)',
    category: 'begadkefat-same',
    hardHe: 'גּ',
    hardName: 'Gimel (with dagesh)',
    hardSound: 'g',
    softHe: 'ג',
    softName: 'Gimel (no dagesh)',
    softSound: 'g',
    edotNote: 'In Edot HaMizrach and Modern Hebrew, both sound like hard "g".',
    traditionNote:
      'Historically part of Begadkefat (בגדכפ״ת); some traditional Yemenite / Mizrahi readings soften ג without dagesh toward a voiced "gh".',
    examples: {
      hard: { he: 'גִּלּוּלִים', tr: 'gi-lu-LIM', en: 'idols', source: 'Aleinu' },
      soft: { he: 'גְּדֻלָּה', tr: 'ge-du-LAH', en: 'greatness', source: 'Aleinu' },
    },
  },
  {
    id: 'dalet-hard-soft',
    title: 'Hard Dalet (דּ) vs. Soft Dalet (ד)',
    category: 'begadkefat-same',
    hardHe: 'דּ',
    hardName: 'Dalet (with dagesh)',
    hardSound: 'd',
    softHe: 'ד',
    softName: 'Dalet (no dagesh)',
    softSound: 'd',
    edotNote: 'In Edot HaMizrach and Modern Hebrew, both sound like "d".',
    traditionNote:
      'In Yemenite and older Mizrahi traditions, soft ד without dagesh can sound like "dh" (as in "this").',
    examples: {
      hard: { he: 'שַׁדַּי', tr: 'sha-DAI', en: 'the Almighty', source: 'Aleinu' },
      soft: { he: 'אֶחָד', tr: 'e-CHAD', en: 'One', source: 'Aleinu' },
    },
  },
  {
    id: 'shin-sin',
    title: 'Shin (שׁ) vs. Sin (שׂ)',
    category: 'other-dots',
    hardHe: 'שׁ',
    hardName: 'Shin (dot on right)',
    hardSound: 'sh',
    softHe: 'שׂ',
    softName: 'Sin (dot on left)',
    softSound: 's',
    edotNote: 'Dot on the top-right branch = "sh"; dot on the top-left branch = "s".',
    examples: {
      hard: { he: 'שְׁמַע', tr: 'she-MA', en: 'Hear', source: 'Aleinu' },
      soft: { he: 'יִשְׂרָאֵל', tr: 'yis-ra-EL', en: 'Israel', source: 'Aleinu' },
    },
  },
  {
    id: 'heh-mappik',
    title: 'Silent Final Heh (ה) vs. Mappik Heh (הּ)',
    category: 'other-dots',
    hardHe: 'הּ',
    hardName: 'Mappik Heh (at word end)',
    hardSound: 'h (lightly sounded)',
    softHe: 'ה',
    softName: 'Silent Final Heh',
    softSound: 'silent',
    edotNote:
      'At the end of a word, plain ה is silent. A rare center dot (mappik, הּ) marks a softly aspirated final "h" (often "her" in possessive endings).',
    examples: {
      hard: { he: 'לָהּ', tr: 'lah', en: 'to her', note: 'Final h is lightly sounded' },
      soft: { he: 'מְהֵרָה', tr: 'me-hei-RAH', en: 'speedily', source: 'Aleinu' },
    },
  },
];

export const VOWEL_GROUPS: VowelGroupMeta[] = [
  {
    id: 'ah',
    title: '“AH” Vowels',
    soundBadge: 'ah (as in father)',
    summary: 'Three marks share the “ah” sound in Edot HaMizrach (watch out for Kamatz Katan = “o”).',
  },
  {
    id: 'eh',
    title: '“EH / EI” Vowels',
    soundBadge: 'eh / ei (as in met / they)',
    summary: 'Segol, Tzere, and Chataf Segol give the “eh” / “ei” sound.',
  },
  {
    id: 'ee',
    title: '“EE” Vowels',
    soundBadge: 'ee (as in machine)',
    summary: 'A single dot beneath the letter (with or without Yud) makes an “ee” sound.',
  },
  {
    id: 'oh',
    title: '“OH” Vowels',
    soundBadge: 'oh (as in more)',
    summary: 'Top-dot Cholam, Vav-Cholam, Chataf Kamatz, and Kamatz Katan all produce “oh”.',
  },
  {
    id: 'oo',
    title: '“OO” Vowels',
    soundBadge: 'oo (as in food)',
    summary: 'Three diagonal dots underneath or Vav with a center dot both produce “oo”.',
  },
  {
    id: 'shva',
    title: 'Shva (Silent or Light “e”)',
    soundBadge: 'silent or short “e”',
    summary: 'Two vertical dots under a letter: either silent (closes a syllable) or a quick “e”.',
  },
];

export const NIKKUD_ITEMS: NikkudItem[] = [
  {
    id: 'kamatz',
    groupId: 'ah',
    name: 'Kamatz (Gadol)',
    nameHe: 'קָמָץ',
    mark: '\u05B8',
    sample: 'בָּ',
    soundLabel: 'ah',
    phoneticSuffix: 'a',
    description: 'T-shaped mark below the letter. Sounds like “ah” as in father.',
    specialRule:
      'Watch out for Kamatz Katan: the exact same ָ symbol sounds like “o” when it sits in a closed, unstressed syllable (e.g., כָּל־ = kol, בְּגָבְהֵי = be-gov-HEI).',
    examples: [
      { he: 'בָּרוּךְ', tr: 'ba-RUCH', en: 'Blessed be', source: 'Aleinu' },
      { he: 'אָרֶץ', tr: 'A-retz', en: 'the earth', source: 'Aleinu' },
    ],
  },
  {
    id: 'patach',
    groupId: 'ah',
    name: 'Patach',
    nameHe: 'פַּתָח',
    mark: '\u05B7',
    sample: 'בַּ',
    soundLabel: 'ah',
    phoneticSuffix: 'a',
    description: 'Short horizontal line under the letter. Sounds like “ah”.',
    specialRule:
      'Patach Genuvah (Furtive Patach): at the very end of a word under ח, ע, or הּ, pronounce the “a” BEFORE the letter (לְשַׁבֵּחַ = le-sha-BEI-ach; יוֹשִׁיעַ = yo-SHI-a).',
    examples: [
      { he: 'מַלְכֵי', tr: 'mal-CHEI', en: 'kings of', source: 'Aleinu' },
      { he: 'מִתָּחַת', tr: 'mi-TA-chat', en: 'below', source: 'Aleinu' },
      { he: 'לְשַׁבֵּחַ', tr: 'le-sha-BEI-ach', en: 'to praise', note: 'Patach Genuvah', source: 'Aleinu' },
    ],
  },
  {
    id: 'chataf-patach',
    groupId: 'ah',
    name: 'Chataf Patach',
    nameHe: 'חֲטַף פַּתָח',
    mark: '\u05B2',
    sample: 'אֲ',
    soundLabel: 'ah (quick)',
    phoneticSuffix: 'a',
    isChataf: true,
    description: 'Patach paired with a Shva under a guttural letter (א, ה, ח, ע). Always sounded as a quick “ah”.',
    examples: [
      { he: 'לַאֲדוֹן', tr: 'la-a-DON', en: 'the Lord of', source: 'Aleinu' },
      { he: 'וַאֲנַחְנוּ', tr: 'va-a-NACH-nu', en: 'and we', source: 'Aleinu' },
    ],
  },
  {
    id: 'segol',
    groupId: 'eh',
    name: 'Segol',
    nameHe: 'סֶגּוֹל',
    mark: '\u05B6',
    sample: 'בֶּ',
    soundLabel: 'eh',
    phoneticSuffix: 'e',
    description: 'Three dots forming a downward triangle under the letter. Sounds like “eh” as in met.',
    examples: [
      { he: 'מֶלֶךְ', tr: 'ME-lech', en: 'the King', source: 'Aleinu' },
      { he: 'אָרֶץ', tr: 'A-retz', en: 'the earth', source: 'Aleinu' },
    ],
  },
  {
    id: 'tzere',
    groupId: 'eh',
    name: 'Tzere',
    nameHe: 'צֵירֵי',
    mark: '\u05B5',
    sample: 'בֵּ',
    soundLabel: 'ei / eh',
    phoneticSuffix: 'ei',
    description: 'Two horizontal dots under the letter. Sounds like “eh” or “ei” (as in they).',
    examples: [
      { he: 'תֵבֵל', tr: 'tei-VEL', en: 'the earth (world)', source: 'Aleinu' },
      { he: 'בְּרֵאשִׁית', tr: 'be-rei-SHIT', en: 'creation', source: 'Aleinu' },
    ],
  },
  {
    id: 'tzere-malei',
    groupId: 'eh',
    name: 'Tzere Malei',
    nameHe: 'צֵירֵי מָלֵא',
    mark: '\u05B5י',
    sample: 'בֵּי',
    soundLabel: 'ei',
    phoneticSuffix: 'ei',
    materLetter: 'yud-tzere',
    description: 'Two horizontal dots followed by a silent Yud. Sounds like “ei” (as in hey / they).',
    examples: [
      { he: 'עָלֵינוּ', tr: 'a-LEI-nu', en: 'it is upon us', source: 'Aleinu' },
      { he: 'אֱלֹהֵינוּ', tr: 'E-lo-HEI-nu', en: 'our God', source: 'Aleinu' },
    ],
  },
  {
    id: 'chataf-segol',
    groupId: 'eh',
    name: 'Chataf Segol',
    nameHe: 'חֲטַף סֶגּוֹל',
    mark: '\u05B1',
    sample: 'אֱ',
    soundLabel: 'eh (quick)',
    phoneticSuffix: 'e',
    isChataf: true,
    description: 'Segol paired with a Shva under a guttural letter (mostly א). Sounds like a quick “eh”.',
    examples: [
      { he: 'אֱמֶת', tr: 'e-MET', en: 'true / truth', source: 'Aleinu' },
      { he: 'אֱלֹהֵינוּ', tr: 'E-lo-HEI-nu', en: 'our God', source: 'Aleinu' },
    ],
  },
  {
    id: 'chirik',
    groupId: 'ee',
    name: 'Chirik',
    nameHe: 'חִירִיק',
    mark: '\u05B4',
    sample: 'בִּ',
    soundLabel: 'ee / i',
    phoneticSuffix: 'i',
    description: 'One centered dot directly below the letter. Sounds like “ee” (or short “i” in closed syllables).',
    examples: [
      { he: 'לִפְנֵי', tr: 'lif-NEI', en: 'before', source: 'Aleinu' },
      { he: 'מִן', tr: 'min', en: 'from', source: 'Aleinu' },
    ],
  },
  {
    id: 'chirik-malei',
    groupId: 'ee',
    name: 'Chirik Malei',
    nameHe: 'חִירִיק מָלֵא',
    mark: '\u05B4י',
    sample: 'בִּי',
    soundLabel: 'ee',
    phoneticSuffix: 'i',
    materLetter: 'yud-chirik',
    description: 'Single dot below the letter followed by a silent Yud. Sounds like “ee” as in machine.',
    examples: [
      { he: 'כִּי', tr: 'ki', en: 'that / for', source: 'Aleinu' },
      { he: 'בְּרֵאשִׁית', tr: 'be-rei-SHIT', en: 'creation', source: 'Aleinu' },
    ],
  },
  {
    id: 'cholam',
    groupId: 'oh',
    name: 'Cholam',
    nameHe: 'חוֹלָם',
    mark: '\u05B9',
    sample: 'בֹּ',
    soundLabel: 'oh',
    phoneticSuffix: 'o',
    description: 'Single dot floating at the top-left corner above the letter. Sounds like “oh” as in more.',
    examples: [
      { he: 'הַכֹּל', tr: 'ha-KOL', en: 'all', source: 'Aleinu' },
      { he: 'יִמְלֹךְ', tr: 'yim-LOCH', en: 'will reign', source: 'Aleinu' },
    ],
  },
  {
    id: 'cholam-malei',
    groupId: 'oh',
    name: 'Cholam Malei',
    nameHe: 'חוֹלָם מָלֵא',
    mark: 'וֹ',
    sample: 'בּוֹ',
    soundLabel: 'oh',
    phoneticSuffix: 'o',
    materLetter: 'vav-cholam',
    description: 'A Vav carrying a dot on top, acting as an “oh” vowel after the preceding consonant.',
    examples: [
      { he: 'עוֹלָם', tr: 'o-LAM', en: 'world / forever', source: 'Aleinu' },
      { he: 'הַיּוֹם', tr: 'ha-YOM', en: 'today', source: 'Aleinu' },
    ],
  },
  {
    id: 'chataf-kamatz',
    groupId: 'oh',
    name: 'Chataf Kamatz',
    nameHe: 'חֲטַף קָמָץ',
    mark: '\u05B3',
    sample: 'אֳ',
    soundLabel: 'oh (quick)',
    phoneticSuffix: 'o',
    isChataf: true,
    description: 'Kamatz paired with a Shva under a guttural letter. Always sounds like a quick “oh”.',
    examples: [
      { he: 'צָהֳרַיִם', tr: 'tzo-ho-RA-yim', en: 'noon' },
      { he: 'אֳנִיָּה', tr: 'o-ni-YAH', en: 'ship' },
    ],
  },
  {
    id: 'kubutz',
    groupId: 'oo',
    name: 'Kubutz',
    nameHe: 'קֻבּוּץ',
    mark: '\u05BB',
    sample: 'בֻּ',
    soundLabel: 'oo',
    phoneticSuffix: 'u',
    description: 'Three diagonal dots descending underneath the letter. Sounds like “oo” as in food.',
    examples: [
      { he: 'גְּדֻלָּה', tr: 'ge-du-LAH', en: 'greatness', source: 'Aleinu' },
      { he: 'כֻלָּם', tr: 'chu-LAM', en: 'all of them', source: 'Aleinu' },
    ],
  },
  {
    id: 'shuruk',
    groupId: 'oo',
    name: 'Shuruk',
    nameHe: 'שׁוּרוּק',
    mark: 'וּ',
    sample: 'בּוּ',
    soundLabel: 'oo',
    phoneticSuffix: 'u',
    materLetter: 'vav-shuruk',
    description: 'A Vav with a dot in its center, acting as an “oo” vowel after the preceding consonant.',
    examples: [
      { he: 'הוּא', tr: 'hu', en: 'He', source: 'Aleinu' },
      { he: 'כָּתוּב', tr: 'ka-TUV', en: 'it is written', source: 'Aleinu' },
    ],
  },
  {
    id: 'shva',
    groupId: 'shva',
    name: 'Shva (Na & Nach)',
    nameHe: 'שְׁוָא',
    mark: '\u05B0',
    sample: 'בְּ',
    soundLabel: 'silent or short “e”',
    phoneticSuffix: 'e',
    isShva: true,
    description:
      'Two vertical dots under a letter. Either Shva Nach (silent — ends a syllable) or Shva Na (vocal — quick light “e” sound).',
    specialRule:
      'Quick rule for Shva Na (vocal “e”): at the start of a word (בְּרֵאשִׁית be-rei-SHIT), under a letter with dagesh chazak (הַמְּלָכִים ha-me-la-CHIM), after a long vowel, or the first of two identical letters.',
    examples: [
      { he: 'בְּרֵאשִׁית', tr: 'be-rei-SHIT', en: 'creation', note: 'Shva Na (be-)', source: 'Aleinu' },
      { he: 'חֶלְקֵנוּ', tr: 'chel-KEI-nu', en: 'our portion', note: 'Shva Nach (silent on ל)', source: 'Aleinu' },
      { he: 'וְיָדַעְתָּ', tr: 've-ya-da-TA', en: 'and you shall know', note: 'First is Na (ve-), second is Nach (silent on ע)', source: 'Aleinu' },
    ],
  },
];

export const READING_RULES: ReadingRuleCard[] = [
  {
    id: 'rtl-order',
    title: 'Right-to-Left, Consonant First',
    badge: 'Core Rule',
    summary:
      'Read lines from right to left. For each letter block, say the consonant first, then the vowel below, above, or to its left (e.g., ל + ֹ + א = לֹא lo).',
    examples: [
      { he: 'לֹא', tr: 'lo', en: 'not', source: 'Aleinu' },
      { he: 'כִּי', tr: 'ki', en: 'that / for', source: 'Aleinu' },
    ],
  },
  {
    id: 'kamatz-katan',
    title: 'Kamatz Gadol (“ah”) vs. Kamatz Katan (“o”)',
    badge: 'Edot HaMizrach',
    summary:
      'The T-shaped mark ָ is usually “ah”, but in a closed, unstressed syllable (often before a maqaf ־ or silent shva) it is Kamatz Katan and sounds like “o”.',
    examples: [
      { he: 'כָּל־הָאָרֶץ', tr: 'kol ha-A-retz', en: 'all of the earth', note: 'כָּל־ = kol (not kal)', source: 'Aleinu' },
      { he: 'בְּגָבְהֵי', tr: 'be-gov-HEI', en: 'in the heights of', note: 'גָ = go (closed by silent בְ)', source: 'Aleinu' },
    ],
  },
  {
    id: 'patach-genuvah',
    title: 'Patach Genuvah (Furtive Patach)',
    badge: 'Word Endings',
    summary:
      'When a word ends in חַ, עַ, or הַּ after a long high vowel (i, ei, o, u), the “a” sound slips BEFORE the final consonant rather than after it.',
    examples: [
      { he: 'לְשַׁבֵּחַ', tr: 'le-sha-BEI-ach', en: 'to praise', note: 'Says -ach, not -cha', source: 'Aleinu' },
      { he: 'יוֹשִׁיעַ', tr: 'yo-SHI-a', en: 'save', note: 'Says -a at the end', source: 'Aleinu' },
    ],
  },
  {
    id: 'maqaf-and-hashem',
    title: 'Maqaf (־), ה׳ & Siddur Formatting',
    badge: 'In Easy Siddur',
    summary:
      'A high dash (־) links words into one stress unit. Easy Siddur displays God’s Name as ה׳ (pronounced Ado-NAI in prayer) and omits cantillation marks (te’amim) and meteg for cleaner reading.',
    examples: [
      { he: 'אֶל־לְבָבֶךָ', tr: 'el le-va-VE-cha', en: 'to your heart', note: 'Maqaf joins words', source: 'Aleinu' },
      { he: 'ה׳', tr: 'A-do-NAI', en: 'the Lord', note: 'Sacred Name marker', source: 'Aleinu' },
    ],
  },
];

export const SYLLABLE_CONSONANTS: SyllableConsonant[] = [
  { id: 'alef', he: 'א', label: 'Alef (silent)', onset: '', isSilent: true, isGuttural: true },
  { id: 'bet', he: 'בּ', label: 'Bet (b)', onset: 'b', hasDagesh: true },
  { id: 'vet', he: 'ב', label: 'Vet (v)', onset: 'v' },
  { id: 'gimel', he: 'ג', label: 'Gimel (g)', onset: 'g' },
  { id: 'dalet', he: 'ד', label: 'Dalet (d)', onset: 'd' },
  { id: 'heh', he: 'ה', label: 'Heh (h)', onset: 'h', isGuttural: true },
  { id: 'vav', he: 'ו', label: 'Vav (v)', onset: 'v' },
  { id: 'zayin', he: 'ז', label: 'Zayin (z)', onset: 'z' },
  { id: 'chet', he: 'ח', label: 'Chet (ch)', onset: 'ch', isGuttural: true },
  { id: 'tet', he: 'ט', label: 'Tet (t)', onset: 't' },
  { id: 'yud', he: 'י', label: 'Yud (y)', onset: 'y' },
  { id: 'kaf', he: 'כּ', label: 'Kaf (k)', onset: 'k', hasDagesh: true },
  { id: 'chaf', he: 'כ', label: 'Chaf (ch)', onset: 'ch' },
  { id: 'lamed', he: 'ל', label: 'Lamed (l)', onset: 'l' },
  { id: 'mem', he: 'מ', label: 'Mem (m)', onset: 'm' },
  { id: 'nun', he: 'נ', label: 'Nun (n)', onset: 'n' },
  { id: 'samech', he: 'ס', label: 'Samech (s)', onset: 's' },
  { id: 'ayin', he: 'ע', label: 'Ayin (silent)', onset: '', isSilent: true, isGuttural: true },
  { id: 'peh', he: 'פּ', label: 'Peh (p)', onset: 'p', hasDagesh: true },
  { id: 'feh', he: 'פ', label: 'Feh (f)', onset: 'f' },
  { id: 'tzadi', he: 'צ', label: 'Tzadi (tz)', onset: 'tz' },
  { id: 'kuf', he: 'ק', label: 'Kuf (k)', onset: 'k' },
  { id: 'resh', he: 'ר', label: 'Resh (r)', onset: 'r', isGuttural: true },
  { id: 'shin', he: 'שׁ', label: 'Shin (sh)', onset: 'sh' },
  { id: 'sin', he: 'שׂ', label: 'Sin (s)', onset: 's' },
  {
    id: 'tav-hard',
    he: 'תּ',
    label: 'Hard Tav (t)',
    onset: 't',
    hasDagesh: true,
    altNote: 'With dagesh (always "t").',
  },
  {
    id: 'tav-soft',
    he: 'ת',
    label: 'Soft Tav (t)',
    onset: 't',
    altNote: 'Pronounced "t" in Edot HaMizrach ("s" in Ashkenazi, "th" in Yemenite).',
  },
];

export function combineConsonantAndVowel(
  consonant: SyllableConsonant,
  vowel: NikkudItem,
): { hebrew: string; reading: string; note?: string } {
  let hebrew = '';

  if (vowel.materLetter === 'vav-cholam') {
    hebrew = `${consonant.he}וֹ`;
  } else if (vowel.materLetter === 'vav-shuruk') {
    hebrew = `${consonant.he}וּ`;
  } else if (vowel.materLetter === 'yud-chirik') {
    hebrew = `${consonant.he}\u05B4י`;
  } else if (vowel.materLetter === 'yud-tzere') {
    hebrew = `${consonant.he}\u05B5י`;
  } else {
    hebrew = `${consonant.he}${vowel.mark}`.normalize('NFC');
  }

  let reading = '';
  if (vowel.isShva) {
    reading = consonant.isSilent
      ? 'silent / short "e" (rare on א/ע)'
      : `${consonant.onset}e- (Shva Na) or ${consonant.onset || '—'} (Shva Nach)`;
  } else {
    reading = `${consonant.onset}${vowel.phoneticSuffix}`;
  }

  const notes: string[] = [];
  if (consonant.altNote) {
    notes.push(consonant.altNote);
  }
  if (vowel.id === 'kamatz') {
    notes.push('Read as "ah" (Kamatz Gadol), or "o" if in a closed unstressed syllable (Kamatz Katan).');
  }
  if (vowel.isChataf && !consonant.isGuttural) {
    notes.push('Grammar note: in real Hebrew words, Chataf vowels appear almost exclusively under gutturals (א ה ח ע).');
  }

  return {
    hebrew,
    reading,
    note: notes.length > 0 ? notes.join(' ') : undefined,
  };
}

export const ALEF_BET_SOURCES: SourceSection[] = [
  {
    label: 'Hebrew Letters & Nikkudot',
    entries: [
      {
        title: 'Hebrew Alphabet & Tiberian Nikkudot (Standard Unicode Script)',
        license: 'Public Domain (Uncopyrightable Linguistic System)',
        notes:
          'All 22 Hebrew letters, 5 final (sofit) forms, dagesh/shin-sin dots, and nikkud marks are rendered natively as Unicode Hebrew characters with no third-party images, charts, or copyrighted audio.',
      },
      {
        title: 'Sefaria — Siddur Edot HaMizrach, Weekday Shacharit, Alenu',
        url: SEFARIA_ALEINU_URL,
        edition: 'Shaliehsaboo Edition',
        license: 'CC0 1.0 Universal (Public Domain Dedication)',
        licenseUrl: CC0_URL,
        notes:
          'Prayer-word examples illustrating letters, hard/soft Begadkefat forms, final letters, nikkudot, kamatz katan, shva, and patach genuvah are drawn from the CC0 Aleinu text.',
      },
    ],
  },
  {
    label: 'English (Explanations & Glosses)',
    entries: [
      {
        title: 'Sefaria — Siddur Edot HaMizrach, Weekday Shacharit, Alenu',
        url: SEFARIA_ALEINU_EN_URL,
        edition: 'Sefaria Community Translation',
        license: 'CC0 1.0 Universal (Public Domain Dedication)',
        licenseUrl: CC0_URL,
        notes: 'Reference translation for the CC0 Aleinu word examples.',
      },
      {
        title: 'AI-generated (Original Instructional Content)',
        license: 'CC0 / Original Project Content (No Third-Party Copyrighted Material)',
        notes:
          'Original explanations, look-alike distinctions, reading rules, quiz prompts, and word-level English glosses authored from scratch for Easy Siddur.',
      },
    ],
  },
  {
    label: 'Transliteration & Pronunciation Rules',
    entries: [
      {
        title: 'AI-generated (Edot HaMizrach)',
        license: 'CC0 / Original Project Content (No Third-Party Copyrighted Material)',
        notes:
          'Phonetic transliteration and syllable combiner rules authored from scratch following Edot HaMizrach (Sephardic) pronunciation, including kamatz katan (“o”), shva na vs. shva nach, and historical notes on soft Tav vs. hard Tav.',
      },
    ],
  },
  {
    label: 'Hebrew Fonts',
    entries: [
      {
        title: 'Google Fonts — Frank Ruhl Libre, Noto Serif Hebrew, and Heebo',
        notes:
          'Open-source Hebrew web fonts loaded in index.html for clear display of letters and nikkudot across classic siddur serif and modern sans styles.',
      },
    ],
  },
];
