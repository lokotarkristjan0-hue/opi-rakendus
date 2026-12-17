// Arvutused andmete põhjal, mida mitu ekraani vajab.
import { useEffect, useState } from "react";

import { useStore } from "./store";
import type { StudyCard, Subject, Topic } from "./types";
import { isDue, recallChance } from "@/features/review/scheduler";
import { subjectColors } from "@/theme";

export function colorOf(subject: Subject | undefined) {
  return subjectColors[(subject?.colorIndex ?? 0) % subjectColors.length];
}

// Keskmine meelespüsimise protsent (0..100) või null, kui kaarte pole.
export function mastery(cards: StudyCard[], now = new Date()): number | null {
  if (cards.length === 0) return null;
  const sum = cards.reduce((acc, c) => acc + recallChance(c, now), 0);
  return Math.round((sum / cards.length) * 100);
}

export function cardsOfTopics(cards: StudyCard[], topics: Topic[]) {
  const ids = new Set(topics.map((t) => t.id));
  return cards.filter((c) => ids.has(c.topicId));
}

// Kordamiseks: kõigepealt ammu oodanud, siis uued. Kuni 20 kaarti (~5 min).
export const SESSION_SIZE = 20;
export function dueCards(cards: StudyCard[], now = new Date()) {
  return cards
    .filter((c) => isDue(c, now))
    .sort((a, b) => {
      const aNew = a.fsrs.reps === 0 ? 1 : 0;
      const bNew = b.fsrs.reps === 0 ? 1 : 0;
      if (aNew !== bNew) return aNew - bNew;
      return new Date(a.fsrs.due).getTime() - new Date(b.fsrs.due).getTime();
    });
}

// Praegune aeg. Uueneb iga minut ja iga kord, kui andmed muutuvad
// (nt uus kaart), et „ootavad kaardid" ja countdown oleksid alati õiged.
export function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    const unsubscribe = useStore.subscribe(() => setNow(new Date()));
    return () => {
      clearInterval(id);
      unsubscribe();
    };
  }, [intervalMs]);
  return now;
}
