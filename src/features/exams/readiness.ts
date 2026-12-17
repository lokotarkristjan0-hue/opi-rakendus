// Sooritusprognoos: „kui teeksid töö praegu, saaksid umbes X%".
// Arvutus: keskmine tõenäosus, et mäletad töö teemade kaarte praegu.
// See on hinnang, mitte garantii.
import type { Exam, StudyCard } from "@/data/types";
import { recallChance } from "@/features/review/scheduler";

export type Readiness = {
  percent: number | null; // praegu; null, kui kaarte pole
  percentAtExam: number | null; // töö päeval, kui enam ei korda
  cardCount: number;
  weakCount: number; // kaardid, mida töö päevaks mäletaksid alla 80% tõenäosusega
  daysLeft: number;
  perDay: number; // mitu nõrka kaarti päevas korrata
};

export function examCards(exam: Exam, cards: StudyCard[], topicIdsOfSubject: string[]) {
  const topics = exam.topicIds.length > 0 ? exam.topicIds : topicIdsOfSubject;
  const set = new Set(topics);
  return cards.filter((c) => set.has(c.topicId));
}

export function readiness(exam: Exam, cards: StudyCard[], now = new Date()): Readiness {
  const msLeft = new Date(exam.date).getTime() - now.getTime();
  const daysLeft = Math.max(0, Math.ceil(msLeft / 86_400_000));
  if (cards.length === 0) {
    return { percent: null, percentAtExam: null, cardCount: 0, weakCount: 0, daysLeft, perDay: 0 };
  }
  const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const examDate = new Date(Math.max(now.getTime(), new Date(exam.date).getTime()));
  const nowChances = cards.map((c) => recallChance(c, now));
  const examChances = cards.map((c) => recallChance(c, examDate));
  const weakCount = examChances.filter((r) => r < 0.8).length;
  const studyDays = Math.max(1, daysLeft);
  return {
    percent: Math.round(avg(nowChances) * 100),
    percentAtExam: Math.round(avg(examChances) * 100),
    cardCount: cards.length,
    weakCount,
    daysLeft,
    perDay: Math.ceil(weakCount / studyDays),
  };
}

export function countdown(dateIso: string, now = new Date()) {
  const ms = new Date(dateIso).getTime() - now.getTime();
  if (ms <= 0) return { past: true, days: 0, hours: 0, minutes: 0 };
  const minutesTotal = Math.floor(ms / 60000);
  return {
    past: false,
    days: Math.floor(minutesTotal / 1440),
    hours: Math.floor((minutesTotal % 1440) / 60),
    minutes: minutesTotal % 60,
  };
}
