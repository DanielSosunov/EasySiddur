import type { GemaraLesson } from './types';

export const CAREFUL_WHAT_YOU_WISH_FOR_LESSON: GemaraLesson = {
  id: 'careful-what-you-wish-for',
  slug: 'careful-what-you-wish-for',
  title: 'Careful what you wish for',
  shortTitle: 'Careful what you wish for',
  subtitle: 'Three risky biblical requests, a tragedy of pride, and how God upgrades imperfect prayers.',
  tractate: 'Taanit',
  tractateRef: 'Taanit 4a:4–13',
  category: 'Seder Moed',
  estimatedMinutes: 3,
  pageCount: 16,
  pages: [
    {
      id: 'cover',
      kind: 'cover',
      navLabel: 'Intro',
      eyebrow: 'Lessons in Gemara · Taanit 4a:4–13',
      title: 'Careful what you wish for',
      refBadge: 'Taanit 4a',
      illustration: 'cover',
      lead: 'Ever made a wish or promise so loosely that it could have backfired? In Tractate Taanit, the Talmud examines three famous biblical stories where that happened — and then reveals something deeply reassuring about prayer.',
      promise: 'One clear idea per page. Flip at your own pace.',
      highlights: ['Plain English first', 'Optional Hebrew toggle', 'Classic footnotes tucked neatly'],
      ctaLabel: 'Start Reading',
    },
    {
      id: 'setup',
      kind: 'setup',
      navLabel: 'Who’s talking',
      eyebrow: 'The Setup',
      title: 'Who is speaking — and what’s the point?',
      refBadge: 'Taanit 4a:4',
      narratorNote: 'In the Talmud, one rabbi often quotes an earlier teacher. Here, the discussion opens with a single dramatic claim:',
      speakers: [
        { name: 'Rabbi Yonatan', role: 'Earlier teacher (1st-gen Amora)' },
        { name: 'R’ Shmuel bar Nachmani', role: 'Quoting him (3rd-gen Amora)' },
      ],
      speakerLinkLabel: 'reported in his name by',
      coreIdea: '“Three people made requests in an improper way. To two of them, God answered properly. To one, God answered improperly.”',
      plainMeaning: 'Here, “improper” does not mean wicked. It means phrasing a prayer or vow so carelessly that an unfit outcome could legally fulfill it.',
      previews: [
        { name: 'Eliezer', subtitle: 'Abraham’s servant', outcome: 'Answered well → Rebecca', tone: 'good' },
        { name: 'King Saul', subtitle: 'Son of Kish', outcome: 'Answered well → David', tone: 'good' },
        { name: 'Jephthah', subtitle: 'Leader of Gilead', outcome: 'Answered poorly → Daughter', tone: 'bad' },
      ],
      hebrewSource:
        'א״ר שמואל בר נחמני אמר רבי יונתן: שלשה שאלו שלא כהוגן, לשנים השיבוהו כהוגן, לאחד השיבוהו שלא כהוגן. ואלו הן: אליעזר עבד אברהם, ושאול בן קיש, ויפתח הגלעדי.',
      footnote: {
        source: 'Rashi (Taanit 4a:4)',
        question: 'Why does this show up in Tractate Taanit (which is about praying for rain)?',
        answer:
          'Rashi explains that the Gemara isn’t changing subjects randomly. Later in this exact passage (Page 8), Rabbi Berekhya compares Israel’s prayer for rain to an “improper request.” These three biblical stories are the warm-up that makes his point click.',
      },
    },
    {
      id: 'eliezer',
      kind: 'case',
      navLabel: '1. Eliezer',
      eyebrow: 'Story 1 of 3 · Abraham’s Servant',
      title: 'Eliezer’s test at the well',
      refBadge: 'Taanit 4a:5',
      illustration: 'well',
      sceneLabel: 'By the well in Aram',
      storySetup:
        'Abraham sent his servant Eliezer to find a wife for Isaac. Stopping beside a well, Eliezer asked God for a quick test of kindness:',
      verse: {
        ref: 'Genesis 24:14',
        edition: 'JPS 1917',
        text: '“So let it come to pass, that the damsel to whom I shall say: Let down thy pitcher, I pray thee, that I may drink; and she shall say: Drink, and I will give thy camels drink also; let the same be she that Thou hast appointed for Thy servant, even for Isaac…”',
      },
      riskTitle: 'What could have gone wrong?',
      riskBody:
        'He only checked for kindness — not physical fitness. What if the woman who offered water were lame or blind? His oath left no condition against it.',
      outcomeTone: 'good',
      outcomeTitle: 'God answered well → Rebecca arrived',
      outcomeBody:
        'Even with his loose wording, God sent Rebecca — generous, capable, and the ideal match for Isaac.',
      hebrewSource:
        'אליעזר עבד אברהם — דכתיב (בראשית כד, יד) והיה הנערה אשר אומר אליה הטי נא כדך וגו׳, יכול אפי׳ חיגרת, אפי׳ סומא. השיבו כהוגן, ונזדמנה לו רבקה.',
      footnote: {
        source: 'Rashi, Tosafot & Maharsha (4a:5)',
        question: 'Wait — wouldn’t Eliezer just see if she were lame or blind?',
        answer:
          'Tosafot asks that exact question! They explain a woman could have a concealed prosthetic leg, or look fully sighted while blind — so Eliezer might not notice at first glance. Rashi adds that his prayer simply failed to exclude physical defects.',
        extraPoints: [
          'Why didn’t the Gemara ask “what if she were a slave or mamzer?” Tosafot notes the Torah hadn’t been given yet, and Maharsha adds that Eliezer specifically checked that she came from Abraham’s family.',
        ],
      },
    },
    {
      id: 'saul',
      kind: 'case',
      navLabel: '2. Saul',
      eyebrow: 'Story 2 of 3 · King of Israel',
      title: 'King Saul’s blank-check reward',
      refBadge: 'Taanit 4a:6',
      illustration: 'sling',
      sceneLabel: 'Valley of Elah',
      storySetup:
        'Goliath was taunting Israel’s army, and no one wanted to fight him. So King Saul broadcast a massive reward to whoever killed him:',
      verse: {
        ref: 'I Samuel 17:25',
        edition: 'JPS 1917',
        text: '“…and it shall be, that the man who killeth him, the king will enrich him with great riches, and will give him his daughter…”',
      },
      riskTitle: 'What could have gone wrong?',
      riskBody:
        'He promised his daughter to ANY winner — with zero conditions on background. The winner could have been a slave or a mamzer (someone born from a forbidden union), barred by Jewish law from marrying her.',
      outcomeTone: 'good',
      outcomeTitle: 'God answered well → David stepped forward',
      outcomeBody:
        'Instead of an unfit match, God sent David — Israel’s greatest future king — to defeat Goliath.',
      hebrewSource:
        'שאול בן קיש — דכתיב (שמואל א יז, כה) והיה האיש אשר יכנו יעשרנו המלך עושר גדול ואת בתו יתן לו, יכול אפי׳ עבד, אפילו ממזר. השיבו כהוגן, ונזדמן לו דוד.',
      footnote: {
        source: 'Rashi, Tosafot & Maharsha (4a:4–6)',
        question: 'Wait — didn’t Caleb offer his daughter the exact same way?',
        answer:
          'Yes! Caleb promised his daughter Achsah to whoever captured Kiryat Sefer. Rashi and Tosafot cite Temurah 16a: Caleb’s real challenge was restoring forgotten Torah laws, and divine insight wouldn’t rest on someone unfit. Rashi also adds that Gideon’s request to keep dew off the ground for one night harmed no one.',
        extraPoints: [
          'Maharsha clarifies that Saul legally couldn’t force an invalid marriage — the problem was making an unconditional royal promise that might collapse.',
        ],
      },
    },
    {
      id: 'jephthah',
      kind: 'case',
      navLabel: '3. Jephthah',
      eyebrow: 'Story 3 of 3 · Judge of Gilead',
      title: 'Jephthah’s reckless vow',
      refBadge: 'Taanit 4a:7',
      illustration: 'doorway',
      sceneLabel: 'Returning home from battle',
      storySetup:
        'Before going to war, the leader Jephthah made a sweeping, impulsive vow to God — promising to sacrifice whatever walked out his front door first:',
      verse: {
        ref: 'Judges 11:31',
        edition: 'JPS 1917',
        text: '“then it shall be, that whatsoever cometh forth of the doors of my house to meet me, when I return in peace… it shall be the LORD’S, and I will offer it up for a burnt-offering.”',
      },
      riskTitle: 'What could have gone wrong?',
      riskBody:
        '“Whatsoever” could have been a non-kosher animal — Rashi gives examples like a dog or a pig — completely forbidden on God’s altar.',
      outcomeTone: 'bad',
      outcomeTitle: 'God answered harshly → His daughter walked out',
      outcomeBody:
        'Unlike Eliezer and Saul, Jephthah suffered the heartbreaking consequence of his reckless wording.',
      hebrewSource:
        'יפתח הגלעדי — דכתיב (שופטים יא, לא) והיה היוצא אשר יצא מדלתי ביתי וגו׳, יכול אפילו דבר טמא. השיבו שלא כהוגן, ונזדמנה לו בתו.',
      footnote: {
        source: 'Rashi & Ben Yehoyada (4a:7)',
        question: 'Why did ONLY Jephthah get a tragic answer? That seems unfair!',
        answer:
          'Ben Yehoyada asks why the Gemara even mentioned “an impure animal” instead of “what if a human walked out?” — and answers both questions at once: Eliezer and Saul only risked personal inconvenience, whereas Jephthah casually disrespected God’s honor by implying he’d put a non-kosher animal on the altar.',
      },
    },
    {
      id: 'standoff',
      kind: 'standoff',
      navLabel: 'Pride standoff',
      eyebrow: 'Why didn’t anyone stop it?',
      title: 'A tragedy caused by pride',
      refBadge: 'Taanit 4a:8',
      illustration: 'standoff',
      storySetup:
        'Under Jewish law, a rash vow can be annulled by a qualified sage. So the Gemara quotes a stinging line from Jeremiah to show this disaster never had to happen:',
      verse: {
        ref: 'Jeremiah 8:22',
        edition: 'JPS 1917',
        text: '“Is there no balm in Gilead? Is there no physician there? Why then is not the health of the daughter of my people recovered?”',
      },
      verseMeaning:
        'Meaning: Wasn’t there a single healer (a sage who could undo the vow) right there in Israel? There was — Pinchas the High Priest lived nearby!',
      left: {
        name: 'Jephthah',
        role: 'Judge & Military Leader',
        quote: '“I am the leader of Israel — let Pinchas come to me.”',
      },
      right: {
        name: 'Pinchas',
        role: 'High Priest & Prophet',
        quote: '“I am the prophet who can annul it — let Jephthah come to me.”',
      },
      conflictLabel: 'PRIDE',
      conflictSub: 'Neither man moved',
      aftermath:
        'Between their two egos stood a young woman’s life. Neither set aside his honor to walk over and end the tragedy.',
      hebrewSource:
        'והיינו דקאמר להו נביא לישראל (ירמיהו ח, כב): הצרי אין בגלעד, אם רופא אין שם.',
      footnote: {
        source: 'Rashi & Tosafot (4a:8)',
        question: 'Were Jephthah and Pinchas blamed for refusing to meet?',
        answer:
          'Yes. Quoting Bereishit Rabbah, Rashi explains that pride kept both men apart. Tosafot adds that both suffered punishment afterward: Jephthah’s body fell apart before his death (reflected in Judges 12:7, buried in “cities” of Gilead), and Pinchas lost divine inspiration (I Chronicles 9:20: “in times past the Lord was with him”).',
      },
    },
    {
      id: 'sacrifice',
      kind: 'triples',
      navLabel: 'Jeremiah 19:5',
      eyebrow: 'Clearing up a huge misconception',
      title: 'God never wanted human sacrifice',
      refBadge: 'Taanit 4a:9–10',
      storySetup:
        'Could anyone read these stories and think God approves of child sacrifice? The Gemara quotes Jeremiah 19:5 — and matches each of its three denials to a specific biblical moment:',
      verse: {
        ref: 'Jeremiah 19:5',
        edition: 'JPS 1917',
        text: '“…to burn their sons in the fire for burnt-offerings unto Baal; which I commanded not, nor spoke it, neither came it into My mind.”',
      },
      items: [
        {
          clause: '1. “which I commanded not”',
          ref: 'II Kings 3:27',
          person: 'Mesha, King of Moab',
          summary: 'He sacrificed his eldest son on the city wall during a desperate siege.',
          meaning: 'Rashi notes Mesha thought he was pleasing Heaven — yet God never issued that command.',
          tone: 'info',
        },
        {
          clause: '2. “nor spoke it”',
          ref: 'Judges 11:31–39',
          person: 'Jephthah',
          summary: 'He carried out his rash vow against his own daughter.',
          meaning: 'God never asked for — or even hinted at — such an offering.',
          tone: 'bad',
        },
        {
          clause: '3. “neither came it into My mind”',
          ref: 'Genesis 22',
          person: 'Isaac, son of Abraham',
          summary: 'Wait — didn’t God literally tell Abraham to bind Isaac?',
          meaning: 'It was purely a test of devotion. Actually slaughtering Isaac never entered God’s intent.',
          tone: 'good',
        },
      ],
      hebrewSource:
        'וכתיב (ירמיהו יט, ה): אשר לא צויתי ולא דברתי ולא עלתה על לבי. אשר לא צויתי — זה בנו של מישע מלך מואב; ולא דברתי — זה יפתח; ולא עלתה על לבי — זה יצחק בן אברהם.',
      footnote: {
        source: 'Rashi (Taanit 4a:9–10)',
        question: 'Why does Rashi mention an older version without line #3?',
        answer:
          'First, Rashi cites Sanhedrin 89b to explain that the Binding of Isaac test followed an accusation by the Satan — God never wanted Isaac harmed. Second, Rashi notes that some older Talmud manuscripts omitted “nor came into My mind” because someone confused Jeremiah 19:5 with Jeremiah 7:31, which only includes the first two denials.',
      },
    },
    {
      id: 'rain-dew',
      kind: 'upgrade',
      navLabel: 'Rain → Dew',
      eyebrow: 'Now back to Taanit’s topic: Rain',
      title: 'Israel asked for rain. God gave dew.',
      refBadge: 'Taanit 4a:11–12',
      illustration: 'rain-dew',
      bridgeNote:
        'Remember why we opened with three careless requests? Now Rabbi Berekhya brings it home: the Jewish people themselves twice prayed in an imperfect way — and God didn’t punish them. He upgraded their request!',
      asked: {
        label: 'Israel asked for…',
        ref: 'Hosea 6:3 (JPS 1917)',
        quote: '“…He shall come unto us as the rain…”',
        chips: [
          { label: 'Winter', sub: 'Deeply needed', ok: true },
          { label: 'Summer', sub: 'Harmful!', ok: false },
        ],
        verdict: 'Sometimes wanted — sometimes NOT.',
      },
      upgradeLabel: '“My daughter, I will give you better…”',
      promised: {
        label: 'God answered with…',
        ref: 'Hosea 14:6 (JPS 1917)',
        quote: '“I will be as the dew unto Israel.”',
        chips: [
          { label: 'Spring', sub: 'Blessing', ok: true },
          { label: 'Summer', sub: 'Blessing', ok: true },
          { label: 'Autumn', sub: 'Blessing', ok: true },
          { label: 'Winter', sub: 'Blessing', ok: true },
        ],
        verdict: 'ALWAYS welcome — in every season.',
      },
      hebrewSource:
        'אמר רבי ברכיה: אף כנסת ישראל שאלה שלא כהוגן, והקב״ה השיבה כהוגן, שנא׳ ויבוא כגשם לנו. אמר לה הקב״ה: בתי, את שואלת דבר שפעמים מתבקש ופעמים אינו מתבקש, אבל אני אהיה לך דבר המתבקש לעולם, שנאמר: אהיה כטל לישראל.',
      footnote: {
        source: 'Rashi & Ben Yehoyada (4a:11–12)',
        question: 'Why is rain ever a bad thing?',
        answer:
          'In Israel’s climate, rain during the dry summer harvest ruins crops and is considered a curse (Rashi). Morning dew, however, is gentle and helpful all year long.',
        extraPoints: [
          'Ben Yehoyada adds a beautiful symbolic reading: rain hints at time-bound mitzvot (like tefillin, worn only on weekday mornings), while dew hints at continuous presence (like tzitzit, worn day, night, and Shabbat).',
        ],
      },
    },
    {
      id: 'seal-palms',
      kind: 'upgrade',
      navLabel: 'Seal → Palms',
      eyebrow: 'Rabbi Berekhya’s second example',
      title: 'A hidden seal vs. open palms',
      refBadge: 'Taanit 4a:13',
      illustration: 'seal-palms',
      bridgeNote:
        'Israel made a second poetic request about staying close to God — and once again, God gently spotted the limitation and promised something even more constant:',
      asked: {
        label: 'Israel asked for…',
        ref: 'Song of Songs 8:6 (JPS 1917)',
        quote: '“Set me as a seal upon thy heart, as a seal upon thine arm…”',
        chips: [
          { label: 'Uncovered', sub: 'Visible', ok: true },
          { label: 'Clothed', sub: 'Hidden away', ok: false },
        ],
        verdict: 'Sometimes seen — sometimes NOT.',
      },
      upgradeLabel: '“My daughter, I will do even better…”',
      promised: {
        label: 'God answered with…',
        ref: 'Isaiah 49:16 (JPS 1917)',
        quote: '“Behold, I have graven thee upon the palms of My hands; Thy walls are continually before Me.”',
        chips: [
          { label: 'Open palms', sub: 'Always visible', ok: true },
          { label: 'Continually', sub: 'Never hidden', ok: true },
        ],
        verdict: 'ALWAYS before Me — never covered.',
      },
      hebrewSource:
        'ועוד שאלה שלא כהוגן, אמרה לפניו רבש״ע: שימני כחותם על לבך כחותם על זרועך. א״ל הקב״ה: בתי, את שואלת דבר שפעמים נראה ופעמים אינו נראה, אבל אני אעשה לך דבר שנראה לעולם, שנאמר: הן על כפים חקותיך.',
      footnote: {
        source: 'Rashi (Taanit 4a:13)',
        question: 'Why does the Talmud contrast heart/arm with palms?',
        answer:
          'When a person is dressed, both the chest (heart) and upper arm are tucked under clothing — only the palms stay uncovered and in plain view. Rashi also shares another reading from his teacher: “palms” can allude to the heavens themselves, meaning Israel is engraved on God’s celestial throne (cf. Lamentations 3:41).',
      },
    },
    {
      id: 'summary',
      kind: 'summary',
      navLabel: 'Summary',
      eyebrow: 'Full passage recap · Taanit 4a:4–13',
      title: 'All five requests at a glance',
      refBadge: 'Recap',
      rows: [
        { who: 'Eliezer', risk: 'Only tested kindness (lame/blind?)', result: 'Rebecca', tone: 'good', jumpToPageIndex: 2 },
        { who: 'King Saul', risk: 'Open prize (slave/mamzer?)', result: 'David', tone: 'good', jumpToPageIndex: 3 },
        { who: 'Jephthah', risk: '“Whatever” (impure animal?)', result: 'His daughter', tone: 'bad', jumpToPageIndex: 4 },
        { who: 'Israel (1st)', risk: 'Like rain (harmful in summer)', result: 'Upgraded → Dew', tone: 'upgrade', jumpToPageIndex: 7 },
        { who: 'Israel (2nd)', risk: 'Seal on heart/arm (covered)', result: 'Upgraded → Palms', tone: 'upgrade', jumpToPageIndex: 8 },
      ],
      takeawayTitle: 'The heart of the lesson',
      takeawayBody:
        'Human words and wishes carry blind spots — and ego can turn a mistake into a tragedy. Yet when we turn to God honestly, He looks past our imperfect phrasing and answers with something constant: gentle dew in every season, and open palms that never hide us away.',
    },
  ],
  sources: [
    {
      label: 'Primary Talmud Text (Optional Hebrew/Aramaic Toggle)',
      entries: [
        {
          title: 'Taanit 4a:4–13 — Sefaria',
          url: 'https://www.sefaria.org/Taanit.4a.4-13',
          edition: 'Wikisource Talmud Bavli',
          license: 'CC-BY-SA',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          notes: 'English prose and narrative summaries in this lesson are original plain-English explanations written for learners (no CC-BY-NC or copyrighted print-edition translations used).',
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
          notes: 'Genesis 24:14, I Samuel 17:25, Judges 11:31, Jeremiah 8:22, Jeremiah 19:5, II Kings 3:27, Hosea 6:3, Hosea 14:6, Song of Songs 8:6, and Isaiah 49:16.',
        },
      ],
    },
    {
      label: 'Classic Footnotes & Commentaries Summarized',
      entries: [
        {
          title: 'Rashi, Tosafot, and Maharsha (Chidushei Agadot) on Taanit 4a',
          url: 'https://www.sefaria.org/Rashi_on_Taanit.4a.4.1',
          edition: 'Vilna Edition',
          license: 'Public Domain',
        },
        {
          title: 'Ben Yehoyada on Taanit 4a:5–8',
          url: 'https://www.sefaria.org/Ben_Yehoyada_on_Taanit.4a.5',
          edition: 'Senlake Edition (based on Jerusalem, 1897)',
          license: 'Public Domain',
        },
      ],
    },
  ],
  sourceDisclaimer:
    'Built directly from Sefaria open-licensed texts and classic Public Domain commentaries so learners can read freely in plain English.',
};
