// Aine ülevaate arvutused: kuidas õppimine on läinud ja kuhu areng liigub.
import type { MasterySnapshot, ReviewEntry, StudyCard, Topic } from "@/data/types";
import { addDays, dayKey } from "@/features/progress/days";
import { recallChance } from "@/features/review/scheduler";

export type CardStates = { fresh: number; learning: number; known: number };

export function cardStates(cards: StudyCard[], now: Date): CardStates {
  let fresh = 0;
  let learning = 0;
  let known = 0;
  for (const c of cards) {
    if (c.fsrs.reps === 0) fresh += 1;
    else if (recallChance(c, now) >= 0.8) known += 1;
    else learning += 1;
  }
  return { fresh, learning, known };
}

export function reviewTotals(log: ReviewEntry[]) {
  const days = new Set(log.map((r) => r.day));
  const correct = log.filter((r) => r.grade >= 3).length;
  return {
    total: log.length,
    studyDays: days.size,
    accuracy: log.length ? Math.round((correct / log.length) * 100) : null,
  };
}

// Kordamiste arv päevas viimase N päeva kohta (vanim enne).
export function reviewsPerDay(log: ReviewEntry[], now: Date, days = 14) {
  const counts = new Map<string, number>();
  for (const r of log) counts.set(r.day, (counts.get(r.day) ?? 0) + 1);
  return Array.from({ length: days }, (_, i) => {
    const date = addDays(now, i - (days - 1));
    const key = dayKey(date);
    return { day: key, date, count: counts.get(key) ?? 0 };
  });
}

// „Meeles %" ajalugu: salvestatud päevad + tänane hetkeseis.
export function masteryHistory(snaps: MasterySnapshot[], todayValue: number | null, now: Date) {
  const today = dayKey(now);
  const points = snaps
    .filter((s) => s.day !== today)
    .sort((a, b) => a.day.localeCompare(b.day))
    .slice(-29)
    .map((s) => ({ day: s.day, value: s.mastery }));
  if (todayValue != null) points.push({ day: today, value: todayValue });
  return points;
}

// Teemad, mida mäletad kõige halvemini (uued kaardid loevad 0%).
export function weakestTopics(topics: Topic[], cards: StudyCard[], now: Date, limit = 3) {
  return topics
    .map((t) => {
      const tc = cards.filter((c) => c.topicId === t.id);
      if (tc.length === 0) return null;
      const avg = tc.reduce((a, c) => a + recallChance(c, now), 0) / tc.length;
      return { topic: t, mastery: Math.round(avg * 100) };
    })
    .filter((x): x is { topic: Topic; mastery: number } => x !== null && x.mastery < 80)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, limit);
}

export function shortDate(day: string) {
  const [, m, d] = day.split("-");
  return `${Number(d)}.${Number(m)}`;
}
