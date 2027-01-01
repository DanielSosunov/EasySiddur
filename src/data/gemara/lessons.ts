import { CAREFUL_WHAT_YOU_WISH_FOR_LESSON } from './carefulWhatYouWishFor';
import { WHY_RAIN_IS_POWER_LESSON } from './whyRainIsPower';
import type { GemaraLesson } from './types';

export const GEMARA_LESSONS: readonly GemaraLesson[] = [
  WHY_RAIN_IS_POWER_LESSON,
  CAREFUL_WHAT_YOU_WISH_FOR_LESSON,
];

export function findGemaraLesson(slug?: string | null): GemaraLesson | undefined {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  return GEMARA_LESSONS.find((lesson) => lesson.slug === normalized);
}

export function getGemaraLesson(slug?: string): GemaraLesson {
  return findGemaraLesson(slug) ?? GEMARA_LESSONS[0];
}
