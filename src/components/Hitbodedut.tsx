import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AmidahSourceQuote } from '../data/amidahKavana';
import { formatDuration, type HitbodedutStats } from '../utils/backupData';
import { toLocalDateKey } from '../utils/studyStreak';

function parseLocalDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function getWeekStartKey(dateKey: string): string {
  const date = parseLocalDateKey(dateKey);
  date.setDate(date.getDate() - date.getDay()); // Sunday–Saturday week
  return toLocalDateKey(date.getTime());
}

function formatDayLabel(dateKey: string, todayKey: string, yesterdayKey: string): string {
  if (dateKey === todayKey) return 'Today';
  if (dateKey === yesterdayKey) return 'Yesterday';
  return parseLocalDateKey(dateKey).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function formatWeekLabel(weekStartKey: string, currentWeekKey: string): string {
  if (weekStartKey === currentWeekKey) return 'This week';
  const start = parseLocalDateKey(weekStartKey);
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
  const startStr = start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const endStr = end.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return `${startStr} – ${endStr}`;
}

interface HitbodedutProps {
  stats?: HitbodedutStats;
  onRecordTime?: (elapsedSeconds: number, completedSession: boolean) => void;
  onResetStats?: () => void;
}

const SOURCES: { hitbodedut: { title: string; items: readonly AmidahSourceQuote[] } } = {
  hitbodedut: {
    title: 'Hitbodedut (Personal Prayer)',
    items: [
      {
        label: 'Likutey Moharan, Part II 25:1 · rabenubook.com',
        url: 'https://www.sefaria.org/Likutei_Moharan,_Part_II.25',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'הַהִתְבּוֹדְדוּת הוּא מַעֲלָה עֶלְיוֹנָה וּגְדוֹלָה מִן הַכֹּל, דְּהַיְנוּ לִקְבֹּעַ לוֹ עַל־כָּל־פָּנִים שָׁעָה אוֹ יוֹתֵר לְהִתְבּוֹדֵד לְבַדּוֹ בְּאֵיזֶה חֶדֶר אוֹ בַּשָּׂדֶה, וּלְפָרֵשׁ שִׂיחָתוֹ בֵּינוֹ לְבֵין קוֹנוֹ… וּתְפִלָּה וְשִׂיחָה זוֹ יִהְיֶה בַּלָּשׁוֹן שֶׁמְּדַבְּרִים בּוֹ… וְאֶת כָּל אֲשֶׁר עִם לְבָבוֹ יָשִׂיחַ וִיסַפֵּר לְפָנָיו יִתְבָּרַךְ',
        quote:
          'Hitbodedut is a supreme level, greater than everything: namely, to set aside for oneself at least an hour or more to seclude oneself alone in some room or in the field, and to express one’s conversation between oneself and one’s Maker… And this prayer and conversation should be in the language one speaks… And everything that is in his heart he should speak and tell before Him, blessed be He.',
      },
      {
        label: 'Likutey Moharan, Part II 99:1 · rabenubook.com',
        url: 'https://www.sefaria.org/Likutei_Moharan,_Part_II.99',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'וְאָמַר: הֲלוֹא כְּשֶׁהַשֵּׁם יִתְבָּרַךְ עוֹזֵר בְּהִתְבּוֹדְדוּת, אֲזַי הַהִתְבּוֹדְדוּת הוּא כַּאֲשֶׁר יְדַבֵּר אִישׁ אֶל רֵעֵהוּ:',
        quote:
          'Indeed, when God, blessed be He, helps in hitbodedut, then hitbodedut is “as a person speaks to his friend.”',
      },
      {
        label: 'Likutey Moharan, Part II 95:1 · rabenubook.com',
        url: 'https://www.sefaria.org/Likutei_Moharan,_Part_II.95',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'כִּי צְרִיכִין בִּשְׁעַת אֲמִירַת תְּחִנּוֹת וּבַקָּשׁוֹת לְהַרְחִיק מֵעַצְמוֹ כָּל מִינֵי מַחֲשָׁבוֹת חוּץ שֶׁבָּעוֹלָם, רַק לְכַוֵּן דַּעְתּוֹ אֶל הַדִּבּוּרִים שֶׁהוּא מְדַבֵּר לִפְנֵי הַשֵּׁם יִתְבָּרַךְ, כַּאֲשֶׁר יְדַבֵּר אִישׁ אֶל רֵעֵהוּ',
        quote:
          'For at the time of reciting supplications and requests, one must distance from oneself all kinds of extraneous thoughts in the world, and simply focus one’s mind on the words one is speaking before God, blessed be He, “as a person speaks to his friend.”',
      },
      {
        label: 'Likutey Moharan, Part I 52:3 · rabenubook.com',
        url: 'https://www.sefaria.org/Likutei_Moharan.52.3',
        license: 'Public Domain',
        aiTranslated: true,
        quoteHe:
          'כִּי עַל־יְדֵי שֶׁמִּתְבּוֹדֵד וּמְפָרֵשׁ שִׂיחָתוֹ בֵּינוֹ לְבֵין קוֹנוֹ, עַל־יְדֵי־זֶה הוּא זוֹכֶה לְבַטֵּל כָּל הַתַּאֲווֹת וְהַמִּדּוֹת רָעוֹת, עַד שֶׁזּוֹכֶה לְבַטֵּל כָּל גַּשְׁמִיּוּתוֹ, וּלְהִכָּלֵל בְּשָׁרְשׁוֹ.',
        quote:
          'For by secluding oneself and expressing one’s conversation between oneself and one’s Maker, one merits nullifying all desires and bad traits, until one merits nullifying all one’s physicality and being included in one’s Source.',
      },
      {
        label: 'Shulchan Arukh, Orach Chayim 119:1 · Sefaria Community Translation',
        url: 'https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.119.1',
        license: 'CC0',
        quote:
          'And in [the blessing] of "Shomeya Tefilla" ["Who hears prayers"], one may ask for any of one\'s needs, for it includes all the requests.',
      },
    ],
  },
};

export default function Hitbodedut({ stats, onRecordTime, onResetStats }: HitbodedutProps) {
  const [promptsOn, setPromptsOn] = useState(true);
  const [animationsOn, setAnimationsOn] = useState(true);
  const [activeModal, setActiveModal] = useState(false);
  const [statsModalOpen, setStatsModalOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [statsView, setStatsView] = useState<'day' | 'week'>('day');
  const [pendingDisplaySeconds, setPendingDisplaySeconds] = useState(0);

  const PRESETS = [
    { label: '30s', seconds: 30 },
    { label: '1m', seconds: 60 },
    { label: '2m', seconds: 120 },
    { label: '5m', seconds: 300 },
    { label: '10m', seconds: 600 },
    { label: '60m', seconds: 3600 },
  ];

  // Timer State (default 5 minutes = 300 seconds)
  const [selectedSeconds, setSelectedSeconds] = useState(300);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [isRunning, setIsRunning] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const pendingSecondsRef = useRef(0);
  const recordTimeRef = useRef(onRecordTime);
  recordTimeRef.current = onRecordTime;

  const flushPendingTime = useCallback((completedSession: boolean) => {
    const secs = pendingSecondsRef.current;
    if (secs <= 0 && !completedSession) return;
    pendingSecondsRef.current = 0;
    setPendingDisplaySeconds(0);
    recordTimeRef.current?.(secs, completedSession);
  }, []);

  const unlockAudio = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
    } catch {
      // Ignore if browser blocks audio
    }
  };

  const playGentleChime = () => {
    try {
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      const now = ctx.currentTime;
      const playTone = (freq: number, peakGain: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.1);
      };

      // Pure standard concert-pitch notes: A4 (440 Hz) + soft fifth E5 (659.25 Hz)
      playTone(440, 0.15, 2.6);
      playTone(659.25, 0.06, 2.0);
    } catch {
      // Ignore if browser blocks audio
    }
  };

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      flushPendingTime(true);
      setIsRunning(false);
      playGentleChime();
      return;
    }
    const interval = setInterval(() => {
      pendingSecondsRef.current += 1;
      setPendingDisplaySeconds(pendingSecondsRef.current);
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft, flushPendingTime]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushPendingTime(false);
      }
    };
    const onPageHide = () => flushPendingTime(false);

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      flushPendingTime(false);
    };
  }, [flushPendingTime]);

  useEffect(() => {
    if (!activeModal && !statsModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(false);
        setStatsModalOpen(false);
        setConfirmResetOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, statsModalOpen]);

  const handleResetStats = () => {
    pendingSecondsRef.current = 0;
    setPendingDisplaySeconds(0);
    setConfirmResetOpen(false);
    onResetStats?.();
  };

  const handleSelectTime = (secs: number) => {
    flushPendingTime(false);
    setIsRunning(false);
    setSelectedSeconds(secs);
    setSecondsLeft(secs);
  };

  const totalTrackedSeconds = (stats?.totalSeconds ?? 0) + pendingDisplaySeconds;
  const completedSessions = stats?.sessions ?? 0;
  const lastSessionLabel =
    stats?.lastSessionAt && !Number.isNaN(Date.parse(stats.lastSessionAt))
      ? new Date(stats.lastSessionAt).toLocaleString()
      : null;

  const { dayRows, weekRows, todaySeconds, thisWeekSeconds } = useMemo(() => {
    const now = new Date();
    const todayKey = toLocalDateKey(now.getTime());
    const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    const yesterdayKey = toLocalDateKey(yesterday.getTime());
    const currentWeekKey = getWeekStartKey(todayKey);

    const dailyMap: Record<string, number> = { ...(stats?.dailySeconds ?? {}) };
    if (pendingDisplaySeconds > 0) {
      dailyMap[todayKey] = (dailyMap[todayKey] ?? 0) + pendingDisplaySeconds;
    }

    // Build day-by-day rows: last 7 days + any older recorded days
    const recentDayKeys: string[] = [];
    for (let i = 0; i < 7; i += 1) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      recentDayKeys.push(toLocalDateKey(d.getTime()));
    }
    const recentDaySet = new Set(recentDayKeys);
    const olderDayKeys = Object.keys(dailyMap)
      .filter((k) => !recentDaySet.has(k) && dailyMap[k] > 0)
      .sort((a, b) => b.localeCompare(a));

    const allDayKeys = [...recentDayKeys, ...olderDayKeys];
    const days = allDayKeys.map((key) => ({
      key,
      label: formatDayLabel(key, todayKey, yesterdayKey),
      seconds: dailyMap[key] ?? 0,
      isCurrent: key === todayKey,
    }));

    // Build week-by-week rows: last 4 weeks + any older recorded weeks (Sunday–Saturday)
    const weeklyTotals: Record<string, number> = {};
    for (const [dayKey, secs] of Object.entries(dailyMap)) {
      if (secs <= 0) continue;
      const wk = getWeekStartKey(dayKey);
      weeklyTotals[wk] = (weeklyTotals[wk] ?? 0) + secs;
    }

    const recentWeekKeys: string[] = [];
    const curWeekDate = parseLocalDateKey(currentWeekKey);
    for (let i = 0; i < 4; i += 1) {
      const d = new Date(
        curWeekDate.getFullYear(),
        curWeekDate.getMonth(),
        curWeekDate.getDate() - i * 7,
      );
      recentWeekKeys.push(toLocalDateKey(d.getTime()));
    }
    const recentWeekSet = new Set(recentWeekKeys);
    const olderWeekKeys = Object.keys(weeklyTotals)
      .filter((k) => !recentWeekSet.has(k) && weeklyTotals[k] > 0)
      .sort((a, b) => b.localeCompare(a));

    const weeks = [...recentWeekKeys, ...olderWeekKeys].map((key) => ({
      key,
      label: formatWeekLabel(key, currentWeekKey),
      seconds: weeklyTotals[key] ?? 0,
      isCurrent: key === currentWeekKey,
    }));

    return {
      dayRows: days,
      weekRows: weeks,
      todaySeconds: dailyMap[todayKey] ?? 0,
      thisWeekSeconds: weeklyTotals[currentWeekKey] ?? 0,
    };
  }, [stats?.dailySeconds, pendingDisplaySeconds]);

  const activeRows = statsView === 'day' ? dayRows : weekRows;
  const maxActiveSeconds = Math.max(1, ...activeRows.map((r) => r.seconds));

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#070912] text-[#F4EFE6] px-4 pt-16 pb-6 sm:px-10 sm:pt-20 sm:pb-10 font-sans relative overflow-hidden">
      {/* Mystical Keyframes */}
      <style>{`
        @keyframes auroraMoveOne {
          0%, 100% { transform: translate(0px, 0px) scale(1); opacity: 0.65; }
          50% { transform: translate(75px, 50px) scale(1.18); opacity: 0.95; }
        }
        @keyframes auroraMoveTwo {
          0%, 100% { transform: translate(0px, 0px) scale(1.1); opacity: 0.55; }
          50% { transform: translate(-70px, -45px) scale(0.92); opacity: 0.85; }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        @keyframes timerBreath {
          0%, 100% { box-shadow: 0 0 20px rgba(212,175,55,0.15); transform: scale(1); }
          50% { box-shadow: 0 0 40px rgba(212,175,55,0.38); transform: scale(1.03); }
        }
        .animate-aurora-1 {
          animation: auroraMoveOne 8s ease-in-out infinite;
        }
        .animate-aurora-2 {
          animation: auroraMoveTwo 10s ease-in-out infinite;
        }
        .animate-star {
          animation: starTwinkle 3.5s ease-in-out infinite;
        }
        .animate-timer-breath {
          animation: timerBreath 6s ease-in-out infinite;
        }
      `}</style>

      {/* Mystical Moving Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute inset-0 opacity-40 ${animationsOn ? 'animate-aurora-1' : ''}`}
          style={{
            backgroundImage:
              'radial-gradient(1px 1px at 20px 30px, #F3D574, transparent), radial-gradient(1px 1px at 80px 120px, #FAF6EE, transparent), radial-gradient(1.5px 1.5px at 150px 70px, #A5B4FC, transparent), radial-gradient(1px 1px at 220px 160px, #F3D574, transparent)',
            backgroundSize: '260px 200px',
          }}
        />
        <div
          className={`absolute -top-20 -left-20 w-[440px] h-[440px] rounded-full blur-2xl ${
            animationsOn ? 'animate-aurora-1' : 'opacity-45'
          }`}
          style={{
            background: 'radial-gradient(circle, rgba(124,92,230,0.65) 0%, rgba(45,48,120,0.3) 55%, transparent 100%)',
          }}
        />
        <div
          className={`absolute top-1/3 -right-20 w-[420px] h-[420px] rounded-full blur-2xl ${
            animationsOn ? 'animate-aurora-2' : 'opacity-35'
          }`}
          style={{
            background: 'radial-gradient(circle, rgba(212,175,55,0.38) 0%, rgba(70,55,145,0.25) 55%, transparent 100%)',
          }}
        />

        {animationsOn && (
          <>
            <div className="absolute top-[14%] left-[18%] w-1.5 h-1.5 rounded-full bg-[#F3D574] animate-star" />
            <div className="absolute top-[30%] right-[22%] w-1.5 h-1.5 rounded-full bg-[#A5B4FC] animate-star" style={{ animationDelay: '1.2s' }} />
            <div className="absolute top-[60%] left-[12%] w-1 h-1 rounded-full bg-[#F3D574] animate-star" style={{ animationDelay: '2.1s' }} />
            <div className="absolute top-[78%] right-[16%] w-1.5 h-1.5 rounded-full bg-[#FAF6EE] animate-star" style={{ animationDelay: '0.8s' }} />
          </>
        )}

        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 45%, transparent 45%, rgba(3, 4, 9, 0.85) 100%)',
          }}
        />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
          <div className="flex items-start justify-between sm:block">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#15182B]/80 border border-[#D4AF37]/20 text-[#E5C158] text-[11px] font-medium tracking-wide mb-2">
                Rebbe Nachman of Breslov • בְּרֶסְלֶב
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF6EE]">Hitbodedut</h1>
              <p className="text-xs sm:text-sm text-[#A5A0B8] mt-1">
                Praying to God in your own words, like talking to a close friend.
              </p>
            </div>
            <div className="text-2xl font-serif text-[#E5C158] sm:hidden" dir="rtl">
              הִתְבּוֹדְדוּת
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <div className="hidden sm:block text-3xl font-serif text-[#E5C158]" dir="rtl">
              הִתְבּוֹדְדוּת
            </div>
            
            {/* Toggles */}
            <div className="flex flex-wrap items-center justify-start sm:justify-end gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setStatsModalOpen(true)}
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all border bg-[#1A1D33]/90 text-[#E5C158] border-[#D4AF37]/45 hover:bg-[#232744]"
              >
                Stats{totalTrackedSeconds > 0 ? ` · ${formatDuration(totalTrackedSeconds)}` : ''}
              </button>

              <button
                type="button"
                aria-pressed={promptsOn}
                onClick={() => setPromptsOn(!promptsOn)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                  promptsOn
                    ? 'bg-[#1A1D33]/80 text-[#E5C158] border-[#D4AF37]/35'
                    : 'bg-transparent text-[#8B86A0] border-[#2E324D]'
                }`}
              >
                {promptsOn ? 'Prompts: On' : 'Prompts: Off'}
              </button>

              <button
                type="button"
                aria-pressed={animationsOn}
                onClick={() => setAnimationsOn(!animationsOn)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                  animationsOn
                    ? 'bg-[#1A1D33]/80 text-[#E5C158] border-[#D4AF37]/35'
                    : 'bg-transparent text-[#8B86A0] border-[#2E324D]'
                }`}
              >
                {animationsOn ? 'Motion: On' : 'Motion: Off'}
              </button>
            </div>
          </div>
        </div>

        <hr className="border-[#232742]/70 mb-5" />

        {/* SECTION 1 (Top & Prominent): Meditative Quiet Timer */}
        <div className="mb-6 rounded-2xl bg-[#111424]/80 backdrop-blur-md border border-[#D4AF37]/30 shadow-[0_0_40px_-16px_rgba(212,175,55,0.28)] p-5 sm:p-6 text-center">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5C158]">
              Quiet Timer
            </span>
            <button
              type="button"
              onClick={() => setStatsModalOpen(true)}
              className="text-[11px] text-[#D6D1E6] hover:text-[#E5C158] underline underline-offset-2 transition-colors"
            >
              View Day / Week Stats
            </button>
          </div>

          {/* Larger Breathing Circle */}
          <div className="my-5 flex justify-center">
            <div
              className={`w-44 h-44 rounded-full border-2 border-[#D4AF37]/50 bg-[#0A0C18]/85 shadow-[inset_0_0_28px_rgba(212,175,55,0.12)] flex flex-col items-center justify-center transition-all ${
                isRunning && animationsOn ? 'animate-timer-breath' : ''
              }`}
            >
              <div className="text-4xl font-light tracking-wider tabular-nums text-[#FAF6EE]">
                {formatTime(secondsLeft)}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#E5C158]/80 mt-1.5">
                {secondsLeft === 0 ? 'Complete' : isRunning ? 'Quiet Time' : 'Ready'}
              </div>
            </div>
          </div>

          {/* Time Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => handleSelectTime(preset.seconds)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  selectedSeconds === preset.seconds
                    ? 'bg-[#1F2440] text-[#E5C158] border-[#D4AF37]/55'
                    : 'bg-transparent text-[#A5A0B8] border-[#2E324D] hover:text-[#FAF6EE]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <button
              onClick={() => {
                unlockAudio();
                if (isRunning) {
                  flushPendingTime(false);
                  setIsRunning(false);
                } else {
                  if (secondsLeft === 0) setSecondsLeft(selectedSeconds);
                  setIsRunning(true);
                }
              }}
              className="px-7 py-2.5 rounded-full bg-[#D4AF37] text-[#070912] text-xs font-bold tracking-wide hover:bg-[#E5C158] transition-colors shadow-md"
            >
              {isRunning ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Begin'}
            </button>
            <button
              onClick={() => {
                flushPendingTime(false);
                setIsRunning(false);
                setSecondsLeft(selectedSeconds);
              }}
              className="px-4 py-2.5 rounded-full border border-[#2E324D] text-xs text-[#A5A0B8] hover:text-[#FAF6EE] transition-colors"
            >
              Reset
            </button>
          </div>

          {/* Compact stats strip + 7-day dots (tap to open full stats modal) */}
          <button
            type="button"
            onClick={() => setStatsModalOpen(true)}
            className="w-full rounded-xl bg-[#171B30]/75 border border-[#2C3152]/80 hover:border-[#D4AF37]/40 p-3 transition-colors text-left"
          >
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#8B86A0]">Today</div>
                <div className="text-xs font-semibold tabular-nums text-[#FAF6EE] mt-0.5">
                  {formatDuration(todaySeconds)}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#8B86A0]">Week</div>
                <div className="text-xs font-semibold tabular-nums text-[#FAF6EE] mt-0.5">
                  {formatDuration(thisWeekSeconds)}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#8B86A0]">Total</div>
                <div className="text-xs font-semibold tabular-nums text-[#E5C158] mt-0.5">
                  {formatDuration(totalTrackedSeconds)}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#8B86A0]">Sessions</div>
                <div className="text-xs font-semibold tabular-nums text-[#FAF6EE] mt-0.5">
                  {completedSessions}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#2C3152]/60 flex items-center justify-center gap-2">
              {dayRows.slice(0, 7).reverse().map((row) => (
                <div
                  key={row.key}
                  className="flex flex-col items-center gap-1"
                  title={`${row.label}: ${row.seconds > 0 ? formatDuration(row.seconds) : '0m'}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      row.seconds > 0
                        ? 'bg-[#E5C158] shadow-[0_0_8px_rgba(229,193,88,0.55)]'
                        : 'bg-[#2C3152]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[9px] text-[#8B86A0]">
                    {row.label === 'Today' ? 'Now' : row.label.slice(0, 1)}
                  </span>
                </div>
              ))}
            </div>
          </button>
        </div>

{/* INTRO: Rebbe Nachman Quote */}
<div className="mb-6 rounded-2xl bg-[#111424]/70 backdrop-blur-md border border-[#D4AF37]/15 p-5 text-center">
  <blockquote className="text-sm sm:text-base text-[#FAF6EE] italic leading-relaxed max-w-lg mx-auto">
    “Hitbodedut is the highest of all levels. Set aside time each day to pour out your heart before God in your own everyday language, as you would speak to a friend.”
  </blockquote>
  <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] text-[#E5C158] mt-2.5 font-medium tracking-wide">
    <span>— Rebbe Nachman of Breslov (Likutey Moharan II:25 &amp; II:99)</span>
    <button
      type="button"
      onClick={() => setActiveModal(true)}
      className="text-[#A5A0B8] hover:text-[#E5C158] underline underline-offset-2 font-normal transition-colors"
    >
      Sources
    </button>
  </div>
</div>
        {/* SECTION 2: Before You Begin */}
        <div className="mb-6 rounded-2xl bg-[#111424]/70 backdrop-blur-md border border-[#D4AF37]/15 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5C158]">
              How to Begin
            </span>
            <button
              onClick={() => setActiveModal(true)}
              className="text-[11px] text-[#A5A0B8] hover:text-[#E5C158] underline underline-offset-2 transition-colors"
            >
              Sources
            </button>
          </div>

          <div className="space-y-2.5 mb-3.5">
            <div className="flex items-start gap-3 bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
              <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-[#1F2440] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#E5C158]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3a9 9 0 1 0 9 9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#FAF6EE]">1. Find a Quiet Space</div>
                <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                  Step into a private room, a quiet walk outside, or anywhere you won’t be interrupted.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
              <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-[#1F2440] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#E5C158]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#FAF6EE]">2. Use Your Everyday Language</div>
                <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                  You don’t need Hebrew or formal prayers. Speak out loud (even in a whisper) in the language you’re most comfortable with.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
              <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-[#1F2440] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#E5C158]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v4l2.5 2.5" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#FAF6EE]">3. Start Small (2–5 Minutes)</div>
                <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                  Rebbe Nachman’s ideal is an hour a day, but starting with 2–5 honest minutes is the best way to build the habit.
                </p>
              </div>
            </div>
          </div>

          <div className="text-xs text-[#D6D1E6] bg-[#191D34]/80 rounded-lg px-3.5 py-2.5 border-l-2 border-[#E5C158] leading-relaxed">
            <span className="font-semibold text-[#E5C158]">Amidah Tip: </span>
            You can also pause for a brief personal prayer in your own words during <span className="italic">Shema Koleinu</span> in the Amidah. See below.
          </div>
        </div>

        {/* SECTION 3: Doing This Inside the Amidah (Shema Koleinu) */}
<div className="mb-6 rounded-2xl bg-[#111424]/70 backdrop-blur-md border border-[#D4AF37]/15 p-4 sm:p-5">
  <div className="flex items-center justify-between mb-3">
    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5C158]">
      Inside the Amidah (Shema Koleinu)
    </span>
    <span className="text-sm font-serif text-[#D6D1E6]" dir="rtl">
      שְׁמַע קוֹלֵנוּ
    </span>
  </div>

  <p className="text-xs text-[#B8B3CC] mb-3.5 leading-relaxed">
    You don’t have to wait for a separate time. <span className="text-[#FAF6EE] font-medium">Shema Koleinu</span> (the 16th blessing of the weekday Amidah) is the built-in place where <span className="italic">halacha</span> invites you to pray in your own words:
  </p>

  <div className="space-y-2.5">
    <div className="bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
      <div className="text-xs font-semibold text-[#FAF6EE]">1. When to Pause</div>
      <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
        Recite <span className="italic">Shema Koleinu</span> normally until right before <span className="text-[#E5C158]">“Ki Ata Shomea Tefilat Kol Peh”</span> (or right before the closing <span className="text-[#E5C158]">“Baruch Ata…”</span>).
      </p>
    </div>

    <div className="bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
      <div className="text-xs font-semibold text-[#FAF6EE]">2. How to Do It</div>
      <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
        Pause and quietly add 1–2 honest sentences in your own language—whether for health, guidance, strength, or gratitude.
      </p>
    </div>

    <div className="bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
      <div className="text-xs font-semibold text-[#FAF6EE]">3. How to Flow Naturally</div>
      <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
        Keep it simple and unforced. When you’re done, smoothly continue into <span className="italic">“Ki Ata Shomea…”</span> and finish the blessing. (If praying with a <span className="italic">minyan</span>, keep it brief so you stay with the congregation.)
      </p>
    </div>
  </div>
</div>

        {/* SECTION 4: Beginner Conversation Starters */}
        {promptsOn && (
          <div className="mb-6 rounded-2xl bg-[#111424]/70 backdrop-blur-md border border-[#D4AF37]/15 p-4 sm:p-5">
            <div className="mb-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5C158]">
                If You Don’t Know What to Say
              </span>
              <p className="text-xs text-[#A5A0B8] mt-1">
                There is no script. Use any of these to start the conversation:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="bg-[#171B30]/75 rounded-xl p-3.5 border border-[#2C3152]/70">
                <div className="text-xs font-semibold text-[#F3D574] mb-1">Gratitude</div>
                <p className="text-xs text-[#D6D1E6] italic leading-relaxed">
                  “Thank You for…” (one small good thing from today).
                </p>
              </div>

              <div className="bg-[#171B30]/75 rounded-xl p-3.5 border border-[#2C3152]/70">
                <div className="text-xs font-semibold text-[#F3D574] mb-1">Honesty &amp; Struggles</div>
                <p className="text-xs text-[#D6D1E6] italic leading-relaxed">
                  “Right now, I’m really having a hard time with…”
                </p>
              </div>

              <div className="bg-[#171B30]/75 rounded-xl p-3.5 border border-[#2C3152]/70">
                <div className="text-xs font-semibold text-[#F3D574] mb-1">Asking for Help</div>
                <p className="text-xs text-[#D6D1E6] italic leading-relaxed">
                  “Please give me the strength and clarity to…”
                </p>
              </div>

              <div className="bg-[#171B30]/75 rounded-xl p-3.5 border border-[#2C3152]/70">
                <div className="text-xs font-semibold text-[#F3D574] mb-1">When You Have No Words</div>
                <p className="text-xs text-[#D6D1E6] italic leading-relaxed">
                  “Master of the Universe, I don’t even know what to say right now—I just want to be here with You.”
                </p>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Centered Sources Modal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setActiveModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label={SOURCES.hitbodedut.title}
        >
          <div
            className="w-full max-w-lg max-h-[82dvh] flex flex-col rounded-2xl bg-[#131629]/95 border border-[#D4AF37]/25 p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-[#E5C158]">
                {SOURCES.hitbodedut.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(false)}
                aria-label="Close sources"
                className="text-sm text-[#A5A0B8] hover:text-[#FAF6EE] px-2 py-0.5"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto space-y-2.5 pr-0.5">
              {SOURCES.hitbodedut.items.map((item) => (
                <div
                  key={item.url}
                  className="rounded-xl border border-[#2C3152]/70 bg-[#171B30]/75 p-3.5 space-y-2"
                >
                  {item.quoteHe && (
                    <p
                      className="hebrew-text font-he-frank text-sm sm:text-[15px] text-right text-[#F6F2EA] leading-relaxed"
                      lang="he"
                      dir="rtl"
                    >
                      {item.quoteHe}
                    </p>
                  )}
                  <blockquote className="text-xs sm:text-[13px] text-[#E6E2F0] leading-relaxed italic">
                    “{item.quote}”
                  </blockquote>
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E5C158] underline decoration-[#D4AF37]/40 underline-offset-2 hover:text-[#F3D574] transition-colors"
                    >
                      {item.label}
                    </a>
                    <span className="inline-block rounded-full bg-[#1F2440] text-[#D6D1E6] px-1.5 py-0.5 text-[10px] font-medium">
                      {item.license}
                    </span>
                    {item.aiTranslated && (
                      <span className="inline-block rounded-full bg-amber-500/15 text-amber-300 px-1.5 py-0.5 text-[10px] font-semibold">
                        AI-translated from Hebrew PD
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Stats Modal */}
      {statsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => {
            setConfirmResetOpen(false);
            setStatsModalOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Personal prayer stats"
        >
          <div
            className="w-full max-w-sm max-h-[82dvh] flex flex-col rounded-2xl bg-[#131629]/95 border border-[#D4AF37]/25 p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[#E5C158]">
                Personal Prayer Stats
              </h3>
              <button
                type="button"
                onClick={() => {
                  setConfirmResetOpen(false);
                  setStatsModalOpen(false);
                }}
                aria-label="Close stats"
                className="text-sm text-[#A5A0B8] hover:text-[#FAF6EE] px-2 py-0.5"
              >
                ✕
              </button>
            </div>

            <div className="shrink-0 grid grid-cols-2 gap-2.5 mb-3">
              <div className="rounded-xl bg-[#171B30]/75 border border-[#2C3152]/70 p-3 text-center">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#A5A0B8]">
                  Total Time
                </div>
                <div className="text-xl font-bold text-[#FAF6EE] mt-1">
                  {formatDuration(totalTrackedSeconds)}
                </div>
              </div>

              <div className="rounded-xl bg-[#171B30]/75 border border-[#2C3152]/70 p-3 text-center">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#A5A0B8]">
                  Completed
                </div>
                <div className="text-xl font-bold text-[#FAF6EE] mt-1">
                  {completedSessions}
                </div>
              </div>
            </div>

            {/* Day-by-Day / Week-by-Week Toggle */}
            <div className="shrink-0 flex items-center justify-between gap-2 mb-2.5">
              <div
                role="tablist"
                aria-label="Stats breakdown"
                className="inline-flex items-center gap-0.5 rounded-lg border border-[#2C3152] bg-[#0A0C18]/70 p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={statsView === 'day'}
                  onClick={() => setStatsView('day')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    statsView === 'day'
                      ? 'bg-[#D4AF37] text-[#070912]'
                      : 'text-[#A5A0B8] hover:text-[#FAF6EE]'
                  }`}
                >
                  By Day
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={statsView === 'week'}
                  onClick={() => setStatsView('week')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    statsView === 'week'
                      ? 'bg-[#D4AF37] text-[#070912]'
                      : 'text-[#A5A0B8] hover:text-[#FAF6EE]'
                  }`}
                >
                  By Week
                </button>
              </div>

              <span className="text-[11px] text-[#A5A0B8]">
                {statsView === 'day'
                  ? `Today: ${formatDuration(todaySeconds)}`
                  : `Week: ${formatDuration(thisWeekSeconds)}`}
              </span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-0.5 mb-3">
              {activeRows.map((row) => {
                const pct = row.seconds > 0 ? Math.max(4, (row.seconds / maxActiveSeconds) * 100) : 0;
                return (
                  <div
                    key={row.key}
                    className={`rounded-lg px-2.5 py-2 border ${
                      row.isCurrent
                        ? 'bg-[#1A1F38]/85 border-[#D4AF37]/35'
                        : 'bg-[#171B30]/55 border-[#2C3152]/55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1">
                      <span
                        className={
                          row.isCurrent ? 'font-semibold text-[#F3D574]' : 'text-[#D6D1E6]'
                        }
                      >
                        {row.label}
                      </span>
                      <span className="font-semibold text-[#FAF6EE] tabular-nums">
                        {formatDuration(row.seconds)}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#0A0C18]/80 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D574] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {lastSessionLabel && (
              <div className="shrink-0 text-[11px] text-[#A5A0B8] text-center mb-2.5">
                Last session: <span className="text-[#D6D1E6]">{lastSessionLabel}</span>
              </div>
            )}

            <p className="shrink-0 text-[11px] text-[#A5A0B8] leading-relaxed text-center border-t border-[#232742]/80 pt-3">
              Day and week totals use your local timezone and are included in your Export / Import Backup.
            </p>

            {onResetStats && (totalTrackedSeconds > 0 || completedSessions > 0) && (
              <div className="shrink-0 mt-3 pt-3 border-t border-[#232742]/80">
                {confirmResetOpen ? (
                  <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-center space-y-2.5">
                    <p className="text-xs text-rose-200 leading-snug">
                      Reset all personal prayer time, completed sessions, and daily/weekly history?
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={handleResetStats}
                        className="px-3.5 py-1.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-colors"
                      >
                        Confirm Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmResetOpen(false)}
                        className="px-3.5 py-1.5 rounded-full border border-[#2E324D] text-xs text-[#D6D1E6] hover:text-[#FAF6EE] transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setConfirmResetOpen(true)}
                      className="text-[11px] font-medium text-rose-300/85 hover:text-rose-200 underline underline-offset-2 transition-colors"
                    >
                      Reset Stats
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
