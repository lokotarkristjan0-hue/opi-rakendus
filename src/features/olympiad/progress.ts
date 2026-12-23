// Õpilase edenemine olümpiaadirajal: mustandid, katsed, vihjed ja lahendatud ülesanded.
// Salvestub seadmesse; pilve viib selle src/features/olympiad/cloud.ts.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { useStore } from "@/data/store";
import type { PathStep, StepLevel, Track } from "./types";

// lahendamata → lahendatud (ise) või vaadatud (avas näidislahenduse enne õiget vastust)
export type AttemptStatus = "pooleli" | "lahendatud" | "vaadatud";

export type SelfCheck = { idee: boolean; pohjendus: boolean; arvutus: boolean };

export type Attempt = {
  status: AttemptStatus;
  draft: string; // õpilase lahendus
  answer: string;
  hints: number; // mitu vihjet avati
  wrong: number; // mitu valet vastust
  revealed: boolean; // näidislahendus on avatud
  selfCheck: SelfCheck;
  points: number; // selle ülesande eest juba antud punktid
  updatedAt: string;
};

export const emptyAttempt: Attempt = {
  status: "pooleli",
  draft: "",
  answer: "",
  hints: 0,
  wrong: 0,
  revealed: false,
  selfCheck: { idee: false, pohjendus: false, arvutus: false },
  points: 0,
  updatedAt: "",
};

type OlympiadState = {
  ownerId: string | null; // kelle andmed seadmes on
  attempts: Record<string, Attempt>;
  update: (problemId: string, patch: Partial<Attempt>) => void;
  solve: (problemId: string, level: StepLevel) => number; // tagastab lisandunud punktid
};

export const useOlympiad = create<OlympiadState>()(
  persist(
    (set, get) => ({
      ownerId: null,
      attempts: {},
      update: (problemId, patch) =>
        set((s) => ({
          attempts: {
            ...s.attempts,
            [problemId]: { ...emptyAttempt, ...s.attempts[problemId], ...patch, updatedAt: new Date().toISOString() },
          },
        })),
      solve: (problemId, level) => {
        const a = get().attempts[problemId] ?? emptyAttempt;
        const earned = Math.max(0, pointsForSolve(level, a) - a.points);
        get().update(problemId, { status: "lahendatud", points: a.points + earned });
        if (earned > 0) useStore.getState().addPractice(earned);
        return earned;
      },
    }),
    {
      name: "opi-olumpiaad",
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ ownerId, attempts }) => ({ ownerId, attempts }),
    },
  ),
);

const FULL_POINTS: Record<StepLevel, number> = { 0: 10, 1: 20, 2: 30, 3: 40, 4: 60 };

// Iseseisev lahendus annab täispunktid, vihje või vale katse järel pool,
// pärast näidislahenduse vaatamist veerand. Punktid saab ühe ülesande eest üks kord.
export function pointsForSolve(level: StepLevel, a: Pick<Attempt, "hints" | "wrong" | "status">): number {
  const full = FULL_POINTS[level];
  if (a.status === "vaadatud") return Math.round(full / 4);
  return a.hints > 0 || a.wrong > 0 ? full / 2 : full;
}

export const isSolved = (a: Attempt | undefined) => a?.status === "lahendatud";

export function solvedInStep(step: PathStep, attempts: Record<string, Attempt>): number {
  return step.problems.filter((p) => isSolved(attempts[p.id])).length;
}

export function solvedInTrack(track: Track, attempts: Record<string, Attempt>) {
  const total = track.steps.reduce((n, s) => n + s.problems.length, 0);
  const done = track.steps.reduce((n, s) => n + solvedInStep(s, attempts), 0);
  return { done, total, pct: Math.round((done / total) * 100) };
}

// Järgmine soovitatud samm: esimene, kus on veel lahendamata ülesandeid.
// Kes on juba 1. etapist kaugemal, seda etapp 0 („Algus”) tagasi ei kutsu, enne kui muu on tehtud.
export function nextStep(track: Track, attempts: Record<string, Attempt>): PathStep | null {
  const open = track.steps.filter((s) => solvedInStep(s, attempts) < s.problems.length);
  const pastStart = track.steps.some((s) => s.level > 0 && solvedInStep(s, attempts) > 0);
  return (pastStart ? open.find((s) => s.level > 0) : undefined) ?? open[0] ?? null;
}
