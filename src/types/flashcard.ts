import type { NusachId } from './prayer';

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export interface Flashcard {
  /** Unique ID: `${nusach}:${prayerId}:${scopeId}:${he}` */
  id: string;
  he: string;
  tr: string;
  en: string;
  sectionTitleEn: string;
  sectionId: string;
  /** Optional station/insertion label for multi-section decks */
  scopeLabel?: string;
}

export interface FlashcardProgress {
  cardId: string;
  /** Interval in days (0 = new/learning) */
  interval: number;
  easeFactor: number;
  repetitions: number;
  /** Timestamp (ms) when the card is next due */
  dueDate: number;
  lastReviewed?: number;
}

export type FlashcardProgressMap = Record<string, FlashcardProgress>;

export interface DeckStats {
  total: number;
  newCount: number;
  dueCount: number;
  masteredCount: number;
}

export interface StudyScope {
  nusach: NusachId;
  prayerId: string;
}
