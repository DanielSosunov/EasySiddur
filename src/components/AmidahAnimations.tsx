import type { SeasonOption, SpecialDay } from '../types/prayer';

function CornerBrackets() {
  return (
    <g>
      {/* Double-ruled gilded manuscript corner brackets with tiny diamond pin */}
      <path
        d="M16 36 V16 H38 M384 36 V16 H362 M16 186 V206 H38 M384 186 V206 H362"
        strokeWidth="0.95"
        strokeOpacity="0.32"
      />
      <path
        d="M21 31 V21 H33 M379 31 V21 H367 M21 191 V201 H33 M379 191 V201 H367"
        strokeWidth="0.55"
        strokeOpacity="0.18"
      />
      <path
        d="M16 16 l3.2 0 l-1.6 1.6 Z M384 16 l-3.2 0 l1.6 1.6 Z M16 206 l3.2 0 l-1.6 -1.6 Z M384 206 l-3.2 0 l1.6 -1.6 Z"
        fill="currentColor"
        fillOpacity="0.34"
        stroke="none"
      />
      <line x1="48" y1="16" x2="352" y2="16" strokeWidth="0.45" strokeOpacity="0.14" strokeDasharray="2 7" />
      <line x1="48" y1="206" x2="352" y2="206" strokeWidth="0.45" strokeOpacity="0.14" strokeDasharray="2 7" />
    </g>
  );
}

/** Tasteful geometric royal crown-arc overlay for Aseret Yemei Teshuvah (HaMelech) */
function CrownArcOverlay({ y = 26, scale = 1 }: { y?: number; scale?: number }) {
  return (
    <g transform={`translate(200 ${y}) scale(${scale})`}>
      <g className="amidah-svg-crest">
        <path
          d="M-30 12 L-25 -3 L-13 6 L0 -11 L13 6 L25 -3 L30 12 Z"
          strokeWidth="1.4"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <line x1="-30" y1="12" x2="30" y2="12" strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="-28" y1="8.5" x2="28" y2="8.5" strokeWidth="0.7" strokeOpacity="0.45" strokeDasharray="2 3" />
        <circle cx="-25" cy="-5" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="0" cy="-13" r="2.1" fill="currentColor" stroke="none" />
        <circle cx="25" cy="-5" r="1.6" fill="currentColor" stroke="none" />
      </g>
    </g>
  );
}

/** Quiet open Book of Life overlay for Aseret Yemei Teshuvah (Zochreinu / Mi Chamocha / Uchtov / U'besefer) */
function BookOfLifeOverlay({ x = 200, y = 166, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="amidah-svg-breathe">
        <ellipse cx="0" cy="0" rx="34" ry="14" fill="currentColor" fillOpacity="0.09" stroke="none" />
      </g>
      <path d="M0 -8 C-10 -12 -22 -11 -28 -7 V10 C-22 6 -10 5 0 9 Z" strokeWidth="1.25" fill="currentColor" fillOpacity="0.09" />
      <path d="M0 -8 C10 -12 22 -11 28 -7 V10 C22 6 10 5 0 9 Z" strokeWidth="1.25" fill="currentColor" fillOpacity="0.09" />
      <line x1="0" y1="-8" x2="0" y2="9" strokeWidth="1.15" strokeOpacity="0.65" />
      <line x1="-22" y1="-3" x2="-6" y2="-4" strokeWidth="0.75" strokeOpacity="0.55" />
      <line x1="-22" y1="1.5" x2="-6" y2="0.5" strokeWidth="0.75" strokeOpacity="0.45" />
      <line x1="6" y1="-4" x2="22" y2="-3" strokeWidth="0.75" strokeOpacity="0.55" />
      <line x1="6" y1="0.5" x2="22" y2="1.5" strokeWidth="0.75" strokeOpacity="0.45" />
      <line x1="-22" y1="5.5" x2="-8" y2="4.5" strokeWidth="0.7" strokeOpacity="0.38" />
      <line x1="8" y1="4.5" x2="22" y2="5.5" strokeWidth="0.7" strokeOpacity="0.38" />
    </g>
  );
}

/** Classic 3-chain hanging sanctuary oil lamp (non-eye silhouette) */
function HangingOilLamp({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="amidah-svg-pendulum">
        <line x1="0" y1="0" x2="0" y2="12" strokeWidth="0.75" strokeOpacity="0.52" />
        <path d="M-7 24 L0 12 L7 24" strokeWidth="0.65" strokeOpacity="0.45" />
        <path d="M-7.5 24 Q-6.5 31 0 32.5 Q6.5 31 7.5 24 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.16" />
        <line x1="0" y1="32.5" x2="0" y2="35.5" strokeWidth="0.9" strokeOpacity="0.55" />
        <path
          d="M0 23.5 C-2.5 21.5 -2.1 19 0 16.8 C2.1 19 2.5 21.5 0 23.5 Z"
          fill="currentColor"
          fillOpacity="0.88"
          stroke="none"
          className="amidah-svg-flame"
        />
      </g>
    </g>
  );
}

/** Symmetrical swaying olive bough framing scenes cleanly */
function OliveBough({
  x,
  y,
  mirror = false,
  scale = 1,
}: {
  x: number;
  y: number;
  mirror?: boolean;
  scale?: number;
}) {
  const sx = mirror ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${scale})`}>
      <g className={mirror ? 'amidah-svg-sway-alt' : 'amidah-svg-sway'}>
        <path
          d="M0 0 C-22 -14 -40 -42 -42 -78"
          strokeWidth="1.25"
          strokeOpacity="0.65"
          pathLength="100"
          className="amidah-svg-draw-d2"
        />
        <path d="M-16 -18 C-28 -18 -34 -24 -36 -31 C-27 -30 -20 -25 -16 -18 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.09" className="amidah-svg-leaf-glow" />
        <path d="M-18 -20 L-32 -28" strokeWidth="0.45" strokeOpacity="0.38" />
        <path d="M-16 -18 C-14 -30 -10 -36 -4 -40 C-7 -30 -11 -23 -16 -18 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.07" />
        <path d="M-15 -21 L-7 -36" strokeWidth="0.45" strokeOpacity="0.35" />
        <path d="M-30 -40 C-42 -40 -48 -46 -49 -53 C-40 -52 -33 -47 -30 -40 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.09" className="amidah-svg-leaf-glow" />
        <path d="M-32 -42 L-45 -50" strokeWidth="0.45" strokeOpacity="0.38" />
        <path d="M-30 -40 C-26 -52 -22 -58 -16 -62 C-20 -52 -24 -45 -30 -40 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.07" />
        <path d="M-28 -43 L-19 -58" strokeWidth="0.45" strokeOpacity="0.35" />
        <path d="M-39 -62 C-48 -63 -52 -69 -52 -75 C-45 -74 -41 -68 -39 -62 Z" strokeWidth="0.95" fill="currentColor" fillOpacity="0.1" />
        <path d="M-40 -63 C-38 -72 -35 -77 -30 -81 C-32 -73 -35 -67 -40 -63 Z" strokeWidth="0.85" fill="currentColor" fillOpacity="0.08" />
        <ellipse cx="-24" cy="-34" rx="2.1" ry="2.8" fill="currentColor" fillOpacity="0.3" strokeWidth="0.65" />
        <ellipse cx="-35" cy="-54" rx="1.8" ry="2.4" fill="currentColor" fillOpacity="0.28" strokeWidth="0.6" />
      </g>
    </g>
  );
}

/**
 * Full Weekday Amidah animated brass SVG emblem library (all 21 sections + all seasonal & special-day overlays).
 * Strictly non-figurative: no human figures, faces, hands, animals, birds, sun, moon, stars, crosses, wings, or Hebrew letters.
 * Every animated transform is anchored at (0, 0) inside a `<g transform="translate(...)">` for mobile-Safari reliability.
 */
export function AmidahAnimatedEmblem({
  sectionId,
  season,
  specialDay,
  motionOn,
}: {
  sectionId: string;
  season: SeasonOption;
  specialDay: SpecialDay;
  motionOn: boolean;
}) {
  const isWinter = season === 'winter';
  const isAseret = specialDay === 'aseret-yemei';
  const stageCls = `w-full max-w-[25rem] sm:max-w-[29rem] h-auto text-brass-600 dark:text-[#E2B869] ${
    motionOn ? '' : 'amidah-motion-off'
  }`;

  switch (sectionId) {
    /* 0. Opening — 3 steps back, 3 steps forward, feet together */
    case 'amidah-opening':
      return (
        <svg
          viewBox="0 0 400 220"
          className={stageCls}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-label="Animated three-bay Jerusalem stone courtyard gatehouse with perspective walkway and stepping stones illustrating three steps back, three steps forward, and standing still"
          role="img"
        >
          <defs>
            <radialGradient id="opening-aura-lg" cx="50%" cy="38%" r="48%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.24" />
              <stop offset="52%" stopColor="currentColor" stopOpacity="0.07" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="opening-path-wash" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.02" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.11" />
            </linearGradient>
          </defs>
          <g transform="translate(200 78)">
            <ellipse cx="0" cy="0" rx="122" ry="66" fill="url(#opening-aura-lg)" className="amidah-svg-breathe" stroke="none" />
            <circle cx="0" cy="0" r="82" strokeWidth="0.6" strokeOpacity="0.16" strokeDasharray="2 7" className="amidah-svg-spin-slow" />
          </g>
          <CornerBrackets />
          <path d="M20 116 Q72 96 122 112 M278 112 Q328 96 380 116" strokeWidth="0.85" strokeOpacity="0.26" pathLength="100" className="amidah-svg-draw" />
          <path d="M16 122 H384" strokeWidth="1.2" strokeOpacity="0.4" pathLength="100" className="amidah-svg-draw" />
          <path d="M84 122 V74 a22 22 0 0 1 44 0 V122" strokeWidth="1.25" strokeOpacity="0.68" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M90 122 V76 a16 16 0 0 1 32 0 V122" strokeWidth="0.75" strokeOpacity="0.34" />
          <path d="M272 122 V74 a22 22 0 0 1 44 0 V122" strokeWidth="1.25" strokeOpacity="0.68" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M278 122 V76 a16 16 0 0 1 32 0 V122" strokeWidth="0.75" strokeOpacity="0.34" />
          <line x1="74" y1="52" x2="146" y2="52" strokeWidth="0.9" strokeOpacity="0.38" />
          <line x1="254" y1="52" x2="326" y2="52" strokeWidth="0.9" strokeOpacity="0.38" />
          <line x1="74" y1="47" x2="148" y2="47" strokeWidth="0.65" strokeOpacity="0.24" />
          <line x1="252" y1="47" x2="326" y2="47" strokeWidth="0.65" strokeOpacity="0.24" />
          {[66, 84, 102].map((y) => (
            <g key={y} strokeWidth="0.6" strokeOpacity="0.22">
              <line x1="74" y1={y} x2="84" y2={y} />
              <line x1="128" y1={y} x2="146" y2={y} />
              <line x1="254" y1={y} x2="272" y2={y} />
              <line x1="316" y1={y} x2="326" y2={y} />
            </g>
          ))}
          <path d="M146 122 V66 a54 54 0 0 1 108 0 V122" strokeWidth="2.05" fill="currentColor" fillOpacity="0.045" pathLength="100" className="amidah-svg-draw" />
          <path d="M156 122 V68 a44 44 0 0 1 88 0 V122" strokeWidth="1.15" strokeOpacity="0.62" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M165 122 V70 a35 35 0 0 1 70 0 V122" strokeWidth="0.8" strokeOpacity="0.34" strokeDasharray="1.8 4.2" />
          {/* Radial keystone voussoir stone joints along central gatehouse arch */}
          {[-66, -44, -22, 0, 22, 44, 66].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={200 + Math.cos(rad) * 44}
                y1={66 + Math.sin(rad) * 44}
                x2={200 + Math.cos(rad) * 54}
                y2={66 + Math.sin(rad) * 54}
                strokeWidth="0.7"
                strokeOpacity="0.34"
              />
            );
          })}
          {/* Fine terrace parapet merlon finials on side gatehouse walls */}
          {[76, 94, 112, 130, 262, 280, 298, 316].map((x) => (
            <path key={x} d={`M${x} 47 V42 H${x + 8} V47`} strokeWidth="0.75" strokeOpacity="0.34" />
          ))}
          <path d="M146 122 V66 a54 54 0 0 1 108 0 V122" strokeWidth="2.6" strokeOpacity="0.88" pathLength="100" className="amidah-svg-shimmer" />
          <path d="M156 122 V68 a44 44 0 0 1 88 0 V122" strokeWidth="1.7" strokeOpacity="0.65" pathLength="100" className="amidah-svg-shimmer-rev" />
          <g transform="translate(200 18)">
            <path d="M0 -5 l4.2 5 l-4.2 5 l-4.2-5 Z" fill="currentColor" fillOpacity="0.42" strokeWidth="0.95" className="amidah-svg-crest" />
          </g>
          <HangingOilLamp x={200} y={34} />
          <polygon points="82,202 162,122 238,122 318,202" fill="url(#opening-path-wash)" stroke="none" />
          <path d="M82 202 L162 122" strokeWidth="1.15" strokeOpacity="0.42" pathLength="100" className="amidah-svg-draw" />
          <path d="M318 202 L238 122" strokeWidth="1.15" strokeOpacity="0.42" pathLength="100" className="amidah-svg-draw" />
          <path d="M118 202 L172 122 M282 202 L228 122" strokeWidth="0.6" strokeOpacity="0.2" strokeDasharray="3 5" />
          {[[148, 252, 122], [142, 258, 127], [134, 266, 134], [124, 276, 143], [112, 288, 155], [98, 302, 170], [88, 312, 186]].map(([x1, x2, y], i) => (
            <line key={i} x1={x1} y1={y} x2={x2} y2={y} strokeWidth={i === 0 ? 1.3 : 0.65} strokeOpacity={i === 0 ? 0.62 : 0.2} />
          ))}
          <OliveBough x={66} y={122} scale={0.86} />
          <OliveBough x={334} y={122} mirror scale={0.86} />
          <path d="M170 192 Q200 201 230 192" strokeWidth="0.95" className="amidah-svg-back-1" />
          <path d="M158 200 Q200 211 242 200" strokeWidth="0.85" className="amidah-svg-back-2" />
          <path d="M146 208 Q200 220 254 208" strokeWidth="0.75" className="amidah-svg-back-3" />
          <g transform="translate(200 186)"><g className="amidah-svg-step-1"><rect x="-26" y="-5" width="16" height="10" rx="5" strokeWidth="1.2" fill="currentColor" fillOpacity="0.11" /><rect x="10" y="-7" width="16" height="10" rx="5" strokeWidth="1.2" fill="currentColor" fillOpacity="0.11" /></g></g>
          <g transform="translate(200 166)"><g className="amidah-svg-step-2"><rect x="-21" y="-6" width="13.5" height="8.5" rx="4.25" strokeWidth="1.2" fill="currentColor" fillOpacity="0.13" /><rect x="7.5" y="-3" width="13.5" height="8.5" rx="4.25" strokeWidth="1.2" fill="currentColor" fillOpacity="0.13" /></g></g>
          <g transform="translate(200 148)"><g className="amidah-svg-step-3"><rect x="-16" y="-3.5" width="11.5" height="7.5" rx="3.75" strokeWidth="1.25" fill="currentColor" fillOpacity="0.16" /><rect x="4.5" y="-5.5" width="11.5" height="7.5" rx="3.75" strokeWidth="1.25" fill="currentColor" fillOpacity="0.16" /></g></g>
          <g transform="translate(200 132)"><g className="amidah-svg-step-stand"><ellipse cx="0" cy="0" rx="21" ry="8" strokeWidth="0.95" strokeOpacity="0.6" /><rect x="-9" y="-3.8" width="8.2" height="7.6" rx="3.8" strokeWidth="1.35" fill="currentColor" fillOpacity="0.24" /><rect x="0.8" y="-3.8" width="8.2" height="7.6" rx="3.8" strokeWidth="1.35" fill="currentColor" fillOpacity="0.24" /></g></g>
          <circle cx="176" cy="110" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="224" cy="112" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="188" cy="100" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="212" cy="104" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-8" />
          <circle cx="200" cy="94" r="1.2" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
        </svg>
      );

    /* 1. Avot — Shield of Abraham (+ Zochreinu Book of Life in Aseret Yemei) */
    case 'avot':
      return (
        <svg
          viewBox="0 0 400 220"
          className={stageCls}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-label={isAseret ? 'Animated shield of the Patriarchs with open Book of Life scroll for Zochreinu' : 'Animated monumental shield enveloping three fluted limestone arches flanked by olive boughs representing protection and the Patriarchs'}
          role="img"
        >
          <defs>
            <radialGradient id="avot-aura-grand" cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.24" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="0.08" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="avot-shield-wash" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.14" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 102)">
            <ellipse cx="0" cy="0" rx="138" ry="86" fill="url(#avot-aura-grand)" className="amidah-svg-breathe" stroke="none" />
            <circle cx="0" cy="0" r="88" strokeWidth="0.75" strokeOpacity="0.22" strokeDasharray="2 6.5" className="amidah-svg-spin-slow" />
            <circle cx="0" cy="0" r="102" strokeWidth="0.55" strokeOpacity="0.15" strokeDasharray="14 10 2 10" className="amidah-svg-spin-slow-rev" />
            <circle cx="0" cy="0" r="114" strokeWidth="0.45" strokeOpacity="0.1" strokeDasharray="1 8" className="amidah-svg-spin-slow" />
          </g>
          <path d="M22 194 H378" strokeWidth="1.35" strokeOpacity="0.44" pathLength="100" className="amidah-svg-draw" />
          <path d="M58 186 H342" strokeWidth="1.1" strokeOpacity="0.35" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M96 178 H304" strokeWidth="0.95" strokeOpacity="0.28" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M132 171 H268" strokeWidth="0.85" strokeOpacity="0.22" pathLength="100" className="amidah-svg-draw-d2" />
          {[82, 122, 162, 200, 238, 278, 318].map((x) => (
            <line key={x} x1={x} y1="186" x2={x} y2="194" strokeWidth="0.7" strokeOpacity="0.24" />
          ))}
          <OliveBough x={96} y={184} scale={1.15} />
          <OliveBough x={304} y={184} mirror scale={1.15} />
          <path d="M200 16 L124 42 v54 c0 45 31 76.5 76 89.5 c45-13 76-44.5 76-89.5 V42 L200 16 Z" fill="url(#avot-shield-wash)" strokeWidth="2.15" pathLength="100" className="amidah-svg-draw" />
          <path d="M200 25 L133 48 v48 c0 39 27 66.5 67 78.5 c40-12 67-39.5 67-78.5 V48 L200 25 Z" strokeWidth="1.15" strokeOpacity="0.6" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M200 33 L141 53.5 v42 c0 33.5 23 57 59 67.5 c36-10.5 59-34 59-67.5 v-42 L200 33 Z" strokeWidth="0.85" strokeOpacity="0.35" strokeDasharray="1.5 4.2" />
          <path d="M200 16 L124 42 v54 c0 45 31 76.5 76 89.5 c45-13 76-44.5 76-89.5 V42 L200 16 Z" strokeWidth="2.8" strokeOpacity="0.92" pathLength="100" className="amidah-svg-shimmer" />
          <path d="M200 25 L133 48 v48 c0 39 27 66.5 67 78.5 c40-12 67-39.5 67-78.5 V48 L200 25 Z" strokeWidth="1.9" strokeOpacity="0.72" pathLength="100" className="amidah-svg-shimmer-rev" />
          <path d="M150 134 V93 a13 13 0 0 1 26 0 V134" strokeWidth="1.5" pathLength="100" className="amidah-svg-draw-d2" />
          <path d="M155 134 V95 a8 8 0 0 1 16 0 V134" strokeWidth="0.85" strokeOpacity="0.46" />
          <line x1="147" y1="93" x2="153" y2="93" strokeWidth="1" strokeOpacity="0.55" />
          <line x1="173" y1="93" x2="179" y2="93" strokeWidth="1" strokeOpacity="0.55" />
          <path d="M224 134 V93 a13 13 0 0 1 26 0 V134" strokeWidth="1.5" pathLength="100" className="amidah-svg-draw-d2" />
          <path d="M229 134 V95 a8 8 0 0 1 16 0 V134" strokeWidth="0.85" strokeOpacity="0.46" />
          <line x1="221" y1="93" x2="227" y2="93" strokeWidth="1" strokeOpacity="0.55" />
          <line x1="247" y1="93" x2="253" y2="93" strokeWidth="1" strokeOpacity="0.55" />
          <path d="M183 134 V78 a17 17 0 0 1 34 0 V134" strokeWidth="2.0" fill="currentColor" fillOpacity="0.07" pathLength="100" className="amidah-svg-draw-d3" />
          <path d="M188 134 V80 a12 12 0 0 1 24 0 V134" strokeWidth="1" strokeOpacity="0.54" />
          {/* Fine fluted vertical trim inside the Patriarchs' triple arches */}
          {[159, 167, 194, 206, 233, 241].map((fx) => (
            <line key={fx} x1={fx} y1={fx === 194 || fx === 206 ? 98 : 108} x2={fx} y2="134" strokeWidth="0.45" strokeOpacity="0.22" />
          ))}
          {/* Engraved upper shield crest rib & riveted border pins */}
          <path d="M200 18 V33" strokeWidth="0.9" strokeOpacity="0.48" />
          <circle cx="133" cy="48" r="1.4" fill="currentColor" fillOpacity="0.45" stroke="none" />
          <circle cx="267" cy="48" r="1.4" fill="currentColor" fillOpacity="0.45" stroke="none" />
          <circle cx="133" cy="96" r="1.4" fill="currentColor" fillOpacity="0.45" stroke="none" />
          <circle cx="267" cy="96" r="1.4" fill="currentColor" fillOpacity="0.45" stroke="none" />
          <line x1="179" y1="78" x2="187" y2="78" strokeWidth="1.1" strokeOpacity="0.6" />
          <line x1="213" y1="78" x2="221" y2="78" strokeWidth="1.1" strokeOpacity="0.6" />
          <line x1="143" y1="134.5" x2="257" y2="134.5" strokeWidth="1.45" strokeOpacity="0.68" pathLength="100" className="amidah-svg-draw-d1" />
          <line x1="156" y1="141" x2="244" y2="141" strokeWidth="0.95" strokeOpacity="0.4" />
          <line x1="168" y1="147" x2="232" y2="147" strokeWidth="0.65" strokeOpacity="0.26" />
          <HangingOilLamp x={200} y={61} scale={0.8} />
          <g transform="translate(200 39)">
            <path d="M0 -6 l4.8 6 l-4.8 6 l-4.8-6 Z" fill="currentColor" fillOpacity="0.4" strokeWidth="1.05" className="amidah-svg-crest" />
          </g>
          {isAseret && <BookOfLifeOverlay x={200} y={160} scale={0.92} />}
          <circle cx="163" cy="126" r="1.2" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="237" cy="128" r="1.2" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="184" cy="118" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="216" cy="120" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-8" />
          <circle cx="200" cy="112" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
        </svg>
      );

    /* 2. Gevurot — Summer Dew / Winter Wind+Rain (+ Mi Chamocha Book of Life in Aseret Yemei) */
    case 'gevurot':
      return (
        <svg
          viewBox="0 0 400 220"
          className={stageCls}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-label={isWinter ? 'Animated wind currents and rain nourishing a flourishing blossom' : 'Animated mist vaults and dew droplets nourishing a flourishing blossom'}
          role="img"
        >
          <defs>
            <radialGradient id="gevurot-aura-grand" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.06" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gevurot-hill-far" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.07" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="gevurot-hill-near" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.12" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 132)"><ellipse cx="0" cy="0" rx="142" ry="62" fill="url(#gevurot-aura-grand)" className="amidah-svg-breathe" stroke="none" /></g>
          {isWinter ? (
            <>
              <path d="M18 28 Q110 6 200 28 T382 24" strokeWidth="1.3" strokeOpacity="0.58" pathLength="100" className="amidah-svg-wind-1" />
              <path d="M36 46 Q128 28 220 46 T386 40" strokeWidth="1.1" strokeOpacity="0.46" pathLength="100" className="amidah-svg-wind-2" />
              <path d="M16 64 Q108 48 200 64 T364 58" strokeWidth="0.95" strokeOpacity="0.34" pathLength="100" className="amidah-svg-wind-3" />
              <path d="M54 80 Q144 68 234 80 T376 74" strokeWidth="0.8" strokeOpacity="0.24" pathLength="100" className="amidah-svg-wind-4" />
              <line x1="48" y1="36" x2="39" y2="56" strokeWidth="1.15" strokeOpacity="0.58" className="amidah-svg-rain-1" />
              <line x1="78" y1="22" x2="68" y2="44" strokeWidth="1.45" className="amidah-svg-rain-2" />
              <line x1="108" y1="32" x2="99" y2="52" strokeWidth="1.25" strokeOpacity="0.78" className="amidah-svg-rain-3" />
              <line x1="138" y1="18" x2="128" y2="41" strokeWidth="1.55" className="amidah-svg-rain-4" />
              <line x1="168" y1="28" x2="159" y2="49" strokeWidth="1.35" strokeOpacity="0.84" className="amidah-svg-rain-5" />
              <line x1="198" y1="20" x2="188" y2="42" strokeWidth="1.5" className="amidah-svg-rain-6" />
              <line x1="228" y1="32" x2="219" y2="52" strokeWidth="1.25" strokeOpacity="0.74" className="amidah-svg-rain-7" />
              <line x1="258" y1="18" x2="248" y2="40" strokeWidth="1.5" className="amidah-svg-rain-8" />
              <line x1="288" y1="28" x2="279" y2="48" strokeWidth="1.3" strokeOpacity="0.8" className="amidah-svg-rain-9" />
              <line x1="318" y1="22" x2="309" y2="43" strokeWidth="1.4" className="amidah-svg-rain-10" />
              <line x1="348" y1="36" x2="339" y2="56" strokeWidth="1.15" strokeOpacity="0.58" className="amidah-svg-rain-11" />
              <line x1="122" y1="48" x2="115" y2="63" strokeWidth="0.95" strokeOpacity="0.42" className="amidah-svg-rain-12" />
              <line x1="214" y1="46" x2="207" y2="61" strokeWidth="0.95" strokeOpacity="0.42" className="amidah-svg-rain-13" />
              <line x1="274" y1="48" x2="267" y2="63" strokeWidth="0.95" strokeOpacity="0.42" className="amidah-svg-rain-14" />
            </>
          ) : (
            <>
              <path d="M36 32 Q200 6 364 32" strokeWidth="1.1" strokeOpacity="0.34" pathLength="100" className="amidah-svg-draw" />
              <path d="M68 48 Q200 28 332 48" strokeWidth="0.95" strokeOpacity="0.26" pathLength="100" className="amidah-svg-draw-d1" />
              <path d="M104 62 Q200 47 296 62" strokeWidth="0.8" strokeOpacity="0.19" pathLength="100" className="amidah-svg-draw-d2" />
              <path d="M138 74 Q200 65 262 74" strokeWidth="0.65" strokeOpacity="0.14" pathLength="100" className="amidah-svg-draw-d2" />
              <path d="M58 46 c-2 3-3.5 5-3.5 6.8 a3.5 3.5 0 0 0 7 0 c0-1.8-1.5-3.8-3.5-6.8 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.12" className="amidah-svg-drop-1" />
              <path d="M88 30 c-2.6 3.9-4.5 6.3-4.5 8.6 a4.5 4.5 0 0 0 9 0 c0-2.3-1.9-4.7-4.5-8.6 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.17" className="amidah-svg-drop-2" />
              <path d="M118 42 c-2.2 3.3-3.7 5.3-3.7 7.3 a3.7 3.7 0 0 0 7.4 0 c0-2-1.5-4-3.7-7.3 Z" strokeWidth="1.1" fill="currentColor" fillOpacity="0.14" className="amidah-svg-drop-6" />
              <path d="M148 26 c-2.8 4.2-4.8 6.8-4.8 9.2 a4.8 4.8 0 0 0 9.6 0 c0-2.4-2-5-4.8-9.2 Z" strokeWidth="1.25" fill="currentColor" fillOpacity="0.2" className="amidah-svg-drop-9" />
              <path d="M174 38 c-2.1 3.1-3.6 5-3.6 6.9 a3.6 3.6 0 0 0 7.2 0 c0-1.9-1.5-3.8-3.6-6.9 Z" strokeWidth="1.05" fill="currentColor" fillOpacity="0.14" className="amidah-svg-drop-8" />
              <path d="M200 18 c-3.2 4.8-5.4 7.8-5.4 10.5 a5.4 5.4 0 0 0 10.8 0 c0-2.7-2.2-5.7-5.4-10.5 Z" strokeWidth="1.35" fill="currentColor" fillOpacity="0.24" className="amidah-svg-drop-3" />
              <path d="M226 38 c-2.1 3.1-3.6 5-3.6 6.9 a3.6 3.6 0 0 0 7.2 0 c0-1.9-1.5-3.8-3.6-6.9 Z" strokeWidth="1.05" fill="currentColor" fillOpacity="0.14" className="amidah-svg-drop-10" />
              <path d="M252 26 c-2.8 4.2-4.8 6.8-4.8 9.2 a4.8 4.8 0 0 0 9.6 0 c0-2.4-2-5-4.8-9.2 Z" strokeWidth="1.25" fill="currentColor" fillOpacity="0.2" className="amidah-svg-drop-11" />
              <path d="M282 42 c-2.2 3.3-3.7 5.3-3.7 7.3 a3.7 3.7 0 0 0 7.4 0 c0-2-1.5-4-3.7-7.3 Z" strokeWidth="1.1" fill="currentColor" fillOpacity="0.14" className="amidah-svg-drop-7" />
              <path d="M312 30 c-2.6 3.9-4.5 6.3-4.5 8.6 a4.5 4.5 0 0 0 9 0 c0-2.3-1.9-4.7-4.5-8.6 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.17" className="amidah-svg-drop-4" />
              <path d="M342 46 c-2 3-3.5 5-3.5 6.8 a3.5 3.5 0 0 0 7 0 c0-1.8-1.5-3.8-3.5-6.8 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.12" className="amidah-svg-drop-5" />
              <path d="M198 54 c-1.9 2.8-3.1 4.4-3.1 6.1 a3.1 3.1 0 0 0 6.2 0 c0-1.7-1.2-3.3-3.1-6.1 Z" strokeWidth="0.95" fill="currentColor" fillOpacity="0.12" className="amidah-svg-drop-12" />
            </>
          )}
          <path d="M14 186 Q90 138 168 166 Q254 134 386 184 V206 H14 Z" fill="url(#gevurot-hill-far)" stroke="none" />
          <path d="M14 184 Q90 140 168 166 Q254 136 386 182" strokeWidth="0.9" strokeOpacity="0.3" pathLength="100" className="amidah-svg-draw" />
          <path d="M24 176 Q92 148 162 170 M240 168 Q304 148 374 174" strokeWidth="0.55" strokeOpacity="0.2" strokeDasharray="3 5" />
          <path d="M14 190 Q116 156 200 176 Q292 154 386 190 V206 H14 Z" fill="url(#gevurot-hill-near)" stroke="none" />
          <path d="M22 182 Q112 164 200 180 T378 182" strokeWidth="1.3" strokeOpacity="0.52" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M64 194 Q200 184 336 194" strokeWidth="0.85" strokeOpacity="0.28" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M110 200 Q200 193 290 200" strokeWidth="0.55" strokeOpacity="0.18" />
          <g transform="translate(86 180)"><ellipse cx="0" cy="0" rx="18" ry="3.5" strokeWidth="1" className="amidah-svg-ripple-1" /></g>
          <g transform="translate(132 182)"><ellipse cx="0" cy="0" rx="16" ry="3.2" strokeWidth="0.95" className="amidah-svg-ripple-5" /></g>
          <g transform="translate(174 183)"><ellipse cx="0" cy="0" rx="22" ry="4" strokeWidth="1.05" className="amidah-svg-ripple-3" /></g>
          <g transform="translate(226 183)"><ellipse cx="0" cy="0" rx="19" ry="3.6" strokeWidth="1" className="amidah-svg-ripple-4" /></g>
          <g transform="translate(268 182)"><ellipse cx="0" cy="0" rx="17" ry="3.3" strokeWidth="0.95" className="amidah-svg-ripple-6" /></g>
          <g transform="translate(314 180)"><ellipse cx="0" cy="0" rx="19" ry="3.6" strokeWidth="1" className="amidah-svg-ripple-2" /></g>
          <g transform="translate(92 181)"><g className="amidah-svg-sway"><line x1="0" y1="0" x2="0" y2="-28" strokeWidth="1.15" strokeOpacity="0.58" className="amidah-svg-rise-d1" /><path d="M0 -13 C-10 -15 -15 -21 -15 -26 C-8 -25 -3 -20 0 -13 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.07" /><path d="M0 -18 C10 -20 15 -26 15 -31 C8 -30 3 -25 0 -18 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.07" /></g></g>
          <g transform="translate(308 181)"><g className="amidah-svg-sway-alt"><line x1="0" y1="0" x2="0" y2="-28" strokeWidth="1.15" strokeOpacity="0.58" className="amidah-svg-rise-d1" /><path d="M0 -13 C-10 -15 -15 -21 -15 -26 C-8 -25 -3 -20 0 -13 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.07" /><path d="M0 -18 C10 -20 15 -26 15 -31 C8 -30 3 -25 0 -18 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.07" /></g></g>
          <g transform="translate(138 182)"><g className="amidah-svg-sway-alt"><line x1="0" y1="0" x2="0" y2="-44" strokeWidth="1.4" strokeOpacity="0.74" className="amidah-svg-rise-d1" /><path d="M0 -16 C-14 -18 -21 -27 -21 -34 C-11 -33 -4 -25 0 -16 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.09" /><path d="M0 -22 C14 -24 21 -33 21 -40 C11 -39 4 -31 0 -22 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.09" /></g></g>
          <g transform="translate(262 182)"><g className="amidah-svg-sway"><line x1="0" y1="0" x2="0" y2="-44" strokeWidth="1.4" strokeOpacity="0.74" className="amidah-svg-rise-d1" /><path d="M0 -16 C-14 -18 -21 -27 -21 -34 C-11 -33 -4 -25 0 -16 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.09" /><path d="M0 -22 C14 -24 21 -33 21 -40 C11 -39 4 -31 0 -22 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.09" /></g></g>
          {isAseret && <BookOfLifeOverlay x={200} y={196} scale={0.82} />}
          <g transform="translate(200 181)">
            <g className="amidah-svg-sway">
              <line x1="0" y1="0" x2="0" y2="-92" strokeWidth="2.2" className="amidah-svg-rise" />
              <path d="M0 -18 C-25 -22 -40 -37 -40 -52 C-22 -50 -7 -37 0 -18 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" pathLength="100" className="amidah-svg-draw-d1" />
              <path d="M-2 -21 Q-21 -35 -35 -48" strokeWidth="0.7" strokeOpacity="0.46" />
              <path d="M0 -22 C25 -26 40 -41 40 -56 C22 -54 7 -41 0 -22 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" pathLength="100" className="amidah-svg-draw-d1" />
              <path d="M2 -25 Q21 -39 35 -52" strokeWidth="0.7" strokeOpacity="0.46" />
              <path d="M0 -42 C-22 -45 -34 -58 -34 -71 C-19 -69 -6 -58 0 -42 Z" strokeWidth="1.4" fill="currentColor" fillOpacity="0.11" pathLength="100" className="amidah-svg-draw-d2" />
              <path d="M0 -46 C22 -49 34 -62 34 -75 C19 -73 6 -62 0 -46 Z" strokeWidth="1.4" fill="currentColor" fillOpacity="0.11" pathLength="100" className="amidah-svg-draw-d2" />
              <path d="M0 -63 C-17 -66 -26 -76 -26 -86 C-14 -84 -5 -75 0 -63 Z" strokeWidth="1.3" fill="currentColor" fillOpacity="0.12" pathLength="100" className="amidah-svg-draw-d2" />
              <path d="M0 -66 C17 -69 26 -79 26 -89 C14 -87 5 -78 0 -66 Z" strokeWidth="1.3" fill="currentColor" fillOpacity="0.12" pathLength="100" className="amidah-svg-draw-d2" />
              <path d="M0 -79 C-11 -81 -17 -89 -17 -95 C-9 -94 -3 -87 0 -79 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.13" pathLength="100" className="amidah-svg-draw-d3" />
              <path d="M0 -81 C11 -83 17 -91 17 -97 C9 -96 3 -89 0 -81 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.13" pathLength="100" className="amidah-svg-draw-d3" />
              <g transform="translate(0 -92)"><g className="amidah-svg-bloom"><path d="M0 0 C-19 -2 -25 -12 -18 -21 C-10 -16 -4 -8 0 0 Z" strokeWidth="1.05" fill="currentColor" fillOpacity="0.08" /><path d="M0 0 C19 -2 25 -12 18 -21 C10 -16 4 -8 0 0 Z" strokeWidth="1.05" fill="currentColor" fillOpacity="0.08" /><path d="M0 0 C-14 -7 -18 -18 -11 -27 C-5 -20 -2 -10 0 0 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.12" /><path d="M0 0 C14 -7 18 -18 11 -27 C5 -20 2 -10 0 0 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.12" /><path d="M0 0 C-9 -10 -10 -22 0 -32 C10 -22 9 -10 0 0 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.2" /><circle cx="0" cy="-15" r="2.8" fill="currentColor" fillOpacity="0.88" stroke="none" className="amidah-svg-crest" /></g></g>
            </g>
          </g>
          <circle cx="154" cy="166" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="246" cy="164" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="156" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="172" cy="152" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-8" />
          <circle cx="228" cy="154" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-9" />
          <circle cx="200" cy="142" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-10" />
        </svg>
      );

    /* 3. Kedushat HaShem — Upright pillar, 7 vault arcs, 1 earth, 4-direction ellipse (+ Crown in Aseret Yemei) */
    case 'kedushat-hashem': {
      const heavenVaults = [
        { d: 'M118 164 Q200 120 282 164', w: 0.9, op: 0.34, cls: 'amidah-svg-draw' },
        { d: 'M98 152 Q200 96 302 152', w: 0.95, op: 0.38, cls: 'amidah-svg-draw-d1' },
        { d: 'M80 140 Q200 72 320 140', w: 1.0, op: 0.42, cls: 'amidah-svg-draw-d1' },
        { d: 'M64 128 Q200 48 336 128', w: 1.1, op: 0.48, cls: 'amidah-svg-draw-d2' },
        { d: 'M50 114 Q200 26 350 114', w: 1.15, op: 0.52, cls: 'amidah-svg-draw-d2' },
        { d: 'M38 100 Q200 4 362 100', w: 1.2, op: 0.56, cls: 'amidah-svg-draw-d3' },
        { d: 'M28 86 Q200 -18 372 86', w: 1.35, op: 0.62, cls: 'amidah-svg-draw-d3' },
      ];
      return (
        <svg
          viewBox="0 0 400 220"
          className={stageCls}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-label={isAseret ? 'Animated upright pillar through seven vault arcs with royal crown symbolizing HaMelech HaKadosh' : 'Animated upright pillar rising through seven soaring vault arcs above one grounded earth line and a four-direction compass ellipse'}
          role="img"
        >
          <defs>
            <linearGradient id="kedusha-veil-wide" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" stopColor="currentColor" stopOpacity="0" /><stop offset="38%" stopColor="currentColor" stopOpacity="0.14" /><stop offset="72%" stopColor="currentColor" stopOpacity="0.09" /><stop offset="100%" stopColor="currentColor" stopOpacity="0" /></linearGradient>
            <linearGradient id="kedusha-veil-mid" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" stopColor="currentColor" stopOpacity="0.01" /><stop offset="48%" stopColor="currentColor" stopOpacity="0.22" /><stop offset="100%" stopColor="currentColor" stopOpacity="0" /></linearGradient>
            <linearGradient id="kedusha-veil-core" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" stopColor="currentColor" stopOpacity="0.05" /><stop offset="52%" stopColor="currentColor" stopOpacity="0.32" /><stop offset="100%" stopColor="currentColor" stopOpacity="0" /></linearGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 106)">
            <rect x="-74" y="-92" width="148" height="184" rx="74" fill="url(#kedusha-veil-wide)" className="amidah-svg-breathe" stroke="none" />
            <rect x="-32" y="-90" width="64" height="180" rx="32" fill="url(#kedusha-veil-mid)" className="amidah-svg-breathe" stroke="none" />
            <rect x="-9" y="-88" width="18" height="176" rx="9" fill="url(#kedusha-veil-core)" className="amidah-svg-breathe" stroke="none" />
          </g>
          {heavenVaults.map((v, idx) => (
            <g key={idx}>
              <path d={v.d} strokeWidth={v.w} strokeOpacity={v.op} pathLength="100" className={v.cls} />
              {idx % 2 === 1 && (
                <path d={v.d} strokeWidth="0.55" strokeOpacity={v.op * 0.65} strokeDasharray="1.5 6" />
              )}
            </g>
          ))}
          <path d={heavenVaults[3].d} strokeWidth="2.0" strokeOpacity="0.72" pathLength="100" className="amidah-svg-shimmer" />
          <path d={heavenVaults[6].d} strokeWidth="2.2" strokeOpacity="0.78" pathLength="100" className="amidah-svg-shimmer-rev" />
          <path d="M22 184 H378" strokeWidth="1.45" strokeOpacity="0.52" pathLength="100" className="amidah-svg-draw" />
          <path d="M58 192 H342" strokeWidth="1.0" strokeOpacity="0.32" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M104 199 H296" strokeWidth="0.8" strokeOpacity="0.22" pathLength="100" className="amidah-svg-draw-d2" />
          <path d="M170 184 V178 H230 V184 M182 178 V173 H218 V178" strokeWidth="0.95" strokeOpacity="0.48" fill="currentColor" fillOpacity="0.06" />
          <g transform="translate(200 148)">
            <ellipse cx="0" cy="0" rx="96" ry="18" strokeWidth="0.95" strokeOpacity="0.45" strokeDasharray="3 4" />
            <path d="M-96 -3.2 l2.6 3.2 l-2.6 3.2 l-2.6-3.2 Z" fill="currentColor" fillOpacity="0.65" stroke="none" className="amidah-svg-crest" />
            <path d="M96 -3.2 l2.6 3.2 l-2.6 3.2 l-2.6-3.2 Z" fill="currentColor" fillOpacity="0.65" stroke="none" className="amidah-svg-crest" />
            <path d="M0 -21.2 l2.6 3.2 l-2.6 3.2 l-2.6-3.2 Z" fill="currentColor" fillOpacity="0.6" stroke="none" className="amidah-svg-crest" />
            <path d="M0 14.8 l2.6 3.2 l-2.6 3.2 l-2.6-3.2 Z" fill="currentColor" fillOpacity="0.6" stroke="none" className="amidah-svg-crest" />
            <ellipse cx="0" cy="0" rx="78" ry="15" strokeWidth="1.15" className="amidah-svg-ring-1" />
            <ellipse cx="0" cy="0" rx="78" ry="15" strokeWidth="1.15" className="amidah-svg-ring-2" />
            <ellipse cx="0" cy="0" rx="78" ry="15" strokeWidth="1.05" className="amidah-svg-ring-3" />
            <ellipse cx="0" cy="0" rx="78" ry="15" strokeWidth="1.0" className="amidah-svg-ring-4" />
          </g>
          <g transform="translate(200 94)">
            <ellipse cx="0" cy="0" rx="52" ry="12" strokeWidth="0.85" strokeOpacity="0.52" className="amidah-svg-ring-2" />
            <ellipse cx="0" cy="0" rx="52" ry="12" strokeWidth="0.85" strokeOpacity="0.52" className="amidah-svg-ring-4" />
          </g>
          <line x1="200" y1="184" x2="200" y2="28" strokeWidth="2.55" pathLength="100" className="amidah-svg-draw" />
          <line x1="191" y1="184" x2="191" y2="56" strokeWidth="0.9" strokeOpacity="0.38" pathLength="100" className="amidah-svg-draw-d1" />
          <line x1="209" y1="184" x2="209" y2="56" strokeWidth="0.9" strokeOpacity="0.38" pathLength="100" className="amidah-svg-draw-d1" />
          <line x1="182" y1="184" x2="182" y2="86" strokeWidth="0.65" strokeOpacity="0.24" pathLength="100" className="amidah-svg-draw-d2" />
          <line x1="218" y1="184" x2="218" y2="86" strokeWidth="0.65" strokeOpacity="0.24" pathLength="100" className="amidah-svg-draw-d2" />
          {isAseret ? (
            <CrownArcOverlay y={22} scale={1.08} />
          ) : (
            <g transform="translate(200 28)">
              {/* Shallow brass cup finial crowning the upright pillar with a steady flame (zero circles/eye shapes) */}
              <path d="M-11 0 Q0 7 11 0" strokeWidth="1.25" strokeOpacity="0.68" />
              <path d="M-7 2 Q0 7 7 2" strokeWidth="0.9" strokeOpacity="0.42" />
              <g transform="translate(0 -1)">
                <g className="amidah-svg-flame">
                  <path d="M0 0 C-7 -6.5 -6 -16 0 -22 C6 -16 7 -6.5 0 0 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.22" />
                  <path d="M0 -3 C-3.2 -7.5 -2.8 -13 0 -17 C2.8 -13 3.2 -7.5 0 -3 Z" fill="currentColor" fillOpacity="0.9" stroke="none" />
                </g>
              </g>
            </g>
          )}
          <circle cx="164" cy="148" r="1.55" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="236" cy="154" r="1.45" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="178" cy="130" r="1.2" fill="currentColor" stroke="none" className="amidah-svg-mote-3" />
          <circle cx="222" cy="136" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-4" />
          <circle cx="148" cy="162" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="252" cy="160" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
          <circle cx="200" cy="126" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-7" />
          <circle cx="156" cy="116" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-8" />
          <circle cx="244" cy="118" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-9" />
          <circle cx="200" cy="96" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-10" />
        </svg>
      );
    }

    /* 4. Da'at — Three streams of Chochmah, Binah & Da'at descending from above (+ Havdalah separation on Motzaei Shabbat) */
    case 'daat': {
      const isHavdalah = specialDay === 'motzaei-shabbat';
      return (
        <svg
          viewBox="0 0 400 220"
          className={stageCls}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-label={isHavdalah ? 'Animated braided Havdalah candle dividing dusk and light' : 'Animated three descending streams of wisdom, understanding, and knowledge filling a calm open vessel'}
          role="img"
        >
          <defs>
            <radialGradient id="daat-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.08" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <path d="M24 188 H376" strokeWidth="1.25" strokeOpacity="0.4" pathLength="100" className="amidah-svg-draw" />
          {isHavdalah ? (
            <>
              <rect x="24" y="34" width="176" height="154" rx="8" fill="currentColor" fillOpacity="0.08" stroke="none" />
              <line x1="200" y1="24" x2="200" y2="188" strokeWidth="1.35" strokeOpacity="0.56" strokeDasharray="3 4" />
              {/* Dusk hills left, multi-band light arcs right */}
              <path d="M44 176 Q114 114 184 176" strokeWidth="1.05" strokeOpacity="0.38" />
              <path d="M72 176 Q118 136 164 176" strokeWidth="0.75" strokeOpacity="0.24" strokeDasharray="2 5" />
              <g transform="translate(200 76)"><circle cx="0" cy="0" r="64" fill="url(#daat-glow)" className="amidah-svg-breathe" stroke="none" /><circle cx="0" cy="0" r="40" strokeWidth="0.55" strokeOpacity="0.18" strokeDasharray="2 6" className="amidah-svg-spin-slow" /></g>
              {/* Ornate brass candle holder & braided Havdalah candle */}
              <path d="M174 188 H226 M180 182 H220 M186 178 H214" strokeWidth="1.4" strokeOpacity="0.72" />
              <path d="M178 182 C178 186 222 186 222 182" strokeWidth="1.1" strokeOpacity="0.55" />
              <rect x="189" y="96" width="22" height="82" rx="4" strokeWidth="1.65" fill="currentColor" fillOpacity="0.11" />
              <path d="M189 108 L211 120 M189 124 L211 136 M189 140 L211 152 M189 156 L211 168" strokeWidth="1" strokeOpacity="0.62" />
              <path d="M211 108 L189 120 M211 124 L189 136 M211 140 L189 152 M211 156 L189 168" strokeWidth="1" strokeOpacity="0.62" />
              <g transform="translate(200 92)">
                <g className="amidah-svg-flame">
                  <path d="M0 0 C-11 -9 -10 -24 0 -35 C10 -24 11 -9 0 0 Z" strokeWidth="1.25" fill="currentColor" fillOpacity="0.2" />
                  <path d="M0 -3 C-5.5 -10 -4.5 -19 0 -26 C4.5 -19 5.5 -10 0 -3 Z" fill="currentColor" fillOpacity="0.86" stroke="none" />
                </g>
              </g>
              <path d="M236 164 Q296 102 356 164" strokeWidth="1.35" strokeOpacity="0.6" pathLength="100" className="amidah-svg-shimmer" />
              <path d="M254 164 Q302 118 350 164" strokeWidth="1.1" strokeOpacity="0.44" />
              <path d="M272 164 Q308 134 344 164" strokeWidth="0.85" strokeOpacity="0.3" />
              <circle cx="200" cy="46" r="1.35" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
            </>
          ) : (
            <>
              {/* Layered parted heavenly vaults opening overhead — knowledge descending from the heavens */}
              <path d="M36 40 Q118 10 172 34" strokeWidth="1.45" strokeOpacity="0.56" pathLength="100" className="amidah-svg-draw" />
              <path d="M364 40 Q282 10 228 34" strokeWidth="1.45" strokeOpacity="0.56" pathLength="100" className="amidah-svg-draw" />
              <path d="M60 54 Q130 28 180 48" strokeWidth="1.1" strokeOpacity="0.4" pathLength="100" className="amidah-svg-draw-d1" />
              <path d="M340 54 Q270 28 220 48" strokeWidth="1.1" strokeOpacity="0.4" pathLength="100" className="amidah-svg-draw-d1" />
              <path d="M90 68 Q144 48 186 64" strokeWidth="0.8" strokeOpacity="0.24" strokeDasharray="2 5" />
              <path d="M310 68 Q256 48 214 64" strokeWidth="0.8" strokeOpacity="0.24" strokeDasharray="2 5" />
              {/* Soft heavenly opening & gentle vertical light corridor */}
              <g transform="translate(200 44)"><ellipse cx="0" cy="0" rx="82" ry="28" fill="url(#daat-glow)" className="amidah-svg-breathe" stroke="none" /></g>
              <g transform="translate(200 94)"><rect x="-46" y="-60" width="92" height="120" rx="46" fill="url(#daat-glow)" opacity="0.55" className="amidah-svg-breathe" stroke="none" /></g>
              {/* Three crisp vertical streams of light descending from heaven to the open Torah scroll */}
              <path d="M168 34 Q176 92 184 140" strokeWidth="1.75" pathLength="100" className="amidah-svg-beam-1" />
              <line x1="200" y1="26" x2="200" y2="140" strokeWidth="2.3" pathLength="100" className="amidah-svg-beam-2" />
              <path d="M232 34 Q224 92 216 140" strokeWidth="1.75" pathLength="100" className="amidah-svg-beam-3" />
              <path d="M168 34 Q176 92 184 140" strokeWidth="0.7" strokeOpacity="0.34" strokeDasharray="2 5" />
              <line x1="200" y1="26" x2="200" y2="140" strokeWidth="0.85" strokeOpacity="0.4" strokeDasharray="2 5" />
              <path d="M232 34 Q224 92 216 140" strokeWidth="0.7" strokeOpacity="0.34" strokeDasharray="2 5" />
              {/* Descending luminous spark drops */}
              <circle cx="176" cy="54" r="2.0" fill="currentColor" stroke="none" className="amidah-svg-drop-1" />
              <circle cx="200" cy="44" r="2.4" fill="currentColor" stroke="none" className="amidah-svg-drop-2" />
              <circle cx="224" cy="54" r="2.0" fill="currentColor" stroke="none" className="amidah-svg-drop-3" />
              <circle cx="188" cy="70" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-drop-4" />
              <circle cx="212" cy="72" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-drop-5" />
              {/* Sculpted brass shtender lectern holding the open Torah scroll */}
              <g transform="translate(200 156)"><ellipse cx="0" cy="0" rx="84" ry="26" fill="url(#daat-glow)" className="amidah-svg-breathe" stroke="none" /></g>
              <path d="M166 188 H234 M176 182 H224 M192 182 V164 H208 V182" strokeWidth="1.45" fill="currentColor" fillOpacity="0.08" />
              <path d="M192 174 C180 174 176 180 176 182 M208 174 C220 174 224 180 224 182" strokeWidth="1.05" strokeOpacity="0.58" />
              <BookOfLifeOverlay x={200} y={149} scale={1.52} />
              <line x1="68" y1="194" x2="332" y2="194" strokeWidth="0.8" strokeOpacity="0.28" />
              <OliveBough x={74} y={188} scale={0.86} />
              <OliveBough x={326} y={188} mirror scale={0.86} />
              <circle cx="154" cy="116" r="1.2" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
              <circle cx="246" cy="116" r="1.2" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
            </>
          )}
        </svg>
      );
    }

    /* 5. Teshuvah — Smooth U-turn arc returning directly back to an open Torah scroll */
    case 'teshuvah':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated curving path returning home to an open Torah scroll lectern" role="img">
          <defs>
            <radialGradient id="teshuvah-aura" cx="50%" cy="50%" r="48%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 112)"><ellipse cx="0" cy="0" rx="116" ry="68" fill="url(#teshuvah-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          <path d="M24 188 H376" strokeWidth="1.3" strokeOpacity="0.44" pathLength="100" className="amidah-svg-draw" />
          <path d="M68 195 H332" strokeWidth="0.75" strokeOpacity="0.24" />
          {/* Clear double-rail turning-back road guiding smoothly home to Torah */}
          <path d="M324 176 C350 86 272 38 198 58 C124 78 82 122 142 158" strokeWidth="1.1" strokeOpacity="0.28" strokeDasharray="3 6" />
          <path d="M316 174 C338 92 268 48 200 66 C132 84 96 122 146 154" strokeWidth="1.8" strokeOpacity="0.54" pathLength="100" className="amidah-svg-draw" />
          <path d="M308 172 C326 99 264 59 202 75 C140 91 112 124 150 150" strokeWidth="0.95" strokeOpacity="0.3" />
          <path d="M316 174 C338 92 268 48 200 66 C132 84 96 122 146 154" strokeWidth="2.9" strokeOpacity="0.94" pathLength="100" className="amidah-svg-shimmer" />
          {/* Gentle double-beveled arrowhead pointing back toward the open scroll */}
          <path d="M148 155 l-12 -1.5 M148 155 l-5 -11" strokeWidth="2.0" strokeOpacity="0.88" />
          {/* Stepping markers & quiet trail shimmer along the return curve */}
          <circle cx="312" cy="148" r="2.3" fill="currentColor" fillOpacity="0.4" stroke="none" className="amidah-svg-back-1" />
          <circle cx="294" cy="100" r="2.2" fill="currentColor" fillOpacity="0.48" stroke="none" className="amidah-svg-back-1" />
          <circle cx="256" cy="70" r="2.4" fill="currentColor" fillOpacity="0.58" stroke="none" className="amidah-svg-back-2" />
          <circle cx="204" cy="65" r="2.2" fill="currentColor" fillOpacity="0.65" stroke="none" className="amidah-svg-back-2" />
          <circle cx="156" cy="88" r="2.4" fill="currentColor" fillOpacity="0.76" stroke="none" className="amidah-svg-back-3" />
          <circle cx="128" cy="122" r="2.2" fill="currentColor" fillOpacity="0.82" stroke="none" className="amidah-svg-back-3" />
          {/* Ornate brass lectern holding the glowing open Torah scroll */}
          <path d="M168 188 H232 M178 182 H222 M192 182 V150 H208 V182" strokeWidth="1.5" fill="currentColor" fillOpacity="0.08" />
          <path d="M192 170 C180 172 176 179 176 182 M208 170 C220 172 224 179 224 182" strokeWidth="1.05" strokeOpacity="0.58" />
          <BookOfLifeOverlay x={200} y={136} scale={1.38} />
          <circle cx="182" cy="112" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="218" cy="112" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="96" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="242" cy="138" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
          <OliveBough x={68} y={188} scale={0.84} />
          <OliveBough x={338} y={188} mirror scale={0.72} />
        </svg>
      );

    /* 6. Selichah — Open book turning over a fresh clean page (forgiveness / new start) */
    case 'selichah':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated open book turning a marked page over to a fresh clean page symbolizing forgiveness" role="img">
          <defs>
            <radialGradient id="selichah-aura" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 112)"><ellipse cx="0" cy="0" rx="124" ry="66" fill="url(#selichah-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          <path d="M26 186 H374" strokeWidth="1.25" strokeOpacity="0.42" pathLength="100" className="amidah-svg-draw" />
          <path d="M74 193 H326" strokeWidth="0.8" strokeOpacity="0.24" />
          {/* Gilded leather-bound manuscript cover with thick layered page-stack edges */}
          <path d="M96 168 L200 180 L304 168 L302 158 L200 168 L98 158 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
          <path d="M100 164 L200 175 L300 164" strokeWidth="0.85" strokeOpacity="0.52" />
          <path d="M104 161 L200 171 L296 161" strokeWidth="0.7" strokeOpacity="0.38" />
          {/* Corner brass clasps on the manuscript cover */}
          <path d="M96 168 V158 H104 M304 168 V158 H296" strokeWidth="1.35" strokeOpacity="0.72" />
          {/* Left & right crisp open manuscript pages */}
          <path d="M108 158 C142 146 178 148 200 160 L200 66 C178 54 142 54 108 66 Z" strokeWidth="1.65" fill="currentColor" fillOpacity="0.06" />
          <path d="M114 152 C145 142 178 144 196 155 L196 72 C178 61 145 60 114 71 Z" strokeWidth="0.55" strokeOpacity="0.24" />
          <path d="M292 158 C258 146 222 148 200 160 L200 66 C222 54 258 54 292 66 Z" strokeWidth="1.65" fill="currentColor" fillOpacity="0.03" />
          <path d="M286 152 C255 142 222 144 204 155 L204 72 C222 61 255 60 286 71 Z" strokeWidth="0.6" strokeOpacity="0.32" strokeDasharray="2 4" />
          {/* Delicate faint ruled lines on left completed page & pure bright blank right page */}
          {[84, 100, 116, 132].map((y) => (
            <line key={y} x1="126" y1={y} x2="182" y2={y + 2} strokeWidth="0.55" strokeOpacity="0.22" />
          ))}
          <path d="M222 86 H274 M222 104 H274 M222 122 H260 M222 138 H248" strokeWidth="0.7" strokeOpacity="0.24" strokeDasharray="2 5" />
          {/* Spine & hanging woven bookmark ribbon */}
          <line x1="200" y1="62" x2="200" y2="168" strokeWidth="1.9" strokeOpacity="0.74" />
          <path d="M197 168 L194 186 L200 182 L206 186 L203 168" strokeWidth="1" fill="currentColor" fillOpacity="0.24" />
          {/* Flipping right-hand page hinged right on the spine (200, 114) */}
          <g transform="translate(200 114)">
            <g className="amidah-svg-page-flip">
              <path d="M0 -48 C22 -60 58 -60 92 -48 V44 C58 32 22 34 0 46 Z" strokeWidth="1.6" fill="currentColor" fillOpacity="0.11" />
              <g className="amidah-svg-page-marks">
                <path d="M14 -26 L30 -32 L46 -22 L62 -32 L76 -26" strokeWidth="1.3" />
                <path d="M14 -6 L28 -12 L44 -2 L60 -12 L76 -6" strokeWidth="1.3" />
                <path d="M14 14 L32 8 L48 18 L66 10 L76 16" strokeWidth="1.3" />
                <path d="M16 30 L34 25 L52 33 L70 26" strokeWidth="0.95" strokeOpacity="0.6" />
              </g>
            </g>
          </g>
          <OliveBough x={68} y={186} scale={0.84} />
          <OliveBough x={332} y={186} mirror scale={0.84} />
          <circle cx="236" cy="52" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="262" cy="64" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="42" r="1.5" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="164" cy="54" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
        </svg>
      );

    /* 7. Geulah — Splitting of the Sea (Yam Suf): two towering water walls parting around a dry stone path */
    case 'geulah':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated splitting of the sea with two curving walls of water parting open to reveal a dry path straight through the middle" role="img">
          <defs>
            <linearGradient id="geulah-sea-l" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.14" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="geulah-sea-r" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.14" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="geulah-path" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.05" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <CornerBrackets />
          {/* Clear dry stone/sand path leading straight through the parted sea toward warm horizon */}
          <polygon points="118,196 176,104 224,104 282,196" fill="url(#geulah-path)" stroke="none" />
          <path d="M118 196 L176 104 M282 196 L224 104" strokeWidth="1.3" strokeOpacity="0.52" pathLength="100" className="amidah-svg-draw" />
          <line x1="146" y1="196" x2="186" y2="104" strokeWidth="0.65" strokeOpacity="0.22" strokeDasharray="3 5" />
          <line x1="254" y1="196" x2="214" y2="104" strokeWidth="0.65" strokeOpacity="0.22" strokeDasharray="3 5" />
          {/* Perspective flagstone / sandy ripple courses across dry seabed */}
          {[[171, 229, 114], [164, 236, 126], [156, 244, 140], [146, 254, 156], [134, 266, 174]].map(([x1, x2, y]) => (
            <line key={y} x1={x1} y1={y} x2={x2} y2={y} strokeWidth="0.65" strokeOpacity="0.24" />
          ))}
          <path d="M164 104 Q200 94 236 104" strokeWidth="1.25" strokeOpacity="0.58" />
          <path d="M172 96 Q200 84 228 96" strokeWidth="0.8" strokeOpacity="0.32" strokeDasharray="2 5" />
          <line x1="200" y1="194" x2="200" y2="108" strokeWidth="2.3" strokeOpacity="0.74" pathLength="100" className="amidah-svg-shimmer" />
          {/* Left towering curving wall of water parting smoothly left */}
          <g transform="translate(156 0)">
            <g className="amidah-svg-sea-l">
              <path d="M-136 196 V70 Q-78 50 -36 34 Q-4 22 10 52 Q-10 74 -15 114 Q-18 158 -24 196 Z" fill="url(#geulah-sea-l)" strokeWidth="1.95" />
              {/* Inner shimmering wall rim & multi-layer flowing wave strata */}
              <path d="M-128 84 Q-80 68 -18 54" strokeWidth="1.15" strokeOpacity="0.58" />
              <path d="M-130 108 Q-80 92 -24 78" strokeWidth="1.05" strokeOpacity="0.48" />
              <path d="M-130 132 Q-80 118 -24 106" strokeWidth="0.95" strokeOpacity="0.38" />
              <path d="M-130 156 Q-78 144 -24 134" strokeWidth="0.85" strokeOpacity="0.3" />
              <path d="M-130 178 Q-76 168 -24 160" strokeWidth="0.75" strokeOpacity="0.24" />
              {/* Double cresting sea-foam curls */}
              <path d="M-38 34 Q-4 20 14 42 Q20 56 6 62" strokeWidth="1.45" strokeOpacity="0.78" />
              <path d="M-64 46 Q-34 34 -14 48" strokeWidth="1" strokeOpacity="0.48" />
              <circle cx="10" cy="36" r="1.6" fill="currentColor" fillOpacity="0.45" stroke="none" />
              <circle cx="18" cy="48" r="1.2" fill="currentColor" fillOpacity="0.36" stroke="none" />
              <path d="M-10 58 Q-18 122 -24 194" strokeWidth="2.2" strokeOpacity="0.42" pathLength="100" className="amidah-svg-shimmer" />
            </g>
          </g>
          {/* Right towering curving wall of water parting smoothly right */}
          <g transform="translate(244 0)">
            <g className="amidah-svg-sea-r">
              <path d="M136 196 V70 Q78 50 36 34 Q4 22 -10 52 Q10 74 15 114 Q18 158 24 196 Z" fill="url(#geulah-sea-r)" strokeWidth="1.95" />
              <path d="M128 84 Q80 68 18 54" strokeWidth="1.15" strokeOpacity="0.58" />
              <path d="M130 108 Q80 92 24 78" strokeWidth="1.05" strokeOpacity="0.48" />
              <path d="M130 132 Q80 118 24 106" strokeWidth="0.95" strokeOpacity="0.38" />
              <path d="M130 156 Q78 144 24 134" strokeWidth="0.85" strokeOpacity="0.3" />
              <path d="M130 178 Q76 168 24 160" strokeWidth="0.75" strokeOpacity="0.24" />
              <path d="M38 34 Q4 20 -14 42 Q-20 56 -6 62" strokeWidth="1.45" strokeOpacity="0.78" />
              <path d="M64 46 Q34 34 14 48" strokeWidth="1" strokeOpacity="0.48" />
              <circle cx="-10" cy="36" r="1.6" fill="currentColor" fillOpacity="0.45" stroke="none" />
              <circle cx="-18" cy="48" r="1.2" fill="currentColor" fillOpacity="0.36" stroke="none" />
              <path d="M10 58 Q18 122 24 194" strokeWidth="2.2" strokeOpacity="0.42" pathLength="100" className="amidah-svg-shimmer-rev" />
            </g>
          </g>
          <path d="M22 196 H378" strokeWidth="1.35" strokeOpacity="0.45" />
          <circle cx="192" cy="148" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="208" cy="144" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="82" r="1.45" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="182" cy="96" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
          <circle cx="218" cy="96" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-8" />
        </svg>
      );

    /* 8. Refuah — Fractured ring knitting whole + bent drooping reed lifting upright and blooming */
    case 'refuah':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated fractured stone ring sealing whole as a drooping reed lifts upright and blooms representing complete healing" role="img">
          <defs>
            <radialGradient id="refuah-aura" cx="50%" cy="50%" r="46%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 108)"><circle cx="0" cy="0" r="88" fill="url(#refuah-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          <path d="M24 190 H376" strokeWidth="1.25" strokeOpacity="0.42" pathLength="100" className="amidah-svg-draw" />
          <path d="M120 196 H280 M158 184 H242" strokeWidth="0.95" strokeOpacity="0.34" />
          {/* Grand double-rimmed engraved ring knitting back into wholeness */}
          <g transform="translate(200 106)">
            <circle cx="0" cy="0" r="80" strokeWidth="0.6" strokeOpacity="0.18" strokeDasharray="2 7" className="amidah-svg-spin-slow" />
            <g className="amidah-svg-join-l">
              <path d="M-2 -68 A68 68 0 0 0 -2 68" strokeWidth="2.15" />
              <path d="M-2 -60 A60 60 0 0 0 -2 60" strokeWidth="0.85" strokeOpacity="0.42" strokeDasharray="2 4" />
            </g>
            <g className="amidah-svg-join-r">
              <path d="M2 -68 A68 68 0 0 1 2 68" strokeWidth="2.15" />
              <path d="M2 -60 A60 60 0 0 1 2 60" strokeWidth="0.85" strokeOpacity="0.42" strokeDasharray="2 4" />
            </g>
            {/* Shimmer trace & fine fracture seam sealing away */}
            <circle cx="0" cy="0" r="68" strokeWidth="2.5" strokeOpacity="0.28" pathLength="100" className="amidah-svg-shimmer" />
            <path d="M-2 -50 L3 -32 L-3 -14 L2 6 L-2 26 L3 46" strokeWidth="1.15" pathLength="100" className="amidah-svg-crack-seal" />
          </g>
          {/* Bent reed lifting gently upright & blooming in full strength with leaf veins */}
          <g transform="translate(200 186)">
            <g className="amidah-svg-reed-lift">
              <line x1="0" y1="0" x2="0" y2="-106" strokeWidth="2.2" />
              <path d="M0 -30 C-20 -33 -30 -45 -30 -57 C-15 -55 -5 -43 0 -30 Z" strokeWidth="1.4" fill="currentColor" fillOpacity="0.1" />
              <path d="M-3 -33 L-25 -52" strokeWidth="0.55" strokeOpacity="0.42" />
              <path d="M0 -42 C20 -45 30 -57 30 -69 C15 -67 5 -55 0 -42 Z" strokeWidth="1.4" fill="currentColor" fillOpacity="0.1" />
              <path d="M3 -45 L25 -64" strokeWidth="0.55" strokeOpacity="0.42" />
              <path d="M0 -64 C-16 -66 -24 -76 -24 -86 C-12 -84 -4 -74 0 -64 Z" strokeWidth="1.3" fill="currentColor" fillOpacity="0.11" />
              <path d="M0 -68 C16 -70 24 -80 24 -90 C12 -88 4 -78 0 -68 Z" strokeWidth="1.3" fill="currentColor" fillOpacity="0.11" />
              {/* Layered multi-petal healing blossom */}
              <path d="M0 -104 C-14 -110 -16 -121 -9 -126 C-4 -120 -1 -111 0 -104 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.14" />
              <path d="M0 -104 C14 -110 16 -121 9 -126 C4 -120 1 -111 0 -104 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.14" />
              <path d="M0 -102 C-8 -112 -8 -124 0 -132 C8 -124 8 -112 0 -102 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.22" />
            </g>
          </g>
          <OliveBough x={76} y={190} scale={0.92} />
          <OliveBough x={324} y={190} mirror scale={0.92} />
          <circle cx="176" cy="108" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="224" cy="108" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="66" r="1.35" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="152" cy="134" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
          <circle cx="248" cy="134" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-8" />
        </svg>
      );

    /* 9. Birkat HaShanim — Summer Dew+Wheat vs Winter Rain+Wheat */
    case 'shanim':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label={isWinter ? 'Animated winter rain watering bowing golden wheat sheaves' : 'Animated summer dew nourishing bowing golden wheat sheaves'} role="img">
          <defs>
            <radialGradient id="shanim-aura" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 128)"><ellipse cx="0" cy="0" rx="132" ry="60" fill="url(#shanim-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          {isWinter ? (
            <>
              <path d="M24 30 Q116 10 200 30 T376 26" strokeWidth="1.2" strokeOpacity="0.52" pathLength="100" className="amidah-svg-wind-1" />
              <path d="M40 48 Q132 30 224 48 T378 42" strokeWidth="1" strokeOpacity="0.4" pathLength="100" className="amidah-svg-wind-2" />
              {[66, 98, 130, 162, 194, 226, 258, 290, 322].map((x, idx) => (
                <line key={x} x1={x} y1={24 + (idx % 3) * 6} x2={x - 8} y2={44 + (idx % 3) * 6} strokeWidth="1.35" className={`amidah-svg-rain-${(idx % 9) + 1}`} />
              ))}
            </>
          ) : (
            <>
              <path d="M44 34 Q200 10 356 34" strokeWidth="1.05" strokeOpacity="0.34" pathLength="100" className="amidah-svg-draw" />
              <path d="M84 50 Q200 32 316 50" strokeWidth="0.9" strokeOpacity="0.24" pathLength="100" className="amidah-svg-draw-d1" />
              {[84, 126, 168, 200, 232, 274, 316].map((x, idx) => (
                <path key={x} d={`M${x} ${26 + (idx % 3) * 7} c-2.4 3.6-4.2 5.8-4.2 8 a4.2 4.2 0 0 0 8.4 0 c0-2.2-1.8-4.4-4.2-8 Z`} strokeWidth="1.15" fill="currentColor" fillOpacity="0.16" className={`amidah-svg-drop-${(idx % 7) + 1}`} />
              ))}
            </>
          )}
          <path d="M18 182 Q108 156 200 176 T382 180" strokeWidth="0.8" strokeOpacity="0.24" strokeDasharray="3 5" />
          <path d="M20 186 H380" strokeWidth="1.35" strokeOpacity="0.46" pathLength="100" className="amidah-svg-draw" />
          <path d="M62 194 H338" strokeWidth="0.85" strokeOpacity="0.26" />
          <path d="M108 200 H292" strokeWidth="0.6" strokeOpacity="0.18" />
          <g transform="translate(96 184)"><ellipse cx="0" cy="0" rx="18" ry="3.4" strokeWidth="1" className="amidah-svg-ripple-1" /></g>
          <g transform="translate(144 185)"><ellipse cx="0" cy="0" rx="15" ry="3" strokeWidth="0.9" className="amidah-svg-ripple-3" /></g>
          <g transform="translate(256 185)"><ellipse cx="0" cy="0" rx="15" ry="3" strokeWidth="0.9" className="amidah-svg-ripple-4" /></g>
          <g transform="translate(304 184)"><ellipse cx="0" cy="0" rx="18" ry="3.4" strokeWidth="1" className="amidah-svg-ripple-2" /></g>
          {/* Seven abundant bowing golden wheat sheaves bound with trailing twine ribbon */}
          <g transform="translate(200 186)">
            {[
              { rot: -38, h: 78, alt: true },
              { rot: -26, h: 92, alt: false },
              { rot: -13, h: 106, alt: true },
              { rot: 0, h: 116, alt: false },
              { rot: 13, h: 106, alt: true },
              { rot: 26, h: 92, alt: false },
              { rot: 38, h: 78, alt: true },
            ].map((s, i) => (
              <g key={i} transform={`rotate(${s.rot})`}>
                <g className={s.alt ? 'amidah-svg-sway-alt' : 'amidah-svg-sway'}>
                  <line x1="0" y1="0" x2="0" y2={-s.h} strokeWidth="1.6" className="amidah-svg-rise" />
                  {[0, 9.5, 19, 28.5, 38].map((off) => (
                    <g key={off} transform={`translate(0 ${-s.h + 11 + off})`}>
                      <ellipse cx="-4.6" cy="0" rx="4.4" ry="2.2" transform="rotate(-38 -4.6 0)" strokeWidth="1.05" fill="currentColor" fillOpacity="0.18" />
                      <ellipse cx="4.6" cy="0" rx="4.4" ry="2.2" transform="rotate(38 4.6 0)" strokeWidth="1.05" fill="currentColor" fillOpacity="0.18" />
                    </g>
                  ))}
                  {/* Delicate wheat beard-awns crowning each ear */}
                  <ellipse cx="0" cy={-s.h + 2} rx="2.7" ry="5.6" strokeWidth="1.05" fill="currentColor" fillOpacity="0.22" />
                  <line x1="-2" y1={-s.h - 2} x2="-5" y2={-s.h - 11} strokeWidth="0.65" strokeOpacity="0.48" />
                  <line x1="0" y1={-s.h - 4} x2="0" y2={-s.h - 14} strokeWidth="0.65" strokeOpacity="0.52" />
                  <line x1="2" y1={-s.h - 2} x2="5" y2={-s.h - 11} strokeWidth="0.65" strokeOpacity="0.48" />
                </g>
              </g>
            ))}
            {/* Braided double twine sash & fluttering ribbon tails */}
            <path d="M-24 -27 Q0 -21 24 -27 M-23 -22 Q0 -16 23 -22" strokeWidth="1.6" strokeOpacity="0.78" />
            <path d="M-23 -24 Q-32 -16 -36 -8 M23 -24 Q32 -16 36 -8" strokeWidth="1.05" strokeOpacity="0.55" />
          </g>
          <circle cx="144" cy="140" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="256" cy="138" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="126" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
        </svg>
      );

    /* 10. Kibbutz Galuyot — Shofar sound waves + smaller circles gathering home to miniature walled Jerusalem (no flag, no eye!) */
    case 'kibbutz-galuyot':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated shofar radiating sound waves as smaller circles gather from four corners home to miniature walled Jerusalem" role="img">
          <defs>
            <radialGradient id="galuyot-aura" cx="50%" cy="68%" r="46%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          {/* Curved shofar sounding from above with spiral ribbing & polished bell rim */}
          <path d="M122 68 C160 76 206 62 238 26 C250 12 270 11 278 24 C282 35 270 50 249 64 C214 88 160 90 122 76 Z" strokeWidth="1.95" fill="currentColor" fillOpacity="0.11" pathLength="100" className="amidah-svg-draw" />
          <path d="M150 74 Q152 67 150 66 M174 72 Q178 62 174 58 M198 66 Q204 54 198 46 M222 54 Q230 40 222 32 M242 40 Q250 26 244 20" strokeWidth="0.75" strokeOpacity="0.42" />
          <ellipse cx="272" cy="26" rx="5" ry="9.5" transform="rotate(34 272 26)" strokeWidth="1.4" fill="currentColor" fillOpacity="0.16" />
          <path d="M122 68 C160 76 206 62 238 26" strokeWidth="2.4" strokeOpacity="0.45" pathLength="100" className="amidah-svg-shimmer" />
          <g transform="translate(278 26)">
            <path d="M12 -14 A19 19 0 0 1 12 18" strokeWidth="1.3" className="amidah-svg-wave-1" />
            <path d="M22 -24 A31 31 0 0 1 22 28" strokeWidth="1.15" className="amidah-svg-wave-2" />
            <path d="M32 -34 A43 43 0 0 1 32 38" strokeWidth="1.0" className="amidah-svg-wave-3" />
            <path d="M44 -44 A55 55 0 0 1 44 48" strokeWidth="0.65" strokeOpacity="0.28" strokeDasharray="2 6" />
          </g>
          <path d="M24 186 H376" strokeWidth="1.35" strokeOpacity="0.46" pathLength="100" className="amidah-svg-draw" />
          <path d="M84 193 H316" strokeWidth="0.8" strokeOpacity="0.26" />
          {/* Soft warm glow behind miniature walled Jerusalem */}
          <g transform="translate(200 156)">
            <rect x="-120" y="-40" width="240" height="72" rx="14" fill="url(#galuyot-aura)" stroke="none" className="amidah-svg-breathe" />
            {/* Converging smaller circles gathering inward from all corners home to Jerusalem */}
            <circle cx="-78" cy="4" r="3.4" strokeWidth="1.2" fill="currentColor" fillOpacity="0.2" className="amidah-svg-conv-l" />
            <circle cx="-106" cy="-4" r="2.6" fill="currentColor" stroke="none" className="amidah-svg-conv-l" />
            <circle cx="-92" cy="18" r="2.0" fill="currentColor" stroke="none" className="amidah-svg-conv-l" />
            <circle cx="78" cy="4" r="3.4" strokeWidth="1.2" fill="currentColor" fillOpacity="0.2" className="amidah-svg-conv-r" />
            <circle cx="106" cy="-4" r="2.6" fill="currentColor" stroke="none" className="amidah-svg-conv-r" />
            <circle cx="92" cy="18" r="2.0" fill="currentColor" stroke="none" className="amidah-svg-conv-r" />
            <circle cx="-18" cy="-42" r="2.6" fill="currentColor" stroke="none" className="amidah-svg-conv-t" />
            <circle cx="18" cy="-42" r="2.6" fill="currentColor" stroke="none" className="amidah-svg-conv-t" />
          </g>
          {/* Detailed miniature walled Jerusalem skyline centered at destination */}
          <g transform="translate(200 186)">
            <path d="M-66 0 V-36 H-56 V-42 H-48 V-36 H-40 V-48 H-30 V-56 H-20 V-48 H-12 V-62 H-4 V-68 H4 V-62 H12 V-48 H20 V-56 H30 V-48 H40 V-36 H48 V-42 H56 V-36 H66 V0" strokeWidth="1.75" fill="currentColor" fillOpacity="0.09" pathLength="100" className="amidah-svg-draw-d1" />
            <path d="M-16 0 V-28 a16 16 0 0 1 32 0 V0" strokeWidth="1.55" fill="currentColor" fillOpacity="0.07" />
            <path d="M-11 0 V-27 a11 11 0 0 1 22 0 V0" strokeWidth="0.7" strokeOpacity="0.38" />
            <path d="M-44 0 V-16 a7 7 0 0 1 14 0 V0 M30 0 V-16 a7 7 0 0 1 14 0 V0" strokeWidth="1.05" strokeOpacity="0.54" />
            <line x1="-66" y1="-18" x2="-44" y2="-18" strokeWidth="0.6" strokeOpacity="0.28" />
            <line x1="44" y1="-18" x2="66" y2="-18" strokeWidth="0.6" strokeOpacity="0.28" />
            <line x1="-40" y1="-34" x2="-20" y2="-34" strokeWidth="0.6" strokeOpacity="0.28" />
            <line x1="20" y1="-34" x2="40" y2="-34" strokeWidth="0.6" strokeOpacity="0.28" />
            <line x1="-74" y1="0" x2="74" y2="0" strokeWidth="1.5" strokeOpacity="0.65" />
          </g>
        </svg>
      );

    /* 11. Din — Balanced brass justice scales (+ Royal Crown on Aseret Yemei) */
    case 'din':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label={isAseret ? 'Animated balanced scales of justice beneath a royal crown symbolizing HaMelech HaMishpat' : 'Animated balanced brass scales settling into level harmony symbolizing fair justice'} role="img">
          <defs>
            <radialGradient id="din-aura" cx="50%" cy="48%" r="46%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 108)"><circle cx="0" cy="0" r="88" fill="url(#din-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          {/* Three-tier stepped limestone courthouse dais */}
          <path d="M24 190 H376" strokeWidth="1.3" strokeOpacity="0.45" pathLength="100" className="amidah-svg-draw" />
          <path d="M124 182 H276 V190 H124 Z" strokeWidth="1.4" fill="currentColor" fillOpacity="0.07" />
          <path d="M148 174 H252 V182 H148 Z" strokeWidth="1.3" fill="currentColor" fillOpacity="0.09" />
          <path d="M172 167 H228 V174 H172 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.11" />
          {/* Unmoving fluted central plumb pillar with capital */}
          <line x1="200" y1="167" x2="200" y2="56" strokeWidth="2.5" pathLength="100" className="amidah-svg-draw" />
          <line x1="193" y1="167" x2="193" y2="74" strokeWidth="0.75" strokeOpacity="0.34" />
          <line x1="207" y1="167" x2="207" y2="74" strokeWidth="0.75" strokeOpacity="0.34" />
          <line x1="186" y1="74" x2="214" y2="74" strokeWidth="1.25" strokeOpacity="0.58" />
          <path d="M192 84 C180 86 178 96 188 98 M208 84 C220 86 222 96 212 98" strokeWidth="0.9" strokeOpacity="0.48" />
          <circle cx="200" cy="56" r="5.5" strokeWidth="1.5" fill="currentColor" fillOpacity="0.2" />
          {/* Ornate double-beveled balance beam & triple-chained riveted brass pans */}
          <g transform="translate(200 66)">
            <g className="amidah-svg-scale">
              <line x1="-94" y1="0" x2="94" y2="0" strokeWidth="2.2" />
              <line x1="-88" y1="-3" x2="88" y2="-3" strokeWidth="0.75" strokeOpacity="0.45" />
              <path d="M-24 0 Q0 -9 24 0" strokeWidth="1.1" strokeOpacity="0.58" />
              <circle cx="-92" cy="0" r="3" fill="currentColor" stroke="none" />
              <circle cx="92" cy="0" r="3" fill="currentColor" stroke="none" />
              {/* Left pan with 3 suspension chains */}
              <path d="M-92 2 L-118 58 M-92 2 L-92 60 M-92 2 L-66 58" strokeWidth="0.95" strokeOpacity="0.62" />
              <path d="M-122 58 Q-92 78 -62 58 Z" strokeWidth="1.65" fill="currentColor" fillOpacity="0.14" />
              <line x1="-116" y1="62" x2="-68" y2="62" strokeWidth="0.65" strokeOpacity="0.38" />
              <circle cx="-92" cy="70" r="1.8" fill="currentColor" fillOpacity="0.6" stroke="none" />
              {/* Right pan with 3 suspension chains */}
              <path d="M92 2 L66 58 M92 2 L92 60 M92 2 L118 58" strokeWidth="0.95" strokeOpacity="0.62" />
              <path d="M62 58 Q92 78 122 58 Z" strokeWidth="1.65" fill="currentColor" fillOpacity="0.14" />
              <line x1="68" y1="62" x2="116" y2="62" strokeWidth="0.65" strokeOpacity="0.38" />
              <circle cx="92" cy="70" r="1.8" fill="currentColor" fillOpacity="0.6" stroke="none" />
            </g>
          </g>
          {isAseret && <CrownArcOverlay y={28} scale={0.98} />}
          <OliveBough x={66} y={190} scale={0.88} />
          <OliveBough x={334} y={190} mirror scale={0.88} />
          <circle cx="200" cy="40" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="174" cy="146" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="226" cy="146" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
        </svg>
      );

    /* 12. Minim — Dark storm clouds breaking apart to reveal quiet clear stillness */
    case 'minim':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated storm clouds breaking smoothly apart to reveal calm clear stillness over quiet hills" role="img">
          <defs>
            <radialGradient id="minim-aura" cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.24" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          {/* Clear calm warm opening emerging steadily behind parting storm clouds */}
          <g transform="translate(200 94)">
            <ellipse cx="0" cy="0" rx="118" ry="68" fill="url(#minim-aura)" className="amidah-svg-breathe" stroke="none" />
            <rect x="-24" y="-68" width="48" height="148" fill="url(#minim-aura)" stroke="none" opacity="0.65" />
          </g>
          {/* Left 3-tier etched storm cloud cluster parting outward left */}
          <g transform="translate(154 78)">
            <g className="amidah-svg-cloud-l">
              <path d="M-88 18 H34 C50 18 56 2 42 -10 C36 -30 8 -34 -6 -20 C-18 -40 -52 -36 -60 -14 C-80 -14 -96 2 -88 18 Z" strokeWidth="1.65" fill="currentColor" fillOpacity="0.15" />
              <path d="M-76 10 H24" strokeWidth="0.65" strokeOpacity="0.34" strokeDasharray="3 4" />
              <path d="M-70 36 H14 C24 36 28 24 18 16 C8 4 -12 4 -24 14 C-36 6 -60 10 -64 22 C-74 22 -78 32 -70 36 Z" strokeWidth="1.25" fill="currentColor" fillOpacity="0.11" />
              <path d="M-54 50 H-2 C6 50 10 42 2 37 C-8 32 -28 32 -38 38 C-48 36 -58 42 -54 50 Z" strokeWidth="0.95" fill="currentColor" fillOpacity="0.08" />
            </g>
          </g>
          {/* Right 3-tier etched storm cloud cluster parting outward right */}
          <g transform="translate(246 78)">
            <g className="amidah-svg-cloud-r">
              <path d="M88 18 H-34 C-50 18 -56 2 -42 -10 C-36 -30 -8 -34 6 -20 C18 -40 52 -36 60 -14 C80 -14 96 2 88 18 Z" strokeWidth="1.65" fill="currentColor" fillOpacity="0.15" />
              <path d="M76 10 H-24" strokeWidth="0.65" strokeOpacity="0.34" strokeDasharray="3 4" />
              <path d="M70 36 H-14 C-24 36 -28 24 -18 16 C-8 4 12 4 24 14 C36 6 60 10 64 22 C74 22 78 32 70 36 Z" strokeWidth="1.25" fill="currentColor" fillOpacity="0.11" />
              <path d="M54 50 H2 C-6 50 -10 42 -2 37 C8 32 28 32 38 38 C48 36 58 42 54 50 Z" strokeWidth="0.95" fill="currentColor" fillOpacity="0.08" />
            </g>
          </g>
          {/* Layered calm terraced hills revealed beneath the parting sky */}
          <path d="M22 172 Q108 142 200 160 Q292 142 378 172" strokeWidth="0.85" strokeOpacity="0.28" pathLength="100" className="amidah-svg-draw" />
          <path d="M22 184 Q112 162 200 176 T378 184" strokeWidth="1.25" strokeOpacity="0.46" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M22 190 H378" strokeWidth="1.35" strokeOpacity="0.46" />
          <path d="M84 196 H316" strokeWidth="0.7" strokeOpacity="0.24" />
          <OliveBough x={78} y={190} scale={0.86} />
          <OliveBough x={322} y={190} mirror scale={0.86} />
          <circle cx="200" cy="116" r="1.45" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="182" cy="130" r="1.2" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="218" cy="130" r="1.2" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="76" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
        </svg>
      );

    /* 13. Tzaddikim — Tall deeply rooted Date Palm Tree (Psalms 92:13) */
    case 'tzaddikim':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated tall stately date palm tree with deep steady roots and gently swaying fronds representing the righteous" role="img">
          <defs>
            <radialGradient id="tzaddikim-aura" cx="50%" cy="48%" r="48%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 108)"><ellipse cx="0" cy="0" rx="116" ry="74" fill="url(#tzaddikim-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          {/* Distant oasis ridge + soil line + deep branching root network */}
          <path d="M24 168 Q106 148 190 164 Q284 146 376 168" strokeWidth="0.75" strokeOpacity="0.24" strokeDasharray="3 5" />
          <path d="M26 176 H374" strokeWidth="1.35" strokeOpacity="0.46" pathLength="100" className="amidah-svg-draw" />
          <path d="M196 176 Q170 184 142 202 M198 176 Q180 188 164 205 M200 176 Q192 190 184 207 M200 176 Q208 190 216 207 M202 176 Q220 188 236 205 M204 176 Q230 184 258 202" strokeWidth="1.15" strokeOpacity="0.46" pathLength="100" className="amidah-svg-draw-d1" />
          {/* Tall steady cross-hatched date palm trunk */}
          <g transform="translate(200 176)">
            <g className="amidah-svg-sway">
              <path d="M-9.5 0 Q-5.5 -54 -4.5 -108 H4.5 Q5.5 -54 9.5 0 Z" strokeWidth="1.8" fill="currentColor" fillOpacity="0.11" />
              {[-14, -26, -38, -50, -62, -74, -86, -98].map((y) => (
                <g key={y}>
                  <path d={`M-6.5 ${y} Q0 ${y + 4.5} 6.5 ${y}`} strokeWidth="0.85" strokeOpacity="0.44" />
                  <path d={`M-5 ${y + 2} L0 ${y - 4} L5 ${y + 2}`} strokeWidth="0.55" strokeOpacity="0.3" />
                </g>
              ))}
              {/* Abundant clustered date bunches hanging beneath the palm crown */}
              <path d="M-5 -104 Q-20 -94 -15 -78 M-4 -104 Q-10 -92 -8 -80" strokeWidth="1.1" strokeOpacity="0.72" />
              <circle cx="-17" cy="-84" r="2.2" fill="currentColor" fillOpacity="0.48" stroke="none" />
              <circle cx="-13" cy="-78" r="2.1" fill="currentColor" fillOpacity="0.48" stroke="none" />
              <circle cx="-8" cy="-82" r="2.0" fill="currentColor" fillOpacity="0.42" stroke="none" />
              <path d="M5 -104 Q20 -94 15 -78 M4 -104 Q10 -92 8 -80" strokeWidth="1.1" strokeOpacity="0.72" />
              <circle cx="17" cy="-84" r="2.2" fill="currentColor" fillOpacity="0.48" stroke="none" />
              <circle cx="13" cy="-78" r="2.1" fill="currentColor" fillOpacity="0.48" stroke="none" />
              <circle cx="8" cy="-82" r="2.0" fill="currentColor" fillOpacity="0.42" stroke="none" />
              {/* Nine sweeping graceful palm fronds with feathery drooping pinnae */}
              <g transform="translate(0 -108)">
                {[
                  'M0 0 C-26 -14 -60 -6 -84 22',
                  'M0 0 C-28 -26 -62 -16 -80 10',
                  'M0 0 C-30 -40 -62 -36 -74 -12',
                  'M0 0 C-18 -46 -40 -52 -52 -36',
                  'M0 0 C0 -36 0 -54 0 -66',
                  'M0 0 C18 -46 40 -52 52 -36',
                  'M0 0 C30 -40 62 -36 74 -12',
                  'M0 0 C28 -26 62 -16 80 10',
                  'M0 0 C26 -14 60 -6 84 22',
                ].map((d, idx) => (
                  <path key={idx} d={d} strokeWidth={idx === 4 ? 2.25 : 1.95} strokeOpacity="0.8" pathLength="100" className={idx % 2 === 0 ? 'amidah-svg-draw-d1' : 'amidah-svg-draw-d2'} />
                ))}
                {/* Delicate feathery frond leaflets */}
                {[-64, -52, -40, -28, -16, 16, 28, 40, 52, 64].map((x) => (
                  <g key={x}>
                    <line x1={x} y1={-12 + Math.abs(x) * 0.14} x2={x + (x < 0 ? -5 : 5)} y2={2 + Math.abs(x) * 0.18} strokeWidth="0.85" strokeOpacity="0.48" />
                    <line x1={x} y1={-24 + Math.abs(x) * 0.18} x2={x + (x < 0 ? -4 : 4)} y2={-12 + Math.abs(x) * 0.22} strokeWidth="0.7" strokeOpacity="0.38" />
                  </g>
                ))}
              </g>
            </g>
          </g>
          <OliveBough x={82} y={176} scale={0.7} />
          <OliveBough x={318} y={176} mirror scale={0.7} />
          <circle cx="152" cy="144" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="248" cy="140" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="40" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
        </svg>
      );

    /* 14. Yerushalayim — Ancient limestone walled city skyline & triple-arch gate */
    case 'yerushalayim':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated ancient Jerusalem limestone walls, parapet towers, and central triple-arched gate with swaying oil lamp" role="img">
          <defs>
            <linearGradient id="yerushalayim-glow" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="60%" stopColor="currentColor" stopOpacity="0.06" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 100)"><rect x="-110" y="-68" width="220" height="156" rx="110" fill="url(#yerushalayim-glow)" className="amidah-svg-breathe" stroke="none" /></g>
          {/* Ancient terraced limestone wall skyline (zero domes/crosses/stars) */}
          <path d="M22 188 H378" strokeWidth="1.4" strokeOpacity="0.48" pathLength="100" className="amidah-svg-draw" />
          {/* Left & right wall bastions with battlements */}
          <path d="M36 188 V104 H52 V96 H64 V104 H76 V96 H88 V104 H104 V188" strokeWidth="1.55" fill="currentColor" fillOpacity="0.05" pathLength="100" className="amidah-svg-draw" />
          <path d="M296 188 V104 H312 V96 H324 V104 H336 V96 H348 V104 H364 V188" strokeWidth="1.55" fill="currentColor" fillOpacity="0.05" pathLength="100" className="amidah-svg-draw" />
          {/* Inner raised citadel walls */}
          <path d="M104 188 V76 H120 V68 H134 V76 H148 V68 H162 V76 H238 V68 H252 V76 H266 V68 H280 V76 H296 V188" strokeWidth="1.8" fill="currentColor" fillOpacity="0.06" pathLength="100" className="amidah-svg-draw-d1" />
          {/* Fine staggered limestone ashlar courses & narrow bastion slits */}
          {[120, 138, 156, 172].map((y, idx) => (
            <g key={y} strokeWidth="0.6" strokeOpacity="0.25">
              <line x1="36" y1={y} x2="104" y2={y} />
              <line x1="296" y1={y} x2="364" y2={y} />
              <line x1="104" y1={y} x2="148" y2={y} />
              <line x1="252" y1={y} x2="296" y2={y} />
              <line x1={idx % 2 === 0 ? 54 : 70} y1={y} x2={idx % 2 === 0 ? 54 : 70} y2={Math.min(188, y + 18)} />
              <line x1={idx % 2 === 0 ? 330 : 346} y1={y} x2={idx % 2 === 0 ? 330 : 346} y2={Math.min(188, y + 18)} />
            </g>
          ))}
          {[126, 146, 254, 274].map((x) => (
            <rect key={x} x={x - 1.8} y="92" width="3.6" height="14" rx="1.8" strokeWidth="0.8" strokeOpacity="0.46" fill="currentColor" fillOpacity="0.14" />
          ))}
          {/* Upper citadel stone course line & shimmer sweep */}
          <line x1="104" y1="86" x2="296" y2="86" strokeWidth="0.7" strokeOpacity="0.34" />
          <path d="M104 76 H296" strokeWidth="2.5" strokeOpacity="0.84" pathLength="100" className="amidah-svg-shimmer" />
          {/* Grand central arched gate with carved keystone voussoirs & side arches */}
          <path d="M158 188 V124 a42 42 0 0 1 84 0 V188" strokeWidth="2.05" fill="currentColor" fillOpacity="0.08" pathLength="100" className="amidah-svg-draw-d2" />
          <path d="M168 188 V126 a32 32 0 0 1 64 0 V188" strokeWidth="1.05" strokeOpacity="0.54" />
          {[-66, -44, -22, 0, 22, 44, 66].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={200 + Math.cos(rad) * 32}
                y1={124 + Math.sin(rad) * 32}
                x2={200 + Math.cos(rad) * 42}
                y2={124 + Math.sin(rad) * 42}
                strokeWidth="0.75"
                strokeOpacity="0.38"
              />
            );
          })}
          <path d="M116 188 V142 a14 14 0 0 1 28 0 V188" strokeWidth="1.15" strokeOpacity="0.56" />
          <path d="M121 188 V143 a9 9 0 0 1 18 0 V188" strokeWidth="0.6" strokeOpacity="0.32" />
          <path d="M256 188 V142 a14 14 0 0 1 28 0 V188" strokeWidth="1.15" strokeOpacity="0.56" />
          <path d="M261 188 V143 a9 9 0 0 1 18 0 V188" strokeWidth="0.6" strokeOpacity="0.32" />
          <HangingOilLamp x={200} y={96} scale={0.95} />
          {/* Stepped limestone approach threshold */}
          <path d="M144 195 H256 M126 201 H274" strokeWidth="0.9" strokeOpacity="0.34" />
          <OliveBough x={32} y={188} scale={0.62} />
          <OliveBough x={368} y={188} mirror scale={0.62} />
          <circle cx="176" cy="64" r="1.35" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="224" cy="62" r="1.35" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="52" r="1.45" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="150" cy="70" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-8" />
          <circle cx="250" cy="70" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-9" />
        </svg>
      );

    /* 15. Mashiach — King David's Harp (Kinor David) with shimmering strings + sprouting olive branch */
    case 'mashiach':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated harp of David with gently shimmering strings beside a sprouting olive branch beneath a geometric crown" role="img">
          <defs>
            <radialGradient id="mashiach-aura" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 112)"><ellipse cx="0" cy="0" rx="116" ry="70" fill="url(#mashiach-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          <path d="M24 190 H376" strokeWidth="1.3" strokeOpacity="0.44" pathLength="100" className="amidah-svg-draw" />
          {/* Royal heirloom harp of David (Kinor David) with carved lattice sound-box & 7 strings */}
          <g transform="translate(200 184)">
            {/* Stepped gilded pedestal foot */}
            <path d="M-26 6 H26 M-18 0 H18" strokeWidth="1.5" strokeOpacity="0.68" />
            {/* Curved brass sound-box base with double contour & geometric diamond lattice */}
            <path d="M-42 -20 C-42 4 42 4 42 -20 L33 -46 C19 -34 -19 -34 -33 -46 Z" strokeWidth="1.9" fill="currentColor" fillOpacity="0.11" pathLength="100" className="amidah-svg-draw" />
            <path d="M-34 -24 C-34 -6 34 -6 34 -24" strokeWidth="0.8" strokeOpacity="0.44" />
            {[-18, -6, 6, 18].map((dx) => (
              <path key={dx} d={`M${dx} -26 l4.5 -5 l-4.5 -5 l-4.5 5 Z`} strokeWidth="0.7" strokeOpacity="0.48" fill="currentColor" fillOpacity="0.12" />
            ))}
            {/* Ornate twin swan-neck carved arms with inner fluted trim */}
            <path d="M-33 -46 C-50 -70 -50 -104 -36 -120 C-29 -128 -21 -123 -26 -110" strokeWidth="2.25" pathLength="100" className="amidah-svg-draw-d1" />
            <path d="M-29 -50 C-42 -72 -42 -100 -32 -114" strokeWidth="0.75" strokeOpacity="0.38" />
            <path d="M33 -46 C50 -70 50 -104 36 -120 C29 -128 21 -123 26 -110" strokeWidth="2.25" pathLength="100" className="amidah-svg-draw-d1" />
            <path d="M29 -50 C42 -72 42 -100 32 -114" strokeWidth="0.75" strokeOpacity="0.38" />
            {/* Double-beveled top crossbar yoke with tiny brass tuning pins */}
            <path d="M-38 -110 Q0 -119 38 -110" strokeWidth="2.2" />
            <path d="M-34 -105 Q0 -113 34 -105" strokeWidth="0.8" strokeOpacity="0.42" />
            {/* Seven finely spaced shimmering strings */}
            {[
              { x: -24, cls: 'amidah-svg-string-1' },
              { x: -16, cls: 'amidah-svg-string-2' },
              { x: -8, cls: 'amidah-svg-string-3' },
              { x: 0, cls: 'amidah-svg-string-4' },
              { x: 8, cls: 'amidah-svg-string-2' },
              { x: 16, cls: 'amidah-svg-string-3' },
              { x: 24, cls: 'amidah-svg-string-1' },
            ].map((s) => (
              <g key={s.x} transform={`translate(${s.x} -74)`}>
                <line x1="0" y1="-39" x2="0" y2="38" strokeWidth="1.0" className={s.cls} />
                <circle cx="0" cy="-38" r="1.4" fill="currentColor" stroke="none" />
              </g>
            ))}
          </g>
          {/* Delicate royal crown arc hovering above the harp */}
          <CrownArcOverlay y={24} scale={0.98} />
          {/* Lush olive shoots sprouting beside the harp ("Tzemach David") */}
          <OliveBough x={112} y={190} scale={0.96} />
          <OliveBough x={288} y={190} mirror scale={0.96} />
          <circle cx="176" cy="108" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="224" cy="104" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="60" r="1.4" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
          <circle cx="164" cy="82" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-6" />
          <circle cx="236" cy="82" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-8" />
        </svg>
      );

    /* 16. Shema Koleinu — Prayers rising straight up through open flat gates above (zero circles/ellipses/eye shapes; + Aneinu reply arcs) */
    case 'shema-koleinu': {
      const isFast = specialDay === 'fast-day';
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label={isFast ? 'Animated prayer waves rising up a vertical shaft through open gates to meet descending answer arcs for Aneinu' : 'Animated prayer waves rising straight upward through open flat gates at the top into warm heavenly light'} role="img">
          <defs>
            <linearGradient id="shema-k-shaft" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.24" />
              <stop offset="45%" stopColor="currentColor" stopOpacity="0.09" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="shema-k-top-band" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <CornerBrackets />
          {/* Straight rectangular heavenly light band along top & vertical ascending shaft (zero ellipses/circles) */}
          <g transform="translate(200 32)"><rect x="-166" y="-16" width="332" height="32" fill="url(#shema-k-top-band)" stroke="none" className="amidah-svg-breathe" /></g>
          <g transform="translate(200 104)"><rect x="-64" y="-86" width="128" height="172" fill="url(#shema-k-shaft)" stroke="none" className="amidah-svg-breathe" /></g>
          {/* Flat architectural open sanctuary gate-piers parted wide left & right at the top (zero circles/ellipses/eye curves) */}
          <path d="M36 28 H148 V58 H134 V38 H36 Z" strokeWidth="1.45" fill="currentColor" fillOpacity="0.06" pathLength="100" className="amidah-svg-draw" />
          <path d="M364 28 H252 V58 H266 V38 H364 Z" strokeWidth="1.45" fill="currentColor" fillOpacity="0.06" pathLength="100" className="amidah-svg-draw" />
          <line x1="36" y1="28" x2="148" y2="28" strokeWidth="2.2" strokeOpacity="0.78" pathLength="100" className="amidah-svg-shimmer" />
          <line x1="252" y1="28" x2="364" y2="28" strokeWidth="2.2" strokeOpacity="0.78" pathLength="100" className="amidah-svg-shimmer-rev" />
          {/* Fine carved stone pilaster lines & stepped horizontal cornice tiers */}
          <line x1="141" y1="38" x2="141" y2="58" strokeWidth="0.6" strokeOpacity="0.34" />
          <line x1="259" y1="38" x2="259" y2="58" strokeWidth="0.6" strokeOpacity="0.34" />
          <line x1="60" y1="45" x2="130" y2="45" strokeWidth="0.8" strokeOpacity="0.3" />
          <line x1="270" y1="45" x2="340" y2="45" strokeWidth="0.8" strokeOpacity="0.3" />
          {/* Open straight horizontal stepped bars framing the rising channel */}
          <path d="M72 78 H142 M258 78 H328" strokeWidth="1.15" strokeOpacity="0.36" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M86 112 H142 M258 112 H314" strokeWidth="0.95" strokeOpacity="0.28" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M104 148 H142 M258 148 H296" strokeWidth="0.8" strokeOpacity="0.22" pathLength="100" className="amidah-svg-draw-d2" />
          {/* Double vertical guide rails framing the rising prayers */}
          <line x1="148" y1="190" x2="148" y2="58" strokeWidth="0.95" strokeOpacity="0.34" strokeDasharray="3 6" />
          <line x1="142" y1="190" x2="142" y2="62" strokeWidth="0.55" strokeOpacity="0.2" />
          <line x1="252" y1="190" x2="252" y2="58" strokeWidth="0.95" strokeOpacity="0.34" strokeDasharray="3 6" />
          <line x1="258" y1="190" x2="258" y2="62" strokeWidth="0.55" strokeOpacity="0.2" />
          {/* Five quiet upward vertical prayer ribbons inside the shaft */}
          <g strokeWidth="1.15" strokeOpacity="0.38">
            <line x1="164" y1="184" x2="164" y2="86" strokeWidth="0.8" strokeOpacity="0.28" />
            <path d="M159 92 L164 84 L169 92" strokeWidth="0.85" strokeOpacity="0.3" />
            <line x1="181" y1="186" x2="181" y2="58" pathLength="100" className="amidah-svg-draw-d1" />
            <path d="M175 66 L181 56 L187 66" />
            <line x1="200" y1="188" x2="200" y2="34" strokeWidth="1.5" strokeOpacity="0.52" pathLength="100" className="amidah-svg-draw" />
            <path d="M191 45 L200 32 L209 45" strokeWidth="1.6" strokeOpacity="0.72" />
            <line x1="219" y1="186" x2="219" y2="58" pathLength="100" className="amidah-svg-draw-d1" />
            <path d="M213 66 L219 56 L225 66" />
            <line x1="236" y1="184" x2="236" y2="86" strokeWidth="0.8" strokeOpacity="0.28" />
            <path d="M231 92 L236 84 L241 92" strokeWidth="0.85" strokeOpacity="0.3" />
          </g>
          {/* Three gentle upward-traveling prayer chevrons rising cleanly out through the open top */}
          <g transform="translate(200 132)">
            <path d="M-28 4 L0 -12 L28 4" strokeWidth="2.0" className="amidah-svg-soar-1" />
            <path d="M-36 6 L0 -14 L36 6" strokeWidth="1.8" className="amidah-svg-soar-2" />
            <path d="M-44 8 L0 -16 L44 8" strokeWidth="1.65" className="amidah-svg-soar-3" />
          </g>
          {isFast && (
            <g transform="translate(200 84)">
              <path d="M-34 0 L0 16 L34 0" strokeWidth="1.85" className="amidah-svg-reply-1" />
              <path d="M-22 -10 L0 4 L22 -10" strokeWidth="1.65" className="amidah-svg-reply-2" />
            </g>
          )}
          <path d="M36 190 H364 M84 196 H316" strokeWidth="1.2" strokeOpacity="0.4" />
          <path d="M138 190 V184 H262 V190" strokeWidth="0.9" strokeOpacity="0.42" fill="currentColor" fillOpacity="0.06" />
          <OliveBough x={70} y={190} scale={0.82} />
          <OliveBough x={330} y={190} mirror scale={0.82} />
        </svg>
      );
    }

    /* 17. Retzei — Iconic Beit HaMikdash / Temple courtyard facade (stepped stairs, flanking colonnades, twin pillars & grand Ulam portal; zero domes/crosses) */
    case 'retzei': {
      const isRC = specialDay === 'rosh-chodesh';
      const isPesach = specialDay === 'chol-pesach';
      const isSukkot = specialDay === 'chol-sukkot';
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label={isSukkot ? 'Animated Beit HaMikdash courtyard facade beneath an open woven sukkah canopy' : isPesach ? 'Animated Beit HaMikdash courtyard facade flanked by flat matzah discs' : isRC ? 'Animated Beit HaMikdash courtyard facade with subtle renewing rings above for Rosh Chodesh' : 'Animated stylized Beit HaMikdash exterior with broad courtyard steps, flanking colonnades, twin pillars, and grand central doorway under open sky'} role="img">
          <defs>
            <linearGradient id="retzei-aura" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="62%" stopColor="currentColor" stopOpacity="0.06" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="retzei-portal" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.26" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <CornerBrackets />
          {/* Soft upward sky wash & distant quiet Judean hillside ridges behind the cloisters */}
          <g transform="translate(200 96)"><rect x="-136" y="-78" width="272" height="156" fill="url(#retzei-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          <path d="M18 122 Q78 86 136 98 M264 98 Q322 86 382 122" strokeWidth="0.7" strokeOpacity="0.24" strokeDasharray="3 5" />
          {/* Holiday overlays cleanly above or beside the Temple roofline */}
          {isSukkot && (
            <g>
              <line x1="76" y1="32" x2="324" y2="32" strokeWidth="1.8" strokeOpacity="0.72" />
              <line x1="82" y1="24" x2="318" y2="24" strokeWidth="1.1" strokeOpacity="0.48" strokeDasharray="6 4" />
              {[104, 130, 156, 182, 208, 234, 260, 286].map((x) => (
                <line key={x} x1={x} y1="20" x2={x - 10} y2="36" strokeWidth="0.95" strokeOpacity="0.55" />
              ))}
            </g>
          )}
          {isRC && (
            <g transform="translate(200 26)">
              <circle cx="0" cy="0" r="16" strokeWidth="1" strokeOpacity="0.46" strokeDasharray="4 4" className="amidah-svg-spin-slow" />
              <circle cx="0" cy="0" r="10" strokeWidth="1.15" className="amidah-svg-ring-1" />
            </g>
          )}
          {/* Subtle rising courtyard shimmer wisps above the roofline on regular days */}
          {!isSukkot && !isRC && (
            <g>
              <path d="M184 44 C172 32 194 24 184 12" strokeWidth="1.1" strokeOpacity="0.46" pathLength="100" className="amidah-svg-smoke-1" />
              <path d="M216 44 C228 32 206 24 216 12" strokeWidth="1.1" strokeOpacity="0.46" pathLength="100" className="amidah-svg-smoke-2" />
            </g>
          )}
          {/* Left & right lower courtyard colonnade wings (Azarah cloisters) */}
          <path d="M52 164 V108 H136 V164 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" pathLength="100" className="amidah-svg-draw" />
          <path d="M264 164 V108 H348 V164 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" pathLength="100" className="amidah-svg-draw" />
          <line x1="48" y1="108" x2="136" y2="108" strokeWidth="1.4" strokeOpacity="0.72" />
          <line x1="264" y1="108" x2="352" y2="108" strokeWidth="1.4" strokeOpacity="0.72" />
          <line x1="50" y1="114" x2="136" y2="114" strokeWidth="0.85" strokeOpacity="0.42" />
          <line x1="264" y1="114" x2="350" y2="114" strokeWidth="0.85" strokeOpacity="0.42" />
          {/* Parapet merlons along flanking courtyard wings */}
          {[56, 74, 92, 110, 126, 268, 286, 304, 322, 338].map((x) => (
            <path key={x} d={`M${x} 108 V102 H${x + 8} V108`} strokeWidth="1.05" strokeOpacity="0.58" />
          ))}
          {/* Slim flanking colonnade pillars with bases & capitals */}
          {[68, 86, 104, 122, 278, 296, 314, 332].map((x) => (
            <g key={x}>
              <line x1={x} y1="118" x2={x} y2="160" strokeWidth="1.2" strokeOpacity="0.65" />
              <line x1={x - 3} y1="118" x2={x + 3} y2="118" strokeWidth="1" strokeOpacity="0.55" />
              <line x1={x - 3} y1="160" x2={x + 3} y2="160" strokeWidth="1" strokeOpacity="0.55" />
              {x !== 122 && x !== 332 && (
                <path d={`M${x + 3} 164 V134 a6 6 0 0 1 12 0 V164`} strokeWidth="0.7" strokeOpacity="0.32" />
              )}
            </g>
          ))}
          {/* Tall monumental central Heichal / Ulam facade (flat traditional crenellated crown — zero dome) */}
          <path d="M136 164 V60 H264 V164 Z" strokeWidth="1.95" fill="currentColor" fillOpacity="0.08" pathLength="100" className="amidah-svg-draw" />
          {/* Overhanging carved stone cornice with dentil trim & upper parapet battlements */}
          <path d="M128 60 H272 V53 H128 Z" strokeWidth="1.6" fill="currentColor" fillOpacity="0.11" />
          <line x1="130" y1="64" x2="270" y2="64" strokeWidth="0.85" strokeOpacity="0.42" strokeDasharray="3 4" />
          {[132, 152, 172, 192, 212, 232, 252].map((x) => (
            <path key={x} d={`M${x} 53 V46 H${x + 12} V53`} strokeWidth="1.2" strokeOpacity="0.74" />
          ))}
          {/* Shimmer sweep along the grand Heichal cornice */}
          <line x1="128" y1="53" x2="272" y2="53" strokeWidth="2.6" strokeOpacity="0.88" pathLength="100" className="amidah-svg-shimmer" />
          {/* Staggered ashlar stone courses across upper facade & side walls */}
          <line x1="136" y1="70" x2="264" y2="70" strokeWidth="0.7" strokeOpacity="0.34" />
          {[156, 178, 200, 222, 244].map((bx) => (
            <line key={bx} x1={bx} y1="64" x2={bx} y2="70" strokeWidth="0.55" strokeOpacity="0.28" />
          ))}
          {[84, 98, 112, 126, 140].map((y) => (
            <g key={y} strokeWidth="0.55" strokeOpacity="0.24">
              <line x1="136" y1={y} x2="152" y2={y} />
              <line x1="248" y1={y} x2="264" y2={y} />
            </g>
          ))}
          {/* Twin monumental fluted sanctuary pillars (Yachin & Boaz motif) with stepped capitals */}
          {[152, 232].map((px) => (
            <g key={px}>
              <rect x={px} y="76" width="16" height="82" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
              <path d={`M${px - 4} 73 H${px + 20} V76 H${px - 4} Z`} strokeWidth="1.25" fill="currentColor" fillOpacity="0.14" />
              <line x1={px - 2} y1="81" x2={px + 18} y2="81" strokeWidth="0.95" strokeOpacity="0.58" />
              <line x1={px + 4} y1="82" x2={px + 4} y2="158" strokeWidth="0.6" strokeOpacity="0.32" />
              <line x1={px + 8} y1="82" x2={px + 8} y2="158" strokeWidth="0.6" strokeOpacity="0.38" />
              <line x1={px + 12} y1="82" x2={px + 12} y2="158" strokeWidth="0.6" strokeOpacity="0.32" />
              <rect x={px - 2.5} y="158" width="21" height="6" strokeWidth="1.3" fill="currentColor" fillOpacity="0.12" />
            </g>
          ))}
          {/* Tall grand central Ulam doorway with carved lintel frieze & paneled double doors */}
          <rect x="178" y="88" width="44" height="76" fill="url(#retzei-portal)" strokeWidth="1.9" />
          <rect x="184" y="94" width="32" height="70" strokeWidth="0.95" strokeOpacity="0.52" />
          <rect x="187" y="98" width="11" height="28" strokeWidth="0.6" strokeOpacity="0.36" />
          <rect x="202" y="98" width="11" height="28" strokeWidth="0.6" strokeOpacity="0.36" />
          <rect x="187" y="131" width="11" height="28" strokeWidth="0.6" strokeOpacity="0.36" />
          <rect x="202" y="131" width="11" height="28" strokeWidth="0.6" strokeOpacity="0.36" />
          <path d="M170 88 H230 M173 82 H227 M176 77 H224" strokeWidth="1.3" strokeOpacity="0.72" />
          <line x1="200" y1="88" x2="200" y2="164" strokeWidth="0.85" strokeOpacity="0.45" />
          {/* Seven broad perspective courtyard steps ascending to the sanctuary gate */}
          <path d="M138 164 H262 M130 168.5 H270 M122 173 H278 M114 177.5 H286 M106 182 H294 M98 186.5 H302 M90 191 H310" strokeWidth="1.2" strokeOpacity="0.62" />
          <path d="M138 164 L90 192 M262 164 L310 192" strokeWidth="1.35" strokeOpacity="0.5" />
          <line x1="168" y1="164" x2="146" y2="191" strokeWidth="0.55" strokeOpacity="0.24" strokeDasharray="2 4" />
          <line x1="232" y1="164" x2="254" y2="191" strokeWidth="0.55" strokeOpacity="0.24" strokeDasharray="2 4" />
          {/* Full ground baseline */}
          <path d="M22 192 H378 M68 198 H332" strokeWidth="1.2" strokeOpacity="0.44" />
          {/* Pesach matzah discs flanking cleanly on the open courtyard floor, or olive boughs otherwise */}
          {isPesach ? (
            <g>
              {[58, 342].map((cx) => (
                <g key={cx} transform={`translate(${cx} 178)`}>
                  <circle cx="0" cy="0" r="14" strokeWidth="1.35" fill="currentColor" fillOpacity="0.1" />
                  <line x1="-9" y1="-4" x2="9" y2="-4" strokeWidth="0.7" strokeOpacity="0.5" strokeDasharray="1.5 2.5" />
                  <line x1="-11" y1="0" x2="11" y2="0" strokeWidth="0.7" strokeOpacity="0.5" strokeDasharray="1.5 2.5" />
                  <line x1="-9" y1="4" x2="9" y2="4" strokeWidth="0.7" strokeOpacity="0.5" strokeDasharray="1.5 2.5" />
                </g>
              ))}
            </g>
          ) : (
            <>
              <OliveBough x={44} y={192} scale={0.72} />
              <OliveBough x={356} y={192} mirror scale={0.72} />
            </>
          )}
          <circle cx="170" cy="148" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="230" cy="148" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="126" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
        </svg>
      );
    }

    /* 18. Modim — Graceful bowing olive branches & calm steady flame of thanks (+ Chanukah / Purim / Uchtov) */
    case 'modim': {
      const isChanukah = specialDay === 'chanukah';
      const isPurim = specialDay === 'purim';
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label={isChanukah ? 'Animated nine-branch Chanukiah for Al HaNissim' : isPurim ? 'Animated unfurling Megillah scroll rollers for Al HaNissim' : isAseret ? 'Animated olive branches bowing gently toward a steady flame of gratitude with open Book of Life' : 'Animated two symmetrical olive branches bowing gently in humble gratitude around a steady warm flame'} role="img">
          <defs>
            <radialGradient id="modim-aura" cx="50%" cy="56%" r="48%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 124)"><ellipse cx="0" cy="0" rx="134" ry="64" fill="url(#modim-aura)" className="amidah-svg-breathe" stroke="none" /></g>
          <path d="M22 184 H378" strokeWidth="1.35" strokeOpacity="0.46" pathLength="100" className="amidah-svg-draw" />
          {isChanukah ? (
            <g transform="translate(200 182)">
              <path d="M-30 0 H30 M-20 -7 H20 M-10 -14 H10 M0 -14 V-98" strokeWidth="1.85" />
              <line x1="-26" y1="5" x2="26" y2="5" strokeWidth="0.85" strokeOpacity="0.42" />
              {[-64, -48, -32, -16, 16, 32, 48, 64].map((x) => {
                const depth = Math.abs(x) * 0.56;
                return (
                  <g key={x}>
                    <path d={`M0 ${-48 + depth * 0.42} Q${x} ${-48 + depth * 0.42} ${x} -80`} strokeWidth="1.5" />
                    <path d={`M${x - 4.5} -83 Q${x} -77 ${x + 4.5} -83 Z`} strokeWidth="1.15" fill="currentColor" fillOpacity="0.16" />
                    <g transform={`translate(${x} -84)`}>
                      <path d="M0 0 C-2.8 -3.2 -2.4 -8 0 -11.5 C2.4 -8 2.8 -3.2 0 0 Z" fill="currentColor" fillOpacity="0.9" stroke="none" className={x % 32 === 0 ? 'amidah-svg-flame' : 'amidah-svg-flame-d'} />
                    </g>
                  </g>
                );
              })}
              <path d="M-5.5 -101 Q0 -94 5.5 -101 Z" strokeWidth="1.35" fill="currentColor" fillOpacity="0.2" />
              <g transform="translate(0 -102)">
                <path d="M0 0 C-3.4 -4.2 -3 -10 0 -14.5 C3 -10 3.4 -4.2 0 0 Z" fill="currentColor" fillOpacity="0.96" stroke="none" className="amidah-svg-flame" />
              </g>
            </g>
          ) : isPurim ? (
            <g>
              <path d="M118 82 H282 V154 H118 Z" strokeWidth="1.55" fill="currentColor" fillOpacity="0.06" pathLength="100" className="amidah-svg-draw" />
              <path d="M124 88 H276 V148 H124 Z" strokeWidth="0.65" strokeOpacity="0.32" strokeDasharray="2 4" />
              <rect x="106" y="70" width="12" height="96" rx="6" strokeWidth="1.6" fill="currentColor" fillOpacity="0.13" />
              <line x1="112" y1="58" x2="112" y2="70" strokeWidth="1.7" /><circle cx="112" cy="56" r="2.6" fill="currentColor" stroke="none" />
              <line x1="112" y1="166" x2="112" y2="178" strokeWidth="1.7" /><circle cx="112" cy="180" r="2.6" fill="currentColor" stroke="none" />
              <rect x="282" y="70" width="12" height="96" rx="6" strokeWidth="1.6" fill="currentColor" fillOpacity="0.13" />
              <line x1="288" y1="58" x2="288" y2="70" strokeWidth="1.7" /><circle cx="288" cy="56" r="2.6" fill="currentColor" stroke="none" />
              <line x1="288" y1="166" x2="288" y2="178" strokeWidth="1.7" /><circle cx="288" cy="180" r="2.6" fill="currentColor" stroke="none" />
              {[136, 178, 222, 264].map((x) => (
                <line key={x} x1={x} y1="92" x2={x} y2="144" strokeWidth="0.6" strokeOpacity="0.32" />
              ))}
              {[98, 108, 118, 128, 138].map((y) => (
                <g key={y} strokeWidth="0.65" strokeOpacity="0.38">
                  <line x1="142" y1={y} x2="172" y2={y} /><line x1="185" y1={y} x2="215" y2={y} /><line x1="228" y1={y} x2="258" y2={y} />
                </g>
              ))}
            </g>
          ) : (
            <g>
              {/* Lush symmetrical olive boughs bowing gently inward in humble thanksgiving */}
              <g transform="translate(116 184)">
                <g className="amidah-svg-bow-l">
                  <path d="M0 0 C-10 -46 12 -94 42 -120" strokeWidth="1.85" pathLength="100" className="amidah-svg-draw" />
                  <path d="M2 -28 C-14 -34 -20 -46 -18 -56 C-6 -52 2 -41 2 -28 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.1" />
                  <path d="M0 -30 L-14 -51" strokeWidth="0.45" strokeOpacity="0.4" />
                  <path d="M2 -28 C14 -38 18 -49 16 -59 C6 -52 0 -41 2 -28 Z" strokeWidth="1.05" fill="currentColor" fillOpacity="0.08" />
                  <path d="M12 -62 C-4 -68 -10 -80 -8 -90 C4 -86 12 -75 12 -62 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.1" />
                  <path d="M10 -64 L-5 -85" strokeWidth="0.45" strokeOpacity="0.4" />
                  <path d="M12 -62 C24 -72 28 -82 26 -92 C16 -86 10 -75 12 -62 Z" strokeWidth="1.05" fill="currentColor" fillOpacity="0.08" />
                  <path d="M28 -94 C14 -100 8 -110 10 -118 C20 -114 28 -104 28 -94 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.12" />
                  <ellipse cx="4" cy="-49" rx="2" ry="2.6" fill="currentColor" fillOpacity="0.34" stroke="none" />
                  <ellipse cx="16" cy="-82" rx="2" ry="2.6" fill="currentColor" fillOpacity="0.34" stroke="none" />
                </g>
              </g>
              <g transform="translate(284 184)">
                <g className="amidah-svg-bow-r">
                  <path d="M0 0 C10 -46 -12 -94 -42 -120" strokeWidth="1.85" pathLength="100" className="amidah-svg-draw" />
                  <path d="M-2 -28 C14 -34 20 -46 18 -56 C6 -52 -2 -41 -2 -28 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.1" />
                  <path d="M0 -30 L14 -51" strokeWidth="0.45" strokeOpacity="0.4" />
                  <path d="M-2 -28 C-14 -38 -18 -49 -16 -59 C-6 -52 0 -41 -2 -28 Z" strokeWidth="1.05" fill="currentColor" fillOpacity="0.08" />
                  <path d="M-12 -62 C4 -68 10 -80 8 -90 C-4 -86 -12 -75 -12 -62 Z" strokeWidth="1.2" fill="currentColor" fillOpacity="0.1" />
                  <path d="M-10 -64 L5 -85" strokeWidth="0.45" strokeOpacity="0.4" />
                  <path d="M-12 -62 C-24 -72 -28 -82 -26 -92 C-16 -86 -10 -75 -12 -62 Z" strokeWidth="1.05" fill="currentColor" fillOpacity="0.08" />
                  <path d="M-28 -94 C-14 -100 -8 -110 -10 -118 C-20 -114 -28 -104 -28 -94 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.12" />
                  <ellipse cx="-4" cy="-49" rx="2" ry="2.6" fill="currentColor" fillOpacity="0.34" stroke="none" />
                  <ellipse cx="-16" cy="-82" rx="2" ry="2.6" fill="currentColor" fillOpacity="0.34" stroke="none" />
                </g>
              </g>
              {/* Ornate fluted brass oil-lampstand holding a calm steady gratitude flame */}
              <g transform="translate(200 184)">
                <path d="M-28 0 H28 M-18 -6 H18 M-4 -6 V-40 M4 -6 V-40 M0 -6 V-40" strokeWidth="1.5" />
                <path d="M-16 -6 C-16 -14 -8 -16 -4 -16 M16 -6 C16 -14 8 -16 4 -16" strokeWidth="1.05" strokeOpacity="0.58" />
                <path d="M-20 -40 Q-14 -22 0 -22 Q14 -22 20 -40 Z" strokeWidth="1.55" fill="currentColor" fillOpacity="0.14" />
                <line x1="-18" y1="-34" x2="18" y2="-34" strokeWidth="0.7" strokeOpacity="0.42" />
                <g transform="translate(0 -42)"><g className="amidah-svg-flame"><path d="M0 0 C-8.5 -9 -7.5 -24 0 -33 C7.5 -24 8.5 -9 0 0 Z" strokeWidth="1.15" fill="currentColor" fillOpacity="0.22" /><path d="M0 -3 C-4 -9 -3.2 -17 0 -24 C3.2 -17 4 -9 0 -3 Z" fill="currentColor" fillOpacity="0.9" stroke="none" /></g></g>
              </g>
              {/* Triple nested calm bowing rhythm arcs along the marble floor */}
              <g transform="translate(200 192)">
                <path d="M-76 0 Q0 14 76 0" strokeWidth="1.45" className="amidah-svg-bow-dip" />
                <path d="M-56 4 Q0 14 56 4" strokeWidth="0.85" strokeOpacity="0.46" className="amidah-svg-bow-dip" />
              </g>
              <circle cx="176" cy="116" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
              <circle cx="224" cy="116" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
              <circle cx="200" cy="96" r="1.35" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
              {isAseret && <BookOfLifeOverlay x={200} y={108} scale={0.78} />}
            </g>
          )}
        </svg>
      );
    }

    /* 19. Sim Shalom — Two calm streams flowing left-to-right around a gentle grassy bank, merging into ONE serene horizontal river (zero funnel/hole!) */
    case 'sim-shalom':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label={isAseret ? 'Animated two calm streams flowing across a peaceful valley and merging into one serene river with open Book of Life' : 'Animated two gentle streams flowing from the left and merging smoothly into one broad peaceful river beneath quiet hills'} role="img">
          <defs>
            <linearGradient id="shalom-water" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.06" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="0.13" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="shalom-hills" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.09" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <CornerBrackets />
          {/* Three layered quiet rolling distant hill ridges across the horizon */}
          <path d="M16 88 Q96 42 184 74 Q278 38 384 86 V116 H16 Z" fill="url(#shalom-hills)" stroke="none" />
          <path d="M16 88 Q96 44 184 74 Q278 40 384 86" strokeWidth="0.9" strokeOpacity="0.3" pathLength="100" className="amidah-svg-draw" />
          <path d="M16 98 Q88 64 168 88 Q264 58 384 98" strokeWidth="1.1" strokeOpacity="0.4" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M36 94 Q92 78 152 94 M254 90 Q314 74 368 92" strokeWidth="0.55" strokeOpacity="0.2" strokeDasharray="2 5" />
          {/* Calm broad water surface: two left streams uniting cleanly into one wide horizontal river */}
          <path d="M16 102 Q96 100 172 118 Q272 112 384 118 V162 Q272 164 176 158 Q96 176 16 176 Z" fill="url(#shalom-water)" stroke="none" />
          {/* Rounded grassy peninsula dividing the two approaching streams with tiny meadow reeds */}
          <path d="M16 124 Q88 124 132 138 Q88 152 16 152 Z" fill="currentColor" fillOpacity="0.06" strokeWidth="1.4" strokeOpacity="0.58" pathLength="100" className="amidah-svg-draw" />
          <path d="M44 138 Q40 128 38 124 M44 138 Q46 127 49 124 M86 138 Q84 130 82 126 M86 138 Q89 130 92 126" strokeWidth="0.7" strokeOpacity="0.42" />
          {/* Outer double-contoured banks of both streams merging into the single serene river */}
          <path d="M16 102 Q96 100 172 118 Q272 112 384 118" strokeWidth="1.55" strokeOpacity="0.64" pathLength="100" className="amidah-svg-draw" />
          <path d="M16 106 Q96 104 172 121 Q272 116 384 121" strokeWidth="0.6" strokeOpacity="0.26" />
          <path d="M16 176 Q96 176 176 158 Q272 164 384 162" strokeWidth="1.55" strokeOpacity="0.64" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M16 172 Q96 172 176 154 Q272 160 384 158" strokeWidth="0.6" strokeOpacity="0.26" />
          {/* Five silky gliding current filaments flowing peacefully left-to-right */}
          <path d="M22 111 Q104 110 178 126 Q276 121 380 126" strokeWidth="1.0" strokeOpacity="0.5" className="amidah-svg-river" />
          <path d="M22 118 Q104 117 174 132 Q276 128 380 132" strokeWidth="1.25" strokeOpacity="0.64" className="amidah-svg-river" />
          <path d="M158 138 Q266 136 380 140" strokeWidth="1.5" strokeOpacity="0.76" className="amidah-svg-river" />
          <path d="M22 158 Q104 158 174 144 Q276 149 380 147" strokeWidth="1.25" strokeOpacity="0.64" className="amidah-svg-river" />
          <path d="M22 166 Q104 166 178 150 Q276 155 380 153" strokeWidth="1.0" strokeOpacity="0.5" className="amidah-svg-river" />
          {/* Gentle flat horizontal water sheen ticks (zero ellipses/holes) & meadow grass contours */}
          <line x1="210" y1="125" x2="228" y2="125" strokeWidth="0.65" strokeOpacity="0.32" />
          <line x1="306" y1="136" x2="328" y2="136" strokeWidth="0.65" strokeOpacity="0.32" />
          <line x1="242" y1="149" x2="262" y2="149" strokeWidth="0.65" strokeOpacity="0.32" />
          <path d="M20 186 Q128 196 244 184 T380 188" strokeWidth="1" strokeOpacity="0.36" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M56 196 Q178 202 316 196" strokeWidth="0.75" strokeOpacity="0.24" />
          <path d="M154 182 Q151 174 148 170 M154 182 Q156 173 159 170 M274 176 Q271 169 269 166 M274 176 Q277 169 280 166" strokeWidth="0.75" strokeOpacity="0.4" />
          {/* Quiet olive boughs resting cleanly above the river on the far banks */}
          <OliveBough x={92} y={96} scale={0.62} />
          <OliveBough x={320} y={110} mirror scale={0.74} />
          {isAseret && <BookOfLifeOverlay x={200} y={54} scale={0.86} />}
          <circle cx="196" cy="130" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="284" cy="142" r="1.15" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="236" cy="120" r="1.1" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
        </svg>
      );

    /* Closing — Elohai Netzor + 3 steps back + Left · Right · Center bow cues (+ Oseh HaShalom halo) */
    case 'amidah-closing':
      return (
        <svg viewBox="0 0 400 220" className={stageCls} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-label="Animated courtyard gate receding behind three steps back and Left, Right, Center bowing arcs" role="img">
          <defs>
            <radialGradient id="closing-aura" cx="50%" cy="38%" r="46%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <CornerBrackets />
          <g transform="translate(200 72)">
            <ellipse cx="0" cy="0" rx="108" ry="56" fill="url(#closing-aura)" className="amidah-svg-breathe" stroke="none" />
            {isAseret && (
              <>
                <ellipse cx="0" cy="0" rx="74" ry="38" strokeWidth="1" strokeOpacity="0.4" className="amidah-svg-ring-1" />
                <ellipse cx="0" cy="0" rx="74" ry="38" strokeWidth="1" strokeOpacity="0.4" className="amidah-svg-ring-3" />
              </>
            )}
          </g>
          {/* Grand receding three-bay courtyard gatehouse bookending the Opening */}
          <path d="M22 114 H378" strokeWidth="1.2" strokeOpacity="0.4" pathLength="100" className="amidah-svg-draw" />
          <path d="M90 114 V74 a20 20 0 0 1 40 0 V114" strokeWidth="1.15" strokeOpacity="0.54" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M96 114 V76 a14 14 0 0 1 28 0 V114" strokeWidth="0.65" strokeOpacity="0.28" />
          <path d="M270 114 V74 a20 20 0 0 1 40 0 V114" strokeWidth="1.15" strokeOpacity="0.54" pathLength="100" className="amidah-svg-draw-d1" />
          <path d="M276 114 V76 a14 14 0 0 1 28 0 V114" strokeWidth="0.65" strokeOpacity="0.28" />
          <line x1="80" y1="54" x2="148" y2="54" strokeWidth="0.85" strokeOpacity="0.34" />
          <line x1="252" y1="54" x2="320" y2="54" strokeWidth="0.85" strokeOpacity="0.34" />
          <path d="M148 114 V68 a52 52 0 0 1 104 0 V114" strokeWidth="1.9" fill="currentColor" fillOpacity="0.045" pathLength="100" className="amidah-svg-draw" />
          <path d="M158 114 V70 a42 42 0 0 1 84 0 V114" strokeWidth="0.95" strokeOpacity="0.5" />
          {[-66, -44, -22, 0, 22, 44, 66].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={200 + Math.cos(rad) * 42}
                y1={68 + Math.sin(rad) * 42}
                x2={200 + Math.cos(rad) * 52}
                y2={68 + Math.sin(rad) * 52}
                strokeWidth="0.65"
                strokeOpacity="0.3"
              />
            );
          })}
          <path d="M148 114 V68 a52 52 0 0 1 104 0 V114" strokeWidth="2.4" strokeOpacity="0.82" pathLength="100" className="amidah-svg-shimmer" />
          <HangingOilLamp x={200} y={32} scale={0.86} />
          {/* Subtle perspective stepping walkway framing the 3 backward steps */}
          <path d="M106 186 L166 114 M294 186 L234 114" strokeWidth="0.9" strokeOpacity="0.32" pathLength="100" className="amidah-svg-draw" />
          {[122, 140, 160, 180].map((y, idx) => (
            <line key={y} x1={156 - idx * 14} y1={y} x2={244 + idx * 14} y2={y} strokeWidth="0.55" strokeOpacity="0.18" />
          ))}
          {/* Three stepping-stone pairs pulsing calmly BACKWARD from the gate */}
          <g transform="translate(200 130)"><g className="amidah-svg-step-1"><rect x="-15" y="-3.5" width="11" height="7" rx="3.5" strokeWidth="1.2" fill="currentColor" fillOpacity="0.18" /><rect x="4" y="-5" width="11" height="7" rx="3.5" strokeWidth="1.2" fill="currentColor" fillOpacity="0.18" /></g></g>
          <g transform="translate(200 150)"><g className="amidah-svg-step-2"><rect x="-19" y="-5.5" width="12.5" height="8" rx="4" strokeWidth="1.2" fill="currentColor" fillOpacity="0.14" /><rect x="6.5" y="-3" width="12.5" height="8" rx="4" strokeWidth="1.2" fill="currentColor" fillOpacity="0.14" /></g></g>
          <g transform="translate(200 171)"><g className="amidah-svg-step-3"><rect x="-24" y="-4.5" width="14.5" height="9" rx="4.5" strokeWidth="1.2" fill="currentColor" fillOpacity="0.12" /><rect x="9.5" y="-6.5" width="14.5" height="9" rx="4.5" strokeWidth="1.2" fill="currentColor" fillOpacity="0.12" /></g></g>
          {/* Sequential Left · Right · Center bow shimmer arcs */}
          <g transform="translate(200 198)">
            <path d="M-26 0 Q-58 -9 -78 2" strokeWidth="2.2" className="amidah-svg-turn-l" />
            <path d="M-78 2 l9 -6.5 M-78 2 l9 6.5" strokeWidth="1.7" className="amidah-svg-turn-l" />
            <path d="M26 0 Q58 -9 78 2" strokeWidth="2.2" className="amidah-svg-turn-r" />
            <path d="M78 2 l-9 -6.5 M78 2 l-9 6.5" strokeWidth="1.7" className="amidah-svg-turn-r" />
            <path d="M-13 -2 Q0 10 13 -2" strokeWidth="2.3" className="amidah-svg-turn-c" />
            <path d="M0 1 l3.2 3.2 l-3.2 3.2 l-3.2-3.2 Z" fill="currentColor" stroke="none" className="amidah-svg-turn-c" />
          </g>
          <OliveBough x={70} y={114} scale={0.78} />
          <OliveBough x={330} y={114} mirror scale={0.78} />
          <circle cx="176" cy="96" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-1" />
          <circle cx="224" cy="96" r="1.3" fill="currentColor" stroke="none" className="amidah-svg-mote-2" />
          <circle cx="200" cy="84" r="1.25" fill="currentColor" stroke="none" className="amidah-svg-mote-5" />
        </svg>
      );

    default:
      return null;
  }
}
