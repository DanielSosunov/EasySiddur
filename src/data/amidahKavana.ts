import type { PrayerSourceEntry, SegmentCondition } from '../types/prayer';

export type AmidahActId = 'praise' | 'requests' | 'thanks';

export type AmidahReaderMode = 'read' | 'kavana' | 'focus';

export type AmidahMotifId =
  | 'opening'
  | 'avot'
  | 'gevurot'
  | 'kedusha'
  | 'daat'
  | 'teshuvah'
  | 'selichah'
  | 'geulah'
  | 'refuah'
  | 'shanim'
  | 'galuyot'
  | 'din'
  | 'minim'
  | 'tzaddikim'
  | 'yerushalayim'
  | 'mashiach'
  | 'shema-koleinu'
  | 'retzei'
  | 'modim'
  | 'sim-shalom'
  | 'closing';

export interface AmidahSourceQuote {
  label: string;
  url: string;
  license: 'CC0' | 'Public Domain';
  quote: string;
  /** Original Hebrew PD excerpt when translated by AI into English */
  quoteHe?: string;
  /** Clearly discloses AI translation from a Hebrew Public Domain text */
  aiTranslated?: boolean;
}

export interface AmidahFurtherLink {
  label: string;
  url: string;
  license: 'Public Domain';
  note: string;
}

export interface AmidahSourceModalEntry {
  title: string;
  items: readonly AmidahSourceQuote[];
  furtherReading?: readonly AmidahFurtherLink[];
  note?: string;
}

const OC_5_1: AmidahSourceQuote = {
  label: 'Shulchan Arukh, Orach Chayim 5:1 · Sefaria Community Translation (Name normalized)',
  url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.5.1',
  license: 'CC0',
  quote:
    'One should have in mind the meaning of the words when reciting blessings. When articulating the Name (ה׳), one should have in mind the meaning of the Name as it is pronounced — Ado-NAI: that He is Lord over all. And one should have in mind the meaning of the Name as it is spelled (Yud-He): that He Was, Is, and Will Be. And when articulating the Name E-lo-HIM, have in mind that He is Strong, Omnipotent, and Master of all powers.',
};

const OC_113_1: AmidahSourceQuote = {
  label: 'Shulchan Arukh, Orach Chayim 113:1 · Sefaria Community Translation',
  url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.113.1',
  license: 'CC0',
  quote:
    'These are the blessings in which we bow: in Avot [the first blessing], [at the] beginning and end; in Hoda-a [the second-to-last blessing], [at the] beginning and end. And if one comes to bow at the end of every blessing or at its beginning, we teach [that person] that one does not bow, but in their [i.e. the blessings’] middles, one may bow.',
};

const OC_113_4: AmidahSourceQuote = {
  label: 'Shulchan Arukh, Orach Chayim 113:4 · Sefaria Community Translation',
  url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.113.4',
  license: 'CC0',
  quote:
    'One who is praying needs to bend until all the vertebrae in one’s spine stick out. One should not bow from one’s hips with one’s head remaining straight, rather one should also bow one’s head like a reed.',
};

const OC_113_5: AmidahSourceQuote = {
  label: 'Shulchan Arukh, Orach Chayim 113:5 · Sefaria Community Translation',
  url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.113.5',
  license: 'CC0',
  quote:
    'One should not bow so much that one’s mouth would be opposite the belt of one’s pants. If one is old or sick and cannot bow until [all the vertebrae in one’s spine] stick out, since one bends (i.e. lowers) one’s head, it is sufficient since it can be recognized that one wished to bow, but rather that [the lack of bowing] is on account of one’s pain.',
};

const OC_113_6: AmidahSourceQuote = {
  label: 'Shulchan Arukh, Orach Chayim 113:6 · Sefaria Community Translation',
  url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.113.6',
  license: 'CC0',
  quote:
    'When one bows, one should bow quickly and all at once. When one straightens up, one straightens gently, [with] one’s head [up] first and then afterwards, one’s body, so that it not be burdensome for oneself.',
};

const OC_113_7: AmidahSourceQuote = {
  label: 'Shulchan Arukh, Orach Chayim 113:7 · Sefaria Community Translation',
  url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.113.7',
  license: 'CC0',
  quote:
    'When one bows, one bows at [the word] "barukh" and when one straightens up, one straightens at the [Divine] Name.',
};

const OC_121_1: AmidahSourceQuote = {
  label: 'Shulchan Arukh, Orach Chayim 121:1 · Sefaria Community Translation',
  url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.121.1',
  license: 'CC0',
  quote: 'We bow in "Modim" ["We are thankful"] at the beginning [of it] and at the end.',
};

const MT_5_10: AmidahSourceQuote = {
  label: 'Mishneh Torah, Prayer 5:10 · trans. Moses Hyamson, 1937–1949',
  url: 'https://www.sefaria.org/Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.5.10',
  license: 'Public Domain',
  quote:
    'The worshiper bends the knees five times in every [Amidah] prayer, at the beginning and at the end of the first blessing; at the beginning and the end of the thanksgiving blessing (which begins "We thank Thee"); and after the conclusion of the prayer. ... When he bends the knees the first four times, he does so while uttering the word "Blessed" and resumes the erect posture at the word "O Lord."',
};

const BERAKHOT_34A_ACTS: AmidahSourceQuote = {
  label: 'Talmud Bavli, Berakhot 34a · trans. A. Cohen, 1921',
  url: 'https://www.sefaria.org/Berakhot.34a',
  license: 'Public Domain',
  quote:
    'For R. Hannina said : [When saying] the first three benedictions, he is like a slave recounting praise before his master ; [when saying] the middle benedictions, he is like a slave begging a reward from his master ; [when saying] the last three benedictions, he is like a slave who, receiving a reward from his master, takes his departure and goes away.',
};

export const AMIDAH_SOURCE_MODALS = {
  baruchAtah: {
    title: 'Kavana for the Divine Name (בָּרוּךְ אַתָּה ה׳)',
    items: [OC_5_1],
    furtherReading: [
      {
        label: 'Sha’ar HaKavanot, Sermons on the Intentions of Blessings (Hebrew)',
        url: 'https://www.sefaria.org/Shaar_HaKavanot,_Sermons_on_the_Intentions_of_Blessings.1',
        license: 'Public Domain',
        note: 'Kabbalistic intentions for the opening words of blessings (Hebrew PD only on Sefaria).',
      },
      {
        label: 'Kaf HaChayim on Orach Chayim 5 (Jerusalem, 1910–1933 · Hebrew)',
        url: 'https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.5',
        license: 'Public Domain',
        note: 'Edot HaMizrach synthesis on blessing kavana and Divine Names (Hebrew PD only).',
      },
    ],
    note: 'Shown once at the start of the Amidah (Avot opening) so it guides every blessing without repeating 20 times. The translator’s bracketed Sacred Name spellings in Sefaria Community Translation (not present in the original Hebrew of OC 5:1) are normalized to ה׳ / Ado-NAI / E-lo-HIM.',
  },
  bowing: {
    title: 'How & When to Bow (4 Bowing Points)',
    items: [OC_113_1, OC_113_4, OC_113_5, OC_113_6, OC_113_7, OC_121_1, MT_5_10],
    furtherReading: [
      {
        label: 'Kaf HaChayim on Orach Chayim 113 (Jerusalem, 1910–1933 · Hebrew)',
        url: 'https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.113',
        license: 'Public Domain',
        note: 'Edot HaMizrach halakha & details on bowing in the Amidah (Hebrew PD only).',
      },
    ],
    note: 'Bow at Baruch (Avot start, Avot end, Modim end) or at Modim (Modim start) — curving spine and head together quickly, not below belt level. Straighten gently at ה׳ (Ado-NAI), head first and then body. Only bow at these 4 points.',
  },
  acts: {
    title: 'The 3-Act Structure of the Amidah',
    items: [
      BERAKHOT_34A_ACTS,
      {
        label: 'Shulchan Arukh, Orach Chayim 112:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.112.1',
        license: 'CC0',
        quote:
          'One should not ask for one’s needs in the first three [blessings of the Amidah] nor in the final three. And this is specifically [regarding] the needs of the individual, but [for the] needs of the community, it is permitted.',
      },
    ],
    note: 'Act banner illustrations: AI-generated original line art created for Easy Siddur (no stock imagery, reference images, or third-party artwork used).',
  },
  generalReading: {
    title: 'General Hebrew Reading on the Amidah (Public Domain)',
    items: [],
    furtherReading: [
      {
        label: 'Seder HaYom, Kavanah of Amidah (Warsaw, 1876 · Hebrew)',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah',
        license: 'Public Domain',
        note: 'Full Sephardic kavana guide for the Amidah (Hebrew PD on Sefaria).',
      },
      {
        label: 'Sha’ar HaKavanot, Sermons on the Standing Prayer (Hebrew)',
        url: 'https://www.sefaria.org/Shaar_HaKavanot,_Sermons_on_the_Standing_Prayer.1',
        license: 'Public Domain',
        note: 'Arizal & R. Chaim Vital — foundational Edot HaMizrach Kabbalistic kavanot (Hebrew PD only).',
      },
      {
        label: 'Pri Etz Chaim, Gate of the Silent Prayer (Hebrew)',
        url: 'https://www.sefaria.org/Pri_Etz_Chaim,_Gate_of_the_Silent_Prayer.1',
        license: 'Public Domain',
        note: 'Concise Lurianic prayer-order companion (Hebrew PD only).',
      },
      {
        label: 'Abudarham, Weekday Prayers, Amidah (Lisbon, 1489 · Hebrew)',
        url: 'https://www.sefaria.org/Abudarham,_Weekday_Prayers,_Amidah',
        license: 'Public Domain',
        note: 'Classic commentary on the plain meaning and biblical roots of each blessing (Hebrew PD only).',
      },
    ],
  },
  opening: {
    title: 'Opening Posture: 3 Steps Back, 3 Forward & Stance',
    items: [
      {
        label: 'Kaf HaChayim on Orach Chayim 95:7 · Jerusalem, 1910–1933',
        url: 'https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.95.7',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'ועיין להרב בן א"ח זלה"ה פ\' בשלח או\' ג\' שכתב דגם אם הוא יושב רחוק ממקום שעומד בו להתפלל ילך תחלה למקום שעומד להתפלל בו ויחזור לאחוריו ג\' פסיעות ויחזור לאותו מקום שעומד בו בתפלה',
        quote:
          'And see the Ben Ish Chai (Parashat Beshalach 3), who wrote that even if one is seated far from the place where one stands to pray, one should first walk to that spot, step back three paces, and return forward to the place of prayer.',
      },
      {
        label: 'Kaf HaChayim on Orach Chayim 95:6 · Jerusalem, 1910–1933',
        url: 'https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.95.6',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'ילך לפניו ג\' פסיעות וכו\' דכתיב ג\' הגשות לתפלה, ויגש אברהם, ויגש יהודה, ויגש אליהו',
        quote:
          'Take three steps forward, corresponding to three times Scripture uses “and he drew near” (va-yigash) for prayer: Abraham, Judah, and Elijah.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 95:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.95.1',
        license: 'CC0',
        quote:
          'One should position one’s feet next to each other as though they are one, in order to imitate angels, as it written regarding them: “their feet were a straight foot” [(Ezekiel 1:7)], which is to say their feet appeared as one foot. (Some say when one stands to pray one should take three steps forward in the way of coming close and approaching a matter that must be done.) (Rokeach)',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 95:2 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.95.2',
        license: 'CC0',
        quote:
          'One should bend one’s head a little so that one’s eyes will be downwards to the ground and one should consider oneself as if one is standing in the Beit Hamikdash, and in one’s heart, one should direct [oneself] upward towards the heavens.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 95:3 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.95.3',
        license: 'CC0',
        quote:
          'One should place one’s hands over one’s heart, as if bound (i.e. as if connected), the right [hand] over the left, and stand like a servant before one’s teacher with terror, awe, and fear.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 101:2 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.101.2',
        license: 'CC0',
        quote:
          'And one should not only pray in one’s heart, but one must actually enunciate the words with one lips and let them be heard in a whisper tone by one’s own ears, [however] one should not let one’s voice be heard [fully during the Amidah].',
      },
      {
        label: 'Ben Ish Hai, Halachot 1st Year, Mishpatim 1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Ben_Ish_Hai,_Halachot_1st_Year,_Mishpatim.1',
        license: 'CC0',
        quote:
          'Since the greatness of prayer nourishes both the upper and lower worlds through it, as it is a pillar of the universe, and even to the upper worlds abundance will flow through it, therefore the Holy Zohar cautioned to pray quietly until even his own ears do not hear his voice.',
      },
    ],
    note: 'Edot HaMizrach nuances: (1) Stepping 3 steps forward appears in OC 95:1 as a parenthetical note citing the Rokeach; Kaf HaChayim (95:6–7) records the widespread Sephardic practice of stepping back 3 paces first, then forward 3. (2) Shulchan Arukh (OC 101:2) teaches whispering softly enough for your own ears to hear, while Ben Ish Hai notes the Zohar & Arizal custom of silent whispering so even your own ears do not hear.',
  },
  avot: {
    title: '1. Avot (Patriarchs)',
    items: [
      {
        label: 'Shulchan Arukh, Orach Chayim 101:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.101.1',
        license: 'CC0',
        quote:
          'One who prays [the Amidah] needs to direct one’s intention for all the blessings, but if one is not able to direct one’s intention during all of them, one should at least concentrate on the blessing of the forefathers [the first blessing of the Amidah].',
      },
      OC_113_1,
      {
        label: 'Shulchan Arukh, Orach Chayim 113:9 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.113.9',
        license: 'CC0',
        quote:
          'One may not add to the descriptions of the Holy One Who Is Blessed more than "The Great and the Mighty and the Awesome God". And this is specifically in the Prayer [i.e. Amidah], since one may not change the formulation that the Sages formulated.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'How do we know that the blessing of the Patriarchs should be said? Because it says, “Ascribe unto the Lord the sons of might” (Psalms 29:1).',
      },
    ],
  },
  gevurot: {
    title: '2. Gevurot (God’s Might)',
    items: [
      {
        label: 'Shulchan Arukh, Orach Chayim 114:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.114.1',
        license: 'CC0',
        quote:
          'We start to say "Who makes the wind blow and rain fall" in the second blessing in the Musaf prayer [i.e. Amidah] of the latter Yom Tov of "Chag" [the Sukkot-Shemini Atzeret holiday] (i.e. Shemini Atzeret), and we do not stop [saying it] until the Musaf prayer [i.e. Amidah] of the first Yom Tov of Pesach.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'And from where do we know that we say the blessing of mighty deeds? Because it says, “Ascribe unto the Lord glory and strength” (Psalms 29:1).',
      },
    ],
  },
  'kedushat-hashem': {
    title: '3. Kedushat HaShem (Holiness)',
    items: [
      OC_113_1,
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'And from where do we know that we say sanctifications? Because it says, “Ascribe unto the Lord the glory due His name, worship the Lord in the beauty of holiness.” (Psalms 29:2)',
      },
    ],
  },
  daat: {
    title: '4. Atah Chonen (Wisdom)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 3 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.3',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'שיתן לו שכל ודעת ישר יודע לכוין את הדרך אשר ילך בה ואיזו הדרך ישכון אור וידע למאוס ברע ולבחור בטוב ... ויסיים בה (ברוך חונן הדעת) כי היא אשר חנן לחכמים הקודמים דעה והשכל כיוסף בדורו ומשה בדורו ושלמה בדורו ורבי וכיוצא בהם בערך דורם',
        quote:
          'Ask that He grant you sound mind and upright knowledge to know which path to walk, where light dwells, and to reject evil and choose good... And conclude “Blessed... Who graciously bestows knowledge,” for He graced earlier sages with knowledge and insight—Joseph in his generation, Moses in his, Solomon in his, and Rabbi [Yehudah HaNasi] and those like them in theirs.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 115:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.115.1',
        license: 'CC0',
        quote:
          'Since humanity’s advantage over animals is understanding and intellect, they established the blessing of "Ata Chonein" as the first of the [the Amidah’s] middle [blessings] since if we do not have understanding, there is no [capacity for] prayer.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'What reason did they have for saying “understanding” after holiness? Because it says, “They shall sanctify the Holy One of Jacob and shall stand in awe of the God of Israel” (Isaiah 29:23), and next to this, “They also that err in spirit shall come to understanding” (Isaiah 29:24).',
      },
    ],
  },
  teshuvah: {
    title: '5. Hashivenu (Repentance)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 3 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.3',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'יחזירנו לדעת אחרת שלא נשוב עוד לכסלה ויקבל בחמלה תשובתנו כי ימינו פשוטה לקבל שבים וארך אפים הוא אפילו לרשעים ויסיים בה הרוצה בתשובה',
        quote:
          'Ask that He return us to a new mindset so we do not go back to folly, and accept our repentance with compassion—for His right hand is outstretched to receive those who return, and He is slow to anger even toward the wicked. And conclude “Who desires repentance.”',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'What reason did they have for saying “repentance” after “understanding”? Because it is written, “Understanding with their heart, they will repent and be healed” (Isaiah 6:10).',
      },
    ],
  },
  selichah: {
    title: '6. Selach Lanu (Forgiveness)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 4 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.4',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'צריך שבזמן שיזכור החטאים או המרדים צריך שיעלו על לבו החטאים או הפשעים בעצמם כולם או מקצתם כדי שיכנע לבו הערל ויכוין יותר בתפלתו ... ויסיים בה (חנון המרבה לסלוח) כי הוא המרבה עמנו מחילה וסליחה בכל יום',
        quote:
          'When mentioning missteps or rebellions, bring actual sins—all or some of them—to mind so the heart is humbled and focused in prayer... And conclude “Gracious One, Who abundantly pardons,” for He multiplies pardon and forgiveness for us every single day.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'If that is the reason, healing should be mentioned next to repentance? Do not think such a thing, since it is written, “And let him return to the Lord and He will have compassion upon him, and to our God, for He will abundantly forgive” (Isaiah 55:7).',
      },
    ],
  },
  geulah: {
    title: '7. Re’eh Na (Redemption)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 4 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.4',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'ראה נא. גאולה אחר סליחה כי אין לנו כח ואפשרות ללמוד התורה ולקיים המצות כראוי בהיותנו מוטבעים בבוץ רגלינו בתוך הגלות המר והנמהר הזה ... ומסיים בה (גואל ישראל) כי הוא אשר גאל את אבותינו ממצרים ומן הגליות והשעבודים אחרים והוא הגואל אותנו בכל יום ויום בהיותנו בגלות מכמה צרות צרורות',
        quote:
          'Redemption follows forgiveness because we lack strength to study Torah and fulfill mitzvot properly while weighed down in bitter exile... And conclude “Redeemer of Israel,” for He redeemed our ancestors from Egypt and other exiles, and redeems us every single day from countless pressing troubles.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'What reason did they have for saying redemption in the seventh blessing? Rava said: Because they [Israel] are destined to be redeemed in the seventh year [of the coming of the Messiah], therefore the mention of redemption was placed in the seventh blessing.',
      },
    ],
  },
  refuah: {
    title: '8. Refa’enu (Healing)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 5 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.5',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'והוא עיקר הכוונה לבקש מאת אלהינו ירפא אותנו רפואה שלמה כדי שנהיה סובלים ובריאים וחזקים לעסוק בתורה כראוי ולשמור כל המצות ... ומסיים בה (כי אל רופא נאמן ורחמן אתה) להיות כי הרפואה מאתו ובידו',
        quote:
          'The core intention is to ask our God to heal us completely so that we are strong and healthy to engage properly in Torah and keep all the commandments... And conclude affirming “a faithful and compassionate Healer,” for healing comes from Him and rests in His hand.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 119:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.119.1',
        license: 'CC0',
        quote:
          'If one wanted to add in any of the middle blessings, something similar the blessing, one may add. How so? If one had a sick person, one asks for mercy for [that person] in the blessing of "Refa’einu" ["Heal us"].',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'What was their reason for saying healing in the eighth blessing? R. Aha said: Because circumcision which requires healing is given for the eighth day, therefore it was placed in the eighth blessing.',
      },
    ],
  },
  shanim: {
    title: '9. Birkat HaShanim (Sustenance)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 6 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.6',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'וצריך לכוין לבקש מאת אלהינו יזמין לנו פרנסתינו ומזונותינו בנחת ולא בצער בהיתר ולא באיסור ... ומסיים בה (מברך השני\') כאש\' בירך שנתו של יצחק אע"ה מאה שערים',
        quote:
          'Intend to ask our God to provide our livelihood and food with ease rather than distress, through permitted means rather than forbidden ones... And conclude “Who blesses the years,” just as He blessed the year of Isaac our forefather a hundredfold.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 117:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.117.1',
        license: 'CC0',
        quote:
          '[Regarding] the Blessing of the Years: In the rainy season, one must say in [the blessing] - "And give dew and rain".',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 119:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.119.1',
        license: 'CC0',
        quote:
          'If one needs a livelihood, one may ask for it in the "Blessing of the Years".',
      },
    ],
  },
  'kibbutz-galuyot': {
    title: '10. Teka B’Shofar (Ingathering)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 7 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.7',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'ומסיים בה (מקבץ נדחי עמו ישראל) לכוין את אשר קבץ נדחי ישראל סבא אשר בניו מפוזרים ונדחים ממנו ... כולם קבצם לו כאחד ושמח בהם שמחה גדולה כן אנו מתחננים לאל ית\' ויתעלה שיקבץ נדחנו ופזורנו אשר בכל פאות העולם ונהיה לעם אחד',
        quote:
          'Conclude “Who assembles the dispersed of His people Israel”—picturing how God gathered the scattered sons of Israel our forefather (Joseph, Simeon, and Benjamin) together as one in great joy; so we plead that He gather all our dispersed from every corner of the earth into one people.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'What was their reason for saying the gathering of the exiles after the blessing of the years? Because it is written, “But you, O mountains of Israel, you shall shoot forth your branches and yield your fruit to your people Israel, for they are at hand to come” (Ezekiel 36:8).',
      },
    ],
  },
  din: {
    title: '11. Hashivah (Justice)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 8 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.8',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'אנו מתפללים שיבא אותו זמן שהתורה תתקיים כראוי ונדון בדיני התורה כראוי כדין וכשורה בלא פחד ואימה ... וחותם בה (מלך אוהב צדקה ומשפט) כי באמצעות המשפט והדין הוא מולך עלינו כי ה\' אוהב משפט',
        quote:
          'We pray for the time when Torah is upheld properly and we live by Torah justice without fear or dread... And seal with “King Who loves righteousness and justice,” for through justice and judgment He reigns over us, because the Lord loves justice.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 118:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.118.1',
        license: 'CC0',
        quote:
          '[The blessing of] "Hashiva Shofteinu" ["Restore our judges"] - one concludes it with [the words] "Melekh Ohev Tzedaka u’Mishpat" ["King, Lover of righteousness and justice"]. And between Rosh Hashana and Yom Kippur, one concludes with [the words] "Ha-Melekh Ha-Mishpat" ["The King of Justice"].',
      },
    ],
  },
  minim: {
    title: '12. LaMinim (Against Evil)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 9 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.9',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'אנו מתפללים על הרשעים והמבקשים עלינו רע שיעקרו ויאבדו מן העולם ... אבל בהכרתם מן העולם ובהתבטלם כל א\' על מקומו יבא בשלום ועוסק בתורה ואין פוצה פה',
        quote:
          'We pray that those who pursue evil against us be uprooted so that everyone can return peacefully to their place and study Torah without interference.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'And when judgment is visited on the wicked, apostates will cease, and presumptuous sinners are included with them, as it is written, “But the destruction of the transgressors and of the sinners shall be together, and they that forsake the Lord shall be consumed” (Isaiah 1:28).',
      },
    ],
  },
  tzaddikim: {
    title: '13. Al HaTzaddikim (The Righteous)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 9 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.9',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          '(ועלינו יהמו רחמיך) אע"פ שלא נהי\' מהמדרגות הנז\' אפ"ה עלינו יהמו רחמך לחוס עלינו לראות בצרותינו ותלאותינו ורחמנו',
        quote:
          '“And upon us may Your mercy be stirred” — even if we are not at the spiritual levels just listed (the righteous, the pious, the scholars, the righteous converts), still let Your mercy be stirred to look upon our hardships and have compassion on us.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'And when the transgressors have disappeared, the horn of the righteous will be exalted, as it is written, “All the horns of the wicked also will I cut off, but the horns of the righteous shall be exalted” (Psalms 95:11).',
      },
    ],
  },
  yerushalayim: {
    title: '14. Tishkon (Jerusalem)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 10 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.10',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'כשהשכינה תשכון בתוך ירושלים והבנין יהיה שלם כראוי יהיה שמחתנו שלמה בע"ה בשלמות וזה עיקר תפילתנו שתשוב השכינה למקומה כאשר בתחלה',
        quote:
          'When the Divine Presence dwells inside Jerusalem and its rebuilding is complete, our joy will be complete—this is the heart of our prayer: that the Divine Presence return to its place as at first.',
      },
      {
        label: 'Order of the Amidah · Megillah 17b · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.17b',
        license: 'CC0',
        quote:
          'And where is the horn of the righteous exalted? In Jerusalem, as it says, “Pray for the peace of Jerusalem, may they prosper that love you” (Psalms 122:6).',
      },
    ],
  },
  mashiach: {
    title: '15. Et Tzemach David (Mashiach)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 10 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.10',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'ואנו חותמים בה (מצמיח קרן ישועה) רמז לדוד שנמשח בקרן המשחה ומלכותו נמשכה לדור דורים',
        quote:
          'We conclude “Who causes the horn of salvation to sprout”—an allusion to David, who was anointed with a horn of oil and whose kingship endures for generations.',
      },
      {
        label: 'Order of the Amidah · Megillah 18a · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.18a',
        license: 'CC0',
        quote:
          'And when Jerusalem is built, David will come, as it says, “Afterwards the children of Israel shall return and seek the Lord their God, and David their king” (Hosea 3:5).',
      },
    ],
  },
  'shema-koleinu': {
    title: '16. Shema Koleinu (Hear Our Voice)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 11 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.11',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'ויגמור שומע תפלה כי הוא שומע תפלת כל פה בין ראוי בין אינו ראוי ... כי שערי דמעה לא ננעלו ולא תשוב ריקם',
        quote:
          'Conclude “Who hears prayer,” for He hears the prayer of every mouth—whether worthy or not... especially if one pleads in humility and tears, for the gates of tears are never locked and such a prayer does not return empty.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 119:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.119.1',
        license: 'CC0',
        quote:
          'And in [the blessing] of "Shomeya Tefilla" ["Who hears prayers"], one may ask for any of one’s needs, for it includes all the requests.',
      },
    ],
  },
  retzei: {
    title: '17. Retzei (Temple Service)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 12 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.12',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'ועכשיו שבהמ"ק חרב בעונותינו אנו מתפללים שיקבל תפלתנו במקום עבודה והעבודה השלמה ... וחותם בה (המחזיר שכינתו לציון) כי מובטחים אנו בישועתו שיחזור השכינה למקומה',
        quote:
          'Now that the Temple lies destroyed, we pray that He accept our prayer in place of the Temple service... And conclude “Who returns His Divine Presence to Zion,” trusting His promise to restore His Presence to its place.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 98:4 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.98.4',
        license: 'CC0',
        quote:
          'The prayer [i.e. Amidah] is in place of the sacrifice (korban), and therefore one must be careful that it resemble the sacrifice with respect to intention, and not let another thought mix in, similar to an unrelated thought which would nullify the sacred offerings.',
      },
    ],
  },
  modim: {
    title: '18. Modim (Thanksgiving)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 13 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.13',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'כי מה אנו ומה חיינו שנזכה לעמוד לפניו ולהתחנן אליו ולהודות לשמו הגדול ... ועושה עמנו נסים ונפלאות לאלפים ולרבבות שאין אנו מכירים בהם בכל עת ועונה ... כי הטוב שמך הטובות מצד שמך הגדול אשר להיטיב עם הכל ורחמיו על כל מעשיו',
        quote:
          'What are we and what is our life that we merit to stand before Him, plead before Him, and thank His great Name—for thousands upon thousands of miracles and wonders at every moment that we do not even recognize... “The Good is Your Name”: all goodness flows from Your great Name, which does good to all.',
      },
      OC_121_1,
    ],
  },
  'sim-shalom': {
    title: '19. Sim Shalom (Peace) & Amen',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 13 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.13',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'וחותם (המברך את עמו ישראל בשלום) כי השלום כולל הכל ובאמצעות השלום נזכה לכל ונתברך מהכל',
        quote:
          'Conclude “Who blesses His people Israel with peace,” for peace encompasses everything—through peace we merit everything and are blessed with everything.',
      },
      {
        label: 'Seder HaYom, Kavanah of Amidah 14 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.14',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'ויאמר אמן מפני שהיא סוף הברכות וראוי לו לקיים כל הכתוב לעיל כשטר מקוים שחותמים העדים בסופו כדי לקיים כל הכתוב לעיל',
        quote:
          'Say “Amen” because it is the end of the blessings, confirming everything said above like a validated document signed by witnesses at the bottom.',
      },
      {
        label: 'Order of the Amidah · Megillah 18a · Daf Shevui',
        url: 'https://www.sefaria.org/Megillah.18a',
        license: 'CC0',
        quote:
          'What was their reason for saying “give peace” after the priestly blessing? — Because it is written, “So they [the priests] shall put my name on the children of Israel, and [then] I shall bless them” (Numbers 6:27) and the blessing of the Holy One, blessed be He, is peace, as it says, “The Lord shall bless His people with peace” (Psalms 29:11).',
      },
    ],
  },
  closingText: {
    title: 'Elohai Netzor (Closing Prayer)',
    items: [
      {
        label: 'Seder HaYom, Kavanah of Amidah 17 · Warsaw, 1876',
        url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah.17',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'והענין שאנו מתפללים על הלשון ועל השפתים שהם אשר התפללנו בהם תפלתינו ... ואנו מתפללים שינצור לשוננו מכל דבר מרמה ושיהיו פינו ולשוננו מכוון עם לבנו',
        quote:
          'We pray for our tongue and lips—the very instruments with which we just prayed—asking God to guard our tongue from deceit and keep our mouth and tongue aligned with our heart.',
      },
      {
        label: 'Talmud Bavli, Berakhot 17a · trans. A. Cohen, 1921',
        url: 'https://www.sefaria.org/Berakhot.17a',
        license: 'Public Domain',
        quote:
          'Mar b. Kabina used to add at the conclusion of his prayer : O my God ! (Guard my tongue from evil and my lips from speaking guile ; and to such as curse me let my soul be dumb, yea, let my soul be unto all as the dust. Open my heart to Thy Torah, and let my soul pursue Thy commandments.',
      },
    ],
  },
  closingSteps: {
    title: 'Closing: 3 Steps Back & Bowing Left, Right, Center',
    items: [
      {
        label: 'Shulchan Arukh, Orach Chayim 123:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.123.1',
        license: 'CC0',
        quote:
          'One bows and steps three steps backwards, in a single bow. After one has stepped three steps, while still bowing, and before straightening up: when saying "oseh shalom bimromav", one turn one’s head to one’s left side; when saying "Hu ya-aseh shalom aleinu" - turn one’s head to one’s right side; and afterwards one bows deeply forward like a servant taking leave of his master.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 123:2 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.123.2',
        license: 'CC0',
        quote:
          'In the place that the three steps [backwards] are concluded, one should stand and not return to one’s place until the prayer leader reaches the Kedusha, or at least until the prayer leader begins to pray aloud.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 123:3 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.123.3',
        license: 'CC0',
        quote:
          'When one steps [backwards], one lifts [one’s] left foot first. And the distance of these steps is minimally that one places the big toe [of one foot] next to the heel [of the other foot]. And ideally, one should not take larger steps than this.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 123:4 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.123.4',
        license: 'CC0',
        quote: 'A person who adds to the three steps is considered haughty.',
      },
      {
        label: 'Mishneh Torah, Prayer 5:11 · trans. Moses Hyamson, 1937–1949',
        url: 'https://www.sefaria.org/Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.5.11',
        license: 'Public Domain',
        quote:
          'Why does the worshiper bow towards the left, first? Because his left corresponds to the right of the person whom he faces. And just as one who stands before a king bows to the king’s right and then to the king’s left, so the sages ordained that at the conclusion of the Amidah, the same etiquette should be observed as in taking leave of the royal presence.',
      },
    ],
  },
} as const satisfies Record<string, AmidahSourceModalEntry>;

export type AmidahSourceKey = keyof typeof AMIDAH_SOURCE_MODALS;

export interface AmidahSectionKavana {
  act?: AmidahActId;
  actLabel: string;
  motif: AmidahMotifId;
  focusLine: string;
  bowBadge?: string;
  sourceKey: AmidahSourceKey;
  conditionalNotes?: Partial<Record<SegmentCondition, string>>;
}

export const AMIDAH_SECTION_KAVANA: Readonly<Record<string, AmidahSectionKavana>> = {
  'amidah-opening': {
    actLabel: 'Preparation',
    motif: 'opening',
    bowBadge: '3 Back · 3 Forward',
    focusLine: 'Step back 3, then forward 3; stand feet together, right hand over left over your heart.',
    sourceKey: 'opening',
  },
  avot: {
    act: 'praise',
    actLabel: 'Praise · 1 of 3',
    motif: 'avot',
    bowBadge: 'Bow Start & End',
    focusLine: 'Focus on the God of Abraham, Isaac, and Jacob—our primary blessing of concentration.',
    sourceKey: 'avot',
    conditionalNotes: {
      'aseret-yemei': 'Zochreinu: Ask God to remember and inscribe us in the book of life.',
    },
  },
  gevurot: {
    act: 'praise',
    actLabel: 'Praise · 2 of 3',
    motif: 'gevurot',
    focusLine: 'Focus on God’s mighty deeds: sustaining the living and reviving the dead.',
    sourceKey: 'gevurot',
    conditionalNotes: {
      summer: 'Summer: Mention “Who causes the dew to fall” (Morid HaTal).',
      winter: 'Winter: Mention “Who causes the wind to blow and the rain to fall” (Mashiv HaRuach).',
      'aseret-yemei': 'Mi Chamocha: Ask the compassionate Father to remember His creatures for life.',
    },
  },
  'kedushat-hashem': {
    act: 'praise',
    actLabel: 'Praise · 3 of 3',
    motif: 'kedusha',
    focusLine: 'Stand still in awe of God’s holiness—do not bow here.',
    sourceKey: 'kedushat-hashem',
    conditionalNotes: {
      'aseret-yemei': 'Ten Days: Conclude “the Holy King” (HaMelech HaKadosh).',
    },
  },
  daat: {
    act: 'requests',
    actLabel: 'Requests · 1 of 13',
    motif: 'daat',
    focusLine: 'Ask for clear mind and discernment to reject evil and choose the right path.',
    sourceKey: 'daat',
    conditionalNotes: {
      'motzaei-shabbat': 'Atah Chonantanu: Acknowledge the distinction between Shabbat and the week.',
    },
  },
  teshuvah: {
    act: 'requests',
    actLabel: 'Requests · 2 of 13',
    motif: 'teshuvah',
    focusLine: 'Ask for a renewed heart to return—His right hand is open to receive us.',
    sourceKey: 'teshuvah',
  },
  selichah: {
    act: 'requests',
    actLabel: 'Requests · 3 of 13',
    motif: 'selichah',
    focusLine: 'Bring actual missteps to mind so the heart softens before a forgiving God.',
    sourceKey: 'selichah',
  },
  geulah: {
    act: 'requests',
    actLabel: 'Requests · 4 of 13',
    motif: 'geulah',
    focusLine: 'Ask God to free us from exile and daily distress so we can serve Him whole.',
    sourceKey: 'geulah',
  },
  refuah: {
    act: 'requests',
    actLabel: 'Requests · 5 of 13',
    motif: 'refuah',
    focusLine: 'Ask for complete healing so we have strength for Torah and mitzvot (add names here).',
    sourceKey: 'refuah',
  },
  shanim: {
    act: 'requests',
    actLabel: 'Requests · 6 of 13',
    motif: 'shanim',
    focusLine: 'Ask God for livelihood with ease, not distress, and through permitted means.',
    sourceKey: 'shanim',
    conditionalNotes: {
      summer: 'Summer: Ask for dews of favor, blessing, and benevolence.',
      winter: 'Winter: Ask for dew and rain for blessing across the earth.',
    },
  },
  'kibbutz-galuyot': {
    act: 'requests',
    actLabel: 'Requests · 7 of 13',
    motif: 'galuyot',
    focusLine: 'Ask God to gather our scattered people from every corner back into one.',
    sourceKey: 'kibbutz-galuyot',
  },
  din: {
    act: 'requests',
    actLabel: 'Requests · 8 of 13',
    motif: 'din',
    focusLine: 'Pray for the day Torah justice is upheld fairly without fear or sorrow.',
    sourceKey: 'din',
    conditionalNotes: {
      'aseret-yemei': 'Ten Days: Conclude “the King of Judgment” (HaMelech HaMishpat).',
    },
  },
  minim: {
    act: 'requests',
    actLabel: 'Requests · 9 of 13',
    motif: 'minim',
    focusLine: 'Ask that evil opposition end so people can live and learn Torah in peace.',
    sourceKey: 'minim',
  },
  tzaddikim: {
    act: 'requests',
    actLabel: 'Requests · 10 of 13',
    motif: 'tzaddikim',
    focusLine: 'Even if we fall short of the righteous, ask God’s mercy to rest upon us too.',
    sourceKey: 'tzaddikim',
  },
  yerushalayim: {
    act: 'requests',
    actLabel: 'Requests · 11 of 13',
    motif: 'yerushalayim',
    focusLine: 'Pray for the Divine Presence to return to Jerusalem and restore complete joy.',
    sourceKey: 'yerushalayim',
  },
  mashiach: {
    act: 'requests',
    actLabel: 'Requests · 12 of 13',
    motif: 'mashiach',
    focusLine: 'Ask God to restore David’s lasting kingship and bring salvation speedily.',
    sourceKey: 'mashiach',
  },
  'shema-koleinu': {
    act: 'requests',
    actLabel: 'Requests · 13 of 13',
    motif: 'shema-koleinu',
    focusLine: 'Add any personal plea here—sincere prayer and tears are never turned away.',
    sourceKey: 'shema-koleinu',
    conditionalNotes: {
      'fast-day': 'Aneinu: Ask God to be near and answer us on this fast day.',
    },
  },
  retzei: {
    act: 'thanks',
    actLabel: 'Thanks · 1 of 3',
    motif: 'retzei',
    focusLine: 'Ask God to accept this prayer in place of the Temple offering it represents.',
    sourceKey: 'retzei',
    conditionalNotes: {
      'rosh-chodesh': 'Ya’aleh V’yavo (Rosh Chodesh): Ask that our remembrance rise for good on this head of the month.',
      'chol-pesach': 'Ya’aleh V’yavo (Pesach): Ask that our remembrance rise for good on this Festival of Matzot.',
      'chol-sukkot': 'Ya’aleh V’yavo (Sukkot): Ask that our remembrance rise for good on this Festival of Sukkot.',
    },
  },
  modim: {
    act: 'thanks',
    actLabel: 'Thanks · 2 of 3',
    motif: 'modim',
    bowBadge: 'Bow Start & End',
    focusLine: 'Thank Him with humility for countless daily miracles we don’t even notice.',
    sourceKey: 'modim',
    conditionalNotes: {
      chanukah: 'Al HaNissim (Chanukah): Thank God for the Hasmonean victory and lighting the Temple lamps.',
      purim: 'Al HaNissim (Purim): Thank God for overturning Haman’s decree in the days of Mordechai and Esther.',
      'aseret-yemei': 'Uchtov: Ask that all children of the covenant be inscribed for a good life.',
    },
  },
  'sim-shalom': {
    act: 'thanks',
    actLabel: 'Thanks · 3 of 3',
    motif: 'sim-shalom',
    focusLine: 'Ask for peace—it holds every blessing—and seal it consciously with “Amen.”',
    sourceKey: 'sim-shalom',
    conditionalNotes: {
      'aseret-yemei': 'U’besefer Chaim: Ask to be remembered and inscribed for life, blessing, and peace.',
    },
  },
  'amidah-closing': {
    actLabel: 'Closing Prayer',
    motif: 'closing',
    focusLine: 'Ask God to guard your tongue and keep your mouth aligned with your heart.',
    sourceKey: 'closingText',
  },
};

export interface AmidahBaruchCue {
  kind: 'baruch-atah' | 'modim-bow';
  /** Shows the single OC 5:1 Name reminder once, on Avot opening */
  showNameAnchor?: boolean;
  /** Shows the exact word-by-word bow guide only on the 4 bowing points */
  bow?: boolean;
  bowLabel?: string;
  /** Distinct, sourced closing kavana from Seder HaYom (Hebrew PD, AI-translated) */
  sederHaYomCue?: string;
  sederHaYomSourceKey?: AmidahSourceKey;
  sederHaYomRefLabel?: string;
}

/**
 * Only renders inline ribbons where there is REAL, non-redundant kavana:
 * - Single `OC 5:1` Name reminder on `avot-1` (instead of repeating 20×)
 * - Exact bowing guide strictly on the 4 bowing points (`avot-1`, `avot-end`, `modim-1`, `modim-end`)
 * - Distinct closing-line kavanot sourced from `Seder HaYom, Kavanah of Amidah` (Warsaw, 1876, PD)
 */
export const AMIDAH_BARUCH_CUES: Readonly<Record<string, AmidahBaruchCue>> = {
  'avot-1': {
    kind: 'baruch-atah',
    showNameAnchor: true,
    bow: true,
    bowLabel: 'Bow 1 of 4',
  },
  'avot-end': {
    kind: 'baruch-atah',
    bow: true,
    bowLabel: 'Bow 2 of 4',
  },
  'daat-2': {
    kind: 'baruch-atah',
    sederHaYomCue: 'Recall how God gifted insight to Joseph, Moses, Solomon, and sages of every age.',
    sederHaYomSourceKey: 'daat',
    sederHaYomRefLabel: 'Seder HaYom .3',
  },
  'teshuvah-1': {
    kind: 'baruch-atah',
    sederHaYomCue: 'His right hand is outstretched to receive anyone who returns.',
    sederHaYomSourceKey: 'teshuvah',
    sederHaYomRefLabel: 'Seder HaYom .3',
  },
  'selichah-1': {
    kind: 'baruch-atah',
    sederHaYomCue: 'He multiplies pardon and forgiveness for us every single day.',
    sederHaYomSourceKey: 'selichah',
    sederHaYomRefLabel: 'Seder HaYom .4',
  },
  'geulah-1': {
    kind: 'baruch-atah',
    sederHaYomCue: 'The One who freed our ancestors from Egypt rescues us from pressing troubles daily.',
    sederHaYomSourceKey: 'geulah',
    sederHaYomRefLabel: 'Seder HaYom .4',
  },
  'refuah-1': {
    kind: 'baruch-atah',
    sederHaYomCue: 'All real healing comes from Him and rests in His hand.',
    sederHaYomSourceKey: 'refuah',
    sederHaYomRefLabel: 'Seder HaYom .5',
  },
  'shanim-summer': {
    kind: 'baruch-atah',
    sederHaYomCue: 'Ask Him to bless this year as He blessed Isaac’s year a hundredfold.',
    sederHaYomSourceKey: 'shanim',
    sederHaYomRefLabel: 'Seder HaYom .6',
  },
  'shanim-winter': {
    kind: 'baruch-atah',
    sederHaYomCue: 'Ask Him to bless this year as He blessed Isaac’s year a hundredfold.',
    sederHaYomSourceKey: 'shanim',
    sederHaYomRefLabel: 'Seder HaYom .6',
  },
  'galuyot-1': {
    kind: 'baruch-atah',
    sederHaYomCue: 'As Jacob rejoiced to gather Joseph, Simeon, and Benjamin, gather us as one people.',
    sederHaYomSourceKey: 'kibbutz-galuyot',
    sederHaYomRefLabel: 'Seder HaYom .7',
  },
  'din-end-regular': {
    kind: 'baruch-atah',
    sederHaYomCue: 'Through fair judgment and justice, God reigns over us as King.',
    sederHaYomSourceKey: 'din',
    sederHaYomRefLabel: 'Seder HaYom .8',
  },
  'mashiach-1': {
    kind: 'baruch-atah',
    sederHaYomCue: '“Horn of salvation” recalls David, anointed with a horn of oil for generations.',
    sederHaYomSourceKey: 'mashiach',
    sederHaYomRefLabel: 'Seder HaYom .10',
  },
  'shema-koleinu-end': {
    kind: 'baruch-atah',
    sederHaYomCue: 'He hears every mouth—worthy or not—and the gates of tears are never locked.',
    sederHaYomSourceKey: 'shema-koleinu',
    sederHaYomRefLabel: 'Seder HaYom .11',
  },
  'retzei-end': {
    kind: 'baruch-atah',
    sederHaYomCue: 'Trust His promise to return His Presence to Zion.',
    sederHaYomSourceKey: 'retzei',
    sederHaYomRefLabel: 'Seder HaYom .12',
  },
  'modim-1': {
    kind: 'modim-bow',
    bow: true,
    bowLabel: 'Bow 3 of 4',
  },
  'modim-end': {
    kind: 'baruch-atah',
    bow: true,
    bowLabel: 'Bow 4 of 4',
    sederHaYomCue: 'All goodness flows from Your great Name, which does good to all.',
    sederHaYomSourceKey: 'modim',
    sederHaYomRefLabel: 'Seder HaYom .13',
  },
  'sim-shalom-end': {
    kind: 'baruch-atah',
    sederHaYomCue: 'Peace encompasses everything; afterward, seal every blessing with “Amen” like a signed witness.',
    sederHaYomSourceKey: 'sim-shalom',
    sederHaYomRefLabel: 'Seder HaYom .13–14',
  },
};

export interface AmidahActMeta {
  id: AmidahActId;
  title: string;
  range: string;
  firstSectionId: string;
  subtitle: string;
  bannerSrc: string;
  bannerAlt: string;
}

export const AMIDAH_KAVANA_FOOTER_SOURCES: readonly PrayerSourceEntry[] = [
  {
    title: 'Sefaria — Shulchan Arukh, Orach Chayim (5:1, 95, 98:4, 101, 112–115, 117–119, 121, 123)',
    url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.5.1',
    edition: 'Sefaria Community Translation',
    license: 'CC0 1.0 Universal (Public Domain Dedication)',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    notes:
      'Used for Divine Name kavana (OC 5:1, bracketed Name spellings normalized to ה׳ / Ado-NAI / E-lo-HIM), opening/closing posture, and blessing halakha.',
  },
  {
    title: 'Sefaria — Ben Ish Hai, Halachot 1st Year, Mishpatim 1',
    url: 'https://www.sefaria.org/Ben_Ish_Hai,_Halachot_1st_Year,_Mishpatim.1',
    edition: 'Sefaria Community Translation',
    license: 'CC0 1.0 Universal (Public Domain Dedication)',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    title: 'Sefaria — Talmud Bavli, Megillah 17b–18a',
    url: 'https://www.sefaria.org/Megillah.17b',
    edition: 'Daf Shevui',
    license: 'CC0 1.0 Universal (Public Domain Dedication)',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    title: 'Sefaria — Talmud Bavli, Berakhot 17a & 34a',
    url: 'https://www.sefaria.org/Berakhot.34a',
    edition: 'trans. A. Cohen, 1921',
    license: 'Public Domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
  {
    title: 'Sefaria — Mishneh Torah, Prayer 5:10–11',
    url: 'https://www.sefaria.org/Mishneh_Torah,_Prayer_and_the_Priestly_Blessing.5.10',
    edition: 'trans. Moses Hyamson, 1937–1949',
    license: 'Public Domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
  {
    title: 'Sefaria — Seder HaYom, Kavanah of Amidah (Hebrew)',
    url: 'https://www.sefaria.org/Seder_HaYom,_Kavanah_of_Amidah',
    edition: 'Warsaw, 1876',
    license: 'Public Domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    notes: 'Hebrew excerpts shown verbatim; accompanying English translations are AI-translated from Hebrew PD.',
  },
  {
    title: 'Sefaria — Kaf HaChayim on Orach Chayim (5, 95:6–7, 113 · Hebrew)',
    url: 'https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.95.6',
    edition: 'Jerusalem, 1910–1933',
    license: 'Public Domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    notes: 'Hebrew excerpts shown verbatim; accompanying English translations are AI-translated from Hebrew PD.',
  },
  {
    title: 'Further Hebrew reading links: Sha’ar HaKavanot, Pri Etz Chaim & Abudarham',
    url: 'https://www.sefaria.org/Shaar_HaKavanot,_Sermons_on_the_Standing_Prayer.1',
    edition: 'Public Domain Hebrew editions on Sefaria (Abudarham, Lisbon 1489)',
    license: 'Public Domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
];

export const AMIDAH_ACT_META: Readonly<Record<AmidahActId, AmidahActMeta>> = {
  praise: {
    id: 'praise',
    title: 'Act I · Praise',
    range: 'Blessings 1–3',
    firstSectionId: 'avot',
    subtitle: 'Like a servant recounting praise before the King (Berakhot 34a).',
    bannerSrc: '/images/amidah-act-praise.jpg',
    bannerAlt: 'Minimalist brass line-art illustration of Jerusalem limestone arches at sunrise',
  },
  requests: {
    id: 'requests',
    title: 'Act II · Requests',
    range: 'Blessings 4–16',
    firstSectionId: 'daat',
    subtitle: 'Like a servant humbly asking for personal and national needs (Berakhot 34a).',
    bannerSrc: '/images/amidah-act-requests.jpg',
    bannerAlt: 'Minimalist brass line-art illustration of olive branches, dewdrop vessel, and wheat stems',
  },
  thanks: {
    id: 'thanks',
    title: 'Act III · Thanks',
    range: 'Blessings 17–19',
    firstSectionId: 'retzei',
    subtitle: 'Like a servant giving thanks and preparing to take leave (Berakhot 34a).',
    bannerSrc: '/images/amidah-act-thanks.jpg',
    bannerAlt: 'Minimalist brass line-art illustration of a quiet Jerusalem stone courtyard archway with soft golden light',
  },
};
