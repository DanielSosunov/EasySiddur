export interface AshreiSourceRef {
  label: string;
  url: string;
  license: 'CC0' | 'Public Domain';
}

export const ASHREI_SOURCES = {
  overview: {
    title: 'What Is Ashrei?',
    refs: [
      {
        label: 'Talmud Bavli, Berakhot 4b — why it is called Ashrei (Ps. 84:5), recited 3× daily, and why Nun (נ) is skipped and caught by Samekh (ס)',
        url: 'https://www.sefaria.org/Berakhot.4b',
        license: 'Public Domain',
      },
      {
        label: 'Talmud Bavli, Berakhot 32b — pausing before prayer (Ps. 84:5)',
        url: 'https://www.sefaria.org/Berakhot.32b',
        license: 'Public Domain',
      },
      {
        label: 'Shulchan Aruch, Orach Chayim 51:8 — recite at a pleasant, unhurried pace',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.51.8',
        license: 'CC0',
      },
      {
        label: 'Abudarham, Weekday Prayers, Post Amidah 6 — alphabetic acrostic praises God with every sound of speech',
        url: 'https://www.sefaria.org/Abudarham,_Weekday_Prayers,_Post_Amidah.6',
        license: 'Public Domain',
      },
      {
        label: 'Rashi on Psalms 145:14 — Hebrew (Sefaria Vocalized Edition)',
        url: 'https://www.sefaria.org/Rashi_on_Psalms.145.14',
        license: 'CC0',
      },
      {
        label: 'Ibn Ezra on Psalms 145 — plain-meaning commentary (Sefaria Community Translation)',
        url: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145',
        license: 'CC0',
      },
      {
        label: 'Radak on Psalms 145 — plain-meaning commentary (Sefaria Community Translation)',
        url: 'https://www.sefaria.org/Radak_on_Psalms.145',
        license: 'CC0',
      },
    ],
  },
  focus: {
    title: 'When to Focus: Poteach Et Yadecha (v. 16)',
    refs: [
      {
        label: 'Shulchan Arukh, Orach Chayim 51:7 — focus on v. 16; repeat this verse if missed',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.51.7',
        license: 'CC0',
      },
      {
        label: 'Kaf HaChayim, Orach Chayim 51:34 — primary kavana is understanding the plain words',
        url: 'https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.51',
        license: 'Public Domain',
      },
      {
        label: 'Zohar, Terumah 46:499 — “satisfies the will” means gratitude & intention (Soncino 1933)',
        url: 'https://www.sefaria.org/Zohar,_Terumah.46.499',
        license: 'Public Domain',
      },
    ],
  },
} as const satisfies Record<string, { title: string; refs: readonly AshreiSourceRef[] }>;

export type AshreiSourceKey = keyof typeof ASHREI_SOURCES;

export interface AshreiSimpleVerse {
  segmentId: string;
  verseNum: number;
  letter: string;
  letterName: string;
  /** Verbatim quote from a verified CC0 / Public Domain English source on Sefaria (no AI shortening or paraphrasing) */
  kavana: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const ASHREI_SIMPLE_VERSES: readonly AshreiSimpleVerse[] = [
  {
    segmentId: 'ps145-1',
    verseNum: 1,
    letter: 'א',
    letterName: 'Alef',
    kavana: "I will extol You: With speech and with the faith of the heart. And he mentioned 'the King': For He is the King in truth, and this is the foundation of all this praise.",
    sourceLabel: 'Ibn Ezra on Ps. 145:1 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.1',
  },
  {
    segmentId: 'ps145-2',
    verseNum: 2,
    letter: 'ב',
    letterName: 'Bet',
    kavana: 'Every day I will bless Thee: In this world. And I will praise Thy name for ever and ever: In the World to Come.',
    sourceLabel: 'Radak on Ps. 145:2 · CC0',
    sourceUrl: 'https://www.sefaria.org/Radak_on_Psalms.145.2',
  },
  {
    segmentId: 'ps145-3',
    verseNum: 3,
    letter: 'ג',
    letterName: 'Gimel',
    kavana: 'Even if one says, "I will magnify and praise Him," He is already great and praised beyond all praises to the extent that: And his greatness is unsearchable: A person cannot comprehend it through much investigation, for it is unsearchable. Nevertheless, a person should praise Him according to their understanding.',
    sourceLabel: 'Radak on Ps. 145:3 · CC0',
    sourceUrl: 'https://www.sefaria.org/Radak_on_Psalms.145.3',
  },
  {
    segmentId: 'ps145-4',
    verseNum: 4,
    letter: 'ד',
    letterName: 'Dalet',
    kavana: 'Since one generation passes away and another comes, the departing generation should recount to the next generation the wondrous deeds and mighty acts they witnessed during their lifetimes. Thus, the next generation will praise Him for what was told to them about the past and for what they will witness in their own time.',
    sourceLabel: 'Radak on Ps. 145:4 · CC0',
    sourceUrl: 'https://www.sefaria.org/Radak_on_Psalms.145.4',
  },
  {
    segmentId: 'ps145-5',
    verseNum: 5,
    letter: 'ה',
    letterName: 'He',
    kavana: 'The generations will declare Your mighty acts that are seen, and I will speak of them with my heart.',
    sourceLabel: 'Ibn Ezra on Ps. 145:5 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.5',
  },
  {
    segmentId: 'ps145-6',
    verseNum: 6,
    letter: 'ו',
    letterName: 'Vav',
    kavana: 'These generations will tell of the awesome things that You did before their eyes, such as the signs of Egypt and the other awesome wonders; but I will tell them of Your greatness, which is the greatness of Your glory, perhaps they will understand.',
    sourceLabel: 'Ibn Ezra on Ps. 145:6 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.6',
  },
  {
    segmentId: 'ps145-7',
    verseNum: 7,
    letter: 'ז',
    letterName: 'Zayin',
    kavana: "If a king is good, every person will utter his goodness, and therefore comes 'Your abundant goodness.'",
    sourceLabel: 'Ibn Ezra on Ps. 145:7 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.7',
  },
  {
    segmentId: 'ps145-8',
    verseNum: 8,
    letter: 'ח',
    letterName: 'Chet',
    kavana: 'Gracious: To save the one who cries to Him. And compassionate: To guard His servant, that he not stumble.',
    sourceLabel: 'Ibn Ezra on Ps. 145:8 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.8',
  },
  {
    segmentId: 'ps145-9',
    verseNum: 9,
    letter: 'ט',
    letterName: 'Tet',
    kavana: "No king can be good except to a few people, but God alone is good to all. Also, a king can have mercy only on his beloved servants, but God alone, 'His mercies are over all His works.'",
    sourceLabel: 'Ibn Ezra on Ps. 145:9 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.9',
  },
  {
    segmentId: 'ps145-10',
    verseNum: 10,
    letter: 'י',
    letterName: 'Yod',
    kavana: 'Behold, all Your works shall praise You, for so You are; and Your pious ones will give still more thanks to You.',
    sourceLabel: 'Ibn Ezra on Ps. 145:10 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.10',
  },
  {
    segmentId: 'ps145-11',
    verseNum: 11,
    letter: 'כ',
    letterName: 'Kaf',
    kavana: 'And what is the blessing of Your pious ones? That they will teach the glory of Your kingdom to those who have not known You.',
    sourceLabel: 'Ibn Ezra on Ps. 145:11 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.11',
  },
  {
    segmentId: 'ps145-12',
    verseNum: 12,
    letter: 'ל',
    letterName: 'Lamed',
    kavana: 'And just as they bless and acknowledge among themselves, so they should make known to the sons of men Your mighty acts, which they do not know, and the glorious majesty of Your kingdom.',
    sourceLabel: 'Radak on Ps. 145:12 · CC0',
    sourceUrl: 'https://www.sefaria.org/Radak_on_Psalms.145.12',
  },
  {
    segmentId: 'ps145-13',
    verseNum: 13,
    letter: 'מ',
    letterName: 'Mem',
    kavana: 'Every kingdom will cease, but the kingdom of God stands forever.',
    sourceLabel: 'Ibn Ezra on Ps. 145:13 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.13',
  },
  {
    segmentId: 'ps145-14',
    verseNum: 14,
    letter: 'ס',
    letterName: 'Samekh',
    kavana: 'Every king brings this one low and raises that one up; he upholds this one and that one falls, for he is not able to uphold and raise up all. But God alone upholds all.',
    sourceLabel: 'Ibn Ezra on Ps. 145:14 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.14',
  },
  {
    segmentId: 'ps145-15',
    verseNum: 15,
    letter: 'ע',
    letterName: 'Ayin',
    kavana: "The peoples of the king's provinces sustain the king, but God alone sustains all, 'to give' to each one of them 'their food in its season.'",
    sourceLabel: 'Ibn Ezra on Ps. 145:15 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.15',
  },
  {
    segmentId: 'ps145-16',
    verseNum: 16,
    letter: 'פ',
    letterName: 'Pe',
    kavana: 'One should focus one\'s heart during the verse "You open Your hand..." and if he does not focus then he must return and say the verse again.',
    sourceLabel: 'Shulchan Aruch OC 51:7 · CC0',
    sourceUrl: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.51.7',
  },
  {
    segmentId: 'ps145-17',
    verseNum: 17,
    letter: 'צ',
    letterName: 'Tzadi',
    kavana: "If someone argues, why does He feed one with wheat and another with barley? Here is the answer: because He knows what is good for them, for He created them and knows their nature, like a physician who orders each person to eat what is good for him. Moreover, whatever God gives is by way of lovingkindness, for it is not an obligation upon Him; therefore, 'and kind.'",
    sourceLabel: 'Ibn Ezra on Ps. 145:17 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.17',
  },
  {
    segmentId: 'ps145-18',
    verseNum: 18,
    letter: 'ק',
    letterName: 'Qof',
    kavana: 'God is close to all who call Him. From whichever people that they may be, provided that they call Him in truth in mouth and heart are equal.',
    sourceLabel: 'Radak on Ps. 145:18 · CC0',
    sourceUrl: 'https://www.sefaria.org/Radak_on_Psalms.145.18',
  },
  {
    segmentId: 'ps145-19',
    verseNum: 19,
    letter: 'ר',
    letterName: 'Resh',
    kavana: "It is enough for one who fears the king that the king do him no harm, but God 'will fulfill the desire of those who fear Him.'",
    sourceLabel: 'Ibn Ezra on Ps. 145:19 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.19',
  },
  {
    segmentId: 'ps145-20',
    verseNum: 20,
    letter: 'ש',
    letterName: 'Shin',
    kavana: 'If trouble comes to those who fear Him, He will save them; but those who love Him, He will preserve them, so that no evil will come upon them. But all the wicked He will destroy: At the last, for their end is destruction.',
    sourceLabel: 'Ibn Ezra on Ps. 145:20 · CC0',
    sourceUrl: 'https://www.sefaria.org/Ibn_Ezra_on_Psalms.145.20',
  },
  {
    segmentId: 'ps145-21',
    verseNum: 21,
    letter: 'ת',
    letterName: 'Tav',
    kavana: 'When I come to life with the dead, then my mouth shall speak the praise of the Lord, and then all flesh will bless His holy name.',
    sourceLabel: 'Radak on Ps. 145:21 · CC0',
    sourceUrl: 'https://www.sefaria.org/Radak_on_Psalms.145.21',
  },
];
