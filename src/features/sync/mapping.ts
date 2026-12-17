// Tõlge rakenduse andmete ja andmebaasi ridade vahel (camelCase ↔ snake_case).
import type { State } from "@/data/store";

type Row = Record<string, unknown>;

export const TABLES = ["subjects", "topics", "cards", "exams", "review_log", "snapshots"] as const;
export type Table = (typeof TABLES)[number];

// Iga tabeli read koos võtmega (key), et teada, mis muutus.
export function toRows(state: State): Record<Table, Map<string, Row>> {
  const map = <T,>(items: T[], key: (x: T) => string, row: (x: T) => Row) =>
    new Map(items.map((x) => [key(x), row(x)]));
  return {
    subjects: map(state.subjects, (x) => x.id, (x) => ({
      id: x.id,
      name: x.name,
      color_index: x.colorIndex,
      created_at: x.createdAt,
    })),
    topics: map(state.topics, (x) => x.id, (x) => ({
      id: x.id,
      subject_id: x.subjectId,
      name: x.name,
      notes: x.notes,
      created_at: x.createdAt,
      updated_at: x.updatedAt,
    })),
    cards: map(state.cards, (x) => x.id, (x) => ({
      id: x.id,
      topic_id: x.topicId,
      kind: x.kind,
      front: x.front,
      back: x.back,
      fsrs: x.fsrs,
      created_at: x.createdAt,
    })),
    exams: map(state.exams, (x) => x.id, (x) => ({
      id: x.id,
      subject_id: x.subjectId,
      title: x.title,
      date: x.date,
      topic_ids: x.topicIds,
      created_at: x.createdAt,
    })),
    review_log: map(state.reviewLog, (x) => x.id, (x) => ({
      id: x.id,
      at: x.at,
      day: x.day,
      card_id: x.cardId,
      topic_id: x.topicId,
      subject_id: x.subjectId,
      grade: x.grade,
    })),
    snapshots: map(state.snapshots, (x) => `${x.subjectId}|${x.day}`, (x) => ({
      subject_id: x.subjectId,
      day: x.day,
      mastery: x.mastery,
      cards: x.cards,
    })),
  };
}

export function progressRow(state: State): Row {
  return {
    points: state.progress.points,
    active_days: state.progress.activeDays,
    reviews_today: state.progress.reviewsToday,
  };
}

const str = (v: unknown) => (v == null ? "" : String(v));

export function fromRows(rows: Record<Table, Row[]>, progress: Row | null): State {
  return {
    subjects: rows.subjects.map((r) => ({
      id: str(r.id),
      name: str(r.name),
      colorIndex: Number(r.color_index ?? 0),
      createdAt: str(r.created_at),
    })),
    topics: rows.topics.map((r) => ({
      id: str(r.id),
      subjectId: str(r.subject_id),
      name: str(r.name),
      notes: str(r.notes),
      createdAt: str(r.created_at),
      updatedAt: str(r.updated_at),
    })),
    cards: rows.cards.map((r) => ({
      id: str(r.id),
      topicId: str(r.topic_id),
      kind: r.kind as State["cards"][number]["kind"],
      front: str(r.front),
      back: str(r.back),
      fsrs: r.fsrs as State["cards"][number]["fsrs"],
      createdAt: str(r.created_at),
    })),
    exams: rows.exams.map((r) => ({
      id: str(r.id),
      subjectId: str(r.subject_id),
      title: str(r.title),
      date: new Date(str(r.date)).toISOString(),
      topicIds: (r.topic_ids as string[]) ?? [],
      createdAt: str(r.created_at),
    })),
    reviewLog: rows.review_log.map((r) => ({
      id: str(r.id),
      at: str(r.at),
      day: str(r.day),
      cardId: str(r.card_id),
      topicId: str(r.topic_id),
      subjectId: str(r.subject_id),
      grade: Number(r.grade),
    })),
    snapshots: rows.snapshots.map((r) => ({
      subjectId: str(r.subject_id),
      day: str(r.day),
      mastery: Number(r.mastery),
      cards: Number(r.cards),
    })),
    progress: progress
      ? {
          points: Number(progress.points ?? 0),
          activeDays: (progress.active_days as string[]) ?? [],
          reviewsToday: (progress.reviews_today as State["progress"]["reviewsToday"]) ?? { day: "", count: 0 },
        }
      : { points: 0, activeDays: [], reviewsToday: { day: "", count: 0 } },
  };
}
