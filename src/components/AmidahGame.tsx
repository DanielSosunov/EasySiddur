import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Flame,
  GraduationCap,
  Info,
  LayoutGrid,
  Lock,
  Map as MapIcon,
  Share2,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { FlashcardProgressMap } from '../types/flashcard';
import type { Prayer, ReaderSettings, SpecialDay } from '../types/prayer';
import {
  buildFlashcardDeck,
  getAvailableInsertionOptions,
  getInsertionInfo,
  getSectionStudyStats,
  getWeekdaySections,
  INSERTION_FILTER_PREFIX,
  type SectionStudyStats,
} from '../utils/flashcards';
import { formatHebrew } from '../utils/hebrew';
import type { StreakSummary } from '../utils/studyStreak';
import type { ShareMilestone } from './ShareStoryModal';

interface AmidahGameProps {
  prayer: Prayer;
  settings: ReaderSettings;
  progressMap: FlashcardProgressMap;
  studiedStations?: string[];
  streakSummary: StreakSummary;
  viewMode?: ViewMode;
  onChangeViewMode?: (mode: ViewMode) => void;
  onStudySection: (sectionId: string) => void;
  onReadSection: (sectionId: string, specialDay?: SpecialDay) => void;
  onShareMilestone: (milestone: ShareMilestone) => void;
}

interface AmidahPiece {
  id: string;
  studyId: string;
  readSectionId: string;
  specialDay?: SpecialDay;
  titleEn: string;
  shortLabel: string;
  titleHe: string;
  subtitle?: string;
  groupTitle: string;
  isInsertion: boolean;
  stats: SectionStudyStats;
}

interface SectionGroupDef {
  id: string;
  title: string;
  subtitle: string;
  sectionIds: string[];
}

type ProgressFilter = 'all' | 'needs-study' | 'due' | 'mastered';
type ViewMode = 'map' | 'list';
type LabelSide = 'left' | 'right' | 'top' | 'bottom';

interface MapPoint {
  x: number;
  y: number;
}

interface NodeLayout {
  x: number;
  y: number;
  label: string;
  labelSide: LabelSide;
  parentId?: string;
}

const SECTION_GROUPS: SectionGroupDef[] = [
  {
    id: 'opening',
    title: 'Opening',
    subtitle: 'Preparing to stand before God',
    sectionIds: ['amidah-opening'],
  },
  {
    id: 'first-three',
    title: 'First 3 · Praise (Shevach)',
    subtitle: 'Avot, Gevurot, and Kedushat HaShem',
    sectionIds: ['avot', 'gevurot', 'kedushat-hashem'],
  },
  {
    id: 'middle-thirteen',
    title: 'Middle 13 · Requests (Bakashot)',
    subtitle: 'Personal & communal requests (4–16)',
    sectionIds: [
      'daat',
      'teshuvah',
      'selichah',
      'geulah',
      'refuah',
      'shanim',
      'kibbutz-galuyot',
      'din',
      'minim',
      'tzaddikim',
      'yerushalayim',
      'mashiach',
      'shema-koleinu',
    ],
  },
  {
    id: 'last-three',
    title: 'Last 3 & Closing · Thanks (Hoda’ah)',
    subtitle: 'Retzei, Modim, Sim Shalom, and Elohai Netzor',
    sectionIds: ['retzei', 'modim', 'sim-shalom', 'amidah-closing'],
  },
];

const MOBILE_MAP_WIDTH = 420;
const MOBILE_MAP_HEIGHT = 1900;
const DESKTOP_MAP_WIDTH = 920;
const DESKTOP_MAP_HEIGHT = 1060;
const DESKTOP_BREAKPOINT_QUERY = '(min-width: 1024px)';

interface LevelMetrics {
  studiedWords: number;
  completedStations: number;
  masteredStations: number;
  totalStations: number;
}

interface LevelTierDef {
  level: number;
  title: string;
  requirement: (m: LevelMetrics) => string;
  lightUpgrade: string;
  isUnlocked: (m: LevelMetrics) => boolean;
  progressText: (m: LevelMetrics) => string;
  progressPct: (m: LevelMetrics) => number;
}

const STARTER_TIER: LevelTierDef = {
  level: 0,
  title: 'Novice',
  requirement: () => 'Study 5 unique words to ignite your Sanctuary Flame',
  lightUpgrade: 'Starter ember on the map',
  isUnlocked: () => true,
  progressText: () => 'Starter',
  progressPct: () => 0,
};

const LEVEL_TIERS: LevelTierDef[] = [
  {
    level: 1,
    title: 'Seeker',
    requirement: () => 'Study 5 unique words',
    lightUpgrade: 'Ignites Sanctuary Flame with pulsing golden beacon',
    isUnlocked: (m) => m.studiedWords >= 5,
    progressText: (m) => `${Math.min(m.studiedWords, 5)} / 5 words`,
    progressPct: (m) => Math.min(100, Math.round((m.studiedWords / 5) * 100)),
  },
  {
    level: 2,
    title: 'Apprentice',
    requirement: () => 'Practice 3 stations completely',
    lightUpgrade: 'Adds 4 rotating starlight rays to your light',
    isUnlocked: (m) => m.completedStations >= 3,
    progressText: (m) => `${Math.min(m.completedStations, 3)} / 3 stations`,
    progressPct: (m) => Math.min(100, Math.round((m.completedStations / 3) * 100)),
  },
  {
    level: 3,
    title: 'Rising Learner',
    requirement: () => 'Practice 7 stations completely',
    lightUpgrade: 'Expands to an 8-ray radiant starlight halo',
    isUnlocked: (m) => m.completedStations >= 7,
    progressText: (m) => `${Math.min(m.completedStations, 7)} / 7 stations`,
    progressPct: (m) => Math.min(100, Math.round((m.completedStations / 7) * 100)),
  },
  {
    level: 4,
    title: 'Devoted Scholar',
    requirement: () => 'Practice 14 stations completely',
    lightUpgrade: 'Brighter full-intensity rays & wider golden aura',
    isUnlocked: (m) => m.completedStations >= 14,
    progressText: (m) => `${Math.min(m.completedStations, 14)} / 14 stations`,
    progressPct: (m) => Math.min(100, Math.round((m.completedStations / 14) * 100)),
  },
  {
    level: 5,
    title: 'Pathkeeper',
    requirement: () => 'Practice 21 stations completely',
    lightUpgrade: 'Adds brighter twin-pulse sanctuary beacon',
    isUnlocked: (m) => m.completedStations >= 21,
    progressText: (m) => `${Math.min(m.completedStations, 21)} / 21 stations`,
    progressPct: (m) => Math.min(100, Math.round((m.completedStations / 21) * 100)),
  },
  {
    level: 6,
    title: 'Full Pilgrim',
    requirement: (m) => `Practice all ${m.totalStations} stations (weekday + insertions)`,
    lightUpgrade: 'Adds inner dotted sanctuary orbit ring',
    isUnlocked: (m) => m.completedStations >= m.totalStations,
    progressText: (m) =>
      `${Math.min(m.completedStations, m.totalStations)} / ${m.totalStations} stations`,
    progressPct: (m) =>
      m.totalStations > 0
        ? Math.min(100, Math.round((m.completedStations / m.totalStations) * 100))
        : 0,
  },
  {
    level: 7,
    title: 'Steadfast',
    requirement: () => 'Master 10 stations (7d+ retention)',
    lightUpgrade: 'Adds shimmering outer starlight sparks',
    isUnlocked: (m) => m.masteredStations >= 10,
    progressText: (m) => `${Math.min(m.masteredStations, 10)} / 10 mastered`,
    progressPct: (m) => Math.min(100, Math.round((m.masteredStations / 10) * 100)),
  },
  {
    level: 8,
    title: 'Luminous Guardian',
    requirement: () => 'Master 20 stations (7d+ retention)',
    lightUpgrade: 'Expands to a 12-ray radiant star crown',
    isUnlocked: (m) => m.masteredStations >= 20,
    progressText: (m) => `${Math.min(m.masteredStations, 20)} / 20 mastered`,
    progressPct: (m) => Math.min(100, Math.round((m.masteredStations / 20) * 100)),
  },
  {
    level: 9,
    title: 'Amidah Master',
    requirement: (m) => `Master all ${m.totalStations} stations (7d+ retention)`,
    lightUpgrade: 'Golden Master Crown ring around your light',
    isUnlocked: (m) => m.masteredStations >= m.totalStations,
    progressText: (m) =>
      `${Math.min(m.masteredStations, m.totalStations)} / ${m.totalStations} mastered`,
    progressPct: (m) =>
      m.totalStations > 0
        ? Math.min(100, Math.round((m.masteredStations / m.totalStations) * 100))
        : 0,
  },
];

const MOBILE_NODE_LAYOUTS: Record<string, NodeLayout> = {
  // Opening
  'amidah-opening': { x: 210, y: 96, label: 'Opening', labelSide: 'bottom' },

  // 1-3: Praise
  avot: { x: 235, y: 240, label: '1. Avot', labelSide: 'right' },
  'insertion:aseret-yemei': {
    x: 96,
    y: 236,
    label: 'Ten Days',
    labelSide: 'bottom',
    parentId: 'avot',
  },
  gevurot: { x: 295, y: 322, label: '2. Gevurot', labelSide: 'left' },
  'kedushat-hashem': { x: 165, y: 400, label: '3. Kedushat HaShem', labelSide: 'right' },

  // 4-16: Requests
  daat: { x: 235, y: 526, label: '4. Da’at', labelSide: 'right' },
  'insertion:motzaei-shabbat': {
    x: 92,
    y: 526,
    label: 'Havdalah',
    labelSide: 'bottom',
    parentId: 'daat',
  },
  teshuvah: { x: 298, y: 602, label: '5. Teshuvah', labelSide: 'left' },
  selichah: { x: 160, y: 670, label: '6. Selichah', labelSide: 'right' },
  geulah: { x: 285, y: 738, label: '7. Geulah', labelSide: 'left' },
  refuah: { x: 145, y: 806, label: '8. Refuah', labelSide: 'right' },
  shanim: { x: 285, y: 874, label: '9. Shanim', labelSide: 'left' },
  'kibbutz-galuyot': { x: 145, y: 942, label: '10. Kibbutz', labelSide: 'right' },
  din: { x: 295, y: 1010, label: '11. Din', labelSide: 'left' },
  minim: { x: 160, y: 1078, label: '12. Minim', labelSide: 'right' },
  tzaddikim: { x: 295, y: 1146, label: '13. Tzaddikim', labelSide: 'left' },
  yerushalayim: { x: 145, y: 1214, label: '14. Yerushalayim', labelSide: 'right' },
  mashiach: { x: 295, y: 1282, label: '15. Mashiach', labelSide: 'left' },
  'shema-koleinu': { x: 195, y: 1352, label: '16. Shema Koleinu', labelSide: 'left' },
  'insertion:fast-day': {
    x: 338,
    y: 1348,
    label: 'Aneinu',
    labelSide: 'bottom',
    parentId: 'shema-koleinu',
  },

  // 17-19 & Closing: Thanks
  retzei: { x: 258, y: 1506, label: '17. Retzei', labelSide: 'right' },
  'insertion:rosh-chodesh': {
    x: 102,
    y: 1456,
    label: 'Rosh Chodesh',
    labelSide: 'bottom',
    parentId: 'retzei',
  },
  'insertion:chol-pesach': {
    x: 78,
    y: 1528,
    label: 'Pesach',
    labelSide: 'bottom',
    parentId: 'retzei',
  },
  'insertion:chol-sukkot': {
    x: 108,
    y: 1600,
    label: 'Sukkot',
    labelSide: 'bottom',
    parentId: 'retzei',
  },
  modim: { x: 190, y: 1668, label: '18. Modim', labelSide: 'left' },
  'insertion:chanukah': {
    x: 330,
    y: 1620,
    label: 'Chanukah',
    labelSide: 'bottom',
    parentId: 'modim',
  },
  'insertion:purim': {
    x: 330,
    y: 1696,
    label: 'Purim',
    labelSide: 'bottom',
    parentId: 'modim',
  },
  'sim-shalom': { x: 240, y: 1762, label: '19. Sim Shalom', labelSide: 'left' },
  'amidah-closing': { x: 210, y: 1834, label: 'Closing Prayer', labelSide: 'bottom' },
};

const DESKTOP_NODE_LAYOUTS: Record<string, NodeLayout> = {
  // Opening
  'amidah-opening': { x: 460, y: 102, label: 'Opening', labelSide: 'bottom' },

  // 1-3: Praise
  avot: { x: 195, y: 278, label: '1. Avot', labelSide: 'top' },
  'insertion:aseret-yemei': {
    x: 96,
    y: 325,
    label: 'Ten Days',
    labelSide: 'bottom',
    parentId: 'avot',
  },
  gevurot: { x: 460, y: 262, label: '2. Gevurot', labelSide: 'bottom' },
  'kedushat-hashem': { x: 735, y: 286, label: '3. Kedushat HaShem', labelSide: 'top' },

  // 4-16: Requests (2-row boustrophedon trail)
  daat: { x: 765, y: 468, label: '4. Da’at', labelSide: 'top' },
  'insertion:motzaei-shabbat': {
    x: 842,
    y: 526,
    label: 'Havdalah',
    labelSide: 'bottom',
    parentId: 'daat',
  },
  teshuvah: { x: 635, y: 496, label: '5. Teshuvah', labelSide: 'bottom' },
  selichah: { x: 505, y: 468, label: '6. Selichah', labelSide: 'top' },
  geulah: { x: 375, y: 496, label: '7. Geulah', labelSide: 'bottom' },
  refuah: { x: 245, y: 478, label: '8. Refuah', labelSide: 'top' },
  shanim: { x: 115, y: 494, label: '9. Shanim', labelSide: 'bottom' },
  'kibbutz-galuyot': { x: 115, y: 655, label: '10. Kibbutz', labelSide: 'bottom' },
  din: { x: 225, y: 622, label: '11. Din', labelSide: 'top' },
  minim: { x: 335, y: 658, label: '12. Minim', labelSide: 'bottom' },
  tzaddikim: { x: 448, y: 622, label: '13. Tzaddikim', labelSide: 'top' },
  yerushalayim: { x: 562, y: 660, label: '14. Yerushalayim', labelSide: 'bottom' },
  mashiach: { x: 675, y: 622, label: '15. Mashiach', labelSide: 'top' },
  'shema-koleinu': { x: 780, y: 660, label: '16. Shema Koleinu', labelSide: 'bottom' },
  'insertion:fast-day': {
    x: 845,
    y: 745,
    label: 'Aneinu',
    labelSide: 'left',
    parentId: 'shema-koleinu',
  },

  // 17-19 & Closing: Thanks
  retzei: { x: 690, y: 882, label: '17. Retzei', labelSide: 'top' },
  'insertion:rosh-chodesh': {
    x: 825,
    y: 845,
    label: 'Rosh Chodesh',
    labelSide: 'bottom',
    parentId: 'retzei',
  },
  'insertion:chol-pesach': {
    x: 842,
    y: 922,
    label: 'Pesach',
    labelSide: 'bottom',
    parentId: 'retzei',
  },
  'insertion:chol-sukkot': {
    x: 755,
    y: 982,
    label: 'Sukkot',
    labelSide: 'bottom',
    parentId: 'retzei',
  },
  modim: { x: 455, y: 892, label: '18. Modim', labelSide: 'top' },
  'insertion:chanukah': {
    x: 565,
    y: 980,
    label: 'Chanukah',
    labelSide: 'bottom',
    parentId: 'modim',
  },
  'insertion:purim': {
    x: 355,
    y: 980,
    label: 'Purim',
    labelSide: 'bottom',
    parentId: 'modim',
  },
  'sim-shalom': { x: 240, y: 892, label: '19. Sim Shalom', labelSide: 'top' },
  'amidah-closing': { x: 118, y: 968, label: 'Closing Prayer', labelSide: 'bottom' },
};

const MOBILE_AMBIENT_MOTES: { x: number; y: number; delay: string; r: number }[] = [
  { x: 64, y: 136, delay: '0s', r: 2.5 },
  { x: 356, y: 215, delay: '1.1s', r: 2 },
  { x: 74, y: 375, delay: '2.2s', r: 2.5 },
  { x: 368, y: 550, delay: '0.7s', r: 2 },
  { x: 58, y: 740, delay: '1.8s', r: 2.5 },
  { x: 362, y: 920, delay: '2.8s', r: 2 },
  { x: 64, y: 1125, delay: '0.4s', r: 2.5 },
  { x: 354, y: 1255, delay: '1.6s', r: 2 },
  { x: 54, y: 1410, delay: '2.4s', r: 2 },
  { x: 366, y: 1560, delay: '1.2s', r: 2.5 },
  { x: 82, y: 1790, delay: '0.9s', r: 2.5 },
  { x: 338, y: 1825, delay: '2.1s', r: 2.5 },
];

const DESKTOP_AMBIENT_MOTES: { x: number; y: number; delay: string; r: number }[] = [
  { x: 180, y: 112, delay: '0s', r: 2.5 },
  { x: 740, y: 105, delay: '1.2s', r: 2.5 },
  { x: 315, y: 210, delay: '2.1s', r: 2 },
  { x: 605, y: 330, delay: '0.6s', r: 2.5 },
  { x: 855, y: 255, delay: '1.7s', r: 2 },
  { x: 430, y: 545, delay: '0.9s', r: 2.5 },
  { x: 68, y: 690, delay: '2.5s', r: 2 },
  { x: 720, y: 550, delay: '1.4s', r: 2.5 },
  { x: 310, y: 745, delay: '0.3s', r: 2 },
  { x: 870, y: 675, delay: '1.9s', r: 2.5 },
  { x: 560, y: 845, delay: '0.8s', r: 2.5 },
  { x: 60, y: 890, delay: '2.3s', r: 2 },
];

function cleanBlessingName(titleEn: string): string {
  return titleEn.replace(/^\d+\.\s*/, '').replace(/\s*\([^)]*\)$/, '').trim();
}

const FONT_CLASS: Record<ReaderSettings['hebrewFont'], string> = {
  frank: 'font-he-frank',
  noto: 'font-he-noto',
  heebo: 'font-he-heebo',
};

function getQuadraticBezierPoint(
  p0: MapPoint,
  ctrl: MapPoint,
  p1: MapPoint,
  t: number,
): MapPoint {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * ctrl.x + t * t * p1.x,
    y: mt * mt * p0.y + 2 * mt * t * ctrl.y + t * t * p1.y,
  };
}

function getRoadControlPoint(
  a: MapPoint,
  b: MapPoint,
  index: number,
  isDesktop = false,
): MapPoint {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;

  if (!isDesktop) {
    const curveShift = Math.abs(dx) < 30 ? (index % 2 === 0 ? 24 : -24) : dx * 0.14;
    return { x: mx + curveShift, y: my - 4 };
  }

  if (Math.abs(dx) >= Math.abs(dy)) {
    const arcY = index % 2 === 0 ? -22 : 22;
    return { x: mx, y: my + arcY };
  }
  const arcX = Math.abs(dx) < 40 ? (index % 2 === 0 ? -36 : 36) : dx * 0.18;
  return { x: mx + arcX, y: my };
}

function getBranchControlPoint(
  parent: MapPoint,
  branch: MapPoint,
  isDesktop = false,
): MapPoint {
  const mx = (parent.x + branch.x) / 2;
  const my = (parent.y + branch.y) / 2;
  return { x: mx, y: my - (isDesktop ? 14 : 18) };
}

function getPieceStatusBadge(stats: SectionStudyStats) {
  if (stats.status === 'mastered') {
    return {
      label: 'Mastered',
      cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
    };
  }
  if (stats.status === 'practiced') {
    return {
      label: 'Practiced',
      cls: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300',
    };
  }
  if (stats.status === 'in-progress') {
    return {
      label: 'In Progress',
      cls: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
    };
  }
  return {
    label: 'Not Started',
    cls: 'bg-parchment-100 text-ink-600 dark:bg-white/10 dark:text-white/55',
  };
}

function getStudyCtaLabel(stats: SectionStudyStats): string {
  if (stats.dueCount > 0) return `Review (${stats.dueCount})`;
  return 'Study';
}

function applyStationStudiedState(
  stats: SectionStudyStats,
  isStudied: boolean,
): SectionStudyStats {
  if (isStudied || stats.status === 'practiced' || stats.status === 'mastered') {
    return stats;
  }
  return {
    ...stats,
    dueCount: 0,
    status: 'not-started',
  };
}

function GateTorch({
  x,
  y,
  index,
  animated,
}: {
  x: number;
  y: number;
  index: number;
  animated: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="-4" r="20" fill="url(#amidah-torch-glow)">
        {animated && (
          <animate
            attributeName="r"
            values="16;24;16"
            dur="1.4s"
            begin={`${index * 0.4}s`}
            repeatCount="indefinite"
          />
        )}
      </circle>
      <rect
        x="-2.5"
        y="2"
        width="5"
        height="13"
        rx="1.5"
        className="fill-brass-600/75 dark:fill-[#B58C43]"
      />
      <g>
        {animated && (
          <animateTransform
            attributeName="transform"
            type="scale"
            values="0.92 0.94;1.14 1.24;0.92 0.94"
            dur="0.85s"
            begin={`${index * 0.3}s`}
            repeatCount="indefinite"
          />
        )}
        <path d="M 0 -12 C 5 -4, 6 1, 0 4 C -6 1, -5 -4, 0 -12 Z" fill="#F59E0B" />
        <path d="M 0 -7 C 2.5 -2, 3 1, 0 3 C -3 1, -2.5 -2, 0 -7 Z" fill="#FEF08A" />
      </g>
      {animated &&
        [0, 0.8].map((delay, sIdx) => (
          <circle
            key={`ember-${x}-${sIdx}`}
            cx={sIdx === 0 ? -2 : 2}
            cy="-10"
            r="2.2"
            fill="#FBBF24"
          >
            <animate
              attributeName="cy"
              values="-10;-42"
              dur="1.6s"
              begin={`${delay + index * 0.35}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.95;0"
              dur="1.6s"
              begin={`${delay + index * 0.35}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
    </g>
  );
}

function HealingSpring({
  x,
  y,
  animated,
}: {
  x: number;
  y: number;
  animated: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d="M -28 2 C -26 -11, -6 -16, 10 -12 C 26 -9, 32 1, 24 10 C 16 18, -6 17, -18 13 C -26 10, -30 8, -28 2 Z"
        className="fill-sky-400/30 dark:fill-sky-400/22 stroke-sky-500/45 dark:stroke-sky-300/40"
        strokeWidth="1.5"
      />
      <path
        d="M -16 4 Q -6 0 4 4 T 20 3"
        fill="none"
        className="stroke-sky-500/45 dark:stroke-sky-200/45"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {animated ? (
        [0, 1.2].map((delay, rIdx) => (
          <ellipse
            key={`ripple-${rIdx}`}
            cx="2"
            cy="-1"
            rx="5"
            ry="2.5"
            fill="none"
            className="stroke-sky-500/75 dark:stroke-sky-300/70"
            strokeWidth="1.4"
          >
            <animate
              attributeName="rx"
              values="5;19"
              dur="2.4s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="ry"
              values="2.5;8.5"
              dur="2.4s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.8;0"
              dur="2.4s"
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </ellipse>
        ))
      ) : (
        <ellipse
          cx="2"
          cy="-1"
          rx="12"
          ry="5"
          fill="none"
          opacity="0.45"
          className="stroke-sky-500/75 dark:stroke-sky-300/70"
          strokeWidth="1.2"
        />
      )}
      <g transform="translate(-26, -2)">
        <path
          d="M 0 6 Q -3 -4 -1 -12 M 3 7 Q 4 -2 7 -9"
          fill="none"
          className="stroke-emerald-600/55 dark:stroke-emerald-300/50"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

function SwayingOliveTree({
  x,
  y,
  animated,
}: {
  x: number;
  y: number;
  animated: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g>
        {animated && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-7 0 16;7 0 16;-7 0 16"
            dur="3s"
            repeatCount="indefinite"
          />
        )}
        <line
          x1="0"
          y1="16"
          x2="0"
          y2="-4"
          className="stroke-brass-600/75 dark:stroke-[#B58C43]"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle
          cx="0"
          cy="-9"
          r="11"
          className="fill-emerald-600/35 dark:fill-emerald-400/28 stroke-emerald-700/50 dark:stroke-emerald-300/45"
          strokeWidth="1.5"
        />
        <circle cx="-8" cy="-4" r="7" className="fill-emerald-600/30 dark:fill-emerald-400/22" />
        <circle cx="8" cy="-4" r="7" className="fill-emerald-600/30 dark:fill-emerald-400/22" />
      </g>
    </g>
  );
}

function CompassRose({
  x,
  y,
  animated,
}: {
  x: number;
  y: number;
  animated: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g opacity="0.55">
        {animated && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to="360"
            dur="14s"
            repeatCount="indefinite"
          />
        )}
        <circle
          cx="0"
          cy="0"
          r="14"
          fill="none"
          className="stroke-brass-600 dark:stroke-[#E2B869]"
          strokeWidth="1.2"
          strokeDasharray="2 3"
        />
        <polygon
          points="0,-13 3,-3 13,0 3,3 0,13 -3,3 -13,0 -3,-3"
          className="fill-brass-500/50 dark:fill-[#E2B869]/45"
        />
      </g>
    </g>
  );
}

function JerusalemSkyline({
  x,
  y,
  animated,
}: {
  x: number;
  y: number;
  animated: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d="M 0 64 L 0 22 L 16 22 L 16 8 L 40 8 L 40 22 L 56 22 L 56 4 L 80 4 L 80 22 L 98 22 L 98 64 Z"
        fill="url(#amidah-citadel-fill)"
        className="stroke-brass-500/40 dark:stroke-[#E2B869]/30"
        strokeWidth="1.5"
      />
      {[
        { wx: 25, wy: 24, delay: '0s' },
        { wx: 65, wy: 18, delay: '0.6s' },
        { wx: 46, wy: 40, delay: '1.2s' },
      ].map((win, idx) => (
        <rect
          key={`win-${idx}`}
          x={win.wx - 2.5}
          y={win.wy - 4}
          width="5"
          height="8"
          rx="2.5"
          fill="#F59E0B"
          opacity={animated ? undefined : 0.75}
        >
          {animated && (
            <animate
              attributeName="opacity"
              values="0.3;1;0.3"
              dur="1.8s"
              begin={win.delay}
              repeatCount="indefinite"
            />
          )}
        </rect>
      ))}
    </g>
  );
}

function MenorahCrest({
  x,
  y,
  animated,
}: {
  x: number;
  y: number;
  animated: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d="M -10 22 L 10 22 M 0 22 L 0 -6 M -16 -6 C -16 8, 16 8, 16 -6 M -11 -6 C -11 4, 11 4, 11 -6 M -6 -6 C -6 0, 6 0, 6 -6"
        fill="none"
        className="stroke-brass-600/65 dark:stroke-[#E2B869]/55"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {[-16, -11, -6, 0, 6, 11, 16].map((cx, idx) => (
        <circle
          key={`candle-${idx}`}
          cx={cx}
          cy="-9"
          r="2.5"
          fill="#F59E0B"
          opacity={animated ? undefined : 0.9}
        >
          {animated && (
            <>
              <animate
                attributeName="r"
                values="1.8;3.4;1.8"
                dur="1.2s"
                begin={`${idx * 0.17}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.6;1;0.6"
                dur="1.2s"
                begin={`${idx * 0.17}s`}
                repeatCount="indefinite"
              />
            </>
          )}
        </circle>
      ))}
    </g>
  );
}

function AnimationsSwitch({
  enabled,
  onToggle,
  className = '',
}: {
  enabled: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      aria-label={enabled ? 'Turn off map animations' : 'Turn on map animations'}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 lg:py-1 text-[11px] lg:text-xs font-medium transition-colors border ${
        enabled
          ? 'border-brass-500/35 bg-white/85 dark:bg-white/12 text-ink-800 dark:text-[#F1ECE2] hover:bg-white dark:hover:bg-white/20'
          : 'border-parchment-300/80 dark:border-white/10 bg-white/50 dark:bg-white/[0.05] text-ink-500 dark:text-white/50 hover:bg-white/80 dark:hover:bg-white/12'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`relative inline-flex h-3.5 w-6 shrink-0 items-center rounded-full transition-colors ${
          enabled
            ? 'bg-emerald-500 dark:bg-emerald-500'
            : 'bg-parchment-300 dark:bg-white/20'
        }`}
      >
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full bg-white shadow-sm transition-transform ${
            enabled ? 'translate-x-3' : 'translate-x-0.5'
          }`}
        />
      </span>
      <span>Animations: {enabled ? 'On' : 'Off'}</span>
    </button>
  );
}

export function AmidahGame({
  prayer,
  settings,
  progressMap,
  studiedStations = [],
  streakSummary,
  viewMode: controlledViewMode,
  onChangeViewMode,
  onStudySection,
  onReadSection,
  onShareMilestone,
}: AmidahGameProps) {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(DESKTOP_BREAKPOINT_QUERY).matches
      : false,
  );
  const [internalViewMode, setInternalViewMode] = useState<ViewMode>('map');
  const viewMode = controlledViewMode ?? internalViewMode;
  const setViewMode = (mode: ViewMode) => {
    setInternalViewMode(mode);
    onChangeViewMode?.(mode);
  };
  const [animationsEnabled, setAnimationsEnabled] = useLocalStorage<boolean>(
    'siddur-learner-amidah-animations-v1',
    true,
  );
  const [filter, setFilter] = useState<ProgressFilter>('all');
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);
  const [showLevelsModal, setShowLevelsModal] = useState(false);
  const [arrivalPulse, setArrivalPulse] = useState<{
    x: number;
    y: number;
    key: number;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia(DESKTOP_BREAKPOINT_QUERY);
    const update = () => setIsDesktop(mql.matches);
    update();
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', update);
      return () => mql.removeEventListener('change', update);
    }
    mql.addListener(update);
    return () => mql.removeListener(update);
  }, []);

  const mapWidth = isDesktop ? DESKTOP_MAP_WIDTH : MOBILE_MAP_WIDTH;
  const mapHeight = isDesktop ? DESKTOP_MAP_HEIGHT : MOBILE_MAP_HEIGHT;
  const activeNodeLayouts = isDesktop ? DESKTOP_NODE_LAYOUTS : MOBILE_NODE_LAYOUTS;
  const activeAmbientMotes = isDesktop ? DESKTOP_AMBIENT_MOTES : MOBILE_AMBIENT_MOTES;

  const fontClass = FONT_CLASS[settings.hebrewFont];

  const weekdaySections = useMemo(() => getWeekdaySections(prayer), [prayer]);

  const groupTitleBySectionId = useMemo(() => {
    const map = new Map<string, string>();
    for (const group of SECTION_GROUPS) {
      for (const id of group.sectionIds) {
        map.set(id, group.title);
      }
    }
    return map;
  }, []);

  const studiedStationSet = useMemo(
    () => new Set(studiedStations),
    [studiedStations],
  );

  const weekdayPieces = useMemo<AmidahPiece[]>(() => {
    return weekdaySections.map((section) => {
      const deck = buildFlashcardDeck(prayer, section.id);
      const rawStats = getSectionStudyStats(deck, progressMap);
      const stats = applyStationStudiedState(
        rawStats,
        studiedStationSet.has(section.id),
      );
      return {
        id: section.id,
        studyId: section.id,
        readSectionId: section.id,
        titleEn: section.titleEn,
        shortLabel: section.shortLabel ?? section.titleEn,
        titleHe: section.titleHe,
        groupTitle: groupTitleBySectionId.get(section.id) ?? 'Weekday Amidah',
        isInsertion: false,
        stats,
      };
    });
  }, [prayer, weekdaySections, progressMap, groupTitleBySectionId, studiedStationSet]);

  const insertionPieces = useMemo<AmidahPiece[]>(() => {
    return getAvailableInsertionOptions(prayer)
      .filter((opt) => opt.id !== `${INSERTION_FILTER_PREFIX}all`)
      .map((opt) => {
        const day = opt.id.slice(INSERTION_FILTER_PREFIX.length) as Exclude<SpecialDay, 'none'>;
        const info = getInsertionInfo(prayer, day);
        const deck = buildFlashcardDeck(prayer, opt.id);
        const rawStats = getSectionStudyStats(deck, progressMap);
        const stats = applyStationStudiedState(
          rawStats,
          studiedStationSet.has(opt.id),
        );
        return {
          id: opt.id,
          studyId: opt.id,
          readSectionId: info.sectionIds[0] ?? 'amidah-opening',
          specialDay: day,
          titleEn: opt.label,
          shortLabel: opt.label,
          titleHe: info.previewHe,
          subtitle: info.locationLabel,
          groupTitle: 'Insertion · Special Day',
          isInsertion: true,
          stats,
        };
      });
  }, [prayer, progressMap, studiedStationSet]);

  const allPieces = useMemo(
    () => [...weekdayPieces, ...insertionPieces],
    [weekdayPieces, insertionPieces],
  );

  const pieceById = useMemo(() => {
    const map = new Map<string, AmidahPiece>();
    for (const piece of allPieces) {
      map.set(piece.id, piece);
    }
    return map;
  }, [allPieces]);

  const journeyOrder = useMemo(() => {
    const branchesByParent = new Map<string, AmidahPiece[]>();
    for (const ins of insertionPieces) {
      const parentId = MOBILE_NODE_LAYOUTS[ins.id]?.parentId ?? ins.readSectionId;
      const list = branchesByParent.get(parentId) ?? [];
      list.push(ins);
      branchesByParent.set(parentId, list);
    }

    const ordered: AmidahPiece[] = [];
    for (const wk of weekdayPieces) {
      ordered.push(wk);
      const branches = branchesByParent.get(wk.id);
      if (branches) ordered.push(...branches);
    }
    return ordered;
  }, [weekdayPieces, insertionPieces]);

  const overallWordStats = useMemo(() => {
    const fullDeck = buildFlashcardDeck(prayer, 'all');
    return getSectionStudyStats(fullDeck, progressMap);
  }, [prayer, progressMap]);

  const pieceCounts = useMemo(() => {
    let mastered = 0;
    let practiced = 0;
    let inProgress = 0;
    let duePieces = 0;
    for (const { stats } of allPieces) {
      if (stats.status === 'mastered') mastered += 1;
      else if (stats.status === 'practiced') practiced += 1;
      else if (stats.status === 'in-progress') inProgress += 1;
      if (stats.dueCount > 0) duePieces += 1;
    }
    const completed = mastered + practiced;
    return {
      total: allPieces.length,
      mastered,
      practiced,
      completed,
      inProgress,
      duePieces,
    };
  }, [allPieces]);

  const nextRecommendedPiece = useMemo(() => {
    const withDue = allPieces.find((e) => e.stats.dueCount > 0);
    if (withDue) return withDue;
    const unfinished = allPieces.find(
      (e) => e.stats.status === 'in-progress' || e.stats.status === 'not-started',
    );
    return unfinished ?? allPieces[0];
  }, [allPieces]);

  const [selectedId, setSelectedId] = useState<string>(
    () => nextRecommendedPiece?.id ?? 'amidah-opening',
  );

  const selectedPiece = pieceById.get(selectedId) ?? nextRecommendedPiece ?? allPieces[0];

  const levelMetrics: LevelMetrics = {
    studiedWords: overallWordStats.studiedCount,
    completedStations: pieceCounts.completed,
    masteredStations: pieceCounts.mastered,
    totalStations: pieceCounts.total,
  };

  let currentTier = STARTER_TIER;
  for (const tier of LEVEL_TIERS) {
    if (!tier.isUnlocked(levelMetrics)) break;
    currentTier = tier;
  }
  const level = currentTier.level;
  const rankLabel = currentTier.title;
  const nextTier = LEVEL_TIERS.find((t) => t.level === level + 1);
  const levelPct = nextTier ? nextTier.progressPct(levelMetrics) : 100;

  const overallStudiedPct =
    overallWordStats.total > 0
      ? Math.round((overallWordStats.studiedCount / overallWordStats.total) * 100)
      : 0;
  const overallMasteredPct =
    overallWordStats.total > 0
      ? Math.round((overallWordStats.masteredCount / overallWordStats.total) * 100)
      : 0;

  const matchesProgressFilter = (stats: SectionStudyStats) => {
    if (filter === 'needs-study') {
      return stats.status === 'not-started' || stats.status === 'in-progress';
    }
    if (filter === 'due') return stats.dueCount > 0;
    if (filter === 'mastered') return stats.status === 'mastered';
    return true;
  };

  const groupProgressById = useMemo(() => {
    const map = new Map<string, { done: number; total: number }>();
    for (const group of SECTION_GROUPS) {
      const items = group.sectionIds
        .map((id) => pieceById.get(id))
        .filter((x): x is AmidahPiece => Boolean(x));
      const done = items.filter(
        (p) => p.stats.status === 'mastered' || p.stats.status === 'practiced',
      ).length;
      map.set(group.id, { done, total: items.length });
    }
    return map;
  }, [pieceById]);

  const groupedSections = useMemo(() => {
    const assigned = new Set<string>();
    const groups = SECTION_GROUPS.map((group) => {
      const items = group.sectionIds
        .map((id) => {
          assigned.add(id);
          return pieceById.get(id);
        })
        .filter((x): x is AmidahPiece => Boolean(x))
        .filter((x) => !x.isInsertion);

      const filtered = items.filter((piece) => matchesProgressFilter(piece.stats));
      const doneInGroup = items.filter(
        ({ stats }) => stats.status === 'mastered' || stats.status === 'practiced',
      ).length;

      return {
        id: group.id,
        title: group.title,
        subtitle: group.subtitle,
        totalInGroup: items.length,
        doneInGroup,
        items: filtered,
      };
    });

    const leftovers = weekdayPieces.filter((e) => !assigned.has(e.id));
    if (leftovers.length > 0) {
      groups.push({
        id: 'other',
        title: 'Additional Sections',
        subtitle: '',
        totalInGroup: leftovers.length,
        doneInGroup: leftovers.filter(
          (e) => e.stats.status === 'mastered' || e.stats.status === 'practiced',
        ).length,
        items: leftovers.filter((piece) => matchesProgressFilter(piece.stats)),
      });
    }

    if (insertionPieces.length > 0) {
      groups.push({
        id: 'insertions',
        title: 'Insertions · Special Days & Occasions',
        subtitle:
          'Motzaei Shabbat, Rosh Chodesh, Chol HaMoed, Chanukah, Purim, Fast Days & Ten Days of Repentance',
        totalInGroup: insertionPieces.length,
        doneInGroup: insertionPieces.filter(
          (e) => e.stats.status === 'mastered' || e.stats.status === 'practiced',
        ).length,
        items: insertionPieces.filter((piece) => matchesProgressFilter(piece.stats)),
      });
    }

    return groups;
  }, [pieceById, weekdayPieces, insertionPieces, filter]);

  // Compute node positions for the map
  const nodePositions = useMemo(() => {
    const map = new Map<string, NodeLayout>();
    let extraIdx = 0;

    for (const piece of allPieces) {
      const preset = activeNodeLayouts[piece.id];
      if (preset) {
        map.set(piece.id, preset);
      } else {
        const y = mapHeight - 30 + extraIdx * 65;
        extraIdx += 1;
        map.set(piece.id, {
          x: Math.round(mapWidth / 2),
          y,
          label: piece.shortLabel,
          labelSide: 'right',
        });
      }
    }
    return map;
  }, [allPieces, activeNodeLayouts, mapWidth, mapHeight]);

  const initialPos = nodePositions.get(selectedPiece?.id ?? 'amidah-opening') ?? {
    x: isDesktop ? 460 : 210,
    y: isDesktop ? 102 : 96,
  };
  const [tokenPos, setTokenPos] = useState<MapPoint>({ x: initialPos.x, y: initialPos.y });
  const [tokenTilt, setTokenTilt] = useState(0);
  const [isTraveling, setIsTraveling] = useState(false);
  const [trailPoints, setTrailPoints] = useState<MapPoint[]>([]);
  const currentPosRef = useRef<MapPoint>({ x: initialPos.x, y: initialPos.y });
  const currentStationRef = useRef<string>(selectedPiece?.id ?? 'amidah-opening');
  const animFrameRef = useRef<number | null>(null);
  const nodeRefs = useRef<Record<string, SVGGElement | null>>({});
  const prevIsDesktopRef = useRef<boolean>(isDesktop);

  // Snap token position cleanly when switching between mobile & desktop map coordinates
  useEffect(() => {
    if (prevIsDesktopRef.current === isDesktop) return;
    prevIsDesktopRef.current = isDesktop;

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    setTrailPoints([]);
    setTokenTilt(0);
    setIsTraveling(false);
    const targetPt = nodePositions.get(currentStationRef.current);
    if (targetPt) {
      const snapped = { x: targetPt.x, y: targetPt.y };
      currentPosRef.current = snapped;
      setTokenPos(snapped);
    }
  }, [isDesktop, nodePositions]);

  // Cancel any active flight & bursts immediately when animations are turned off
  useEffect(() => {
    if (animationsEnabled) return;
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    setTrailPoints([]);
    setArrivalPulse(null);
    setTokenTilt(0);
    setIsTraveling(false);
    const targetPt = nodePositions.get(currentStationRef.current);
    if (targetPt) {
      const snapped = { x: targetPt.x, y: targetPt.y };
      currentPosRef.current = snapped;
      setTokenPos(snapped);
    }
  }, [animationsEnabled, nodePositions]);

  const weekdayIndexMap = useMemo(() => {
    const idxMap = new Map<string, number>();
    weekdayPieces.forEach((p, idx) => idxMap.set(p.id, idx));
    return idxMap;
  }, [weekdayPieces]);

  const handleSelectStation = useCallback(
    (targetId: string, scrollIntoView = false) => {
      setSelectedId(targetId);

      const targetLayout = nodePositions.get(targetId);
      if (!targetLayout) return;

      if (scrollIntoView) {
        nodeRefs.current[targetId]?.scrollIntoView({
          behavior: animationsEnabled ? 'smooth' : 'auto',
          block: 'center',
        });
      }

      const fromId = currentStationRef.current;
      const distToTarget = Math.hypot(
        currentPosRef.current.x - targetLayout.x,
        currentPosRef.current.y - targetLayout.y,
      );
      currentStationRef.current = targetId;

      if (!animationsEnabled) {
        if (animFrameRef.current) {
          cancelAnimationFrame(animFrameRef.current);
          animFrameRef.current = null;
        }
        const snapped = { x: targetLayout.x, y: targetLayout.y };
        currentPosRef.current = snapped;
        setTokenPos(snapped);
        setTrailPoints([]);
        setArrivalPulse(null);
        setTokenTilt(0);
        setIsTraveling(false);
        return;
      }

      if (fromId === targetId && distToTarget <= 2) return;

      const fromLayout = nodePositions.get(fromId);
      const fromParentId = fromLayout?.parentId ?? fromId;
      const toParentId = targetLayout.parentId ?? targetId;

      const sampledPath: MapPoint[] = [{ ...currentPosRef.current }];
      const pushSegment = (a: MapPoint, ctrl: MapPoint, b: MapPoint, steps: number) => {
        for (let s = 1; s <= steps; s += 1) {
          sampledPath.push(getQuadraticBezierPoint(a, ctrl, b, s / steps));
        }
      };
      const pushBridgeTo = (dest: MapPoint) => {
        const last = sampledPath[sampledPath.length - 1];
        if (Math.hypot(dest.x - last.x, dest.y - last.y) > 4) {
          const mid = { x: (last.x + dest.x) / 2, y: (last.y + dest.y) / 2 };
          pushSegment(last, mid, dest, 6);
        }
      };

      if (fromLayout?.parentId) {
        const pLayout = nodePositions.get(fromLayout.parentId);
        if (pLayout) {
          pushBridgeTo(fromLayout);
          const ctrl = getBranchControlPoint(pLayout, fromLayout, isDesktop);
          pushSegment(fromLayout, ctrl, pLayout, 10);
        }
      }

      const fromIdx = weekdayIndexMap.get(fromParentId);
      const toIdx = weekdayIndexMap.get(toParentId);

      if (fromIdx !== undefined && toIdx !== undefined && fromIdx !== toIdx) {
        const step = fromIdx < toIdx ? 1 : -1;
        for (let i = fromIdx; i !== toIdx; i += step) {
          const aPiece = weekdayPieces[i];
          const bPiece = weekdayPieces[i + step];
          const aPt = nodePositions.get(aPiece.id);
          const bPt = nodePositions.get(bPiece.id);
          if (aPt && bPt) {
            if (i === fromIdx) pushBridgeTo(aPt);
            const roadIdx = Math.min(i, i + step);
            const ctrl = getRoadControlPoint(
              step > 0 ? aPt : bPt,
              step > 0 ? bPt : aPt,
              roadIdx,
              isDesktop,
            );
            pushSegment(aPt, ctrl, bPt, 12);
          }
        }
      } else if (!fromLayout?.parentId && !targetLayout.parentId) {
        const startPt = sampledPath[sampledPath.length - 1];
        const midCtrl = {
          x: (startPt.x + targetLayout.x) / 2,
          y: (startPt.y + targetLayout.y) / 2,
        };
        pushSegment(startPt, midCtrl, targetLayout, 14);
      }

      if (targetLayout.parentId) {
        const pLayout = nodePositions.get(targetLayout.parentId);
        if (pLayout) {
          pushBridgeTo(pLayout);
          const ctrl = getBranchControlPoint(pLayout, targetLayout, isDesktop);
          pushSegment(pLayout, ctrl, targetLayout, 10);
        }
      }

      if (sampledPath.length < 2) {
        sampledPath.push({ x: targetLayout.x, y: targetLayout.y });
      }

      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      setIsTraveling(true);

      let startTime: number | null = null;
      const duration = Math.min(950, Math.max(400, sampledPath.length * 13));

      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const raw = Math.min(1, Math.max(0, (now - startTime) / duration));
        const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        const floatIdx = eased * (sampledPath.length - 1);
        const low = Math.max(0, Math.min(sampledPath.length - 1, Math.floor(floatIdx)));
        const high = Math.min(sampledPath.length - 1, low + 1);
        const frac = floatIdx - low;
        const pLow = sampledPath[low];
        const pHigh = sampledPath[high];
        const nextPt = {
          x: pLow.x + (pHigh.x - pLow.x) * frac,
          y: pLow.y + (pHigh.y - pLow.y) * frac,
        };

        const dx = pHigh.x - pLow.x;
        setTokenTilt(Math.max(-18, Math.min(18, dx * 1.4)));
        currentPosRef.current = nextPt;
        setTokenPos(nextPt);

        if (raw < 1) {
          const trailStart = Math.max(0, low - 14);
          setTrailPoints([...sampledPath.slice(trailStart, low + 1), nextPt]);
          animFrameRef.current = requestAnimationFrame(tick);
        } else {
          setTrailPoints([]);
          setTokenTilt(0);
          setIsTraveling(false);
          setArrivalPulse({
            x: targetLayout.x,
            y: targetLayout.y,
            key: performance.now(),
          });
          animFrameRef.current = null;
        }
      };

      animFrameRef.current = requestAnimationFrame(tick);
    },
    [nodePositions, weekdayIndexMap, weekdayPieces, isDesktop, animationsEnabled],
  );

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  useEffect(() => {
    if (!showLevelsModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowLevelsModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLevelsModal]);

  const handleShareOverall = () => {
    onShareMilestone({
      badgeLabel: 'AMIDAH PROGRESS',
      englishHeadline:
        pieceCounts.completed > 0
          ? `${pieceCounts.completed} of ${pieceCounts.total} Amidah Pieces Practiced`
          : `Studying Amidah (${overallStudiedPct}%)`,
      hebrewTitle: formatHebrew(prayer.titleHe, settings.showNikud),
      progressText: `${overallWordStats.studiedCount} / ${overallWordStats.total} words studied · ${overallWordStats.masteredCount} mastered`,
      progressPercent: overallStudiedPct,
      streakDays: streakSummary.currentStreak,
    });
  };

  const handleSharePiece = (piece: AmidahPiece) => {
    const { stats } = piece;
    const shortName = cleanBlessingName(piece.titleEn);
    const pct = stats.total > 0 ? Math.round((stats.studiedCount / stats.total) * 100) : 0;
    onShareMilestone({
      badgeLabel:
        stats.status === 'mastered'
          ? piece.isInsertion
            ? 'INSERTION MASTERED'
            : 'BLESSING MASTERED'
          : 'STUDY MILESTONE',
      englishHeadline: `Studied ${shortName} (Amidah)`,
      hebrewTitle: formatHebrew(piece.titleHe || 'עֲמִידָה', settings.showNikud),
      hebrewSubtitle: formatHebrew('עֲמִידָה', settings.showNikud),
      progressText: `${stats.studiedCount} / ${stats.total} words studied${
        stats.masteredCount > 0 ? ` · ${stats.masteredCount} mastered` : ''
      }`,
      progressPercent: pct,
      streakDays: streakSummary.currentStreak,
    });
  };

  const selectedJourneyIdx = journeyOrder.findIndex((p) => p.id === selectedPiece?.id);
  const prevJourneyPiece =
    selectedJourneyIdx > 0 ? journeyOrder[selectedJourneyIdx - 1] : undefined;
  const nextJourneyPiece =
    selectedJourneyIdx >= 0 && selectedJourneyIdx < journeyOrder.length - 1
      ? journeyOrder[selectedJourneyIdx + 1]
      : undefined;

  return (
    <main
      className={`w-full min-w-0 mx-auto max-w-5xl px-3 sm:px-4 pb-20 ${
        viewMode === 'map' ? 'pt-1 sm:pt-2' : 'py-4 sm:py-6'
      }`}
    >
      {/* Full Summary Hero — only shown in List mode so Map starts right at the top */}
      {viewMode === 'list' && (
        <section className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-5 sm:p-6 shadow-sm mb-5">
          {/* Top Bar Inside Card: Map | List Toggle + Rank Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-parchment-200/80 dark:border-white/10">
            <div
              role="group"
              aria-label="View mode"
              className="inline-flex items-center gap-0.5 rounded-lg border border-parchment-200 dark:border-white/15 bg-parchment-50 dark:bg-white/[0.04] p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold text-ink-600 dark:text-white/75 hover:bg-white dark:hover:bg-white/10 transition-colors"
              >
                <MapIcon className="h-3.5 w-3.5" />
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17] shadow-sm transition-colors"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>List</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowLevelsModal(true)}
              aria-label="View levels and progression"
              className="inline-flex items-center gap-1.5 rounded-full bg-brass-500/12 text-brass-600 dark:text-[#E2B869] px-2.5 py-1 text-xs font-semibold hover:bg-brass-500/20 transition-colors"
            >
              <Trophy className="h-3.5 w-3.5" />
              <span>
                Lv.{level} · {rankLabel}
              </span>
              <Info className="h-3 w-3 opacity-75" />
            </button>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900 dark:text-[#F6F2EA]">
                Game - Amidah
              </h1>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-white/60 mt-1 max-w-xl leading-relaxed">
                Track your recall across every blessing and special-day insertion of the Amidah,
                jump directly into focused flashcard practice, and share milestones.
              </p>
            </div>
            <div
              className={`hebrew-text ${fontClass} text-2xl sm:text-3xl text-ink-900 dark:text-[#F6F2EA]`}
              lang="he"
            >
              {formatHebrew('עֲמִידָה', settings.showNikud)}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
            <div className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                Stations Practiced
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-xl font-bold text-ink-900 dark:text-[#F6F2EA]">
                  {pieceCounts.completed} / {pieceCounts.total}
                </span>
                {pieceCounts.mastered > 0 && (
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    ({pieceCounts.mastered} mastered)
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                Unique Words
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-xl font-bold text-ink-900 dark:text-[#F6F2EA]">
                  {overallWordStats.studiedCount} / {overallWordStats.total}
                </span>
                <span className="text-xs text-ink-500 dark:text-white/55">
                  ({overallStudiedPct}%)
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-parchment-200/80 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
                Study Streak
              </div>
              <div className="mt-1 flex items-center gap-2">
                <Flame
                  className={`h-5 w-5 ${
                    streakSummary.currentStreak > 0
                      ? 'text-amber-500'
                      : 'text-ink-400 dark:text-white/30'
                  }`}
                />
                <span className="text-xl font-bold text-ink-900 dark:text-[#F6F2EA]">
                  {streakSummary.currentStreak > 0
                    ? `${streakSummary.currentStreak} day${streakSummary.currentStreak === 1 ? '' : 's'}`
                    : 'Start today'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] text-ink-500 dark:text-white/55 mb-1.5">
              <span>Overall Word Progress</span>
              <span>
                {overallStudiedPct}% studied · {overallMasteredPct}% mastered
              </span>
            </div>
            <div className="relative h-2.5 w-full rounded-full bg-parchment-200 dark:bg-white/10 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-brass-500/85 dark:bg-[#E2B869]/85 transition-all duration-300"
                style={{ width: `${overallStudiedPct}%` }}
              />
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${overallMasteredPct}%` }}
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {nextRecommendedPiece && (
              <button
                type="button"
                onClick={() => onStudySection(nextRecommendedPiece.studyId)}
                className="inline-flex items-center gap-2 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-parchment-50 hover:opacity-95 transition-opacity shadow-sm"
              >
                <GraduationCap className="h-4 w-4" />
                <span>Study: {nextRecommendedPiece.shortLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleShareOverall}
              className="inline-flex items-center gap-2 rounded-xl border border-parchment-200 dark:border-white/15 bg-parchment-50 dark:bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              <Share2 className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
              <span>Share Progress</span>
            </button>
          </div>
        </section>
      )}

      {/* Filter Pills for List View */}
      {viewMode === 'list' && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-500 dark:text-white/55">
            Amidah Pieces
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `All (${pieceCounts.total})` },
                { id: 'needs-study', label: 'Needs Study' },
                { id: 'due', label: `Due (${pieceCounts.duePieces})` },
                { id: 'mastered', label: `Mastered (${pieceCounts.mastered})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-2.5 py-1 text-[11px] sm:text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                    : 'bg-white dark:bg-white/[0.06] border border-parchment-200 dark:border-white/10 text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {viewMode === 'map' ? (
        <section className="space-y-4">
          {/* Illustrated RPG Parchment Map Frame */}
          <div className="rounded-2xl border border-parchment-300/90 dark:border-white/15 bg-gradient-to-b from-[#F7EEDB] via-[#FBF5E6] to-[#F3E7CC] dark:from-[#171512] dark:via-[#1B1814] dark:to-[#141210] shadow-md overflow-hidden">
            {/* Integrated In-Map Game HUD */}
            <div className="px-3.5 lg:px-5 py-2.5 lg:py-3 border-b border-parchment-300/70 dark:border-white/10 bg-[#F0E3C6]/80 dark:bg-[#211D17]/90 backdrop-blur-sm space-y-2 lg:space-y-0 lg:flex lg:items-center lg:justify-between lg:gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 lg:contents">
                <button
                  type="button"
                  onClick={() => setShowLevelsModal(true)}
                  aria-label="View levels and progression"
                  className="flex items-center gap-2 min-w-0 rounded-xl px-1.5 py-1 -mx-1.5 -my-1 hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-left lg:order-1"
                >
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-amber-400 to-brass-600 text-white flex items-center justify-center shadow-sm shrink-0">
                    <Trophy className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-ink-900 dark:text-[#F6F2EA]">
                      <span>Lv.{level}</span>
                      <span className="text-brass-600 dark:text-[#E2B869] truncate">
                        {rankLabel}
                      </span>
                      <Info className="h-3 w-3 text-ink-500 dark:text-white/50 shrink-0" />
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="h-1.5 w-20 sm:w-24 rounded-full bg-parchment-300/80 dark:bg-white/15 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
                          style={{ width: `${levelPct === 0 ? 0 : Math.max(6, levelPct)}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-ink-600 dark:text-white/60">
                        {nextTier
                          ? nextTier.progressText(levelMetrics)
                          : `All ${pieceCounts.total} mastered · Max`}
                      </span>
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1.5 lg:order-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/75 dark:bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-ink-800 dark:text-[#F1ECE2]">
                    <Flame
                      className={`h-3 w-3 ${
                        streakSummary.currentStreak > 0
                          ? 'text-amber-500'
                          : 'text-ink-400 dark:text-white/35'
                      }`}
                    />
                    {streakSummary.currentStreak}d
                  </span>

                  <span className="inline-flex items-center rounded-full bg-white/75 dark:bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-ink-800 dark:text-[#F1ECE2]">
                    {pieceCounts.completed}/{pieceCounts.total}
                  </span>

                  <AnimationsSwitch
                    enabled={animationsEnabled}
                    onToggle={() => setAnimationsEnabled((prev) => !prev)}
                    className="hidden lg:inline-flex"
                  />

                  <button
                    type="button"
                    onClick={handleShareOverall}
                    aria-label="Share Amidah map progress"
                    title="Share Overall Progress"
                    className="inline-flex items-center justify-center rounded-full bg-white/75 dark:bg-white/10 p-1.5 text-ink-700 dark:text-white/80 hover:bg-white dark:hover:bg-white/20 transition-colors"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Filter Pills + Mobile Animations Switch Inside Map HUD */}
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5 lg:pt-0 lg:order-2 lg:justify-center">
                {(
                  [
                    { id: 'all', label: `All (${pieceCounts.total})` },
                    { id: 'needs-study', label: 'Needs Study' },
                    { id: 'due', label: `Due (${pieceCounts.duePieces})` },
                    { id: 'mastered', label: `Mastered (${pieceCounts.mastered})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full px-2.5 py-0.5 lg:px-3 lg:py-1 text-[11px] lg:text-xs font-medium transition-colors ${
                      filter === tab.id
                        ? 'bg-ink-900 text-parchment-50 dark:bg-brass-500 dark:text-[#1C1A17]'
                        : 'bg-white/65 dark:bg-white/[0.08] text-ink-700 dark:text-white/75 hover:bg-white dark:hover:bg-white/15'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                <AnimationsSwitch
                  enabled={animationsEnabled}
                  onToggle={() => setAnimationsEnabled((prev) => !prev)}
                  className="lg:hidden"
                />
              </div>
            </div>

            {/* Interactive SVG World Map */}
            <div className="relative p-1.5 sm:p-2.5 lg:p-3">
              <svg
                viewBox={`0 0 ${mapWidth} ${mapHeight}`}
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive Amidah pilgrimage map"
              >
                <defs>
                  <radialGradient id="amidah-light-halo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.98" />
                    <stop offset="32%" stopColor="#F59E0B" stopOpacity="0.68" />
                    <stop offset="68%" stopColor="#D97706" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
                  </radialGradient>

                  <radialGradient id="amidah-flame-core" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="45%" stopColor="#FDE047" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </radialGradient>

                  <radialGradient id="amidah-torch-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                  </radialGradient>

                  <radialGradient id="amidah-sun-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
                    <stop offset="60%" stopColor="#FBBF24" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                  </radialGradient>

                  <linearGradient id="amidah-mountain-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#B88B4A" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#B88B4A" stopOpacity="0.05" />
                  </linearGradient>

                  <linearGradient id="amidah-meadow-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#5F8745" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#5F8745" stopOpacity="0.03" />
                  </linearGradient>

                  <linearGradient id="amidah-citadel-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#D49A3A" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#D49A3A" stopOpacity="0.05" />
                  </linearGradient>
                </defs>

                {/* Parchment Borders */}
                <rect
                  x="8"
                  y="8"
                  width={mapWidth - 16}
                  height={mapHeight - 16}
                  rx="18"
                  fill="none"
                  className="stroke-brass-500/40 dark:stroke-[#E2B869]/25"
                  strokeWidth="1.5"
                />
                <rect
                  x="15"
                  y="15"
                  width={mapWidth - 30}
                  height={mapHeight - 30}
                  rx="13"
                  fill="none"
                  className="stroke-brass-500/22 dark:stroke-[#E2B869]/15"
                  strokeWidth="1"
                  strokeDasharray="5 5"
                />

                {isDesktop ? (
                  <>
                    {/* === DESKTOP OPENING === */}
                    <g>
                      <circle cx="460" cy="100" r="105" fill="url(#amidah-sun-glow)" />
                      <path
                        d="M 380 140 L 380 78 A 80 58 0 0 1 540 78 L 540 140 Z"
                        fill="url(#amidah-citadel-fill)"
                        className="stroke-brass-500/35 dark:stroke-[#E2B869]/25"
                        strokeWidth="2"
                      />
                      {[372, 548].map((tx, idx) => (
                        <GateTorch
                          key={`desktop-torch-${tx}`}
                          x={tx}
                          y={94}
                          index={idx}
                          animated={animationsEnabled}
                        />
                      ))}
                      <text
                        x="34"
                        y="42"
                        fontSize="11"
                        fontWeight="800"
                        letterSpacing="1.6"
                        className="fill-brass-600/90 dark:fill-[#E2B869]/85"
                      >
                        OPENING · {groupProgressById.get('opening')?.done ?? 0}/
                        {groupProgressById.get('opening')?.total ?? 1}
                      </text>
                    </g>

                    <line
                      x1="28"
                      y1="172"
                      x2={mapWidth - 28}
                      y2="172"
                      className="stroke-brass-500/25 dark:stroke-white/10"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />

                    {/* === DESKTOP PRAISE (SHEVACH) === */}
                    <g>
                      <circle cx="460" cy="260" r="110" fill="url(#amidah-sun-glow)" />
                      <path
                        d="M 24 368 L 120 250 L 210 315 L 330 220 L 440 310 L 575 210 L 690 305 L 795 235 L 896 290 L 896 368 Z"
                        fill="url(#amidah-mountain-fill)"
                        className="stroke-brass-500/30 dark:stroke-[#E2B869]/20"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <g transform="translate(145, 224)">
                        <g opacity="0.78">
                          {animationsEnabled && (
                            <animateTransform
                              attributeName="transform"
                              type="translate"
                              values="-18 0;22 0;-18 0"
                              dur="7s"
                              repeatCount="indefinite"
                            />
                          )}
                          <path
                            d="M -30 4 Q -13 -11 8 -2 Q 25 -13 40 4 Q 21 12 -22 11 Z"
                            className="fill-white/90 dark:fill-white/18"
                          />
                        </g>
                      </g>
                      <g transform="translate(770, 212)">
                        <g opacity="0.78">
                          {animationsEnabled && (
                            <animateTransform
                              attributeName="transform"
                              type="translate"
                              values="20 0;-18 0;20 0"
                              dur="8.5s"
                              repeatCount="indefinite"
                            />
                          )}
                          <path
                            d="M -28 4 Q -11 -9 10 -2 Q 27 -11 40 4 Q 19 11 -20 10 Z"
                            className="fill-white/90 dark:fill-white/18"
                          />
                        </g>
                      </g>
                      {[370, 620].map((dx, dIdx) => (
                        <g key={`desktop-dove-${dx}`} transform={`translate(${dx}, ${225 + dIdx * 7})`}>
                          <g>
                            {animationsEnabled && (
                              <animateTransform
                                attributeName="transform"
                                type="translate"
                                values="-10 4;24 -6;-10 4"
                                dur={`${7.5 + dIdx}s`}
                                repeatCount="indefinite"
                              />
                            )}
                            <path
                              d="M 0 0 Q 5 -5 10 0 Q 15 -5 20 0"
                              fill="none"
                              className="stroke-brass-600/55 dark:stroke-[#E2B869]/45"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                            />
                          </g>
                        </g>
                      ))}
                      <text
                        x="34"
                        y="198"
                        fontSize="11"
                        fontWeight="800"
                        letterSpacing="1.6"
                        className="fill-brass-600/90 dark:fill-[#E2B869]/85"
                      >
                        1–3 · PRAISE (SHEVACH) · {groupProgressById.get('first-three')?.done ?? 0}/
                        {groupProgressById.get('first-three')?.total ?? 3}
                      </text>
                    </g>

                    <line
                      x1="28"
                      y1="382"
                      x2={mapWidth - 28}
                      y2="382"
                      className="stroke-brass-500/25 dark:stroke-white/10"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />

                    {/* === DESKTOP REQUESTS (BAKASHOT) === */}
                    <g>
                      <path
                        d="M 22 765 Q 200 560 440 650 T 898 590 L 898 785 L 22 785 Z"
                        fill="url(#amidah-meadow-fill)"
                      />
                      <path
                        d="M 202 546 C 160 554, 118 566, 82 562 C 50 560, 44 595, 44 655 C 44 718, 72 748, 165 750 C 280 752, 465 756, 568 746 C 634 740, 648 694, 620 634 C 602 596, 578 574, 536 562"
                        fill="none"
                        className="stroke-sky-500/22 dark:stroke-sky-400/18"
                        strokeWidth="14"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 202 546 C 160 554, 118 566, 82 562 C 50 560, 44 595, 44 655 C 44 718, 72 748, 165 750 C 280 752, 465 756, 568 746 C 634 740, 648 694, 620 634 C 602 596, 578 574, 536 562"
                        fill="none"
                        className="stroke-sky-500/75 dark:stroke-sky-300/60"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeDasharray="12 10"
                      >
                        {animationsEnabled && (
                          <animate
                            attributeName="stroke-dashoffset"
                            from="44"
                            to="0"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        )}
                      </path>

                      <HealingSpring x={205} y={544} animated={animationsEnabled} />
                      <SwayingOliveTree x={68} y={546} animated={animationsEnabled} />
                      <CompassRose x={225} y={696} animated={animationsEnabled} />
                      <JerusalemSkyline x={474} y={496} animated={animationsEnabled} />

                      <text
                        x="34"
                        y="408"
                        fontSize="11"
                        fontWeight="800"
                        letterSpacing="1.6"
                        className="fill-brass-600/90 dark:fill-[#E2B869]/85"
                      >
                        4–16 · REQUESTS (BAKASHOT) ·{' '}
                        {groupProgressById.get('middle-thirteen')?.done ?? 0}/
                        {groupProgressById.get('middle-thirteen')?.total ?? 13}
                      </text>
                    </g>

                    <line
                      x1="28"
                      y1="795"
                      x2={mapWidth - 28}
                      y2="795"
                      className="stroke-brass-500/25 dark:stroke-white/10"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />

                    {/* === DESKTOP THANKS & PEACE (HODA'AH) === */}
                    <g>
                      <circle cx="118" cy="968" r="95" fill="url(#amidah-sun-glow)" />
                      <path
                        d="M 38 1036 L 68 920 L 168 920 L 198 1036 Z"
                        fill="url(#amidah-citadel-fill)"
                      />
                      <path
                        d="M 52 1028 L 184 1028 M 66 1018 L 170 1018 M 82 1008 L 154 1008"
                        fill="none"
                        className="stroke-brass-500/35 dark:stroke-[#E2B869]/28"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <MenorahCrest x={242} y={992} animated={animationsEnabled} />
                      <text
                        x="34"
                        y="822"
                        fontSize="11"
                        fontWeight="800"
                        letterSpacing="1.6"
                        className="fill-brass-600/90 dark:fill-[#E2B869]/85"
                      >
                        17–19 · THANKS (HODA’AH) · {groupProgressById.get('last-three')?.done ?? 0}/
                        {groupProgressById.get('last-three')?.total ?? 4}
                      </text>
                    </g>
                  </>
                ) : (
                  <>
                    {/* === MOBILE OPENING === */}
                    <g>
                      <circle cx="210" cy="95" r="90" fill="url(#amidah-sun-glow)" />
                      <path
                        d="M 150 132 L 150 66 A 60 56 0 0 1 270 66 L 270 132 Z"
                        fill="url(#amidah-citadel-fill)"
                        className="stroke-brass-500/35 dark:stroke-[#E2B869]/25"
                        strokeWidth="2"
                      />
                      {[145, 275].map((tx, idx) => (
                        <GateTorch
                          key={`torch-${tx}`}
                          x={tx}
                          y={86}
                          index={idx}
                          animated={animationsEnabled}
                        />
                      ))}
                      <text
                        x="26"
                        y="40"
                        fontSize="10.5"
                        fontWeight="800"
                        letterSpacing="1.6"
                        className="fill-brass-600/90 dark:fill-[#E2B869]/85"
                      >
                        OPENING · {groupProgressById.get('opening')?.done ?? 0}/
                        {groupProgressById.get('opening')?.total ?? 1}
                      </text>
                    </g>

                    <line
                      x1="26"
                      y1="160"
                      x2={mapWidth - 26}
                      y2="160"
                      className="stroke-brass-500/25 dark:stroke-white/10"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />

                    {/* === MOBILE PRAISE (SHEVACH) === */}
                    <g>
                      <circle cx="255" cy="240" r="85" fill="url(#amidah-sun-glow)" />
                      <path
                        d="M 24 440 L 115 270 L 185 350 L 265 215 L 345 330 L 396 275 L 396 440 Z"
                        fill="url(#amidah-mountain-fill)"
                        className="stroke-brass-500/30 dark:stroke-[#E2B869]/20"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <g transform="translate(78, 315)">
                        <g opacity="0.78">
                          {animationsEnabled && (
                            <animateTransform
                              attributeName="transform"
                              type="translate"
                              values="-18 0;22 0;-18 0"
                              dur="7s"
                              repeatCount="indefinite"
                            />
                          )}
                          <path
                            d="M -30 4 Q -13 -11 8 -2 Q 25 -13 40 4 Q 21 12 -22 11 Z"
                            className="fill-white/90 dark:fill-white/18"
                          />
                        </g>
                      </g>
                      <g transform="translate(328, 206)">
                        <g opacity="0.78">
                          {animationsEnabled && (
                            <animateTransform
                              attributeName="transform"
                              type="translate"
                              values="20 0;-18 0;20 0"
                              dur="8.5s"
                              repeatCount="indefinite"
                            />
                          )}
                          <path
                            d="M -28 4 Q -11 -9 10 -2 Q 27 -11 40 4 Q 19 11 -20 10 Z"
                            className="fill-white/90 dark:fill-white/18"
                          />
                        </g>
                      </g>
                      <g transform="translate(96, 365)">
                        <g>
                          {animationsEnabled && (
                            <animateTransform
                              attributeName="transform"
                              type="translate"
                              values="-10 4;24 -6;-10 4"
                              dur="7.5s"
                              repeatCount="indefinite"
                            />
                          )}
                          <path
                            d="M 0 0 Q 5 -5 10 0 Q 15 -5 20 0"
                            fill="none"
                            className="stroke-brass-600/55 dark:stroke-[#E2B869]/45"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                          />
                        </g>
                      </g>
                      <text
                        x="26"
                        y="186"
                        fontSize="10.5"
                        fontWeight="800"
                        letterSpacing="1.6"
                        className="fill-brass-600/90 dark:fill-[#E2B869]/85"
                      >
                        1–3 · PRAISE (SHEVACH) · {groupProgressById.get('first-three')?.done ?? 0}/
                        {groupProgressById.get('first-three')?.total ?? 3}
                      </text>
                    </g>

                    <line
                      x1="26"
                      y1="450"
                      x2={mapWidth - 26}
                      y2="450"
                      className="stroke-brass-500/25 dark:stroke-white/10"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />

                    {/* === MOBILE REQUESTS (BAKASHOT) === */}
                    <g>
                      <path
                        d="M 22 970 Q 125 760 240 865 T 398 830 L 398 1045 L 22 1045 Z"
                        fill="url(#amidah-meadow-fill)"
                      />
                      <path
                        d="M 74 830 C 115 886, 200 912, 278 914 C 325 916, 338 924, 336 938 S 265 978, 195 985 C 118 994, 86 1055, 88 1118 C 90 1148, 92 1164, 94 1176"
                        fill="none"
                        className="stroke-sky-500/25 dark:stroke-sky-400/20"
                        strokeWidth="14"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 74 830 C 115 886, 200 912, 278 914 C 325 916, 338 924, 336 938 S 265 978, 195 985 C 118 994, 86 1055, 88 1118 C 90 1148, 92 1164, 94 1176"
                        fill="none"
                        className="stroke-sky-500/80 dark:stroke-sky-300/65"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeDasharray="12 10"
                      >
                        {animationsEnabled && (
                          <animate
                            attributeName="stroke-dashoffset"
                            from="44"
                            to="0"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        )}
                      </path>

                      <HealingSpring x={66} y={826} animated={animationsEnabled} />
                      <SwayingOliveTree x={364} y={884} animated={animationsEnabled} />
                      <CompassRose x={362} y={954} animated={animationsEnabled} />
                      <JerusalemSkyline x={46} y={1172} animated={animationsEnabled} />

                      <text
                        x="26"
                        y="476"
                        fontSize="10.5"
                        fontWeight="800"
                        letterSpacing="1.6"
                        className="fill-brass-600/90 dark:fill-[#E2B869]/85"
                      >
                        4–16 · REQUESTS (BAKASHOT) ·{' '}
                        {groupProgressById.get('middle-thirteen')?.done ?? 0}/
                        {groupProgressById.get('middle-thirteen')?.total ?? 13}
                      </text>
                    </g>

                    <line
                      x1="26"
                      y1="1410"
                      x2={mapWidth - 26}
                      y2="1410"
                      className="stroke-brass-500/25 dark:stroke-white/10"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />

                    {/* === MOBILE THANKS & PEACE (HODA'AH) === */}
                    <g>
                      <circle cx="210" cy="1835" r="95" fill="url(#amidah-sun-glow)" />
                      <path
                        d="M 75 1882 L 125 1780 L 295 1780 L 345 1882 Z"
                        fill="url(#amidah-citadel-fill)"
                      />
                      <path
                        d="M 110 1872 L 310 1872 M 135 1860 L 285 1860 M 160 1848 L 260 1848"
                        fill="none"
                        className="stroke-brass-500/35 dark:stroke-[#E2B869]/28"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <MenorahCrest x={352} y={1796} animated={animationsEnabled} />
                      <text
                        x={mapWidth - 26}
                        y="1434"
                        textAnchor="end"
                        fontSize="10.5"
                        fontWeight="800"
                        letterSpacing="1.6"
                        className="fill-brass-600/90 dark:fill-[#E2B869]/85"
                      >
                        17–19 · THANKS (HODA’AH) · {groupProgressById.get('last-three')?.done ?? 0}/
                        {groupProgressById.get('last-three')?.total ?? 4}
                      </text>
                    </g>
                  </>
                )}

                {/* Floating Ambient Light Motes */}
                {activeAmbientMotes.map((mote, i) => (
                  <g key={`mote-${i}`} transform={`translate(${mote.x}, ${mote.y})`}>
                    <g>
                      {animationsEnabled && (
                        <animateTransform
                          attributeName="transform"
                          type="translate"
                          values="0 0;6 -16;0 0"
                          dur="3.6s"
                          begin={mote.delay}
                          repeatCount="indefinite"
                        />
                      )}
                      <circle cx="0" cy="0" r={mote.r * 2.8} fill="#F59E0B" fillOpacity="0.24">
                        {animationsEnabled && (
                          <animate
                            attributeName="opacity"
                            values="0.1;0.45;0.1"
                            dur="3.6s"
                            begin={mote.delay}
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                      <circle
                        cx="0"
                        cy="0"
                        r={mote.r * 1.15}
                        fill="#F59E0B"
                        opacity={animationsEnabled ? undefined : 0.65}
                      >
                        {animationsEnabled && (
                          <animate
                            attributeName="opacity"
                            values="0.35;1;0.35"
                            dur="3.6s"
                            begin={mote.delay}
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                    </g>
                  </g>
                ))}

                {/* Layered Caravan Roads */}
                {weekdayPieces.slice(0, -1).map((piece, idx) => {
                  const next = weekdayPieces[idx + 1];
                  const a = nodePositions.get(piece.id);
                  const b = nodePositions.get(next.id);
                  if (!a || !b) return null;

                  const ctrl = getRoadControlPoint(a, b, idx, isDesktop);
                  const pathD = `M ${a.x} ${a.y} Q ${ctrl.x} ${ctrl.y} ${b.x} ${b.y}`;
                  const bothStarted =
                    piece.stats.status !== 'not-started' &&
                    next.stats.status !== 'not-started';
                  const bothDone =
                    (piece.stats.status === 'mastered' || piece.stats.status === 'practiced') &&
                    (next.stats.status === 'mastered' || next.stats.status === 'practiced');

                  return (
                    <g key={`road-${piece.id}-${next.id}`}>
                      {/* Outer Road Bed */}
                      <path
                        d={pathD}
                        fill="none"
                        strokeWidth={9}
                        strokeLinecap="round"
                        className="stroke-parchment-300/70 dark:stroke-white/[0.06]"
                      />
                      {/* Inner Trail */}
                      <path
                        d={pathD}
                        fill="none"
                        strokeWidth={bothDone ? 4.5 : 3.5}
                        strokeLinecap="round"
                        strokeDasharray={bothStarted ? undefined : '7 7'}
                        className={
                          bothDone
                            ? 'stroke-emerald-500/80 dark:stroke-emerald-400/70'
                            : bothStarted
                              ? 'stroke-brass-500/80 dark:stroke-[#E2B869]/75'
                              : 'stroke-parchment-400/75 dark:stroke-white/25'
                        }
                      />
                      {/* Subtle Marching Energy Shimmer Along Every Road */}
                      {(animationsEnabled || bothDone) && (
                        <path
                          d={pathD}
                          fill="none"
                          stroke={bothDone ? '#FDE68A' : '#F59E0B'}
                          strokeOpacity={bothDone ? 0.85 : 0.3}
                          strokeWidth={bothDone ? 2.4 : 1.6}
                          strokeLinecap="round"
                          strokeDasharray="6 14"
                        >
                          {animationsEnabled && (
                            <animate
                              attributeName="stroke-dashoffset"
                              from="40"
                              to="0"
                              dur={bothDone ? '1.3s' : '2.6s'}
                              repeatCount="indefinite"
                            />
                          )}
                        </path>
                      )}
                    </g>
                  );
                })}

                {/* Dashed Gold Side Trails to Branching Insertions */}
                {insertionPieces.map((ins) => {
                  const pt = nodePositions.get(ins.id);
                  if (!pt?.parentId) return null;
                  const parentPt = nodePositions.get(pt.parentId);
                  if (!parentPt) return null;
                  const ctrl = getBranchControlPoint(parentPt, pt, isDesktop);
                  const isDone =
                    ins.stats.status === 'mastered' || ins.stats.status === 'practiced';

                  return (
                    <path
                      key={`branch-${ins.id}`}
                      d={`M ${parentPt.x} ${parentPt.y} Q ${ctrl.x} ${ctrl.y} ${pt.x} ${pt.y}`}
                      fill="none"
                      strokeWidth={2.5}
                      strokeDasharray="4 5"
                      className={
                        isDone
                          ? 'stroke-emerald-500/75 dark:stroke-emerald-400/65'
                          : 'stroke-brass-500/65 dark:stroke-[#E2B869]/55'
                      }
                    />
                  );
                })}

                {/* Ember Spark Trail Behind Moving Light */}
                {trailPoints.length > 1 && (
                  <polyline
                    points={trailPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                    fill="none"
                    stroke="#FBBF24"
                    strokeOpacity="0.6"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Station & Festival Insertion Nodes */}
                {allPieces.map((piece, pieceIdx) => {
                  const pos = nodePositions.get(piece.id);
                  if (!pos) return null;

                  const isSelected = selectedPiece?.id === piece.id;
                  const isDimmed = !matchesProgressFilter(piece.stats);
                  const { stats } = piece;

                  const radius = piece.isInsertion ? 15 : 20;
                  const progressRadius = radius + 4;
                  const circumference = 2 * Math.PI * progressRadius;
                  const studiedRatio = stats.total > 0 ? stats.studiedCount / stats.total : 0;
                  const dashOffset = circumference * (1 - studiedRatio);

                  const fillClass =
                    stats.status === 'mastered'
                      ? 'fill-emerald-500 dark:fill-emerald-400'
                      : stats.status === 'practiced'
                        ? 'fill-sky-500 dark:fill-sky-400'
                        : stats.status === 'in-progress'
                          ? 'fill-amber-400 dark:fill-amber-400'
                          : 'fill-[#FFFDF7] dark:fill-[#28231D]';

                  const strokeClass = isSelected
                    ? 'stroke-ink-900 dark:stroke-white'
                    : stats.status === 'mastered'
                      ? 'stroke-emerald-700 dark:stroke-emerald-200'
                      : stats.status === 'practiced'
                        ? 'stroke-sky-700 dark:stroke-sky-200'
                        : stats.status === 'in-progress'
                          ? 'stroke-amber-700 dark:stroke-amber-200'
                          : 'stroke-brass-500/65 dark:stroke-white/35';

                  let labelX = pos.x;
                  let labelY = pos.y + radius + 18;
                  let textAnchor: 'start' | 'middle' | 'end' = 'middle';

                  if (pos.labelSide === 'right') {
                    labelX = pos.x + radius + 10;
                    labelY = pos.y + 5;
                    textAnchor = 'start';
                  } else if (pos.labelSide === 'left') {
                    labelX = pos.x - radius - 10;
                    labelY = pos.y + 5;
                    textAnchor = 'end';
                  } else if (pos.labelSide === 'top') {
                    labelX = pos.x;
                    labelY = pos.y - radius - 10;
                    textAnchor = 'middle';
                  }

                  return (
                    <g
                      key={piece.id}
                      ref={(el) => {
                        nodeRefs.current[piece.id] = el;
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${piece.titleEn} — ${stats.studiedCount} of ${stats.total} words studied`}
                      onClick={() => handleSelectStation(piece.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectStation(piece.id);
                        }
                      }}
                      className={`cursor-pointer focus:outline-none transition-opacity duration-200 ${
                        isDimmed ? 'opacity-25' : 'opacity-100'
                      }`}
                    >
                      {/* Generous Invisible Touch Hit Target */}
                      <circle cx={pos.x} cy={pos.y} r={30} fill="transparent" />

                      {/* Rotating Selection Ring */}
                      {isSelected && (
                        <g transform={`translate(${pos.x}, ${pos.y})`}>
                          <circle
                            cx="0"
                            cy="0"
                            r={radius + 8}
                            fill="none"
                            strokeWidth="2.4"
                            className="stroke-amber-500 dark:stroke-[#F5C451]"
                            strokeDasharray="5 4"
                          >
                            {animationsEnabled && (
                              <animateTransform
                                attributeName="transform"
                                type="rotate"
                                from="0"
                                to="360"
                                dur="7s"
                                repeatCount="indefinite"
                              />
                            )}
                          </circle>
                        </g>
                      )}

                      {/* Progress Ring Arc */}
                      {!piece.isInsertion &&
                        studiedRatio > 0 &&
                        stats.status !== 'mastered' &&
                        stats.status !== 'not-started' && (
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={progressRadius}
                          fill="none"
                          strokeWidth="3"
                          strokeDasharray={circumference}
                          strokeDashoffset={dashOffset}
                          strokeLinecap="round"
                          transform={`rotate(-90 ${pos.x} ${pos.y})`}
                          className="stroke-brass-500 dark:stroke-[#E2B869]"
                        />
                      )}

                      {/* Node Medallion or Twinkling Diamond Star */}
                      {piece.isInsertion ? (
                        <g transform={`translate(${pos.x}, ${pos.y})`}>
                          <g>
                            {animationsEnabled && (
                              <animateTransform
                                attributeName="transform"
                                type="scale"
                                values="0.93;1.1;0.93"
                                dur="2.4s"
                                begin={`${(pieceIdx % 5) * 0.4}s`}
                                repeatCount="indefinite"
                              />
                            )}
                            <polygon
                              points="0,-16 16,0 0,16 -16,0"
                              strokeWidth={isSelected ? 2.8 : 2}
                              className={`${fillClass} ${strokeClass}`}
                            />
                            <circle
                              cx="0"
                              cy="0"
                              r="3.5"
                              className={
                                stats.status === 'not-started'
                                  ? 'fill-brass-500 dark:fill-[#E2B869]'
                                  : 'fill-white'
                              }
                            />
                          </g>
                        </g>
                      ) : (
                        <g>
                          {/* Soft Drop Shadow */}
                          <circle
                            cx={pos.x}
                            cy={pos.y + 3}
                            r={radius}
                            className="fill-ink-900/15 dark:fill-black/45"
                          />
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r={radius}
                            strokeWidth={isSelected ? 3 : 2.25}
                            className={`${fillClass} ${strokeClass}`}
                          />
                          {stats.status === 'mastered' ? (
                            <path
                              d={`M ${pos.x - 6} ${pos.y} L ${pos.x - 1} ${pos.y + 5} L ${pos.x + 7} ${pos.y - 5}`}
                              fill="none"
                              stroke="white"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          ) : (
                            <circle
                              cx={pos.x}
                              cy={pos.y}
                              r={4}
                              className={
                                stats.status === 'not-started'
                                  ? 'fill-brass-600/50 dark:fill-white/40'
                                  : 'fill-white'
                              }
                            />
                          )}
                        </g>
                      )}

                      {/* Due Review Beacon */}
                      {stats.dueCount > 0 && stats.status !== 'not-started' && (
                        <circle
                          cx={pos.x + radius - 2}
                          cy={pos.y - radius + 2}
                          r="5.5"
                          className="fill-rose-500 stroke-[#FBF5E6] dark:stroke-[#1B1814]"
                          strokeWidth="1.8"
                        />
                      )}

                      {/* Station Label with Halo Outline for Crisp Contrast */}
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={textAnchor}
                        fontSize={piece.isInsertion ? 12.5 : 14}
                        fontWeight={isSelected ? 800 : 700}
                        style={{ paintOrder: 'stroke' }}
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`stroke-[#FBF5E6] dark:stroke-[#1B1814] ${
                          isSelected
                            ? 'fill-ink-900 dark:fill-white'
                            : piece.isInsertion
                              ? 'fill-brass-600 dark:fill-[#E2B869]'
                              : 'fill-ink-900 dark:fill-[#EFE9DD]'
                        }`}
                      >
                        {pos.label}
                      </text>
                    </g>
                  );
                })}

                {/* Arrival Shockwave & Radial Spark Burst */}
                {animationsEnabled && arrivalPulse && (
                  <g
                    key={arrivalPulse.key}
                    transform={`translate(${arrivalPulse.x}, ${arrivalPulse.y})`}
                    style={{ pointerEvents: 'none' }}
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r="16"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="3.5"
                      className="animate-amidah-shockwave"
                    />
                    {[
                      { tx: '24px', ty: '-14px' },
                      { tx: '-24px', ty: '-14px' },
                      { tx: '24px', ty: '14px' },
                      { tx: '-24px', ty: '14px' },
                      { tx: '0px', ty: '-28px' },
                      { tx: '0px', ty: '28px' },
                    ].map((sp, idx) => (
                      <circle
                        key={`spark-${idx}`}
                        cx="0"
                        cy="0"
                        r="3"
                        fill="#FBBF24"
                        style={
                          {
                            '--tx': sp.tx,
                            '--ty': sp.ty,
                          } as React.CSSProperties
                        }
                        className="animate-amidah-spark"
                      />
                    ))}
                  </g>
                )}

                {/* Moving Glowing Sanctuary Light Token */}
                <g
                  transform={`translate(${tokenPos.x}, ${tokenPos.y}) rotate(${tokenTilt}) scale(${
                    isTraveling ? 1.22 : level === 0 ? 0.85 : 1
                  })`}
                  style={{ pointerEvents: 'none' }}
                >
                  {/* Expanding Golden Beacon Rings (Unlocked at Lv. 1+) */}
                  {level >= 1 &&
                    (animationsEnabled ? (
                      [0, 1.1].map((delay, bIdx) => (
                        <circle
                          key={`beacon-${bIdx}`}
                          cx="0"
                          cy="0"
                          r={level >= 5 ? 20 : 18}
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth={level >= 5 ? 2.5 : 2.2}
                        >
                          <animate
                            attributeName="r"
                            values={level >= 5 ? '20;50' : '18;46'}
                            dur="2.2s"
                            begin={`${delay}s`}
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.85;0"
                            dur="2.2s"
                            begin={`${delay}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      ))
                    ) : (
                      <circle
                        cx="0"
                        cy="0"
                        r={level >= 5 ? 26 : 24}
                        fill="none"
                        stroke="#F59E0B"
                        strokeOpacity="0.35"
                        strokeWidth={level >= 5 ? 2 : 1.8}
                      />
                    ))}

                  <g>
                    {/* Smooth Floating Bob */}
                    {animationsEnabled && (
                      <animateTransform
                        attributeName="transform"
                        type="translate"
                        values="0 2;0 -7;0 2"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    )}

                    {/* Breathing Amber-Gold Halo */}
                    <circle
                      cx="0"
                      cy="0"
                      r={level === 0 ? 22 : 28 + level * 2}
                      fill="url(#amidah-light-halo)"
                      fillOpacity={level === 0 ? 0.55 : 1}
                    >
                      {animationsEnabled && (
                        <animate
                          attributeName="r"
                          values={
                            level === 0
                              ? '19;25;19'
                              : `${25 + level * 2};${34 + level * 2};${25 + level * 2}`
                          }
                          dur="1.8s"
                          repeatCount="indefinite"
                        />
                      )}
                    </circle>

                    {/* Orbiting Sparkles & Level-Unlocked Starlight Rays */}
                    <g>
                      {animationsEnabled && (
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0"
                          to="360"
                          dur="6s"
                          repeatCount="indefinite"
                        />
                      )}
                      {level >= 2 && (
                        <g
                          stroke="#F59E0B"
                          strokeOpacity={level >= 4 ? 0.95 : 0.72}
                          strokeWidth="1.9"
                          strokeLinecap="round"
                        >
                          <line x1="0" y1="-27" x2="0" y2="-20" />
                          <line x1="0" y1="19" x2="0" y2="26" />
                          <line x1="-25" y1="0" x2="-18" y2="0" />
                          <line x1="18" y1="0" x2="25" y2="0" />
                          {level >= 3 && (
                            <>
                              <line x1="-18" y1="-18" x2="-13" y2="-13" />
                              <line x1="18" y1="-18" x2="13" y2="-13" />
                              <line x1="-18" y1="18" x2="-13" y2="13" />
                              <line x1="18" y1="18" x2="13" y2="13" />
                            </>
                          )}
                          {level >= 8 && (
                            <>
                              <line x1="11" y1="-24" x2="8" y2="-18" />
                              <line x1="-11" y1="-24" x2="-8" y2="-18" />
                              <line x1="11" y1="24" x2="8" y2="18" />
                              <line x1="-11" y1="24" x2="-8" y2="18" />
                            </>
                          )}
                        </g>
                      )}
                      {level >= 6 && (
                        <circle
                          cx="0"
                          cy="0"
                          r="21"
                          fill="none"
                          stroke="#FBBF24"
                          strokeOpacity="0.8"
                          strokeWidth="1.4"
                          strokeDasharray="2 4"
                        />
                      )}
                      {level >= 9 && (
                        <circle
                          cx="0"
                          cy="0"
                          r="25"
                          fill="none"
                          stroke="#FDE047"
                          strokeWidth="2"
                          strokeDasharray="4 3"
                        />
                      )}
                      {level >= 1 && (
                        <>
                          <circle cx="24" cy="0" r="2.2" fill="#FDE047" />
                          <circle cx="-12" cy="21" r="2" fill="#FBBF24" />
                          <circle cx="-12" cy="-21" r="1.8" fill="#FEF08A" />
                        </>
                      )}
                      {level >= 7 && (
                        <>
                          <circle cx="17" cy="17" r="1.8" fill="#FEF08A" />
                          <circle cx="-24" cy="0" r="2" fill="#FDE047" />
                          <circle cx="17" cy="-17" r="1.8" fill="#FBBF24" />
                        </>
                      )}
                    </g>

                    {/* Dancing Double-Layered Sanctuary Flame */}
                    <g>
                      {animationsEnabled && (
                        <animateTransform
                          attributeName="transform"
                          type="scale"
                          values="0.92 0.95;1.12 1.22;0.94 1.04;1.08 1.16;0.92 0.95"
                          dur="1.2s"
                          repeatCount="indefinite"
                        />
                      )}
                      <path
                        d="M 0 -19 C 8 -8, 11 2, 7.5 9 C 4.5 13, -4.5 13, -7.5 9 C -11 2, -8 -8, 0 -19 Z"
                        fill="url(#amidah-flame-core)"
                        fillOpacity={level === 0 ? 0.78 : 1}
                        stroke="#B45309"
                        strokeOpacity="0.5"
                        strokeWidth="1"
                      />
                      <path
                        d="M 0 -9 C 3.5 -2, 4.5 3, 3 7 C 1.5 9.5, -1.5 9.5, -3 7 C -4.5 3, -3.5 -2, 0 -9 Z"
                        fill="#FFFFFF"
                        fillOpacity={level === 0 ? 0.8 : 0.95}
                      />
                    </g>
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* Selected Station Panel: Full-Width Sticky Bottom Bar on Desktop, Slim Collapsible Dock on Mobile */}
          {selectedPiece && (
            <aside
              className={`sticky bottom-2.5 lg:bottom-3 z-20 rounded-2xl border border-parchment-300 dark:border-white/20 bg-white/95 dark:bg-[#1C1A17]/95 backdrop-blur-md ${
                mobileDetailsOpen ? 'p-3.5 sm:p-5' : 'px-3 py-2.5 sm:px-4 sm:py-3'
              } lg:px-5 lg:py-3.5 shadow-xl lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(270px,310px)_auto] lg:items-center lg:gap-x-6 lg:gap-y-1.5`}
            >
              {/* Compact Header Row */}
              <div
                className={`flex ${
                  mobileDetailsOpen ? 'items-start' : 'items-center'
                } justify-between gap-2 lg:items-start lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:min-w-0`}
              >
                <div className="min-w-0 flex-1">
                  <div className="hidden lg:inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                    <span>{selectedPiece.groupTitle}</span>
                  </div>
                  <div
                    className={`flex items-center gap-2 ${
                      mobileDetailsOpen ? 'flex-wrap' : 'min-w-0'
                    } lg:flex-wrap`}
                  >
                    <h3
                      className={`text-sm sm:text-lg font-bold text-ink-900 dark:text-[#F6F2EA] leading-snug ${
                        mobileDetailsOpen ? '' : 'max-lg:truncate'
                      }`}
                    >
                      {selectedPiece.titleEn}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        getPieceStatusBadge(selectedPiece.stats).cls
                      }`}
                    >
                      {getPieceStatusBadge(selectedPiece.stats).label}
                    </span>
                  </div>
                  <div
                    className={`${
                      mobileDetailsOpen ? 'block' : 'hidden'
                    } lg:flex lg:items-baseline lg:gap-2.5 lg:flex-wrap`}
                  >
                    {selectedPiece.titleHe && (
                      <div
                        className={`hebrew-text ${fontClass} text-base sm:text-xl text-ink-700 dark:text-white/80 mt-0.5`}
                        lang="he"
                      >
                        {formatHebrew(selectedPiece.titleHe, settings.showNikud)}
                      </div>
                    )}
                    {selectedPiece.subtitle && (
                      <p className="text-[11px] sm:text-xs text-ink-500 dark:text-white/55 mt-0.5">
                        {selectedPiece.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                {/* Mobile Expand Details Toggle */}
                <button
                  type="button"
                  onClick={() => setMobileDetailsOpen((o) => !o)}
                  aria-expanded={mobileDetailsOpen}
                  aria-label={mobileDetailsOpen ? 'Collapse station details' : 'Expand station details'}
                  className="lg:hidden shrink-0 rounded-lg border border-parchment-200 dark:border-white/15 p-1.5 text-ink-600 dark:text-white/75"
                >
                  {mobileDetailsOpen ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronUp className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Word Mastery Bar (Middle column on lg, toggleable on mobile) */}
              <div
                className={`${mobileDetailsOpen ? 'block' : 'hidden'} lg:block mt-3 lg:mt-0 lg:col-start-2 lg:row-start-1`}
              >
                {(() => {
                  const { stats } = selectedPiece;
                  const studiedPct =
                    stats.total > 0 ? Math.round((stats.studiedCount / stats.total) * 100) : 0;
                  const masteredPct =
                    stats.total > 0 ? Math.round((stats.masteredCount / stats.total) * 100) : 0;
                  return (
                    <div>
                      <div className="relative h-2 w-full rounded-full bg-parchment-200/80 dark:bg-white/10 overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-brass-500/85 dark:bg-[#E2B869]/85 transition-all duration-300"
                          style={{ width: `${studiedPct}%` }}
                        />
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-emerald-500 transition-all duration-300"
                          style={{ width: `${masteredPct}%` }}
                        />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between text-[11px] text-ink-500 dark:text-white/55">
                        <span>
                          {stats.studiedCount} / {stats.total} words studied ({studiedPct}%)
                        </span>
                        <span>{stats.masteredCount} mastered</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Primary Station Actions (Right column on lg) */}
              <div
                className={`${
                  mobileDetailsOpen ? 'mt-3' : 'mt-2'
                } lg:mt-0 flex items-center gap-2 lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:shrink-0`}
              >
                <button
                  type="button"
                  onClick={() => onStudySection(selectedPiece.studyId)}
                  className={`flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brass-500 px-3.5 lg:px-5 ${
                    mobileDetailsOpen
                      ? 'py-2 sm:py-2.5 text-xs sm:text-sm'
                      : 'py-1.5 sm:py-2 text-xs lg:py-2.5 lg:text-sm'
                  } font-semibold text-parchment-50 hover:opacity-95 transition-opacity shadow-sm`}
                >
                  <GraduationCap className="h-4 w-4" />
                  <span>{getStudyCtaLabel(selectedPiece.stats)}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onReadSection(selectedPiece.readSectionId, selectedPiece.specialDay)
                  }
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-3 ${
                    mobileDetailsOpen ? 'py-2 sm:py-2.5' : 'py-1.5 sm:py-2 lg:py-2.5'
                  } text-xs font-medium text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors`}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSharePiece(selectedPiece)}
                  aria-label={`Share ${selectedPiece.titleEn} progress`}
                  title="Share Story Card"
                  className={`inline-flex items-center justify-center rounded-xl border border-parchment-200 dark:border-white/15 ${
                    mobileDetailsOpen ? 'p-2 sm:p-2.5' : 'p-1.5 sm:p-2 lg:p-2.5'
                  } text-ink-600 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors`}
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>

              {/* Station Journey Stepper (Middle column row 2 on lg, expandable on mobile) */}
              <div
                className={`${mobileDetailsOpen ? 'block' : 'hidden'} lg:block lg:col-start-2 lg:row-start-2`}
              >
                <div className="mt-3 lg:mt-0 pt-2.5 lg:pt-1 border-t lg:border-t-0 border-parchment-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    disabled={!prevJourneyPiece}
                    onClick={() => prevJourneyPiece && handleSelectStation(prevJourneyPiece.id, true)}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none transition-colors min-w-0"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">
                      {prevJourneyPiece ? prevJourneyPiece.shortLabel : 'Start'}
                    </span>
                  </button>

                  <span className="text-[11px] font-medium text-ink-400 dark:text-white/40 shrink-0">
                    {selectedJourneyIdx + 1} / {journeyOrder.length}
                  </span>

                  <button
                    type="button"
                    disabled={!nextJourneyPiece}
                    onClick={() => nextJourneyPiece && handleSelectStation(nextJourneyPiece.id, true)}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-ink-600 dark:text-white/70 hover:bg-parchment-100 dark:hover:bg-white/10 disabled:opacity-35 disabled:pointer-events-none transition-colors min-w-0"
                  >
                    <span className="truncate">
                      {nextJourneyPiece ? nextJourneyPiece.shortLabel : 'End'}
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </div>
              </div>
            </aside>
          )}
        </section>
      ) : (
        /* List View */
        <div className="space-y-8">
          {groupedSections.every((g) => g.items.length === 0) ? (
            <div className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-8 text-center">
              <p className="text-sm text-ink-500 dark:text-white/60">
                No Amidah pieces match this filter yet.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-3 rounded-lg bg-parchment-100 dark:bg-white/10 px-3 py-1.5 text-xs font-semibold text-ink-800 dark:text-[#F1ECE2]"
              >
                Show All Pieces
              </button>
            </div>
          ) : (
            groupedSections.map((group) => {
              if (group.items.length === 0) return null;
              return (
                <section key={group.id} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-parchment-200/80 dark:border-white/10 pb-2">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brass-600 dark:text-[#E2B869]">
                        {group.title}
                      </h3>
                      {group.subtitle && (
                        <p className="text-xs text-ink-500 dark:text-white/50 mt-0.5">
                          {group.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-ink-600 dark:text-white/65">
                      {group.doneInGroup} / {group.totalInGroup} practiced
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {group.items.map((piece) => {
                      const { stats } = piece;
                      const studiedPct =
                        stats.total > 0 ? Math.round((stats.studiedCount / stats.total) * 100) : 0;
                      const masteredPct =
                        stats.total > 0 ? Math.round((stats.masteredCount / stats.total) * 100) : 0;
                      const badge = getPieceStatusBadge(stats);

                      return (
                        <article
                          key={piece.id}
                          className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] p-4 shadow-sm flex flex-col justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h4 className="text-sm font-semibold text-ink-900 dark:text-[#F6F2EA] leading-snug">
                                  {piece.titleEn}
                                </h4>
                                {piece.titleHe && (
                                  <div
                                    className={`hebrew-text ${fontClass} text-base text-ink-600 dark:text-white/70 mt-0.5`}
                                    lang="he"
                                  >
                                    {formatHebrew(piece.titleHe, settings.showNikud)}
                                  </div>
                                )}
                                {piece.subtitle && (
                                  <p className="text-[11px] text-ink-500 dark:text-white/50 mt-0.5">
                                    {piece.subtitle}
                                  </p>
                                )}
                              </div>
                              <div className="flex flex-col items-end gap-1 shrink-0">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.cls}`}
                                >
                                  {badge.label}
                                </span>
                                {stats.dueCount > 0 && stats.status !== 'not-started' && (
                                  <span className="rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 px-2 py-0.5 text-[10px] font-semibold">
                                    {stats.dueCount} due
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="mt-3">
                              <div className="relative h-2 w-full rounded-full bg-parchment-200/80 dark:bg-white/10 overflow-hidden">
                                <div
                                  className="absolute inset-y-0 left-0 rounded-full bg-brass-500/85 dark:bg-[#E2B869]/85 transition-all duration-300"
                                  style={{ width: `${studiedPct}%` }}
                                />
                                <div
                                  className="absolute inset-y-0 left-0 rounded-full bg-emerald-500 transition-all duration-300"
                                  style={{ width: `${masteredPct}%` }}
                                />
                              </div>
                              <div className="mt-1.5 flex items-center justify-between text-[11px] text-ink-500 dark:text-white/55">
                                <span>
                                  {stats.studiedCount} / {stats.total} words studied
                                </span>
                                <span>{stats.masteredCount} mastered</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-parchment-200/70 dark:border-white/10 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onStudySection(piece.studyId)}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink-900 dark:bg-brass-500 px-3 py-2 text-xs font-semibold text-parchment-50 hover:opacity-95 transition-opacity"
                            >
                              <GraduationCap className="h-3.5 w-3.5" />
                              <span>{getStudyCtaLabel(stats)}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onReadSection(piece.readSectionId, piece.specialDay)}
                              title={`Read ${piece.titleEn} in Amidah`}
                              className="inline-flex items-center justify-center gap-1 rounded-xl border border-parchment-200 dark:border-white/15 px-2.5 py-2 text-xs font-medium text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                            >
                              <BookOpen className="h-3.5 w-3.5" />
                              <span>Read</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleSharePiece(piece)}
                              aria-label={`Share ${piece.titleEn} progress`}
                              title="Share Story Card"
                              className="inline-flex items-center justify-center rounded-xl border border-parchment-200 dark:border-white/15 p-2 text-ink-600 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                            >
                              <Share2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })
          )}
        </div>
      )}

      {/* Levels & Progression Modal */}
      {showLevelsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowLevelsModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Levels and progression"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[82dvh] flex flex-col rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-parchment-200 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03]">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-amber-400 to-brass-600 text-white flex items-center justify-center shadow-sm">
                  <Trophy className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-ink-900 dark:text-[#F6F2EA]">
                    Levels &amp; Progression
                  </h2>
                  <p className="text-xs text-ink-500 dark:text-white/60">
                    Lv.{level} · {rankLabel} · {pieceCounts.completed}/{pieceCounts.total} practiced
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowLevelsModal(false)}
                aria-label="Close levels guide"
                className="rounded-lg p-1.5 text-ink-400 hover:text-ink-700 dark:text-white/50 dark:hover:text-white hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-5">
              {/* Next Goal Banner */}
              <div className="rounded-xl border border-brass-500/25 bg-brass-500/[0.07] dark:bg-[#231E15] p-3.5">
                {nextTier ? (
                  <>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-ink-900 dark:text-[#F6F2EA]">
                      <span>
                        Next: Lv.{nextTier.level} · {nextTier.title}
                      </span>
                      <span className="text-brass-600 dark:text-[#E2B869]">
                        {nextTier.progressText(levelMetrics)}
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-600 dark:text-white/65 mt-0.5">
                      {nextTier.requirement(levelMetrics)} — {nextTier.lightUpgrade}
                    </p>
                    <div className="mt-2 h-2 w-full rounded-full bg-parchment-200 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
                        style={{
                          width: `${
                            levelPct === 0 ? 0 : Math.max(4, levelPct)
                          }%`,
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>Maximum Level Reached — You&apos;ve unlocked the Amidah Master Crown!</span>
                  </div>
                )}
              </div>

              {/* Level Ladder */}
              <div className="space-y-2.5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500 dark:text-white/50">
                  All {LEVEL_TIERS.length} Levels
                </h3>
                {LEVEL_TIERS.map((tier) => {
                  const unlocked = tier.level <= level;
                  const isCurrent = tier.level === level;
                  return (
                    <div
                      key={tier.level}
                      className={`rounded-xl border p-3.5 transition-colors ${
                        isCurrent
                          ? 'border-brass-500 bg-brass-500/10 dark:bg-brass-500/15'
                          : unlocked
                            ? 'border-emerald-500/35 bg-emerald-50/50 dark:bg-emerald-500/[0.06]'
                            : 'border-parchment-200 dark:border-white/10 bg-parchment-50/50 dark:bg-white/[0.02] opacity-80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <div
                            className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                              unlocked
                                ? 'bg-emerald-500 text-white'
                                : 'bg-parchment-200 dark:bg-white/10 text-ink-500 dark:text-white/50'
                            }`}
                          >
                            {unlocked ? <Check className="h-3.5 w-3.5" /> : <Lock className="h-3 w-3" />}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-bold text-ink-900 dark:text-[#F6F2EA]">
                                Lv.{tier.level} · {tier.title}
                              </span>
                              {isCurrent && (
                                <span className="rounded-full bg-ink-900 dark:bg-brass-500 text-parchment-50 dark:text-[#1C1A17] px-2 py-0.5 text-[10px] font-bold">
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-ink-600 dark:text-white/70 mt-0.5">
                              {tier.requirement(levelMetrics)}
                            </p>
                            <p className="text-[11px] text-brass-600 dark:text-[#E2B869] mt-1 flex items-center gap-1">
                              <Sparkles className="h-3 w-3 shrink-0" />
                              <span>{tier.lightUpgrade}</span>
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 text-[11px] font-semibold text-ink-500 dark:text-white/55">
                          {tier.progressText(levelMetrics)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* How Levels Work */}
              <div className="rounded-xl border border-parchment-200 dark:border-white/10 bg-parchment-50/70 dark:bg-white/[0.03] p-3.5 space-y-1.5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500 dark:text-white/50">
                  How Levels Work
                </h3>
                <ul className="space-y-1 text-xs text-ink-700 dark:text-white/75 leading-relaxed">
                  <li>
                    <span className="font-semibold text-ink-900 dark:text-[#F6F2EA]">
                      Unique words &amp; stations only:
                    </span>{' '}
                    repeating the same card does not boost your level.
                  </li>
                  <li>
                    <span className="font-semibold text-ink-900 dark:text-[#F6F2EA]">
                      Lv. 1–6 (Study &amp; Practice):
                    </span>{' '}
                    study 5 unique words, then complete stations across all {pieceCounts.total}{' '}
                    pieces (21 weekday + 8 insertions).
                  </li>
                  <li>
                    <span className="font-semibold text-ink-900 dark:text-[#F6F2EA]">
                      Lv. 7–9 (Mastery):
                    </span>{' '}
                    retain every word in a station for 7+ days via spaced repetition to reach{' '}
                    {pieceCounts.total} / {pieceCounts.total}.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
