// Kõik rakenduse andmed ühes „poes" (store).
// Praegu salvestatakse need seadmesse (brauseris localStorage).
// Hiljem vahetame salvestuse Supabase'i vastu, ekraanid jäävad samaks.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { newId } from "./id";
import type { CardKind, Exam, Id, MasterySnapshot, Progress, ReviewEntry, StudyCard, Subject, Topic } from "./types";
import { dayKey } from "@/features/progress/days";
import { pointsFor } from "@/features/progress/points";
import { newFsrsCard, recallChance, reviewCard, type Grade } from "@/features/review/scheduler";

export type State = {
  subjects: Subject[];
  topics: Topic[];
  cards: StudyCard[];
  exams: Exam[];
  progress: Progress;
  reviewLog: ReviewEntry[];
  snapshots: MasterySnapshot[];
};

type Actions = {
  ownerId: Id | null; // kelle andmed seadmes on (null = külaline)
  addSubject: (name: string) => Id;
  renameSubject: (id: Id, name: string) => void;
  deleteSubject: (id: Id) => void;

  addTopic: (subjectId: Id, name: string) => Id;
  renameTopic: (id: Id, name: string) => void;
  updateNotes: (id: Id, notes: string) => void;
  deleteTopic: (id: Id) => void;

  addCard: (topicId: Id, kind: CardKind, front: string, back: string) => Id;
  updateCard: (id: Id, front: string, back: string) => void;
  deleteCard: (id: Id) => void;
  answerCard: (id: Id, grade: Grade) => number; // tagastab saadud punktid
  addPractice: (points: number) => void; // harjutus väljaspool kaarte: punktid, õppepäev ja üks samm päevaeesmärki

  addExam: (exam: Omit<Exam, "id" | "createdAt">) => Id;
  deleteExam: (id: Id) => void;

  replaceAll: (data: State, ownerId: Id) => void; // pilvest laaditud andmed
  resetAll: () => void; // väljalogimisel
};

const now = () => new Date().toISOString();

const emptyProgress: Progress = {
  points: 0,
  activeDays: [],
  reviewsToday: { day: "", count: 0 },
};

export const useStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      ownerId: null,
      subjects: [],
      topics: [],
      cards: [],
      exams: [],
      progress: emptyProgress,
      reviewLog: [],
      snapshots: [],

      addSubject: (name) => {
        const id = newId();
        set((s) => ({
          subjects: [
            ...s.subjects,
            { id, name: name.trim(), colorIndex: s.subjects.length, createdAt: now() },
          ],
        }));
        return id;
      },
      renameSubject: (id, name) =>
        set((s) => ({
          subjects: s.subjects.map((x) => (x.id === id ? { ...x, name: name.trim() } : x)),
        })),
      deleteSubject: (id) =>
        set((s) => {
          const topicIds = new Set(s.topics.filter((t) => t.subjectId === id).map((t) => t.id));
          return {
            reviewLog: s.reviewLog.filter((r) => r.subjectId !== id),
            snapshots: s.snapshots.filter((x) => x.subjectId !== id),
            subjects: s.subjects.filter((x) => x.id !== id),
            topics: s.topics.filter((t) => t.subjectId !== id),
            cards: s.cards.filter((c) => !topicIds.has(c.topicId)),
            exams: s.exams.filter((e) => e.subjectId !== id),
          };
        }),

      addTopic: (subjectId, name) => {
        const id = newId();
        set((s) => ({
          topics: [
            ...s.topics,
            { id, subjectId, name: name.trim(), notes: "", createdAt: now(), updatedAt: now() },
          ],
        }));
        return id;
      },
      renameTopic: (id, name) =>
        set((s) => ({
          topics: s.topics.map((t) => (t.id === id ? { ...t, name: name.trim(), updatedAt: now() } : t)),
        })),
      updateNotes: (id, notes) =>
        set((s) => ({
          topics: s.topics.map((t) => (t.id === id ? { ...t, notes, updatedAt: now() } : t)),
        })),
      deleteTopic: (id) =>
        set((s) => ({
          topics: s.topics.filter((t) => t.id !== id),
          cards: s.cards.filter((c) => c.topicId !== id),
          exams: s.exams.map((e) => ({ ...e, topicIds: e.topicIds.filter((t) => t !== id) })),
        })),

      addCard: (topicId, kind, front, back) => {
        const id = newId();
        set((s) => ({
          cards: [
            ...s.cards,
            {
              id,
              topicId,
              kind,
              front: front.trim(),
              back: back.trim(),
              createdAt: now(),
              fsrs: newFsrsCard(),
            },
          ],
        }));
        return id;
      },
      updateCard: (id, front, back) =>
        set((s) => ({
          cards: s.cards.map((c) => (c.id === id ? { ...c, front: front.trim(), back: back.trim() } : c)),
        })),
      deleteCard: (id) => set((s) => ({ cards: s.cards.filter((c) => c.id !== id) })),
      answerCard: (id, grade) => {
        const points = pointsFor(grade);
        const today = dayKey();
        const { progress } = get();
        const activeDays = progress.activeDays.includes(today)
          ? progress.activeDays
          : [...progress.activeDays, today];
        const reviewsToday =
          progress.reviewsToday.day === today
            ? { day: today, count: progress.reviewsToday.count + 1 }
            : { day: today, count: 1 };
        const state = get();
        const card = state.cards.find((c) => c.id === id);
        const topic = state.topics.find((t) => t.id === card?.topicId);
        if (!card || !topic) return 0;
        const cards = state.cards.map((c) => (c.id === id ? { ...c, fsrs: reviewCard(c.fsrs, grade) } : c));
        const entry: ReviewEntry = {
          id: newId(),
          at: now(),
          day: today,
          cardId: id,
          topicId: topic.id,
          subjectId: topic.subjectId,
          grade,
        };
        set((s) => ({
          cards,
          progress: { points: progress.points + points, activeDays, reviewsToday },
          reviewLog: [...s.reviewLog, entry],
          snapshots: upsertSnapshot(s.snapshots, snapshotFor(topic.subjectId, today, s.topics, cards)),
        }));
        return points;
      },

      addPractice: (points) =>
        set(({ progress }) => {
          const today = dayKey();
          return {
            progress: {
              points: progress.points + points,
              activeDays: progress.activeDays.includes(today) ? progress.activeDays : [...progress.activeDays, today],
              reviewsToday: { day: today, count: reviewsTodayCount(progress) + 1 },
            },
          };
        }),

      addExam: (exam) => {
        const id = newId();
        set((s) => ({ exams: [...s.exams, { ...exam, id, createdAt: now() }] }));
        return id;
      },
      deleteExam: (id) => set((s) => ({ exams: s.exams.filter((e) => e.id !== id) })),

      replaceAll: (data, ownerId) => set({ ...data, ownerId }),
      resetAll: () =>
        set({
          ownerId: null,
          subjects: [],
          topics: [],
          cards: [],
          exams: [],
          progress: emptyProgress,
          reviewLog: [],
          snapshots: [],
        }),
    }),
    {
      name: "opi-andmed",
      version: 3,
      // Vanemad salvestused (versioon 1) said ajaloo väljad juurde.
      migrate: (persisted, version) => {
        const old = persisted as Partial<State>;
        if (version < 2) return { ...old, reviewLog: [], snapshots: [] } as State;
        if (version < 3) {
          return { ...old, reviewLog: (old.reviewLog ?? []).map((r) => ({ ...r, id: r.id ?? newId() })) } as State;
        }
        return old as State;
      },
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ ownerId, subjects, topics, cards, exams, progress, reviewLog, snapshots }) => ({
        ownerId,
        subjects,
        topics,
        cards,
        exams,
        progress,
        reviewLog,
        snapshots,
      }),
    },
  ),
);

// Ootab, kuni seadmesse salvestatud andmed on mällu loetud.
export const storeReady = () =>
  new Promise<void>((resolve) => {
    if (useStore.persist.hasHydrated()) return resolve();
    const off = useStore.persist.onFinishHydration(() => {
      off();
      resolve();
    });
  });

export function reviewsTodayCount(progress: Progress): number {
  return progress.reviewsToday.day === dayKey() ? progress.reviewsToday.count : 0;
}

function snapshotFor(subjectId: Id, day: string, topics: Topic[], cards: StudyCard[]): MasterySnapshot {
  const topicIds = new Set(topics.filter((t) => t.subjectId === subjectId).map((t) => t.id));
  const subjectCards = cards.filter((c) => topicIds.has(c.topicId));
  const at = new Date();
  const sum = subjectCards.reduce((acc, c) => acc + recallChance(c, at), 0);
  const mastery = subjectCards.length ? Math.round((sum / subjectCards.length) * 100) : 0;
  return { subjectId, day, mastery, cards: subjectCards.length };
}

function upsertSnapshot(list: MasterySnapshot[], snap: MasterySnapshot): MasterySnapshot[] {
  const rest = list.filter((x) => !(x.subjectId === snap.subjectId && x.day === snap.day));
  return [...rest, snap];
}
