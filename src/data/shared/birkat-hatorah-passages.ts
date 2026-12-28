import type { PrayerSegment } from '../../types/prayer';

export const BIRKAT_HATORAH_BLESSING_3_SEG: PrayerSegment = {
  id: 'bht-3',
  tr: 'Ba-RUCH a-TAH A-do-NAI, E-lo-HEI-nu ME-lech ha-o-LAM, a-SHER ba-CHAR BA-nu mi-kol ha-a-MIM ve-na-TAN LA-nu et to-ra-TO. Ba-RUCH a-TAH A-do-NAI, no-TEN ha-to-RAH.',
  en: 'Blessed are You, Hashem, King of the Universe, Who chose us from all the nations and gave us His Torah. Blessed are You, Hashem, Who gives the Torah.',
  words: [
    { he: 'בָּרוּךְ', tr: 'ba-RUCH', en: 'Blessed' },
    { he: 'אַתָּה', tr: 'a-TAH', en: 'are You' },
    { he: 'ה׳,', tr: 'A-do-NAI', en: 'Hashem' },
    { he: 'אֱלֹהֵינוּ', tr: 'E-lo-HEI-nu', en: 'our God' },
    { he: 'מֶלֶךְ', tr: 'ME-lech', en: 'King of' },
    { he: 'הָעוֹלָם,', tr: 'ha-o-LAM', en: 'the Universe' },
    { he: 'אֲשֶׁר', tr: 'a-SHER', en: 'Who' },
    { he: 'בָּחַר', tr: 'ba-CHAR', en: 'chose' },
    { he: 'בָּנוּ', tr: 'BA-nu', en: 'us' },
    {
      he: 'מִכָּל־הָעַמִּים',
      tr: 'mi-kol ha-a-MIM',
      en: 'from all the nations',
    },
    { he: 'וְנָתַן', tr: 've-na-TAN', en: 'and gave' },
    { he: 'לָנוּ', tr: 'LA-nu', en: 'us' },
    { he: 'אֶת־תּוֹרָתוֹ.', tr: 'et to-ra-TO', en: 'His Torah' },
    { he: 'בָּרוּךְ', tr: 'ba-RUCH', en: 'Blessed' },
    { he: 'אַתָּה', tr: 'a-TAH', en: 'are You' },
    { he: 'ה׳,', tr: 'A-do-NAI', en: 'Hashem' },
    { he: 'נוֹתֵן', tr: 'no-TEN', en: 'Who gives' },
    { he: 'הַתּוֹרָה:', tr: 'ha-to-RAH', en: 'the Torah' },
  ],
};

export const BIRKAT_KOHANIM_INTRO_SEG: PrayerSegment = {
  id: 'bht-kohanim-intro',
  sourceRef: 'Numbers 6:22–23',
  tr: 'Vay-da-BER A-do-NAI el mo-SHEH lei-MOR: Da-BER el a-ha-RON ve-el ba-NAV lei-MOR, koh te-va-re-CHU et be-NEI yis-ra-EL, a-MOR la-HEM.',
  en: 'Hashem spoke to Moses, saying: Speak to Aaron and to his sons, saying: So shall you bless the children of Israel; say to them:',
  words: [
    { he: 'וַיְדַבֵּר', tr: 'vay-da-BER', en: 'and spoke' },
    { he: 'ה׳', tr: 'A-do-NAI', en: 'Hashem' },
    { he: 'אֶל־מֹשֶׁה', tr: 'el mo-SHEH', en: 'to Moses' },
    { he: 'לֵּאמֹר:', tr: 'lei-MOR', en: 'saying' },
    { he: 'דַּבֵּר', tr: 'da-BER', en: 'Speak' },
    { he: 'אֶל־אַהֲרֹן', tr: 'el a-ha-RON', en: 'to Aaron' },
    { he: 'וְאֶל־בָּנָיו', tr: 've-el ba-NAV', en: 'and to his sons' },
    { he: 'לֵאמֹר,', tr: 'lei-MOR', en: 'saying' },
    { he: 'כֹּה', tr: 'koh', en: 'thus' },
    { he: 'תְבָרְכוּ', tr: 'te-va-re-CHU', en: 'shall you bless' },
    { he: 'אֶת־בְּנֵי', tr: 'et be-NEI', en: 'the children of' },
    { he: 'יִשְׂרָאֵל,', tr: 'yis-ra-EL', en: 'Israel' },
    { he: 'אָמוֹר', tr: 'a-MOR', en: 'say' },
    { he: 'לָהֶם:', tr: 'la-HEM', en: 'to them' },
  ],
};

export const BIRKAT_KOHANIM_VERSES: PrayerSegment[] = [
  {
    id: 'bht-kohanim-1',
    sourceRef: 'Numbers 6:24',
    tr: 'Ye-va-rech-CHA A-do-NAI ve-yish-me-RE-cha.',
    en: 'May Hashem bless you and guard you.',
    words: [
      { he: 'יְבָרֶכְךָ', tr: 'ye-va-rech-CHA', en: 'may He bless you' },
      { he: 'ה׳', tr: 'A-do-NAI', en: 'Hashem' },
      { he: 'וְיִשְׁמְרֶךָ:', tr: 've-yish-me-RE-cha', en: 'and guard you' },
    ],
  },
  {
    id: 'bht-kohanim-2',
    sourceRef: 'Numbers 6:25',
    tr: 'Ya-ER A-do-NAI pa-NAV ei-LEI-cha vi-chu-NE-ka.',
    en: 'May Hashem illuminate His countenance upon you and be gracious to you.',
    words: [
      { he: 'יָאֵר', tr: 'ya-ER', en: 'may He illuminate' },
      { he: 'ה׳', tr: 'A-do-NAI', en: 'Hashem' },
      { he: 'פָּנָיו', tr: 'pa-NAV', en: 'His countenance' },
      { he: 'אֵלֶיךָ', tr: 'ei-LEI-cha', en: 'upon you' },
      { he: 'וִיחֻנֶּךָּ:', tr: 'vi-chu-NE-ka', en: 'and be gracious to you' },
    ],
  },
  {
    id: 'bht-kohanim-3',
    sourceRef: 'Numbers 6:26',
    tr: 'Yi-SA A-do-NAI pa-NAV ei-LEI-cha ve-ya-SEM le-CHA sha-LOM.',
    en: 'May Hashem lift His countenance toward you and give you peace.',
    words: [
      { he: 'יִשָּׂא', tr: 'yi-SA', en: 'may He lift' },
      { he: 'ה׳', tr: 'A-do-NAI', en: 'Hashem' },
      { he: 'פָּנָיו', tr: 'pa-NAV', en: 'His countenance' },
      { he: 'אֵלֶיךָ', tr: 'ei-LEI-cha', en: 'toward you' },
      { he: 'וְיָשֵׂם', tr: 've-ya-SEM', en: 'and place (give)' },
      { he: 'לְךָ', tr: 'le-CHA', en: 'to you' },
      { he: 'שָׁלוֹם:', tr: 'sha-LOM', en: 'peace' },
    ],
  },
];

export const BIRKAT_KOHANIM_END_SEG: PrayerSegment = {
  id: 'bht-kohanim-end',
  sourceRef: 'Numbers 6:27',
  tr: 'Ve-sa-MU et she-MI al be-NEI yis-ra-EL, va-a-NI a-va-re-CHEM.',
  en: 'They shall place My Name upon the children of Israel, and I will bless them.',
  words: [
    { he: 'וְשָׂמוּ', tr: 've-sa-MU', en: 'and they shall place' },
    { he: 'אֶת־שְׁמִי', tr: 'et she-MI', en: 'My Name' },
    { he: 'עַל־בְּנֵי', tr: 'al be-NEI', en: 'upon the children of' },
    { he: 'יִשְׂרָאֵל,', tr: 'yis-ra-EL', en: 'Israel' },
    { he: 'וַאֲנִי', tr: 'va-a-NI', en: 'and I' },
    { he: 'אֲבָרְכֵם:', tr: 'a-va-re-CHEM', en: 'will bless them' },
  ],
};
