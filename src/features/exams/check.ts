// Valmisoleku kiirtest: paar küsimust töö teemadest ja nende põhjal
// arvatav tulemus („kui teeksid töö praegu, saaksid umbes X%").
//
// Miks test? Kordamise prognoos (readiness.ts) teab ainult seda, mida oled
// varem kordanud. Uued kaardid on seal 0% ja vahetult pärast kordamist on
// kõik kaardid ~100%. Kiirtest küsib päriselt üle ja annab ausama pildi.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Id, StudyCard } from "@/data/types";
import { recallChance } from "@/features/review/scheduler";

export const CHECK_SIZE = 10; // ~2–3 minutit

// Kui hästi õpilane küsimusele vastas: ei teadnud / osaliselt / teadis.
export type CheckValue = 0 | 0.5 | 1;

// Valib testi kaardid: pooled kõige nõrgemad (töö päeva seisuga), pooled juhuslikud,
// et test näitaks nii probleemkohti kui ka üldist taset.
export function pickCheckCards(cards: StudyCard[], examDate: Date, size = CHECK_SIZE): StudyCard[] {
  if (cards.length <= size) return shuffle(cards);
  const byWeakness = [...cards].sort((a, b) => recallChance(a, examDate) - recallChance(b, examDate));
  const weakCount = Math.ceil(size / 2);
  const weak = byWeakness.slice(0, weakCount);
  const rest = shuffle(byWeakness.slice(weakCount)).slice(0, size - weakCount);
  return shuffle([...weak, ...rest]);
}

// Arvatav tulemus 0..100: küsitud kaartide puhul loeb testi vastus,
// küsimata kaartide puhul kordamise prognoos.
export function predictPercent(
  cards: StudyCard[],
  answers: Record<Id, CheckValue>,
  chanceBefore: Record<Id, number>,
): number {
  if (cards.length === 0) return 0;
  const sum = cards.reduce((acc, c) => acc + (answers[c.id] ?? chanceBefore[c.id] ?? 0), 0);
  return Math.round((sum / cards.length) * 100);
}

// Eesti koolide tavaline hindeskaala (protsentidest hinne).
export function gradeFor(percent: number): number {
  if (percent >= 90) return 5;
  if (percent >= 75) return 4;
  if (percent >= 50) return 3;
  if (percent >= 20) return 2;
  return 1;
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Viimase kiirtesti tulemus iga töö kohta.
// Praegu hoitakse ainult selles seadmes (pilve ei sünkroonita).
export type CheckResult = {
  at: string; // ISO aeg
  percent: number; // arvatav tulemus
  known: number; // mitu küsimust teadis
  asked: number; // mitu küsimust oli
};

type ChecksState = {
  results: Record<Id, CheckResult>;
  save: (examId: Id, result: CheckResult) => void;
  clear: () => void;
};

export const useExamChecks = create<ChecksState>()(
  persist(
    (set) => ({
      results: {},
      save: (examId, result) => set((s) => ({ results: { ...s.results, [examId]: result } })),
      clear: () => set({ results: {} }),
    }),
    { name: "opi-kiirtestid", storage: createJSONStorage(() => AsyncStorage) },
  ),
);

