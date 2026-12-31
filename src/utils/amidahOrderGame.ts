import type { Prayer, SeasonOption } from '../types/prayer';
import { shuffleFlashcards } from './flashcards';

export type AmidahGroupId = 'first-three' | 'middle-thirteen' | 'last-three';

export interface AmidahGroupMeta {
  id: AmidahGroupId;
  title: string;
  titleHe: string;
  slots: number[];
}

export const AMIDAH_ORDER_GROUPS: AmidahGroupMeta[] = [
  {
    id: 'first-three',
    title: 'First 3 · Praise',
    titleHe: 'שֶׁבַח',
    slots: [1, 2, 3],
  },
  {
    id: 'middle-thirteen',
    title: 'Middle 13 · Requests',
    titleHe: 'בַּקָּשׁוֹת',
    slots: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  },
  {
    id: 'last-three',
    title: 'Last 3 · Thanks',
    titleHe: 'הוֹדָאָה',
    slots: [17, 18, 19],
  },
];

export interface AmidahOrderCard {
  id: string;
  order: number;
  groupId: AmidahGroupId;
  he: string;
  tr: string;
  en: string;
}

interface OrderCardSpec {
  id: string;
  order: number;
  groupId: AmidahGroupId;
  he: string;
  tr: string;
  en: string;
  summerHe?: string;
  summerTr?: string;
  ashkenazHe?: string;
  ashkenazTr?: string;
}

const ORDER_CARD_SPECS: OrderCardSpec[] = [
  { id: 'avot', order: 1, groupId: 'first-three', he: 'אָבוֹת', tr: 'Avot', en: 'Patriarchs' },
  { id: 'gevurot', order: 2, groupId: 'first-three', he: 'אַתָּה גִבּוֹר', tr: 'Atah Gibor', en: 'God’s Might' },
  { id: 'kedushat-hashem', order: 3, groupId: 'first-three', he: 'אַתָּה קָדוֹשׁ', tr: 'Atah Kadosh', en: 'Holiness' },
  { id: 'daat', order: 4, groupId: 'middle-thirteen', he: 'אַתָּה חוֹנֵן', tr: 'Atah Chonen', en: 'Wisdom' },
  { id: 'teshuvah', order: 5, groupId: 'middle-thirteen', he: 'הֲשִׁיבֵנוּ', tr: 'Hashivenu', en: 'Repentance' },
  { id: 'selichah', order: 6, groupId: 'middle-thirteen', he: 'סְלַח לָנוּ', tr: 'Selach Lanu', en: 'Forgiveness' },
  {
    id: 'geulah',
    order: 7,
    groupId: 'middle-thirteen',
    he: 'רְאֵה נָא',
    tr: 'Re’eh Na',
    en: 'Redemption',
    ashkenazHe: 'רְאֵה בְעָנְיֵנוּ',
    ashkenazTr: 'Re’eh V’anyeinu',
  },
  { id: 'refuah', order: 8, groupId: 'middle-thirteen', he: 'רְפָאֵנוּ', tr: 'Refa’enu', en: 'Healing' },
  {
    id: 'shanim',
    order: 9,
    groupId: 'middle-thirteen',
    he: 'בָּרֵךְ עָלֵינוּ',
    tr: 'Barech Aleinu',
    en: 'Sustenance',
    summerHe: 'בָּרְכֵנוּ',
    summerTr: 'Barechenu',
    ashkenazHe: 'בָּרֵךְ עָלֵינוּ',
    ashkenazTr: 'Barech Aleinu',
  },
  { id: 'kibbutz-galuyot', order: 10, groupId: 'middle-thirteen', he: 'תְּקַע בְּשׁוֹפָר', tr: 'Teka B’Shofar', en: 'Ingathering' },
  { id: 'din', order: 11, groupId: 'middle-thirteen', he: 'הָשִׁיבָה שׁוֹפְטֵינוּ', tr: 'Hashivah', en: 'Justice' },
  {
    id: 'minim',
    order: 12,
    groupId: 'middle-thirteen',
    he: 'לַמִּינִים',
    tr: 'LaMinim',
    en: 'Against Evil',
    ashkenazHe: 'וְלַמַּלְשִׁינִים',
    ashkenazTr: 'V’laMalshinim',
  },
  { id: 'tzaddikim', order: 13, groupId: 'middle-thirteen', he: 'עַל הַצַּדִּיקִים', tr: 'Al HaTzaddikim', en: 'The Righteous' },
  {
    id: 'yerushalayim',
    order: 14,
    groupId: 'middle-thirteen',
    he: 'תִּשְׁכּוֹן',
    tr: 'Tishkon',
    en: 'Jerusalem',
    ashkenazHe: 'וְלִירוּשָׁלַיִם',
    ashkenazTr: 'V’liYerushalayim',
  },
  { id: 'mashiach', order: 15, groupId: 'middle-thirteen', he: 'אֶת צֶמַח דָּוִד', tr: 'Et Tzemach David', en: 'Mashiach' },
  { id: 'shema-koleinu', order: 16, groupId: 'middle-thirteen', he: 'שְׁמַע קוֹלֵנוּ', tr: 'Shema Koleinu', en: 'Hear Our Voice' },
  { id: 'retzei', order: 17, groupId: 'last-three', he: 'רְצֵה', tr: 'Retzei', en: 'Temple Service' },
  { id: 'modim', order: 18, groupId: 'last-three', he: 'מוֹדִים', tr: 'Modim', en: 'Thanksgiving' },
  { id: 'sim-shalom', order: 19, groupId: 'last-three', he: 'שִׂים שָׁלוֹם', tr: 'Sim Shalom', en: 'Peace' },
];

export function buildAmidahOrderCards(
  prayer: Prayer,
  season: SeasonOption,
): AmidahOrderCard[] {
  const validIds = new Set(prayer.sections.map((s) => s.id));
  const isAshkenaz = prayer.nusach === 'ashkenaz';
  return ORDER_CARD_SPECS.filter((s) => validIds.has(s.id)).map((spec) => ({
    id: spec.id,
    order: spec.order,
    groupId: spec.groupId,
    he: isAshkenaz && spec.ashkenazHe
      ? spec.ashkenazHe
      : season === 'summer' && spec.summerHe
        ? spec.summerHe
        : spec.he,
    tr: isAshkenaz && spec.ashkenazTr
      ? spec.ashkenazTr
      : season === 'summer' && spec.summerTr
        ? spec.summerTr
        : spec.tr,
    en: spec.en,
  }));
}

export function getGroupForSlot(slotNumber: number): AmidahGroupId {
  if (slotNumber <= 3) return 'first-three';
  if (slotNumber <= 16) return 'middle-thirteen';
  return 'last-three';
}

export function createShuffledOrderIds(cards: AmidahOrderCard[]): string[] {
  const shuffled = shuffleFlashcards(
    cards.map((c) => ({
      id: c.id,
      he: c.he,
      tr: c.tr,
      en: c.en,
      sectionTitleEn: '',
      sectionId: c.id,
    })),
  ).map((c) => c.id);

  // Avoid leaving too many cards accidentally already in their exact home slot
  for (let i = 0; i < shuffled.length; i += 1) {
    const card = cards.find((c) => c.id === shuffled[i]);
    if (card && card.order === i + 1) {
      const swapIdx = (i + 5) % shuffled.length;
      [shuffled[i], shuffled[swapIdx]] = [shuffled[swapIdx], shuffled[i]];
    }
  }
  return shuffled;
}
