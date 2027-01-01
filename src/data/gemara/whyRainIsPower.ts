import type { GemaraLesson } from './types';

export const WHY_RAIN_IS_POWER_LESSON: GemaraLesson = {
  id: 'why-rain-is-power',
  slug: 'why-rain-is-power',
  title: 'Why rain is power',
  shortTitle: 'Why rain is power',
  subtitle: 'Why Taanit calls rain “might” in the Resurrection blessing — and the three keys God keeps in His own hand.',
  tractate: 'Taanit',
  tractateRef: 'Taanit 2a:8–2b:2',
  category: 'Seder Moed',
  estimatedMinutes: 4,
  pageCount: 14,
  pages: [
    {
      id: 'why-power',
      kind: 'setup',
      navLabel: 'Why “might”?',
      eyebrow: 'Taanit 2a:5, 2a:8–10',
      title: 'Why is rain called “might”?',
      refBadge: 'Taanit 2a:8–10',
      narratorNote: 'Taanit 2a:5 notes that we mention “the might of rain” inside the blessing of Resurrection of the Dead (quoting Mishnah Berakhot 5:2).',
      speakers: [
        { name: 'Rabbi Yochanan', role: 'Links rain to Job 5:9–10' },
        { name: 'Rabbah bar Shila', role: 'Links Job 5 to Creation' },
      ],
      speakerLinkLabel: 'explained further by',
      coreIdea: 'Rain is called “might” because it comes down with the same power that built the universe.',
      plainMeaning: 'Both Job (talking about rain) and Isaiah (talking about Creation) use the exact same Hebrew phrase: אֵין חֵקֶר (ein cheker — “unsearchable” / no limit).',
      previews: [],
      verses: [
        {
          ref: 'Job 5:9–10',
          edition: 'JPS 1917',
          text: '“Who doeth great things and unsearchable, Marvellous things without number; Who giveth rain upon the earth, And sendeth waters upon the fields;”',
        },
        {
          ref: 'Isaiah 40:28',
          edition: 'JPS 1917',
          text: '“Hast thou not known? hast thou not heard That the everlasting God, the LORD, The Creator of the ends of the earth, Fainteth not, neither is weary? His discernment is past searching out.”',
        },
        {
          ref: 'Psalm 65:7',
          edition: 'JPS 1917',
          text: '“Who by Thy strength settest fast the mountains, who art girded about with might;”',
        },
      ],
      hebrewSource:
        'וליתני מאימתי מזכירין על הגשמים? מאי גבורות גשמים? א״ר יוחנן: מפני שיורדין בגבורה, שנאמר (איוב ה, ט): עושה גדולות עד אין חקר ונפלאות עד אין מספר, וכתיב (איוב ה, י): הנותן מטר על פני ארץ ושולח מים על פני חוצות. מאי משמע? אמר רבה בר שילא: אתיא חקר חקר מברייתו של עולם. כתיב הכא: עושה גדולות עד אין חקר, וכתיב התם (ישעיהו מ, כח): אלהי עולם ה׳ בורא קצות הארץ… אין חקר לתבונתו, וכתיב (תהלים סה, ז): מכין הרים בכחו נאזר בגבורה.',
      footnote: {
        source: 'Rashi & Ben Yehoyada (Taanit 2a:8)',
        question: 'How does sharing אֵין חֵקֶר (ein cheker) prove rain is “might”?',
        answer:
          'Rashi explains: Job uses “ein cheker” (אֵין חֵקֶר — unsearchable) about rain, and Isaiah uses the exact same Hebrew phrase about Creation. Because Creation is paired with “might” (gevurah) in Psalm 65:7, rain shares that label too.',
        extraPoints: [
          'Ben Yehoyada adds a mystical hint: Rabbi Yochanan later says “rain IS livelihood,” and in Kabbalah livelihood flows through the channel of Gevurah (strength/restraint).',
        ],
      },
    },
    {
      id: 'heart-service',
      kind: 'setup',
      navLabel: 'Service of the heart',
      eyebrow: 'Taanit 2a:11',
      title: 'Why pray for rain?',
      refBadge: 'Taanit 2a:11',
      narratorNote: 'Taanit 2a:11 asks: how do we know we mention rain inside prayer?',
      speakers: [
        { name: 'Deut. 11:13', role: '“Serve Him with all your heart”' },
        { name: 'Deut. 11:14', role: '“I will give the rain in its season”' },
      ],
      speakerLinkLabel: 'followed immediately by',
      coreIdea: 'What service takes place inside the heart? Prayer.',
      plainMeaning: 'Right after commanding “service of the heart,” the Torah promises rain in its season.',
      previews: [],
      verses: [
        {
          ref: 'Deuteronomy 11:13–14',
          edition: 'JPS 1917',
          text: '“And it shall come to pass, if ye shall hearken diligently unto My commandments… to love the LORD your God, and to serve Him with all your heart and with all your soul, that I will give the rain of your land in its season, the former rain and the latter rain…”',
        },
      ],
      hebrewSource:
        'ומנא לן דבתפלה? דתניא (דברים יא, יג): לאהבה את ה׳ אלהיכם ולעבדו בכל לבבכם — איזו היא עבודה שהיא בלב? הוי אומר זו תפלה. וכתיב בתריה: ונתתי מטר ארצכם בעתו יורה ומלקוש.',
      footnote: {
        source: 'Taanit 2a:11 & Ben Yehoyada (Taanit 2a:1)',
        question: 'Why does the Talmud call prayer “service of the heart”?',
        answer:
          'Taanit 2a:11 simply defines “service of the heart” as prayer, then points to the very next verse promising rain. (Commentator note: Ben Yehoyada adds a wordplay linking the spelled-out letters of “heart” — lev — to the daily Temple offering.)',
      },
    },
    {
      id: 'three-keys',
      kind: 'setup',
      navLabel: 'The 3 keys',
      eyebrow: 'Taanit 2a:12–2b:1',
      title: 'Three keys only God holds',
      refBadge: 'Taanit 2a:12–2b:1',
      narratorNote: 'Rabbi Yochanan reveals three things God keeps directly in His own hand.',
      speakers: [
        { name: 'Rain & Birth', role: 'Opening heaven & opening life' },
        { name: 'Resurrection', role: 'Opening the graves' },
      ],
      speakerLinkLabel: 'all three share one word',
      coreIdea: 'Every single one uses the Hebrew verb “open.”',
      plainMeaning: 'God never permanently hands these three keys to any messenger.',
      previews: [],
      verses: [
        {
          ref: 'Deuteronomy 28:12',
          edition: 'JPS 1917',
          text: '“The LORD will open unto thee His good treasure the heaven to give the rain of thy land in its season…”',
        },
        {
          ref: 'Genesis 30:22',
          edition: 'JPS 1917',
          text: '“And God remembered Rachel, and God hearkened to her, and opened her womb.”',
        },
        {
          ref: 'Ezekiel 37:13',
          edition: 'JPS 1917',
          text: '“And ye shall know that I am the LORD, when I have opened your graves, and caused you to come up out of your graves, O My people.”',
        },
      ],
      hebrewSource:
        'אמר ר׳ יוחנן: ג׳ מפתחות בידו של הקב״ה שלא נמסרו ביד שליח, ואלו הן: מפתח של גשמים, מפתח של חיה, מפתח של תחיית המתים.',
      footnote: {
        source: 'Rashi & Tosafot (Taanit 2a:12)',
        question: 'Wait — didn’t prophets like Elijah and Elisha briefly receive those keys?',
        answer:
          'Tosafot asks that exact question! Yes, Elijah called for rain and revived a child, and Elisha revived a boy — so “never handed over” means God never put a messenger in permanent charge of them forever. Rashi adds another angle: all three keys were never handed to a single messenger together.',
      },
    },
    {
      id: 'fourth-key',
      kind: 'setup',
      navLabel: 'The 4th key',
      eyebrow: 'Taanit 2b:2',
      title: 'What about livelihood?',
      refBadge: 'Taanit 2b:2',
      narratorNote: 'The sages in the Land of Israel (“the West”) added a fourth key.',
      speakers: [
        { name: 'Psalm 145:16', role: '“You open Your hand…”' },
        { name: 'Rabbi Yochanan', role: '“Rain IS livelihood!”' },
      ],
      speakerLinkLabel: 'but Rabbi Yochanan answered',
      coreIdea: 'No rain means no harvest and no bread — so Key #1 already includes sustenance.',
      plainMeaning: 'In an agricultural world, every meal begins with a single drop of rain.',
      previews: [],
      verses: [
        {
          ref: 'Psalm 145:16',
          edition: 'JPS 1917',
          text: '“Thou openest Thy hand, And satisfiest every living thing with favour.”',
        },
      ],
      hebrewSource:
        'במערבא אמרי: אף מפתח של פרנסה, דכתיב (תהלים קמה, טז): פותח את ידך וגו׳. ור׳ יוחנן מאי טעמא לא קא חשיב להא? אמר לך: גשמים היינו פרנסה.',
      footnote: {
        source: 'Rashi (Taanit 2b:2)',
        question: 'Why did “the West” (Israel) count sustenance separately?',
        answer:
          'Because Psalm 145:16 also uses the verb “open” (“You open Your hand”) — and no angel can stand in for God providing for every living creature. Rashi notes Rabbi Yochanan didn’t disagree that sustenance is in God’s hands; he simply treated rain as already covering it.',
      },
    },
    {
      id: 'summary',
      kind: 'summary',
      navLabel: 'Recap',
      eyebrow: 'Taanit 2a:8–2b:2',
      title: 'Why rain is power',
      refBadge: 'Recap',
      rows: [],
      takeawayTitle: 'What Taanit 2a–2b shows us',
      takeawayBody:
        'Rain shares the language of Creation (“might”), belongs in prayer (Deut. 11:13–14), brings livelihood, and sits right in God’s own hand alongside birth and resurrection.',
    },
  ],
  sources: [
    {
      label: 'Primary Talmud Text (Optional Hebrew/Aramaic Toggle)',
      entries: [
        {
          title: 'Taanit 2a:8–2b:2 — Sefaria',
          url: 'https://www.sefaria.org/Taanit.2a.8-13',
          edition: 'Wikisource Talmud Bavli',
          license: 'CC-BY-SA',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          notes: 'English explanations are original plain-English summaries written for learners (no CC-BY-NC or copyrighted print-edition translations used).',
        },
      ],
    },
    {
      label: 'Biblical Verses Quoted Verbatim',
      entries: [
        {
          title: 'The Holy Scriptures: A New Translation (JPS 1917) — via Sefaria',
          url: 'https://www.sefaria.org',
          edition: 'JPS 1917',
          license: 'Public Domain',
          notes: 'Job 5:9–10, Isaiah 40:28, Psalm 65:7, Deuteronomy 11:13–14, Deuteronomy 28:12, Genesis 30:22, Ezekiel 37:13, and Psalm 145:16.',
        },
      ],
    },
    {
      label: 'Classic Commentaries Summarized',
      entries: [
        {
          title: 'Rashi & Tosafot on Taanit 2a–2b',
          url: 'https://www.sefaria.org/Rashi_on_Taanit.2a.12',
          edition: 'Vilna Edition',
          license: 'Public Domain',
        },
        {
          title: 'Ben Yehoyada on Taanit 2a',
          url: 'https://www.sefaria.org/Ben_Yehoyada_on_Taanit.2a.1',
          edition: 'Senlake Edition (based on Jerusalem, 1897)',
          license: 'Public Domain',
        },
      ],
    },
  ],
  sourceDisclaimer:
    'Built directly from Sefaria open-licensed texts and classic Public Domain commentaries so learners can read freely in plain English.',
};
