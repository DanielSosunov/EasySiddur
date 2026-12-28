import { useState, useEffect, useRef } from 'react';

const SOURCES = {
  hitbodedut: {
    title: 'Hitbodedut (Personal Prayer)',
    refs: [
      'Likutey Moharan II:25 ("Hitbodedut is the highest of all levels... pour out your heart in your own spoken language.")',
      'Sichot HaRan #154 & #228 (Speak to God like a close friend or loving parent, in the language you know best.)',
      'Likutey Moharan I:52 (Secluding oneself and speaking out loud to awaken the heart.)',
      'Shulchan Aruch, Orach Chaim 119:1 (You may also add personal prayers in your own words during Shema Koleinu in the Amidah.)',
    ],
  },
};

export default function Hitbodedut() {
  const [promptsOn, setPromptsOn] = useState(true);
  const [animationsOn, setAnimationsOn] = useState(true);
  const [activeModal, setActiveModal] = useState(false);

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
      setIsRunning(false);
      playGentleChime();
      return;
    }
    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const handleSelectTime = (secs: number) => {
    setIsRunning(false);
    setSelectedSeconds(secs);
    setSecondsLeft(secs);
  };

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
{/* INTRO: Rebbe Nachman Quote */}
<div className="mb-6 rounded-2xl bg-[#111424]/70 backdrop-blur-md border border-[#D4AF37]/15 p-5 text-center">
  <blockquote className="text-sm sm:text-base text-[#FAF6EE] italic leading-relaxed max-w-lg mx-auto">
    “Hitbodedut is the highest of all levels. Set aside time each day to pour out your heart before God in your own everyday language, as you would speak to a close friend.”
  </blockquote>
  <div className="text-[11px] text-[#E5C158] mt-2.5 font-medium tracking-wide">
    — Rebbe Nachman of Breslov (Likutey Moharan II:25)
  </div>
</div>
        {/* SECTION 1: Before You Begin */}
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
            You can also pause for a brief personal prayer in your own words during <span className="italic">Shema Koleinu</span> in the Amidah. See the bottom of this page.
          </div>
        </div>

        {/* SECTION 2: Meditative Quiet Timer */}
        <div className="mb-6 rounded-2xl bg-[#111424]/70 backdrop-blur-md border border-[#D4AF37]/15 p-5 text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5C158]">
            Quiet Timer
          </span>

          {/* Breathing Circle */}
          <div className="my-5 flex justify-center">
            <div
              className={`w-36 h-36 rounded-full border border-[#D4AF37]/40 bg-[#0A0C18]/80 flex flex-col items-center justify-center transition-all ${
                isRunning && animationsOn ? 'animate-timer-breath' : ''
              }`}
            >
              <div className="text-3xl font-light tracking-wider text-[#FAF6EE]">
                {formatTime(secondsLeft)}
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#A5A0B8] mt-1">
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
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  selectedSeconds === preset.seconds
                    ? 'bg-[#1F2440] text-[#E5C158] border-[#D4AF37]/50'
                    : 'bg-transparent text-[#8B86A0] border-[#2E324D] hover:text-[#FAF6EE]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => {
                unlockAudio();
                if (secondsLeft === 0) setSecondsLeft(selectedSeconds);
                setIsRunning(!isRunning);
              }}
              className="px-5 py-2 rounded-full bg-[#D4AF37] text-[#070912] text-xs font-semibold hover:bg-[#E5C158] transition-colors"
            >
              {isRunning ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Begin'}
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(selectedSeconds);
              }}
              className="px-4 py-2 rounded-full border border-[#2E324D] text-xs text-[#A5A0B8] hover:text-[#FAF6EE] transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* SECTION 3: Beginner Conversation Starters */}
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

        {/* SECTION 4: Doing This Inside the Amidah (Shema Koleinu) */}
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

      </div>

      {/* Centered Sources Modal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setActiveModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#131629]/95 border border-[#D4AF37]/25 p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-[#E5C158]">
                {SOURCES.hitbodedut.title}
              </h3>
              <button
                onClick={() => setActiveModal(false)}
                className="text-sm text-[#A5A0B8] hover:text-[#FAF6EE] px-2 py-0.5"
              >
                ✕
              </button>
            </div>
            <ul className="space-y-2 text-xs text-[#D6D1E6] leading-relaxed">
              {SOURCES.hitbodedut.refs.map((ref, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-[#E5C158]">•</span>
                  <span>{ref}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
