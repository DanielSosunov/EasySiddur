import { useState } from 'react';

const SOURCES = {
  posture: {
    title: 'Posture, Eyes & 5 Gevurot',
    refs: [
      'Shulchan Aruch, Orach Chaim 61:5 (Covering eyes & standing still)',
      'Kaf HaChaim 61:14 & Ben Ish Chai (5 fingers = 5 Gevurot)',
      'Shulchan Aruch, Orach Chaim 24:2 (Holding Tzitzit in left hand)',
    ],
  },
  echad: {
    title: 'The 3D Map of אֶחָד (Echad)',
    refs: [
      'Shulchan Aruch, Orach Chaim 61:6 (Alef = 1, Chet = 7+1, Dalet = 4 directions)',
      'Tur, Orach Chaim 61 (Stretching the Dalet without turning it into a Reish)',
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

export default function ShemaKavana() {
  const [kavanaMode, setKavanaMode] = useState(true);
  const [animationsOn, setAnimationsOn] = useState(true);
  const [visualsOn, setVisualsOn] = useState(true);
  const [openSource, setOpenSource] = useState<SourceKey | null>(null);

  const toggleSource = (key: SourceKey) => {
    setOpenSource(openSource === key ? null : key);
  };

  return (
    <div className="min-h-screen bg-[#090B14] text-[#F4EFE6] px-4 py-6 sm:p-10 font-sans relative overflow-hidden">
      <style>{`
        @keyframes mysticBreath {
          0%, 100% { opacity: 0.65; filter: drop-shadow(0 0 8px rgba(229,193,88,0.45)); }
          50% { opacity: 1; filter: drop-shadow(0 0 16px rgba(229,193,88,0.85)); }
        }
        .animate-mystic-breath {
          animation: mysticBreath 5s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-2xl mx-auto relative z-10">

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
          <div className="flex items-start justify-between sm:block">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#1A1D32] border border-[#D4AF37]/30 text-[#E5C158] text-[11px] font-medium tracking-wide mb-2">
                Edot HaMizrach • עֲדוֹת הַמִּזְרָח
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF6EE]">Shema</h1>
            </div>
            {/* Mobile-only Hebrew Title on top right */}
            <div className="text-2xl font-serif text-[#E5C158] sm:hidden" dir="rtl">
              קְרִיאַת שְׁמַע
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            {/* Desktop Hebrew Title */}
            <div className="hidden sm:block text-3xl font-serif text-[#E5C158]" dir="rtl">
              קְרִיאַת שְׁמַע
            </div>

            {/* Toggles - Left-aligned on mobile, right-aligned on desktop */}
            <div className="flex flex-wrap items-center justify-start sm:justify-end gap-1.5 sm:gap-2">
              {kavanaMode && (
                <>
                  <button
                    type="button"
                    onClick={() => setVisualsOn(!visualsOn)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                      visualsOn
                        ? 'bg-[#1D1B31] text-[#E5C158] border-[#D4AF37]/40'
                        : 'bg-transparent text-[#8B86A0] border-[#2E324D]'
                    }`}
                  >
                    <span>🌌</span>
                    {visualsOn ? 'Visuals' : 'Visuals Off'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setAnimationsOn(!animationsOn)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                      animationsOn
                        ? 'bg-[#1D1B31] text-[#E5C158] border-[#D4AF37]/40'
                        : 'bg-transparent text-[#8B86A0] border-[#2E324D]'
                    }`}
                  >
                    <span>✨</span>
                    {animationsOn ? 'Motion' : 'Motion Off'}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setKavanaMode(!kavanaMode)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all border ${
                  kavanaMode
                    ? 'bg-[#D4AF37] text-[#090B14] border-[#E5C158] font-semibold'
                    : 'bg-transparent text-[#E5C158] border-[#D4AF37]/40'
                }`}
              >
                <span>✦</span>
                {kavanaMode ? 'Kavana: On' : 'Kavana: Off'}
              </button>
            </div>
          </div>
        </div>

        <hr className="border-[#252842] mb-5" />

        {/* PHASE 1: Pre-Shema Preparation */}
        {kavanaMode && (
          <div className="mb-7 rounded-2xl bg-[#121526]/90 border border-[#D4AF37]/20 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5C158]">
                ✦ Before You Close Your Eyes
              </span>
              <button
                type="button"
                onClick={() => toggleSource('posture')}
                aria-label="View sources"
                className="text-xs text-[#8B86A0] hover:text-[#E5C158] transition-colors px-1.5 py-0.5"
              >
                ⓘ
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3.5">
              <div className="bg-[#181C33]/80 rounded-xl p-2.5 sm:p-3 border border-[#2D3254] text-center">
                <div className="text-base sm:text-lg mb-1">🧍</div>
                <div className="text-[11px] sm:text-xs font-semibold text-[#FAF6EE]">Stand Still</div>
                <div className="text-[10px] sm:text-[11px] text-[#9E99B3] leading-tight mt-0.5">Stop moving</div>
              </div>
              <div className="bg-[#181C33]/80 rounded-xl p-2.5 sm:p-3 border border-[#2D3254] text-center">
                <div className="text-base sm:text-lg mb-1">🖐️</div>
                <div className="text-[11px] sm:text-xs font-semibold text-[#FAF6EE]">Cover Eyes</div>
                <div className="text-[10px] sm:text-[11px] text-[#9E99B3] leading-tight mt-0.5">5 Gevurot</div>
              </div>
              <div className="bg-[#181C33]/80 rounded-xl p-2.5 sm:p-3 border border-[#2D3254] text-center">
                <div className="text-base sm:text-lg mb-1">🧶</div>
                <div className="text-[11px] sm:text-xs font-semibold text-[#FAF6EE]">Hold Tzitzit</div>
                <div className="text-[10px] sm:text-[11px] text-[#9E99B3] leading-tight mt-0.5">Over heart</div>
              </div>
            </div>

            <div className="text-xs text-[#D6D1E6] bg-[#1A1E36]/90 rounded-lg px-3 py-2 border-l-2 border-[#E5C158] leading-relaxed">
              <span className="font-semibold text-[#E5C158]">Intention: </span>
              “I am preparing to declare God’s absolute Oneness and accept His sovereignty.”
            </div>

            {openSource === 'posture' && (
              <div className="mt-3 pt-2.5 border-t border-[#2A2F4D] text-[11px] text-[#B8B3CC] space-y-1">
                <div className="font-semibold text-[#E5C158]">{SOURCES.posture.title}:</div>
                {SOURCES.posture.refs.map((ref, i) => (
                  <div key={i} className="pl-2">• {ref}</div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PHASE 2: The Declaration */}
        <div className="mb-7">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">
              The Declaration
            </span>
            <div className="text-2xl sm:text-2xl font-serif tracking-wide text-[#FAF6EE] text-right" dir="rtl">
              שְׁמַע יִשְׂרָאֵל{' '}
              <span className={`${kavanaMode ? 'text-[#F3D574]' : ''} ${kavanaMode && animationsOn ? 'inline-block animate-mystic-breath' : ''}`}>
                יְ-הֹוָ-ה
              </span>{' '}
              אֱ-לֹהֵינוּ{' '}
              <span className={`${kavanaMode ? 'text-[#F3D574]' : ''} ${kavanaMode && animationsOn ? 'inline-block animate-mystic-breath' : ''}`}>
                יְ-הֹוָ-ה
              </span>{' '}
              <span className={kavanaMode ? 'underline decoration-[#E5C158]/70 underline-offset-4' : ''}>
                אֶחָֽד
              </span>
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#E5C158] font-medium tracking-wide mb-1 leading-snug">
            she-MA yis-ra-EL A-do-NAI E-lo-HEI-nu A-do-NAI e-CHAD
          </p>
          <p className="text-sm sm:text-base text-[#E6E1D6]">
            Hear, O Israel: the Lord is our God, the Lord is One.{' '}
            <span className="text-xs text-[#8D88A3]">(Deut. 6:4)</span>
          </p>

          {/* 3D Echad Compass */}
          {kavanaMode && (
            <div className="mt-4 rounded-2xl bg-[#121526] text-[#FAF7F2] p-4 sm:p-5 border border-[#D4AF37]/25">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-[#E5C158] font-semibold">
                  ✦ Inside אֶחָד (Echad)
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-[11px] text-[#A5A0B8]">
                    Hold "D" (2–3s)
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSource('echad')}
                    aria-label="View Echad sources"
                    className="text-xs text-[#8B86A0] hover:text-[#E5C158] transition-colors px-1"
                  >
                    ⓘ
                  </button>
                </div>
              </div>

              {visualsOn && (
                <div className="mb-3.5 flex items-center justify-center bg-[#0B0D19]/70 rounded-xl py-2.5 px-3 border border-[#2A2F4D]">
                  <svg viewBox="0 0 260 115" className="w-full max-w-[240px] h-24 sm:h-28">
                    <defs>
                      <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#F3D574" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#F3D574" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <ellipse cx="130" cy="64" rx="85" ry="22" fill="none" stroke="#E5C158" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="40" y1="64" x2="220" y2="64" stroke="#E5C158" strokeOpacity="0.45" strokeWidth="1" />
                    <line x1="95" y1="45" x2="165" y2="83" stroke="#E5C158" strokeOpacity="0.35" strokeWidth="1" />
                    <line x1="130" y1="12" x2="130" y2="102" stroke="#E5C158" strokeOpacity="0.7" strokeWidth="1.2" />
                    {[20, 26, 32, 38, 44, 50, 56].map((y, idx) => (
                      <line key={idx} x1="125" y1={y} x2="135" y2={y} stroke="#E5C158" strokeOpacity="0.45" strokeWidth="1" />
                    ))}
                    <line x1="123" y1="92" x2="137" y2="92" stroke="#A5A0B8" strokeOpacity="0.6" strokeWidth="1.2" />
                    <circle cx="130" cy="64" r="14" fill="url(#centerGlow)" />
                    <circle cx="130" cy="64" r="3" fill="#FAF6EE" />
                    <text x="142" y="20" fill="#E5C158" fontSize="8" opacity="0.85">7 Heavens</text>
                    <text x="142" y="95" fill="#A5A0B8" fontSize="8" opacity="0.85">1 Earth</text>
                    <text x="26" y="67" fill="#E5C158" fontSize="8" opacity="0.8">W</text>
                    <text x="226" y="67" fill="#E5C158" fontSize="8" opacity="0.8">E</text>
                    <text x="86" y="42" fill="#E5C158" fontSize="8" opacity="0.8">N</text>
                    <text x="168" y="88" fill="#E5C158" fontSize="8" opacity="0.8">S</text>
                  </svg>
                </div>
              )}

              <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                <div className="bg-[#191D36]/85 rounded-xl p-2.5 sm:p-3 border border-[#30365C]">
                  <div className="text-xl sm:text-2xl font-serif text-[#F3D574] mb-0.5">א</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-[#FAF6EE]">1 • Unity</div>
                  <div className="text-[10px] sm:text-[11px] text-[#A5A0B8] leading-tight mt-0.5">
                    He alone exists
                  </div>
                </div>

                <div className="bg-[#191D36]/85 rounded-xl p-2.5 sm:p-3 border border-[#30365C]">
                  <div className="text-xl sm:text-2xl font-serif text-[#F3D574] mb-0.5">ח</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-[#FAF6EE]">7+1 • Vertical</div>
                  <div className="text-[10px] sm:text-[11px] text-[#A5A0B8] leading-tight mt-0.5">
                    Heavens &amp; Earth
                  </div>
                </div>

                <div className="bg-[#191D36]/85 rounded-xl p-2.5 sm:p-3 border border-[#30365C]">
                  <div className="text-xl sm:text-2xl font-serif text-[#F3D574] mb-0.5">ד</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-[#FAF6EE]">4 • Compass</div>
                  <div className="text-[10px] sm:text-[11px] text-[#A5A0B8] leading-tight mt-0.5">
                    N · S · E · W
                  </div>
                </div>
              </div>

              {openSource === 'echad' && (
                <div className="mt-3 pt-2.5 border-t border-[#2A2F4D] text-[11px] text-[#C7C2D9] space-y-1">
                  <div className="font-semibold text-[#E5C158]">{SOURCES.echad.title}:</div>
                  {SOURCES.echad.refs.map((ref, i) => (
                    <div key={i} className="pl-2">• {ref}</div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <hr className="border-[#252842] mb-5" />

        {/* PHASE 3: Silent Response (Baruch Shem) */}
        <div className="mb-7">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">
                {kavanaMode ? 'Whispered • Eyes Closed' : 'Silent Response'}
              </span>
              {kavanaMode && (
                <button
                  type="button"
                  onClick={() => toggleSource('baruchShem')}
                  aria-label="View Baruch Shem sources"
                  className="text-xs text-[#8B86A0] hover:text-[#E5C158] transition-colors px-1"
                >
                  ⓘ
                </button>
              )}
            </div>
            <div className="text-xl font-serif text-[#D6D1E6] text-right" dir="rtl">
              בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#E5C158] font-medium tracking-wide mb-1 leading-snug">
            ba-RUCH shem ke-VOD mal-chu-TO le-o-LAM va-ED
          </p>
          <p className="text-sm sm:text-base text-[#E6E1D6]">
            Blessed be the Name of His glorious kingdom forever and ever.
          </p>

          {kavanaMode && (
            <div className="mt-2.5">
              <p className="text-xs text-[#A5A0B8] italic leading-relaxed">
                ✦ Picture the light drawn down in Echad resting peacefully inside the physical world.
              </p>

              {visualsOn && (
                <div className="mt-2.5 flex items-center justify-center bg-[#101324]/70 rounded-xl py-2 px-3 border border-[#252842]">
                  <svg viewBox="0 0 240 50" className="w-full max-w-[220px] h-10">
                    <defs>
                      <linearGradient id="beamDown" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#F3D574" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#F3D574" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <polygon points="105,4 135,4 155,40 85,40" fill="url(#beamDown)" />
                    <line x1="30" y1="40" x2="210" y2="40" stroke="#E5C158" strokeOpacity="0.4" strokeWidth="1" />
                    <circle cx="120" cy="40" r="3" fill="#F3D574" />
                  </svg>
                </div>
              )}
            </div>
          )}

          {kavanaMode && openSource === 'baruchShem' && (
            <div className="mt-3 p-3 rounded-lg bg-[#121526] border border-[#D4AF37]/25 text-[11px] text-[#C7C2D9] space-y-1">
              <div className="font-semibold text-[#E5C158]">{SOURCES.baruchShem.title}:</div>
              {SOURCES.baruchShem.refs.map((ref, i) => (
                <div key={i} className="pl-2">• {ref}</div>
              ))}
            </div>
          )}
        </div>

        {/* Post-Shema Cue */}
        {kavanaMode && (
          <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]/80 py-2 text-center">
            <div className="h-px flex-1 bg-[#252842]" />
            <span>Open Eyes • Lower Hand • Resume</span>
            <div className="h-px flex-1 bg-[#252842]" />
          </div>
        )}

      </div>
    </div>
  );
}
