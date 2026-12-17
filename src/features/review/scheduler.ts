// Kordamise ajastamine FSRS algoritmiga.
// FSRS arvutab iga kaardi kohta, millal seda uuesti küsida ja
// kui suure tõenäosusega sa seda praegu mäletad (retrievability).
import { createEmptyCard, fsrs, Rating, type Card, type Grade } from "ts-fsrs";

import type { StoredFsrsCard, StudyCard } from "@/data/types";

const scheduler = fsrs({ enable_fuzz: true });

export { Rating };
export type { Grade };

function toStored(card: Card): StoredFsrsCard {
  return {
    ...card,
    due: card.due.toISOString(),
    last_review: card.last_review ? card.last_review.toISOString() : undefined,
  };
}

export function newFsrsCard(now = new Date()): StoredFsrsCard {
  return toStored(createEmptyCard(now));
}

export function reviewCard(card: StoredFsrsCard, grade: Grade, now = new Date()): StoredFsrsCard {
  const result = scheduler.next(card, now, grade);
  return toStored(result.card);
}

export function isDue(card: StudyCard, now = new Date()): boolean {
  return new Date(card.fsrs.due).getTime() <= now.getTime();
}

// Tõenäosus 0..1, et mäletad kaarti antud hetkel. Uus kaart = 0.
export function recallChance(card: StudyCard, at = new Date()): number {
  if (card.fsrs.reps === 0) return 0;
  const r = scheduler.get_retrievability(card.fsrs, at, false);
  return Number.isFinite(r) ? Math.max(0, Math.min(1, r)) : 0;
}

// Kui palju päevi pärast vastamist kaart uuesti tuleb (nuppude all näitamiseks).
export function previewIntervals(card: StoredFsrsCard, now = new Date()) {
  const preview = scheduler.repeat(card, now);
  const label = (g: Grade) => {
    const due = preview[g].card.due.getTime();
    const minutes = Math.round((due - now.getTime()) / 60000);
    if (minutes < 60) return `${Math.max(1, minutes)} min`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours} h`;
    return `${Math.round(hours / 24)} p`;
  };
  return {
    [Rating.Again]: label(Rating.Again),
    [Rating.Hard]: label(Rating.Hard),
    [Rating.Good]: label(Rating.Good),
    [Rating.Easy]: label(Rating.Easy),
  } as Record<Grade, string>;
}
