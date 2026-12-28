import type { Prayer } from '../../types/prayer';
import {
  BIRKAT_HATORAH_BLESSING_3_SEG,
  BIRKAT_KOHANIM_END_SEG,
  BIRKAT_KOHANIM_INTRO_SEG,
  BIRKAT_KOHANIM_VERSES,
} from '../shared/birkat-hatorah-passages';

export const BIRKAT_HATORAH_EDOT_HAMIZRACH: Prayer = {
  id: 'birkat-hatorah',
  nusach: 'edot-hamizrach',
  titleHe: 'בִּרְכוֹת הַתּוֹרָה',
  titleTr: 'Birkot HaTorah',
  titleEn: 'Birkat HaTorah',
  subtitle:
    'The morning blessings before learning Torah, followed immediately by Birkat Kohanim (the Priestly Blessing).',
  sections: [
    {
      id: 'birkat-hatorah-blessings',
      titleHe: 'בִּרְכוֹת הַתּוֹרָה',
      titleEn: 'The Torah Blessings',
      segments: [
        {
          id: 'bht-1',
          tr: 'Ba-RUCH a-TAH A-do-NAI, E-lo-HEI-nu ME-lech ha-o-LAM, a-SHER ki-de-SHA-nu be-mitz-vo-TAV ve-tzi-VA-nu al div-REI to-RAH.',
          en: 'Blessed are You, Hashem, King of the Universe, Who has sanctified us with His commandments and has commanded us regarding the words of the Torah.',
          words: [
            { he: 'בָּרוּךְ', tr: 'ba-RUCH', en: 'Blessed' },
            { he: 'אַתָּה', tr: 'a-TAH', en: 'are You' },
            { he: 'ה׳,', tr: 'A-do-NAI', en: 'Hashem' },
            { he: 'אֱלֹהֵינוּ', tr: 'E-lo-HEI-nu', en: 'our God' },
            { he: 'מֶלֶךְ', tr: 'ME-lech', en: 'King of' },
            { he: 'הָעוֹלָם,', tr: 'ha-o-LAM', en: 'the Universe' },
            { he: 'אֲשֶׁר', tr: 'a-SHER', en: 'Who' },
            { he: 'קִדְּשָׁנוּ', tr: 'ki-de-SHA-nu', en: 'has sanctified us' },
            { he: 'בְּמִצְוֹתָיו', tr: 'be-mitz-vo-TAV', en: 'with His commandments' },
            { he: 'וְצִוָּנוּ', tr: 've-tzi-VA-nu', en: 'and has commanded us' },
            { he: 'עַל', tr: 'al', en: 'regarding' },
            { he: 'דִּבְרֵי', tr: 'div-REI', en: 'the words of' },
            { he: 'תוֹרָה:', tr: 'to-RAH', en: 'Torah' },
          ],
        },
        {
          id: 'bht-2',
          tr: 'Ve-ha-a-REV na, A-do-NAI E-lo-HEI-nu, et div-REI to-rat-CHA be-FI-nu u-ve-fi-fi-YOT a-me-CHA beit yis-ra-EL, ve-nih-YEH a-NACH-nu ve-tze-e-tza-EI-nu, ve-tze-e-tza-EI tze-e-tza-EI-nu, ku-LA-nu yo-de-EI she-ME-cha, ve-lo-me-DEI to-rat-CHA lish-MAH. Ba-RUCH a-TAH A-do-NAI, ha-me-la-MED to-RAH le-a-MO yis-ra-EL.',
          en: 'And sweeten for us, Hashem, our God, the words of Your Torah in our mouths and in the mouths of Your nation, the House of Israel. And let us, and our offspring, and our offspring’s offspring, all know Your Name and learn Your Torah for its own sake. Blessed are You, Hashem, Who teaches Torah to His nation Israel.',
          words: [
            { he: 'וְהַעֲרֵב', tr: 've-ha-a-REV', en: 'and sweeten' },
            { he: 'נָא,', tr: 'na', en: 'please' },
            { he: 'ה׳', tr: 'A-do-NAI', en: 'Hashem' },
            { he: 'אֱלֹהֵינוּ,', tr: 'E-lo-HEI-nu', en: 'our God' },
            { he: 'אֶת־דִּבְרֵי', tr: 'et div-REI', en: 'the words of' },
            { he: 'תוֹרָתְךָ', tr: 'to-rat-CHA', en: 'Your Torah' },
            { he: 'בְּפִינוּ', tr: 'be-FI-nu', en: 'in our mouths' },
            { he: 'וּבְפִיפִיּוֹת', tr: 'u-ve-fi-fi-YOT', en: 'and in the mouths of' },
            { he: 'עַמְּךָ', tr: 'a-me-CHA', en: 'Your nation' },
            { he: 'בֵּית', tr: 'beit', en: 'the House of' },
            { he: 'יִשְׂרָאֵל,', tr: 'yis-ra-EL', en: 'Israel' },
            { he: 'וְנִהְיֶה', tr: 've-nih-YEH', en: 'and let us be' },
            { he: 'אֲנַחְנוּ', tr: 'a-NACH-nu', en: 'we' },
            { he: 'וְצֶאֱצָאֵינוּ,', tr: 've-tze-e-tza-EI-nu', en: 'and our offspring' },
            { he: 'וְצֶאֱצָאֵי', tr: 've-tze-e-tza-EI', en: 'and the offspring of' },
            { he: 'צֶאֱצָאֵינוּ,', tr: 'tze-e-tza-EI-nu', en: 'our offspring' },
            { he: 'כֻּלָּנוּ', tr: 'ku-LA-nu', en: 'all of us' },
            { he: 'יוֹדְעֵי', tr: 'yo-de-EI', en: 'knowers of (knowing)' },
            { he: 'שְׁמֶךָ,', tr: 'she-ME-cha', en: 'Your Name' },
            { he: 'וְלוֹמְדֵי', tr: 've-lo-me-DEI', en: 'and learners of' },
            { he: 'תוֹרָתְךָ', tr: 'to-rat-CHA', en: 'Your Torah' },
            { he: 'לִשְׁמָהּ.', tr: 'lish-MAH', en: 'for its own sake' },
            { he: 'בָּרוּךְ', tr: 'ba-RUCH', en: 'Blessed' },
            { he: 'אַתָּה', tr: 'a-TAH', en: 'are You' },
            { he: 'ה׳,', tr: 'A-do-NAI', en: 'Hashem' },
            { he: 'הַמְלַמֵּד', tr: 'ha-me-la-MED', en: 'Who teaches' },
            { he: 'תּוֹרָה', tr: 'to-RAH', en: 'Torah' },
            { he: 'לְעַמּוֹ', tr: 'le-a-MO', en: 'to His nation' },
            { he: 'יִשְׂרָאֵל:', tr: 'yis-ra-EL', en: 'Israel' },
          ],
        },
        BIRKAT_HATORAH_BLESSING_3_SEG,
      ],
    },
    {
      id: 'birkat-hatorah-torah-study',
      titleHe: 'פְּסוּקֵי תוֹרָה (בִּרְכַּת כֹּהֲנִים)',
      titleEn: 'Torah Verses (Birkat Kohanim)',
      segments: [
        BIRKAT_KOHANIM_INTRO_SEG,
        ...BIRKAT_KOHANIM_VERSES,
        BIRKAT_KOHANIM_END_SEG,
      ],
    },
  ],
  sources: {
    hebrew: [
      {
        title: 'Sefaria — Siddur Edot HaMizrach, Preparatory Prayers, Torah Blessings',
        url: 'https://www.sefaria.org/Siddur_Edot_HaMizrach,_Preparatory_Prayers,_Torah_Blessings',
        edition: 'Shaliehsaboo Edition',
        license: 'CC0 1.0 Universal (Public Domain Dedication)',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        notes:
          'Sacred Name (יְהֹוָה) displayed as ה׳ (pronounced A-do-NAI); cantillation marks (te’amim), meteg, and sof pasuq omitted.',
      },
    ],
    englishSentence: [
      {
        title: 'Sefaria — Siddur Edot HaMizrach, Preparatory Prayers, Torah Blessings',
        url: 'https://www.sefaria.org/Siddur_Edot_HaMizrach,_Preparatory_Prayers,_Torah_Blessings?ven=english|Sefaria_Community_Translation',
        edition: 'Sefaria Community Translation',
        license: 'CC0 1.0 Universal (Public Domain Dedication)',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        notes:
          'Segment-level English copyedited from Sefaria Community Translation (CC0): adjusted punctuation and capitalization (“Who”, “Name”), removed the unrepresented “and the offspring of Your nation, the House of Israel” clause and restored “Your Torah” and “and learn” in bht-2 to match the Edot HaMizrach Hebrew, fixed the “guard them” → “guard you” typo in Birkat Kohanim (bht-kohanim-1), and split paragraph 5 across verses.',
      },
    ],
    englishWordByWord: [
      {
        title: 'AI-generated (Edot HaMizrach)',
        notes:
          'Word-by-word English glosses generated by AI from scratch to align with the Edot HaMizrach Hebrew text and Sefaria sentence translation for interlinear study and word-tap lookup.',
      },
    ],
    transliterationSentence: [
      {
        title: 'AI-generated (Edot HaMizrach)',
        notes:
          'Sentence-level transliteration generated by AI from scratch following Edot HaMizrach (Sephardic) pronunciation, including kamatz katan (“o”) and shva na / shva nach rules.',
      },
    ],
    transliterationWordByWord: [
      {
        title: 'AI-generated (Edot HaMizrach)',
        notes:
          'Word-by-word phonetic transliteration generated by AI from scratch following Edot HaMizrach (Sephardic) pronunciation with stressed syllables capitalized.',
      },
    ],
  },
  attribution:
    'Hebrew: Sefaria Siddur Edot HaMizrach, Preparatory Prayers, Torah Blessings (Shaliehsaboo Edition, CC0). English (Sentence): Sefaria Community Translation (CC0, copyedited). English (Word-by-Word) and Transliteration (Sentence & Word-by-Word): AI-generated (Edot HaMizrach).',
};
