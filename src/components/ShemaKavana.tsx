import { Sparkles, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { formatHebrew } from '../utils/hebrew';
import type { BetRafePronunciation, NusachId } from '../types/prayer';

const SOURCES = {
  posture: {
    title: 'Posture, Eyes & Tzitzit',
    refs: [
      'Shulchan Aruch, Orach Chaim 63:3 & 61:4 (Stopping & standing still for the first verse)',
      'Shulchan Aruch, Orach Chaim 61:5 (Covering eyes with right hand)',
      'Kaf HaChaim 61:14 & Ben Ish Chai (5 fingers = 5 Gevurot)',
      'Kaf HaChaim 24:5 & Ben Ish Chai (Gathering all 4 tzitzit in left hand over heart)',
    ],
  },
  elMelech: {
    title: 'אֵל מֶלֶךְ נֶאֱמָן (El Melech Ne’eman)',
    refs: [
      'Shulchan Aruch, Orach Chaim 61:3 (245 words of Shema + 3 words = 248, matching the 248 limbs of the body)',
      'Rema, Orach Chaim 61:3 (Recited when praying without a minyan; initials spell אמן — Amen)',
    ],
  },
  echad: {
    title: 'The 3D Map of אֶחָד (Echad)',
    refs: [
      'Shulchan Aruch, Orach Chaim 61:6 (Alef = 1, Chet = 7+1, Dalet = 4 directions)',
      'Tur, Orach Chaim 61 (Extending the Dalet without turning it into a Reish)',
    ],
  },
  baruchShem: {
    title: 'Yichud HaTachton (Lower Unity)',
    refs: [
      'Zohar & Arizal (Pri Etz Chaim, Shaar Kriat Shema)',
      'Shulchan Aruch, Orach Chaim 61:13 (Recited in a whisper)',
    ],
  },
} as const;

type SourceKey = keyof typeof SOURCES;

interface ShemaKavanaProps {
  nusach?: NusachId;
  showNikud?: boolean;
  betRafePronunciation?: BetRafePronunciation;
  hebrewFontClass?: string;
  fullScreenCosmic?: boolean;
  animationsOn?: boolean;
  onToggleAnimations?: () => void;
}

function CosmicSkyLayers({ animationsOn }: { animationsOn: boolean }) {
  return (
    <>
      {/* 1. Drifting Night-Sky Starfield (oversized so drift never exposes edges) */}
      <div
        className={`absolute -inset-12 opacity-40 transform-gpu ${
          animationsOn ? 'animate-starfield will-change-transform' : ''
        }`}
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 20px 30px, #F3D574, transparent), radial-gradient(1px 1px at 80px 120px, #FAF6EE, transparent), radial-gradient(1.5px 1.5px at 150px 70px, #A5B4FC, transparent), radial-gradient(1px 1px at 220px 160px, #F3D574, transparent)',
          backgroundSize: '260px 200px',
        }}
      />

      {/* Cosmic Aurora Blobs */}
      <div
        className={`absolute -top-20 -left-20 w-[440px] h-[440px] rounded-full blur-2xl transform-gpu ${
          animationsOn ? 'animate-aurora-1 will-change-[transform,opacity]' : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(124,92,230,0.65) 0%, rgba(45,48,120,0.3) 55%, transparent 100%)',
        }}
      />
      <div
        className={`absolute top-1/3 -right-20 w-[420px] h-[420px] rounded-full blur-2xl transform-gpu ${
          animationsOn ? 'animate-aurora-2 will-change-[transform,opacity]' : 'opacity-35'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.38) 0%, rgba(70,55,145,0.25) 55%, transparent 100%)',
        }}
      />

      {/* Twinkling Starlight */}
      {animationsOn && (
        <>
          <div className="absolute top-[12%] left-[16%] w-1.5 h-1.5 rounded-full bg-[#F3D574] animate-star will-change-[transform,opacity]" />
          <div
            className="absolute top-[25%] right-[20%] w-1.5 h-1.5 rounded-full bg-[#A5B4FC] animate-star will-change-[transform,opacity]"
            style={{ animationDelay: '1.1s' }}
          />
          <div
            className="absolute top-[48%] left-[10%] w-1 h-1 rounded-full bg-[#F3D574] animate-star will-change-[transform,opacity]"
            style={{ animationDelay: '2.2s' }}
          />
          <div
            className="absolute top-[68%] right-[14%] w-1.5 h-1.5 rounded-full bg-[#FAF6EE] animate-star will-change-[transform,opacity]"
            style={{ animationDelay: '0.7s' }}
          />
          <div
            className="absolute top-[84%] left-[25%] w-1 h-1 rounded-full bg-[#A5B4FC] animate-star will-change-[transform,opacity]"
            style={{ animationDelay: '1.7s' }}
          />
        </>
      )}

      {/* 2. Deep Edge Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 45%, rgba(3, 4, 9, 0.85) 100%)',
        }}
      />
    </>
  );
}

export function ShemaCosmicBackdrop({
  active,
  animationsOn = true,
}: {
  active: boolean;
  animationsOn?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`no-print fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#070912] transform-gpu will-change-[opacity] transition-opacity duration-700 ease-in-out ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <CosmicSkyLayers animationsOn={animationsOn} />
    </div>
  );
}

export default function ShemaKavana({
  nusach = 'edot-hamizrach',
  showNikud = true,
  betRafePronunciation = 'v',
  hebrewFontClass = 'font-he-frank',
  animationsOn: controlledAnimationsOn,
  onToggleAnimations,
}: ShemaKavanaProps) {
  const uid = useId();
  const [internalAnimationsOn, setInternalAnimationsOn] = useState(true);
  const animationsOn = controlledAnimationsOn ?? internalAnimationsOn;
  const toggleAnimations =
    onToggleAnimations ?? (() => setInternalAnimationsOn((prev) => !prev));
  const [visualsOn, setVisualsOn] = useState(true);
  const [showTzitzit, setShowTzitzit] = useState(true);
  const [activeModal, setActiveModal] = useState<SourceKey | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#070912] text-[#F4EFE6] px-4 py-5 sm:px-7 sm:py-7 font-sans shadow-xl">
      {/* Persistent cosmic card layers avoid backdrop-blur snaps and cross-fade blinks on scroll */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <CosmicSkyLayers animationsOn={animationsOn} />
      </div>

      <div className="relative z-10">
        {/* Compact Card Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-5 border-b border-[#232742]/70">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C158]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>Kabbalah Kavana Guide</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              aria-pressed={visualsOn}
              onClick={() => setVisualsOn(!visualsOn)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                visualsOn
                  ? 'bg-[#1A1D33]/80 text-[#E5C158] border-[#D4AF37]/35'
                  : 'bg-transparent text-[#8B86A0] border-[#2E324D]'
              }`}
            >
              {visualsOn ? 'Visuals: On' : 'Visuals: Off'}
            </button>

            <button
              type="button"
              aria-pressed={animationsOn}
              onClick={toggleAnimations}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                animationsOn
                  ? 'bg-[#1A1D33]/80 text-[#E5C158] border-[#D4AF37]/35'
                  : 'bg-transparent text-[#8B86A0] border-[#2E324D]'
              }`}
            >
              {animationsOn ? 'Motion: On' : 'Motion: Off'}
            </button>

            <button
              type="button"
              aria-pressed={showTzitzit}
              title="Turn off for women / if not wearing tzitzit"
              onClick={() => setShowTzitzit(!showTzitzit)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                showTzitzit
                  ? 'bg-[#1A1D33]/80 text-[#E5C158] border-[#D4AF37]/35'
                  : 'bg-transparent text-[#8B86A0] border-[#2E324D]'
              }`}
            >
              {showTzitzit ? 'Tzitzit: On (Hide for Women)' : 'Tzitzit: Off (Women)'}
            </button>
          </div>
        </div>

        {/* PHASE 1: Clear 1-2-3 Preparation Steps (Softened Floating Glass) */}
        <div className="mb-7 rounded-2xl bg-[#111424]/70 backdrop-blur-md border border-[#D4AF37]/15 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5C158]">
                Before You Close Your Eyes
              </span>
              <button
                type="button"
                onClick={() => setActiveModal('posture')}
                className="text-[11px] text-[#A5A0B8] hover:text-[#E5C158] underline underline-offset-2 transition-colors"
              >
                Sources
              </button>
            </div>

            <div className="space-y-2.5 mb-4">
              {/* Step 1 */}
              <div className="flex items-start gap-3 bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
                <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-[#1F2440] flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#E5C158]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="5" r="2.2" />
                    <path d="M12 8v7m-3-4h6m-4 4l-1 5m4-5l1 5" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#FAF6EE]">1. Stand Completely Still</div>
                  <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                    If you are walking, stop and stand still for the first verse and the whispered response.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              {showTzitzit && (
                <div className="flex items-start gap-3 bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
                  <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-[#1F2440] flex items-center justify-center">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round">
                      <rect x="9" y="3" width="6" height="3" rx="1" stroke="#E5C158" />
                      <line x1="9.5" y1="6" x2="8.5" y2="20" stroke="#FAF6EE" />
                      <line x1="11.2" y1="6" x2="11" y2="21" stroke="#38BDF8" />
                      <line x1="12.8" y1="6" x2="13" y2="21" stroke="#FAF6EE" />
                      <line x1="14.5" y1="6" x2="15.5" y2="20" stroke="#FAF6EE" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#FAF6EE]">2. Hold Your Tzitzit in Your Left Hand</div>
                    <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                      If wearing a tallit, gather all 4 tzitzit strings in your left hand (between your ring and pinky fingers) and hold them over your heart.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              <div className="flex items-start gap-3 bg-[#171B30]/75 rounded-xl p-3 border border-[#2C3152]/70">
                <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-[#1F2440] flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#E5C158]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12c2.5 3.5 5.5 5 9 5s6.5-1.5 9-5" />
                    <path d="M7 15.5l-1.5 2M12 17v2.5M17 15.5l1.5 2" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#FAF6EE]">
                    {showTzitzit ? '3' : '2'}. Cover Your Eyes with Your Right Hand
                  </div>
                  <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                    Close your eyes and gently cover them with your right hand (the 5 fingers represent the 5 <span className="italic">Gevurot</span>, blocking out distractions).
                  </p>
                </div>
              </div>
            </div>

            <div className="text-xs text-[#D6D1E6] bg-[#191D34]/80 rounded-lg px-3.5 py-2.5 border-l-2 border-[#E5C158] leading-relaxed">
              <span className="font-semibold text-[#E5C158]">{showTzitzit ? '4' : '3'}. Set Your Intention (Pause 2–3 sec): </span>
              “I am preparing to declare God’s absolute Oneness and accept His sovereignty over everything.”
            </div>
          </div>

        {/* Ashkenaz Optional Opening (El Melech Ne'eman — without a minyan) */}
        {nusach === 'ashkenaz' && (
          <div className="mb-6 rounded-2xl bg-[#111424]/70 backdrop-blur-md border border-[#D4AF37]/20 p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5C158]">
                  Without a Minyan • Optional Opening
                </span>
                <button
                  type="button"
                  onClick={() => setActiveModal('elMelech')}
                  className="text-[11px] text-[#A5A0B8] hover:text-[#E5C158] underline underline-offset-2 transition-colors"
                >
                  Sources
                </button>
              </div>
              <div
                className={`hebrew-text ${hebrewFontClass} text-xl sm:text-2xl text-[#FAF6EE] text-right`}
                lang="he"
                dir="rtl"
              >
                {formatHebrew('אֵל מֶלֶךְ נֶאֱמָן:', showNikud)}
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#E5C158] font-medium tracking-wide mb-1 leading-snug">
              {betRafePronunciation === 'ashkenazi'
                ? 'Eil ME-lech ne-e-MON'
                : 'el ME-lech ne-e-MAN'}
            </p>
            <p className="text-sm sm:text-base text-[#E6E1D6]">
              God, faithful King.
            </p>
            <p className="text-xs text-[#A5A0B8] italic mt-2 leading-relaxed">
              • Say these 3 words only when praying without a minyan. Their initials spell{' '}
              <span className="text-[#FAF6EE] not-italic font-semibold">
                {formatHebrew('אמן', false)}
              </span>{' '}
              (Amen), completing the 248 words of Shema (245 + 3). With a minyan, skip these and count the chazzan’s repeat of{' '}
              <span className={`hebrew-text ${hebrewFontClass} text-sm not-italic text-[#FAF6EE]`} lang="he" dir="rtl">
                {formatHebrew('ה׳ אֱלֹהֵיכֶם אֱמֶת', showNikud)}
              </span>{' '}
              at the end instead.
            </p>
          </div>
        )}

        {/* PHASE 2: The Declaration */}
        <div className="mb-7">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">
              The Declaration (Say Aloud)
            </span>
            <div className={`hebrew-text ${hebrewFontClass} text-2xl sm:text-3xl tracking-wide text-[#FAF6EE] text-right`} lang="he" dir="rtl">
              {formatHebrew('שְׁמַע יִשְׂרָאֵל', showNikud)}{' '}
              <span className={`text-[#F3D574] ${animationsOn ? 'inline-block animate-mystic-breath' : ''}`}>
                ה׳
              </span>{' '}
              {formatHebrew('אֱ-לֹהֵינוּ', showNikud)}{' '}
              <span className={`text-[#F3D574] ${animationsOn ? 'inline-block animate-mystic-breath' : ''}`}>
                ה׳
              </span>{' '}
              <span className="underline decoration-[#E5C158]/70 underline-offset-4">
                {formatHebrew('אֶחָֽד', showNikud)}
              </span>
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#E5C158] font-medium tracking-wide mb-1 leading-snug">
            {betRafePronunciation === 'ashkenazi'
              ? 'sh’MA yis-ro-EIL A-do-NOY E-lo-HEI-nu A-do-NOY e-CHOD'
              : 'she-MA yis-ra-EL A-do-NAI E-lo-HEI-nu A-do-NAI e-CHAD'}
          </p>
          <p className="text-sm sm:text-base text-[#E6E1D6]">
            Hear, O Israel: the Lord is our God, the Lord is One.{' '}
            <span className="text-xs text-[#8D88A3]">(Deut. 6:4)</span>
          </p>

          {/* 3D Echad Compass (Beginner-Friendly + Softened Floating Glass) */}
          <div className="mt-4 rounded-2xl bg-[#111424]/70 backdrop-blur-md text-[#FAF7F2] p-4 sm:p-5 border border-[#D4AF37]/15">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] uppercase tracking-[0.15em] text-[#E5C158] font-semibold">
                  How to Say &amp; Picture {formatHebrew('אֶחָד', showNikud)} (Echad)
                </span>
                <button
                  type="button"
                  onClick={() => setActiveModal('echad')}
                  className="text-[11px] text-[#A5A0B8] hover:text-[#E5C158] underline underline-offset-2 transition-colors"
                >
                  Sources
                </button>
              </div>

              <p className="text-xs text-[#D6D1E6] mb-3.5 leading-relaxed">
                Each Hebrew letter in <span className="text-[#FAF6EE] font-semibold">{formatHebrew('אֶחָד', showNikud)}</span> has a number value. Say <span className="text-[#FAF6EE] font-medium">“e-CHA”</span>, then hold the final <span className="text-[#E5C158] font-semibold">“D”</span> sound for 2–3 seconds while picturing this 3D map:
              </p>

              {visualsOn && (
                <div className="mb-3.5 flex flex-col items-center justify-center bg-[#0A0C18]/75 rounded-xl py-2.5 px-3 border border-[#282D4B]/70">
                  <svg viewBox="0 0 260 115" className="w-full max-w-[240px] h-24 sm:h-28">
                    <defs>
                      <radialGradient id={`${uid}-centerGlow`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#F3D574" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#F3D574" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <ellipse cx="130" cy="64" rx="85" ry="22" fill="none" stroke="#E5C158" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="45" cy="64" r="2" fill="#E5C158" opacity="0.8" />
                    <circle cx="215" cy="64" r="2" fill="#E5C158" opacity="0.8" />
                    <circle cx="130" cy="42" r="2" fill="#E5C158" opacity="0.8" />
                    <circle cx="130" cy="86" r="2" fill="#E5C158" opacity="0.8" />
                    <line x1="130" y1="12" x2="130" y2="102" stroke="#E5C158" strokeOpacity="0.65" strokeWidth="1.2" />
                    {[14, 18, 22, 26, 30, 34, 38].map((y, idx) => (
                      <line key={idx} x1="126" y1={y} x2="134" y2={y} stroke="#E5C158" strokeOpacity="0.45" strokeWidth="1" />
                    ))}
                    <line x1="124" y1="95" x2="136" y2="95" stroke="#A5A0B8" strokeOpacity="0.6" strokeWidth="1.2" />
                    <circle cx="130" cy="64" r="14" fill={`url(#${uid}-centerGlow)`} />
                    <circle cx="130" cy="64" r="3" fill="#FAF6EE" />
                    <text x="142" y="20" fill="#E5C158" fontSize="8" opacity="0.85">7 Heavens</text>
                    <text x="142" y="98" fill="#A5A0B8" fontSize="8" opacity="0.85">1 Earth</text>
                    <text x="30" y="67" fill="#E5C158" fontSize="8" opacity="0.8">W</text>
                    <text x="223" y="67" fill="#E5C158" fontSize="8" opacity="0.8">E</text>
                    <text x="136" y="42" fill="#E5C158" fontSize="7.5" opacity="0.8">N</text>
                    <text x="136" y="89" fill="#E5C158" fontSize="7.5" opacity="0.8">S</text>
                  </svg>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-start gap-3 bg-[#181C33]/75 rounded-xl p-3 border border-[#2E3459]/70">
                  <div className={`shrink-0 w-8 h-8 rounded-lg bg-[#1F2440] flex items-center justify-center text-lg ${hebrewFontClass} text-[#F3D574]`}>
                    א
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#FAF6EE]">Alef = 1 (Absolute Oneness)</div>
                    <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                      God is One—there is no other power in existence besides Him.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-[#181C33]/75 rounded-xl p-3 border border-[#2E3459]/70">
                  <div className={`shrink-0 w-8 h-8 rounded-lg bg-[#1F2440] flex items-center justify-center text-lg ${hebrewFontClass} text-[#F3D574]`}>
                    ח
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#FAF6EE]">Chet = 8 (7 Heavens + 1 Earth)</div>
                    <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                      He rules over everything above and below—all 7 Heavens and the 1 Earth.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-[#181C33]/75 rounded-xl p-3 border border-[#2E3459]/70">
                  <div className={`shrink-0 w-8 h-8 rounded-lg bg-[#1F2440] flex items-center justify-center text-lg ${hebrewFontClass} text-[#F3D574]`}>
                    ד
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#FAF6EE]">Dalet = 4 (Hold the “D” 2–3 sec)</div>
                    <p className="text-xs text-[#B8B3CC] mt-0.5 leading-relaxed">
                      While extending the “D” sound, picture Him as King over all 4 directions (North, South, East, West).
                    </p>
                  </div>
                </div>
              </div>
          </div>
        </div>

        <hr className="border-[#232742]/70 mb-5" />

        {/* PHASE 3: Silent Response (Baruch Shem) */}
        <div className="mb-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-2">
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">
                Say in a Whisper • Keep Eyes Closed
              </span>
              <button
                type="button"
                onClick={() => setActiveModal('baruchShem')}
                className="text-[11px] text-[#A5A0B8] hover:text-[#E5C158] underline underline-offset-2 transition-colors"
              >
                Sources
              </button>
            </div>
            <div className={`hebrew-text ${hebrewFontClass} text-xl sm:text-2xl text-[#D6D1E6] text-right`} lang="he" dir="rtl">
              {formatHebrew('בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד', showNikud)}
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#E5C158] font-medium tracking-wide mb-1 leading-snug">
            {betRafePronunciation === 'ashkenazi'
              ? 'BO-ruch sheim k’VOD mal-CHU-so l’O-lom vo-ED'
              : `ba-RUCH shem ${betRafePronunciation === 'b' ? 'ke-BOD' : 'ke-VOD'} mal-chu-TO le-o-LAM va-ED`}
          </p>
          <p className="text-sm sm:text-base text-[#E6E1D6]">
            Blessed be the Name of His glorious kingdom forever and ever.
          </p>

          <div className="mt-2.5">
            <p className="text-xs text-[#A5A0B8] italic leading-relaxed">
              • Picture the light you drew down in Echad resting peacefully inside the physical world.
            </p>

            {visualsOn && (
              <div className="mt-2.5 flex items-center justify-center bg-[#0E1120]/70 backdrop-blur-md rounded-xl py-2 px-3 border border-[#D4AF37]/15">
                <svg viewBox="0 0 240 50" className="w-full max-w-[220px] h-10">
                  <defs>
                    <linearGradient id={`${uid}-beamDown`} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#F3D574" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#F3D574" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id={`${uid}-orbGlow`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FAF6EE" stopOpacity="1" />
                      <stop offset="100%" stopColor="#F3D574" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <polygon points="105,4 135,4 155,40 85,40" fill={`url(#${uid}-beamDown)`} />
                  <line x1="30" y1="40" x2="210" y2="40" stroke="#E5C158" strokeOpacity="0.4" strokeWidth="1" />
                  <circle
                    cx="120"
                    cy="40"
                    r="7"
                    fill={`url(#${uid}-orbGlow)`}
                    className={animationsOn ? 'animate-light-descend' : ''}
                  />
                  <circle cx="120" cy="40" r="2.5" fill="#F3D574" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Post-Shema Cue */}
        <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]/80 pt-2 text-center">
          <div className="h-px flex-1 bg-[#232742]/70" />
          <span>
            Open Eyes • Lower Hand • Continue to{' '}
            {betRafePronunciation === 'ashkenazi'
              ? 'V’ohavto'
              : betRafePronunciation === 'b'
                ? 'Ve’ahabta'
                : 'Ve’ahavta'}{' '}
            Below
          </span>
          <div className="h-px flex-1 bg-[#232742]/70" />
        </div>
      </div>

      {/* Centered Sources Modal */}
      {activeModal &&
        SOURCES[activeModal] &&
        createPortal(
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setActiveModal(null)}
            role="dialog"
            aria-modal="true"
            aria-label={SOURCES[activeModal].title}
          >
            <div
              className="w-full max-w-md rounded-2xl bg-[#131629]/95 border border-[#D4AF37]/25 p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#E5C158]">
                  {SOURCES[activeModal].title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close sources"
                  className="h-7 w-7 flex items-center justify-center rounded-lg text-[#A5A0B8] hover:text-[#FAF6EE] hover:bg-white/10 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="space-y-2 text-xs text-[#D6D1E6] leading-relaxed">
                {SOURCES[activeModal].refs.map((ref, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#E5C158]">•</span>
                    <span>{ref}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
