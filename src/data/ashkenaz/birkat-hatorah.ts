import type { Prayer, PrayerSegment } from '../../types/prayer';
import {
  BIRKAT_HATORAH_BLESSING_3_SEG,
  BIRKAT_KOHANIM_VERSES,
} from '../shared/birkat-hatorah-passages';

const SHARED_ASHK_TR: Record<string, { tr: string; words: string[] }> = {
  'bht-3': {
    tr: 'BO-ruch a-TOH A-do-NOY, E-lo-HEI-nu ME-lech ho-o-LOM, a-SHER bo-CHAR BO-nu mi-kol ho-a-MIM v’no-SAN LO-nu es to-ro-SO. BO-ruch a-TOH A-do-NOY, no-SEIN ha-to-ROH.',
    words: [
      'BO-ruch',
      'a-TOH',
      'A-do-NOY',
      'E-lo-HEI-nu',
      'ME-lech',
      'ho-o-LOM',
      'a-SHER',
      'bo-CHAR',
      'BO-nu',
      'mi-kol ho-a-MIM',
      'v’no-SAN',
      'LO-nu',
      'es to-ro-SO',
      'BO-ruch',
      'a-TOH',
      'A-do-NOY',
      'no-SEIN',
      'ha-to-ROH',
    ],
  },
  'bht-kohanim-1': {
    tr: 'Y’vo-rech-CHO A-do-NOY v’yish-m’RE-cho.',
    words: ['y’vo-rech-CHO', 'A-do-NOY', 'v’yish-m’RE-cho'],
  },
  'bht-kohanim-2': {
    tr: 'Yo-EIR A-do-NOY po-NOV ei-LEI-cho vi-chu-NE-ko.',
    words: ['yo-EIR', 'A-do-NOY', 'po-NOV', 'ei-LEI-cho', 'vi-chu-NE-ko'],
  },
  'bht-kohanim-3': {
    tr: 'Yi-SO A-do-NOY po-NOV ei-LEI-cho v’yo-SEIM l’CHO sho-LOM.',
    words: ['yi-SO', 'A-do-NOY', 'po-NOV', 'ei-LEI-cho', 'v’yo-SEIM', 'l’CHO', 'sho-LOM'],
  },
};

function withAshk(segment: PrayerSegment): PrayerSegment {
  const ashk = SHARED_ASHK_TR[segment.id];
  if (!ashk) return segment;
  return {
    ...segment,
    trAshk: ashk.tr,
    words: segment.words.map((w, i) => ({
      ...w,
      trAshk: ashk.words[i] ?? w.tr,
    })),
  };
}

export const BIRKAT_HATORAH_ASHKENAZ: Prayer = {
  id: 'birkat-hatorah',
  nusach: 'ashkenaz',
  titleHe: 'בִּרְכוֹת הַתּוֹרָה',
  titleTr: 'Birkot HaTorah',
  titleEn: 'Birkat HaTorah',
  subtitle:
    'The morning blessings before learning Torah, followed by Birkat Kohanim and Eilu Devarim (Mishnah Peah 1:1 & Shabbat 127a).',
  sections: [
    {
      id: 'birkat-hatorah-blessings',
      titleHe: 'בִּרְכוֹת הַתּוֹרָה',
      titleEn: 'The Torah Blessings',
      segments: [
        {
          id: 'bht-1',
          tr: 'Ba-RUCH a-TAH A-do-NAI, E-lo-HEI-nu ME-lech ha-o-LAM, a-SHER ki-de-SHA-nu be-mitz-vo-TAV ve-tzi-VA-nu la-a-SOK be-div-REI to-RAH.',
          trAshk: 'BO-ruch a-TOH A-do-NOY, E-lo-HEI-nu ME-lech ho-o-LOM, a-SHER ki-d’SHO-nu b’mitz-vo-SOV v’tzi-VO-nu la-a-SOK b’div-REI to-ROH.',
          en: 'Blessed are You, Lord, our God, King of the Universe, Who has sanctified us with His commandments and commanded us to be engrossed in the words of Torah.',
          words: [
            { he: 'בָּרוּךְ', tr: 'ba-RUCH', trAshk: 'BO-ruch', en: 'Blessed' },
            { he: 'אַתָּה', tr: 'a-TAH', trAshk: 'a-TOH', en: 'are You' },
            { he: 'ה׳,', tr: 'A-do-NAI', trAshk: 'A-do-NOY', en: 'Lord' },
            { he: 'אֱלֹהֵינוּ', tr: 'E-lo-HEI-nu', trAshk: 'E-lo-HEI-nu', en: 'our God' },
            { he: 'מֶלֶךְ', tr: 'ME-lech', trAshk: 'ME-lech', en: 'King of' },
            { he: 'הָעוֹלָם,', tr: 'ha-o-LAM', trAshk: 'ho-o-LOM', en: 'the Universe' },
            { he: 'אֲשֶׁר', tr: 'a-SHER', trAshk: 'a-SHER', en: 'Who' },
            { he: 'קִדְּשָׁנוּ', tr: 'ki-de-SHA-nu', trAshk: 'ki-d’SHO-nu', en: 'has sanctified us' },
            { he: 'בְּמִצְוֹתָיו', tr: 'be-mitz-vo-TAV', trAshk: 'b’mitz-vo-SOV', en: 'with His commandments' },
            { he: 'וְצִוָּנוּ', tr: 've-tzi-VA-nu', trAshk: 'v’tzi-VO-nu', en: 'and commanded us' },
            { he: 'לַעֲסֹק', tr: 'la-a-SOK', trAshk: 'la-a-SOK', en: 'to be engrossed' },
            { he: 'בְּדִבְרֵי', tr: 'be-div-REI', trAshk: 'b’div-REI', en: 'in the words of' },
            { he: 'תוֹרָה:', tr: 'to-RAH', trAshk: 'to-ROH', en: 'Torah' },
          ],
        },
        {
          id: 'bht-2',
          tr: 'Ve-ha-a-REV na, A-do-NAI E-lo-HEI-nu, et div-REI to-rat-CHA be-FI-nu u-ve-FI a-me-CHA beit yis-ra-EL, ve-nih-YEH a-NACH-nu ve-tze-e-tza-EI-nu ve-tze-e-tza-EI a-me-CHA beit yis-ra-EL ku-LA-nu yo-de-EI she-ME-cha ve-lo-me-DEI to-ra-TE-cha lish-MAH. Ba-RUCH a-TAH A-do-NAI, ha-me-la-MED to-RAH le-a-MO yis-ra-EL.',
          trAshk: 'V’ha-a-REV no, A-do-NOY E-lo-HEI-nu, es div-REI to-ros-CHO b’FI-nu u-v’FI a-m’CHO beis yis-ro-EIL, v’nih-YEH a-NACH-nu v’tze-e-tzo-EI-nu v’tze-e-tzo-EI a-m’CHO beis yis-ro-EIL ku-LO-nu yo-d’EI sh’ME-cho v’lo-m’DEI to-ro-SE-cho lish-MOH. BO-ruch a-TOH A-do-NOY, ha-m’la-MEID to-ROH l’a-MO yis-ro-EIL.',
          en: 'And please, Lord, our God, make the words of Your Torah pleasant in our mouths and in the mouths of Your people, the House of Israel. And may we, and our offspring, and the offspring of Your people, the House of Israel, all know Your Name and study Your Torah for its own sake. Blessed are You, Lord, Who teaches Torah to His people Israel.',
          words: [
            { he: 'וְהַעֲרֶב', tr: 've-ha-a-REV', trAshk: 'v’ha-a-REV', en: 'and make pleasant' },
            { he: 'נָא,', tr: 'na', trAshk: 'no', en: 'please' },
            { he: 'ה׳', tr: 'A-do-NAI', trAshk: 'A-do-NOY', en: 'Lord' },
            { he: 'אֱלֹהֵינוּ,', tr: 'E-lo-HEI-nu', trAshk: 'E-lo-HEI-nu', en: 'our God' },
            { he: 'אֶת־דִּבְרֵי', tr: 'et div-REI', trAshk: 'es div-REI', en: 'the words of' },
            { he: 'תוֹרָתְךָ', tr: 'to-rat-CHA', trAshk: 'to-ros-CHO', en: 'Your Torah' },
            { he: 'בְּפִינוּ', tr: 'be-FI-nu', trAshk: 'b’FI-nu', en: 'in our mouths' },
            { he: 'וּבְפִי', tr: 'u-ve-FI', trAshk: 'u-v’FI', en: 'and in the mouth of' },
            { he: 'עַמְּךָ', tr: 'a-me-CHA', trAshk: 'a-m’CHO', en: 'Your people' },
            { he: 'בֵּית', tr: 'beit', trAshk: 'beis', en: 'the House of' },
            { he: 'יִשְׂרָאֵל.', tr: 'yis-ra-EL', trAshk: 'yis-ro-EIL', en: 'Israel' },
            { he: 'וְנִהְיֶה', tr: 've-nih-YEH', trAshk: 'v’nih-YEH', en: 'and may we be' },
            { he: 'אֲנַחְנוּ', tr: 'a-NACH-nu', trAshk: 'a-NACH-nu', en: 'we' },
            { he: 'וְצֶאֱצָאֵינוּ', tr: 've-tze-e-tza-EI-nu', trAshk: 'v’tze-e-tzo-EI-nu', en: 'and our offspring' },
            { he: 'וְצֶאֱצָאֵי', tr: 've-tze-e-tza-EI', trAshk: 'v’tze-e-tzo-EI', en: 'and the offspring of' },
            { he: 'עַמְּךָ', tr: 'a-me-CHA', trAshk: 'a-m’CHO', en: 'Your people' },
            { he: 'בֵּית', tr: 'beit', trAshk: 'beis', en: 'the House of' },
            { he: 'יִשְׂרָאֵל', tr: 'yis-ra-EL', trAshk: 'yis-ro-EIL', en: 'Israel' },
            { he: 'כֻּלָּנוּ', tr: 'ku-LA-nu', trAshk: 'ku-LO-nu', en: 'all of us' },
            { he: 'יוֹדְעֵי', tr: 'yo-de-EI', trAshk: 'yo-d’EI', en: 'knowing' },
            { he: 'שְׁמֶךָ', tr: 'she-ME-cha', trAshk: 'sh’ME-cho', en: 'Your Name' },
            { he: 'וְלוֹמְדֵי', tr: 've-lo-me-DEI', trAshk: 'v’lo-m’DEI', en: 'and studying' },
            { he: 'תוֹרָתֶךָ', tr: 'to-ra-TE-cha', trAshk: 'to-ro-SE-cho', en: 'Your Torah' },
            { he: 'לִשְׁמָהּ.', tr: 'lish-MAH', trAshk: 'lish-MOH', en: 'for its own sake' },
            { he: 'בָּרוּךְ', tr: 'ba-RUCH', trAshk: 'BO-ruch', en: 'Blessed' },
            { he: 'אַתָּה', tr: 'a-TAH', trAshk: 'a-TOH', en: 'are You' },
            { he: 'ה׳,', tr: 'A-do-NAI', trAshk: 'A-do-NOY', en: 'Lord' },
            { he: 'הַמְלַמֵּד', tr: 'ha-me-la-MED', trAshk: 'ha-m’la-MEID', en: 'Who teaches' },
            { he: 'תּוֹרָה', tr: 'to-RAH', trAshk: 'to-ROH', en: 'Torah' },
            { he: 'לְעַמּוֹ', tr: 'le-a-MO', trAshk: 'l’a-MO', en: 'to His people' },
            { he: 'יִשְׂרָאֵל:', tr: 'yis-ra-EL', trAshk: 'yis-ro-EIL', en: 'Israel' },
          ],
        },
        withAshk(BIRKAT_HATORAH_BLESSING_3_SEG),
      ],
    },
    {
      id: 'birkat-hatorah-torah-study',
      titleHe: 'בִּרְכַּת כֹּהֲנִים וְאֵלּוּ דְבָרִים',
      titleEn: 'Torah Study (Birkat Kohanim & Eilu Devarim)',
      segments: [
        ...BIRKAT_KOHANIM_VERSES.map(withAshk),
        {
          id: 'bht-eilu-1',
          sourceRef: 'Mishnah Peah 1:1',
          tr: 'EI-lu de-va-RIM she-EIN la-HEM shi-UR: ha-pei-AH, ve-ha-bi-ku-RIM, ve-ha-re-a-YON, u-ge-mi-LUT cha-sa-DIM, ve-tal-MUD to-RAH.',
          trAshk: 'EI-lu d’vo-RIM she-EIN lo-HEM shi-UR: ha-pei-OH, v’ha-bi-ku-RIM, v’ho-r’o-YON, u-g’mi-LUS cha-so-DIM, v’tal-MUD to-ROH.',
          en: 'These are precepts for which no fixed measure is prescribed: leaving the corner of a field unharvested, the offering of the first fruits, the appearance-offering, performing deeds of kindness, and the study of Torah.',
          words: [
            { he: 'אֵלּוּ', tr: 'EI-lu', trAshk: 'EI-lu', en: 'these are' },
            { he: 'דְבָרִים', tr: 'de-va-RIM', trAshk: 'd’vo-RIM', en: 'precepts (things)' },
            { he: 'שֶׁאֵין', tr: 'she-EIN', trAshk: 'she-EIN', en: 'that have no' },
            { he: 'לָהֶם', tr: 'la-HEM', trAshk: 'lo-HEM', en: 'for them' },
            { he: 'שִׁעוּר:', tr: 'shi-UR', trAshk: 'shi-UR', en: 'fixed measure' },
            { he: 'הַפֵּאָה,', tr: 'ha-pei-AH', trAshk: 'ha-pei-OH', en: 'the field corner (peah)' },
            { he: 'וְהַבִּכּוּרִים,', tr: 've-ha-bi-ku-RIM', trAshk: 'v’ha-bi-ku-RIM', en: 'and the first fruits' },
            { he: 'וְהָרְאָיוֹן,', tr: 've-ha-re-a-YON', trAshk: 'v’ho-r’o-YON', en: 'and the appearance-offering' },
            { he: 'וּגְמִילוּת', tr: 'u-ge-mi-LUT', trAshk: 'u-g’mi-LUS', en: 'and deeds of' },
            { he: 'חֲסָדִים,', tr: 'cha-sa-DIM', trAshk: 'cha-so-DIM', en: 'kindness' },
            { he: 'וְתַלְמוּד', tr: 've-tal-MUD', trAshk: 'v’tal-MUD', en: 'and study of' },
            { he: 'תּוֹרָה:', tr: 'to-RAH', trAshk: 'to-ROH', en: 'Torah' },
          ],
        },
        {
          id: 'bht-eilu-2',
          sourceRef: 'Shabbat 127a',
          tr: 'EI-lu de-va-RIM she-a-DAM o-CHEL pei-ro-tei-HEM ba-o-LAM ha-ZEH, ve-ha-KE-ren ka-YE-met la-o-LAM ha-BA. Ve-EI-lu hen: ki-BUD av va-EM, u-ge-mi-LUT cha-sa-DIM, ve-hash-ka-MAT beit ha-mid-RASH sha-cha-RIT ve-ar-VIT, ve-hach-na-SAT o-re-CHIM, u-vi-KUR cho-LIM, ve-hach-na-SAT ka-LAH, u-le-va-YAT ha-MET, ve-i-YUN te-fi-LAH, va-ha-va-AT sha-LOM bein a-DAM la-cha-vei-RO u-VEIN ish le-ish-TO, ve-tal-MUD to-RAH ke-NE-ged ku-LAM.',
          trAshk: 'EI-lu d’vo-RIM she-o-DOM o-CHEIL pei-ro-sei-HEM bo-o-LOM ha-ZEH, v’ha-KE-ren ka-YE-mes lo-o-LOM ha-BO. V’EI-lu hein: ki-BUD ov vo-EIM, u-g’mi-LUS cha-so-DIM, v’hash-ko-MAS beis ha-mid-ROSH sha-cha-RIS v’ar-VIS, v’hach-no-SAS o-r’CHIM, u-vi-KUR cho-LIM, v’hach-no-SAS ka-LOH, u-l’vo-YAS ha-MEIS, v’i-YUN t’fi-LOH, va-ha-vo-AS sho-LOM bein o-DOM la-cha-vei-RO u-VEIN ish l’ish-TO, v’tal-MUD to-ROH k’NE-ged ku-LOM.',
          en: 'These are the deeds that yield immediate fruit in This World and continue to yield fruit in the World to Come. And they are: honoring father and mother; deeds of lovingkindness; arriving early at the house of study morning and evening; hospitality to guests; visiting the sick; helping a bride; accompanying the dead; concentration in prayer; making peace between one person and another, and between husband and wife; and the study of Torah outweighs them all.',
          words: [
            { he: 'אֵלּוּ', tr: 'EI-lu', trAshk: 'EI-lu', en: 'these are' },
            { he: 'דְבָרִים', tr: 'de-va-RIM', trAshk: 'd’vo-RIM', en: 'precepts (deeds)' },
            { he: 'שֶׁאָדָם', tr: 'she-a-DAM', trAshk: 'she-o-DOM', en: 'that a person' },
            { he: 'אוֹכֵל', tr: 'o-CHEL', trAshk: 'o-CHEIL', en: 'enjoys (eats)' },
            { he: 'פֵּרוֹתֵיהֶם', tr: 'pei-ro-tei-HEM', trAshk: 'pei-ro-sei-HEM', en: 'their fruits' },
            { he: 'בָּעוֹלָם', tr: 'ba-o-LAM', trAshk: 'bo-o-LOM', en: 'in the world' },
            { he: 'הַזֶּה,', tr: 'ha-ZEH', trAshk: 'ha-ZEH', en: 'this' },
            { he: 'וְהַקֶּרֶן', tr: 've-ha-KE-ren', trAshk: 'v’ha-KE-ren', en: 'and the principal' },
            { he: 'קַיֶּמֶת', tr: 'ka-YE-met', trAshk: 'ka-YE-mes', en: 'remains' },
            { he: 'לָעוֹלָם', tr: 'la-o-LAM', trAshk: 'lo-o-LOM', en: 'for the world' },
            { he: 'הַבָּא,', tr: 'ha-BA', trAshk: 'ha-BO', en: 'to come' },
            { he: 'וְאֵלּוּ', tr: 've-EI-lu', trAshk: 'v’EI-lu', en: 'and these' },
            { he: 'הֵן:', tr: 'hen', trAshk: 'hein', en: 'are they' },
            { he: 'כִּבּוּד', tr: 'ki-BUD', trAshk: 'ki-BUD', en: 'honoring' },
            { he: 'אָב', tr: 'av', trAshk: 'ov', en: 'father' },
            { he: 'וָאֵם,', tr: 'va-EM', trAshk: 'vo-EIM', en: 'and mother' },
            { he: 'וּגְמִילוּת', tr: 'u-ge-mi-LUT', trAshk: 'u-g’mi-LUS', en: 'and deeds of' },
            { he: 'חֲסָדִים,', tr: 'cha-sa-DIM', trAshk: 'cha-so-DIM', en: 'kindness' },
            { he: 'וְהַשְׁכָּמַת', tr: 've-hash-ka-MAT', trAshk: 'v’hash-ko-MAS', en: 'and early attendance at' },
            { he: 'בֵּית', tr: 'beit', trAshk: 'beis', en: 'the house of' },
            { he: 'הַמִּדְרָשׁ', tr: 'ha-mid-RASH', trAshk: 'ha-mid-ROSH', en: 'study' },
            { he: 'שַׁחֲרִית', tr: 'sha-cha-RIT', trAshk: 'sha-cha-RIS', en: 'morning' },
            { he: 'וְעַרְבִית,', tr: 've-ar-VIT', trAshk: 'v’ar-VIS', en: 'and evening' },
            { he: 'וְהַכְנָסַת', tr: 've-hach-na-SAT', trAshk: 'v’hach-no-SAS', en: 'and welcoming' },
            { he: 'אוֹרְחִים,', tr: 'o-re-CHIM', trAshk: 'o-r’CHIM', en: 'guests' },
            { he: 'וּבִקּוּר', tr: 'u-vi-KUR', trAshk: 'u-vi-KUR', en: 'and visiting' },
            { he: 'חוֹלִים,', tr: 'cho-LIM', trAshk: 'cho-LIM', en: 'the sick' },
            { he: 'וְהַכְנָסַת', tr: 've-hach-na-SAT', trAshk: 'v’hach-no-SAS', en: 'and providing for' },
            { he: 'כַּלָּה,', tr: 'ka-LAH', trAshk: 'ka-LOH', en: 'a bride' },
            { he: 'וּלְוָיַת', tr: 'u-le-va-YAT', trAshk: 'u-l’vo-YAS', en: 'and accompanying' },
            { he: 'הַמֵּת,', tr: 'ha-MET', trAshk: 'ha-MEIS', en: 'the dead' },
            { he: 'וְעִיּוּן', tr: 've-i-YUN', trAshk: 'v’i-YUN', en: 'and depth in' },
            { he: 'תְּפִלָּה,', tr: 'te-fi-LAH', trAshk: 't’fi-LOH', en: 'prayer' },
            { he: 'וַהֲבָאַת', tr: 'va-ha-va-AT', trAshk: 'va-ha-vo-AS', en: 'and bringing' },
            { he: 'שָׁלוֹם', tr: 'sha-LOM', trAshk: 'sho-LOM', en: 'peace' },
            { he: 'בֵּין', tr: 'bein', trAshk: 'bein', en: 'between' },
            { he: 'אָדָם', tr: 'a-DAM', trAshk: 'o-DOM', en: 'a person' },
            { he: 'לַחֲבֵרוֹ,', tr: 'la-cha-vei-RO', trAshk: 'la-cha-vei-RO', en: 'and his fellow' },
            { he: 'וּבֵין', tr: 'u-VEIN', trAshk: 'u-VEIN', en: 'and between' },
            { he: 'אִישׁ', tr: 'ish', trAshk: 'ish', en: 'a husband' },
            { he: 'לְאִשְׁתּוֹ,', tr: 'le-ish-TO', trAshk: 'l’ish-TO', en: 'and his wife' },
            { he: 'וְתַלְמוּד', tr: 've-tal-MUD', trAshk: 'v’tal-MUD', en: 'and study of' },
            { he: 'תּוֹרָה', tr: 'to-RAH', trAshk: 'to-ROH', en: 'Torah' },
            { he: 'כְּנֶגֶד', tr: 'ke-NE-ged', trAshk: 'k’NE-ged', en: 'equals' },
            { he: 'כֻּלָּם:', tr: 'ku-LAM', trAshk: 'ku-LOM', en: 'all of them' },
          ],
        },
      ],
    },
  ],
  sources: {
    hebrew: [
      {
        title: 'Sefaria — Siddur Ashkenaz, Weekday, Shacharit, Preparatory Prayers, Torah Blessings & Torah Study',
        url: 'https://www.sefaria.org/Siddur_Ashkenaz,_Weekday,_Shacharit,_Preparatory_Prayers,_Torah_Blessings',
        edition: 'The Metsudah siddur, 1981',
        license: 'CC-BY',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        notes:
          'Includes לַעֲסֹק בְּדִבְרֵי תוֹרָה (bht-1), וּבְפִי / וְצֶאֱצָאֵי עַמְּךָ בֵּית יִשְׂרָאֵל (bht-2, primary תוֹרָתֶךָ without inline alternate note), Birkat Kohanim verses (Num. 6:24–26, without intro/closing verses), and Eilu Devarim (Mishnah Peah 1:1 & Shabbat 127a, normalized וּבֵין). Sacred Name displayed as ה׳; meteg and masora cues omitted.',
      },
      {
        title: 'Sefaria — Siddur Edot HaMizrach, Preparatory Prayers, Torah Blessings (shared passages)',
        url: 'https://www.sefaria.org/Siddur_Edot_HaMizrach,_Preparatory_Prayers,_Torah_Blessings',
        edition: 'Shaliehsaboo Edition',
        license: 'CC0 1.0 Universal (Public Domain Dedication)',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        notes:
          'Third blessing (bht-3) and Birkat Kohanim verses (Num. 6:24–26) match verbatim and are reused from src/data/shared/birkat-hatorah-passages.ts.',
      },
    ],
    englishSentence: [
      {
        title: 'Sefaria — Siddur Ashkenaz, Torah Blessings & Torah Study (Eilu Devarim 2)',
        url: 'https://www.sefaria.org/Siddur_Ashkenaz,_Weekday,_Shacharit,_Preparatory_Prayers,_Torah_Blessings?ven=english|Sefaria_Community_Translation',
        edition: 'Sefaria Community Translation',
        license: 'CC0 1.0 Universal (Public Domain Dedication)',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        notes:
          'Used for bht-1, bht-2 (omitting the bracketed Edot HaMizrach phrase to match Ashkenaz Hebrew), bht-3 (reused from shared), and bht-eilu-2 (copyedited to match “father and mother”, “guests”, and “a bride”).',
      },
      {
        title: 'Sefaria — Siddur Ashkenaz, Torah Study (Eilu Devarim 1)',
        url: 'https://www.sefaria.org/Siddur_Ashkenaz,_Weekday,_Shacharit,_Preparatory_Prayers,_Torah_Study?ven=english|Translation_based_on_the_Metsudah_linear_siddur,_by_Avrohom_Davis,_1981',
        edition: 'Translation based on the Metsudah linear siddur, by Avrohom Davis, 1981',
        license: 'CC-BY',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        notes:
          'Used for bht-eilu-1 (Mishnah Peah 1:1), whose English slot is blank in Sefaria Community Translation; brackets removed and footnotes omitted.',
      },
    ],
    englishWordByWord: [
      {
        title: 'AI-generated (Ashkenaz)',
        notes:
          'Word-by-word English glosses generated by AI to align with the Ashkenaz Hebrew text for interlinear study and word-tap lookup.',
      },
    ],
    transliterationSentence: [
      {
        title: 'AI-generated (Ashkenaz & Sephardic)',
        notes:
          'Default Standard American Ashkenazi (“o”-style holam, ArtScroll/Metsudah convention) transliteration generated by AI from pointed Hebrew, plus optional Sephardic/Israeli transliteration.',
      },
    ],
    transliterationWordByWord: [
      {
        title: 'AI-generated (Ashkenaz & Sephardic)',
        notes:
          'Word-by-word Standard American Ashkenazi transliteration with stressed syllables capitalized, plus optional Sephardic/Israeli transliteration.',
      },
    ],
  },
  attribution:
    'Hebrew: Sefaria Siddur Ashkenaz (The Metsudah siddur, 1981, CC-BY, normalized); bht-3 & Birkat Kohanim reused from shared CC0 passages. English (Sentence): Sefaria Community Translation (CC0, copyedited) for blessings & bht-eilu-2; Metsudah linear siddur by Avrohom Davis, 1981 (CC-BY, edited) for bht-eilu-1. English (Word-by-Word) and Transliteration (Ashkenazi & Sephardic): AI-generated.',
};
