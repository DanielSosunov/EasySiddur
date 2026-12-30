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
        label: 'Talmud Bavli, Berakhot 4b — why it is called Ashrei (Ps. 84:5) & recited 3× daily',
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
  alphabet: {
    title: 'The א–ת Acrostic & Missing נ',
    refs: [
      {
        label: 'Talmud Bavli, Berakhot 4b — why Nun (נ) is skipped and caught by Samekh (ס)',
        url: 'https://www.sefaria.org/Berakhot.4b',
        license: 'Public Domain',
      },
      {
        label: 'Rashi on Psalms 145:14 — Hebrew (Sefaria Vocalized Edition)',
        url: 'https://www.sefaria.org/Rashi_on_Psalms.145.14',
        license: 'CC0',
      },
      {
        label: 'Ibn Ezra & Radak on Psalms 145 — plain-meaning verse summaries (Sefaria Community Translation)',
        url: 'https://www.sefaria.org/Psalms.145',
        license: 'CC0',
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
  /** One short, prayable kavana line anchored to verified CC0/PD pshat sources */
  kavana: string;
}

export const ASHREI_SIMPLE_VERSES: readonly AshreiSimpleVerse[] = [
  { segmentId: 'ps145-1', verseNum: 1, letter: 'א', letterName: 'Alef', kavana: 'No requests here — just pure praise of the true King with voice and heart.' },
  { segmentId: 'ps145-2', verseNum: 2, letter: 'ב', letterName: 'Bet', kavana: 'Today’s daily blessing connects us to praising God forever.' },
  { segmentId: 'ps145-3', verseNum: 3, letter: 'ג', letterName: 'Gimel', kavana: 'Stand in humility: God is always greater than anything words can capture.' },
  { segmentId: 'ps145-4', verseNum: 4, letter: 'ד', letterName: 'Dalet', kavana: 'No single lifetime can tell it all, so each generation passes it to the next.' },
  { segmentId: 'ps145-5', verseNum: 5, letter: 'ה', letterName: 'He', kavana: 'Take a quiet moment to notice one real wonder in your own life.' },
  { segmentId: 'ps145-6', verseNum: 6, letter: 'ו', letterName: 'Vav', kavana: 'Community awe and your personal story praise God together.' },
  { segmentId: 'ps145-7', verseNum: 7, letter: 'ז', letterName: 'Zayin', kavana: 'Recall a generous kindness you’ve received and let gratitude rise naturally.' },
  { segmentId: 'ps145-8', verseNum: 8, letter: 'ח', letterName: 'Chet', kavana: 'Receive God’s patience and mercy — and try to mirror it toward others.' },
  { segmentId: 'ps145-9', verseNum: 9, letter: 'ט', letterName: 'Tet', kavana: 'Unlike human rulers who play favorites, God is good to every single creature.' },
  { segmentId: 'ps145-10', verseNum: 10, letter: 'י', letterName: 'Yod', kavana: 'All creation reflects praise; step forward and bless God consciously.' },
  { segmentId: 'ps145-11', verseNum: 11, letter: 'כ', letterName: 'Kaf', kavana: 'Honor God’s kingship not just in thought, but in how you speak and live.' },
  { segmentId: 'ps145-12', verseNum: 12, letter: 'ל', letterName: 'Lamed', kavana: 'Make God’s greatness clear and accessible to the people around you.' },
  { segmentId: 'ps145-13', verseNum: 13, letter: 'מ', letterName: 'Mem', kavana: 'Every earthly kingdom ends; God’s Kingdom never expires.' },
  { segmentId: 'ps145-14', verseNum: 14, letter: 'ס', letterName: 'Samekh', kavana: 'Catches the skipped נ: God steadies everyone who falls or is bowed down.' },
  { segmentId: 'ps145-15', verseNum: 15, letter: 'ע', letterName: 'Ayin', kavana: 'Every living being looks to God for what it needs at the right time.' },
  { segmentId: 'ps145-16', verseNum: 16, letter: 'פ', letterName: 'Pe', kavana: 'Pause here (required): God opens His hand and sustains every living thing — including me.' },
  { segmentId: 'ps145-17', verseNum: 17, letter: 'צ', letterName: 'Tzadi', kavana: 'Trust that what God assigns to each life is given with fairness and kindness.' },
  { segmentId: 'ps145-18', verseNum: 18, letter: 'ק', letterName: 'Qof', kavana: 'God is close whenever your lips and your heart mean the same thing.' },
  { segmentId: 'ps145-19', verseNum: 19, letter: 'ר', letterName: 'Resh', kavana: 'Bring honest reverence — a sincere cry is heard and answered.' },
  { segmentId: 'ps145-20', verseNum: 20, letter: 'ש', letterName: 'Shin', kavana: 'Aim to serve out of love, trusting God’s steady protection.' },
  { segmentId: 'ps145-21', verseNum: 21, letter: 'ת', letterName: 'Tav', kavana: 'Join your voice with all flesh in blessing God’s holy Name forever.' },
];
