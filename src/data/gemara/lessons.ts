import { CAREFUL_WHAT_YOU_WISH_FOR_LESSON } from './carefulWhatYouWishFor';
import type { GemaraLesson } from './types';

export const GEMARA_LESSONS: readonly GemaraLesson[] = [
  CAREFUL_WHAT_YOU_WISH_FOR_LESSON,
];

export function getGemaraLesson(slug?: string): GemaraLesson {
  if (!slug) return GEMARA_LESSONS[0];
  return (
    GEMARA_LESSONS.find((lesson) => lesson.slug === slug.toLowerCase()) ??
    GEMARA_LESSONS[0]
  );
}
