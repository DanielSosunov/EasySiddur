import type { Prayer, PrayerSection, PrayerSegment } from '../../types/prayer';
import {
  SHEMA_BARUCH_SHEM_SEG,
  SHEMA_DECLARATION_SEG,
  SHEMA_VEAHAVTA_SECTION,
  SHEMA_VEHAYA_SECTION,
  makeVayomerSection,
} from '../shared/shema-sections';
import { SHEMA_ASHKENAZI_TR } from './shema-tr';

function withAshkenaziTr(segment: PrayerSegment, overrides?: Partial<PrayerSegment>): PrayerSegment {
  const ashk = SHEMA_ASHKENAZI_TR[segment.id];
  if (!ashk) {
    return overrides ? { ...segment, ...overrides } : segment;
  }
  return {
    ...segment,
    trAshk: ashk.tr,
    words: segment.words.map((word, idx) => ({
      ...word,
      trAshk: ashk.words[idx] ?? word.tr,
    })),
    ...overrides,
  };
}

function withAshkenaziSectionTr(section: PrayerSection): PrayerSection {
  return {
    ...section,
    segments: section.segments.map((seg) => withAshkenaziTr(seg)),
  };
}

const EL_MELECH_NEEMAN_SEG: PrayerSegment = {
  id: 'shema-el-melech-neeman',
  badge: 'Without a minyan',
  tr: 'El ME-lech ne-e-MAN.',
  trAshk: 'Eil ME-lech ne-e-MON.',
  en: 'God, faithful King.',
  words: [
    { he: 'אֵל', tr: 'el', trAshk: 'Eil', en: 'God' },
    { he: 'מֶלֶךְ', tr: 'ME-lech', trAshk: 'ME-lech', en: 'King' },
    { he: 'נֶאֱמָן:', tr: 'ne-e-MAN', trAshk: 'ne-e-MON', en: 'faithful' },
  ],
};

const VAYOMER_BASE = makeVayomerSection({ chazzanRepeat: 'hashem' });

export const SHEMA_ASHKENAZ: Prayer = {
  id: 'shema',
  nusach: 'ashkenaz',
  titleHe: 'קְרִיאַת שְׁמַע',
  titleTr: 'Kriat Shema',
  titleEn: 'Shema',
  subtitle:
    'Israel’s central declaration of God’s Oneness and its three Torah paragraphs, recited morning and evening.',
  showJumpNav: true,
  sections: [
    {
      id: 'shema-declaration',
      shortLabel: 'Shema',
      titleHe: 'שְׁמַע יִשְׂרָאֵל',
      titleEn: 'The Declaration',
      segments: [
        EL_MELECH_NEEMAN_SEG,
        withAshkenaziTr(SHEMA_DECLARATION_SEG),
        withAshkenaziTr(SHEMA_BARUCH_SHEM_SEG),
      ],
    },
    withAshkenaziSectionTr(SHEMA_VEAHAVTA_SECTION),
    withAshkenaziSectionTr(SHEMA_VEHAYA_SECTION),
    {
      ...VAYOMER_BASE,
      segments: VAYOMER_BASE.segments.map((seg) =>
        seg.id === 'vayomer-repeat'
          ? withAshkenaziTr(seg, { badge: 'Chazzan repeats' })
          : withAshkenaziTr(seg),
      ),
    },
  ],
  sources: {
    hebrew: [
      {
        title: 'Sefaria — Siddur Ashkenaz, Weekday, Shacharit, Blessings of the Shema, Shema',
        url: 'https://www.sefaria.org/Siddur_Ashkenaz,_Weekday,_Shacharit,_Blessings_of_the_Shema,_Shema',
        edition: 'The Metsudah siddur, 1981',
        license: 'CC-BY 4.0 / CC-BY',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        notes:
          'Used to verify Nusach Ashkenaz wording and rubrics (including אֵל מֶלֶךְ נֶאֱמָן when praying without a minyan and the chazzan repeat ה׳ אֱלֹהֵיכֶם אֱמֶת). Sacred Name normalized to ה׳; inline rubrics replaced with concise badges; three dropped holam dots in Metsudah’s digitization (וְתִירֹשְׁךָ, מֹשֶׁה, קְדֹשִׁים) retain standard pointing from the shared CC0 core text.',
      },
      {
        title: 'Sefaria — Siddur Edot HaMizrach, Weekday Shacharit, The Shema (shared core verses)',
        url: 'https://www.sefaria.org/Siddur_Edot_HaMizrach,_Weekday_Shacharit,_The_Shema',
        edition: 'Shaliehsaboo Edition',
        license: 'CC0 1.0 Universal (Public Domain Dedication)',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        notes:
          'Word-for-word identical Hebrew for Shema, Baruch Shem, V’ahavta, V’haya, Vayomer, Emet, and the chazzan repeat, reused verbatim from src/data/shared/shema-sections.ts with kamatz katan (U+05C7) preserved.',
      },
    ],
    englishSentence: [
      {
        title: 'Sefaria — Siddur Edot HaMizrach, Weekday Shacharit, The Shema (shared core verses)',
        url: 'https://www.sefaria.org/Siddur_Edot_HaMizrach,_Weekday_Shacharit,_The_Shema?ven=english|Sefaria_Community_Translation',
        edition: 'Sefaria Community Translation',
        license: 'CC0 1.0 Universal (Public Domain Dedication)',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        notes:
          'Copyedited CC0 sentence-level English reused verbatim for the shared core passages (identical Hebrew wording).',
      },
      {
        title: 'Sefaria — Siddur Ashkenaz, Weekday, Shacharit, Blessings of the Shema, Shema (El Melech Ne’eman)',
        url: 'https://www.sefaria.org/Siddur_Ashkenaz,_Weekday,_Shacharit,_Blessings_of_the_Shema,_Shema?ven=english|Translation_based_on_the_Metsudah_linear_siddur,_by_Avrohom_Davis,_1981',
        edition: 'Translation based on the Metsudah linear siddur, by Avrohom Davis, 1981',
        license: 'CC-BY',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        notes:
          'Used for אֵל מֶלֶךְ נֶאֱמָן (“God, faithful King.”, rendered from Metsudah’s “Almighty, faithful King” with parentheses removed).',
      },
    ],
    englishWordByWord: [
      {
        title: 'AI-generated (Ashkenaz)',
        notes:
          'Word-by-word English glosses generated by AI to align with the Hebrew text for interlinear study and word-tap lookup.',
      },
    ],
    transliterationSentence: [
      {
        title: 'AI-generated (Ashkenaz & Sephardic)',
        notes:
          'Default Standard American Ashkenazi (“o”-style holam, ArtScroll/Metsudah convention) transliteration generated by AI from pointed Hebrew; optional Sephardic/Israeli transliteration reused from src/data/shared/shema-sections.ts.',
      },
    ],
    transliterationWordByWord: [
      {
        title: 'AI-generated (Ashkenaz & Sephardic)',
        notes:
          'Word-by-word Standard American Ashkenazi transliteration with stressed syllables capitalized; optional Sephardic/Israeli transliteration reused from shared Shema.',
      },
    ],
  },
  attribution:
    'Hebrew (shared core): Sefaria Siddur Edot HaMizrach (Shaliehsaboo Edition, CC0); El Melech Ne’eman & Ashkenaz rubric/repeat verification: The Metsudah siddur, 1981 (CC-BY, normalized/badged). English (Sentence): Sefaria Community Translation (CC0, copyedited) for shared core; Metsudah linear siddur by Avrohom Davis, 1981 (CC-BY, edited) for El Melech Ne’eman. English (Word-by-Word) and Transliteration (Ashkenazi & Sephardic): AI-generated.',
};
