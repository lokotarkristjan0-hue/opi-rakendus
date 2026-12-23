// Õpilase enda andmed valemilehtede juures: edenemine, mõtted ja oma valemid.
// Salvestub kohe seadmesse (iga kasutaja jaoks eraldi) ja sealt pilve (vt sync.ts).
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

import type { SheetId } from "./types";
import { newId } from "@/data/id";
import type { Id, StoredFsrsCard } from "@/data/types";
import { newFsrsCard, reviewCard, type Grade } from "@/features/review/scheduler";

export type FormulaStat = { fsrs: StoredFsrsCard; updatedAt: string };

export type Thought = {
  id: Id;
  sheet: SheetId;
  formulaId: string | null; // null = üldine mõte valemilehe juures
  text: string;
  createdAt: string;
  updatedAt: string;
};

export type OwnFormula = {
  id: Id;
  sheet: SheetId;
  name: string;
  source: string; // nii nagu õpilane kirjutas
  tex: string;
  where: string;
  note: string; // tuletus, kasutuskoht, järeldus
  createdAt: string;
  updatedAt: string;
};

export type FormulaData = {
  stats: Record<string, FormulaStat>;
  thoughts: Thought[];
  own: OwnFormula[];
  deleted: Record<Id, string>; // kustutatud asjade id → aeg, et need teisest seadmest tagasi ei tuleks
};

export const emptyData = (): FormulaData => ({ stats: {}, thoughts: [], own: [], deleted: {} });

type Actions = {
  grade: (formulaId: string, grade: Grade) => void;
  addThought: (sheet: SheetId, formulaId: string | null, text: string) => void;
  updateThought: (id: Id, text: string) => void;
  deleteThought: (id: Id) => void;
  saveOwn: (data: Pick<OwnFormula, "sheet" | "name" | "source" | "tex" | "where" | "note">, id?: Id) => Id;
  deleteOwn: (id: Id) => void;
};

const now = () => new Date().toISOString();

export const useFormulas = create<FormulaData & Actions>()((set) => ({
  ...emptyData(),

  grade: (formulaId, grade) =>
    set((s) => ({
      stats: {
        ...s.stats,
        [formulaId]: { fsrs: reviewCard(s.stats[formulaId]?.fsrs ?? newFsrsCard(), grade), updatedAt: now() },
      },
    })),

  addThought: (sheet, formulaId, text) =>
    set((s) => ({
      thoughts: [{ id: newId(), sheet, formulaId, text: text.trim(), createdAt: now(), updatedAt: now() }, ...s.thoughts],
    })),
  updateThought: (id, text) =>
    set((s) => ({
      thoughts: s.thoughts.map((x) => (x.id === id ? { ...x, text: text.trim(), updatedAt: now() } : x)),
    })),
  deleteThought: (id) =>
    set((s) => ({ thoughts: s.thoughts.filter((x) => x.id !== id), deleted: { ...s.deleted, [id]: now() } })),

  saveOwn: (data, id) => {
    const key = id ?? `oma-${newId()}`;
    set((s) => {
      const old = s.own.find((x) => x.id === key);
      const next: OwnFormula = { ...data, id: key, createdAt: old?.createdAt ?? now(), updatedAt: now() };
      return { own: old ? s.own.map((x) => (x.id === key ? next : x)) : [next, ...s.own] };
    });
    return key;
  },
  deleteOwn: (id) =>
    set((s) => {
      const time = now();
      const gone = s.thoughts.filter((x) => x.formulaId === id).map((x) => x.id);
      const stats = { ...s.stats };
      delete stats[id];
      return {
        own: s.own.filter((x) => x.id !== id),
        thoughts: s.thoughts.filter((x) => x.formulaId !== id),
        stats,
        deleted: { ...s.deleted, ...Object.fromEntries([id, ...gone].map((x) => [x, time])) },
      };
    }),
}));

export function currentData(): FormulaData {
  const { stats, thoughts, own, deleted } = useFormulas.getState();
  return { stats, thoughts, own, deleted };
}

// Kahe seadme andmete ühendamine: iga asja puhul jääb alles uuem.
export function mergeData(a: FormulaData, b: FormulaData): FormulaData {
  const deleted = { ...a.deleted };
  for (const [id, time] of Object.entries(b.deleted)) if (!deleted[id] || deleted[id] < time) deleted[id] = time;

  const mergeList = <T extends { id: Id; createdAt: string; updatedAt: string }>(x: T[], y: T[]): T[] => {
    const map = new Map<Id, T>();
    for (const item of [...x, ...y]) {
      const old = map.get(item.id);
      if (!old || old.updatedAt < item.updatedAt) map.set(item.id, item);
    }
    return [...map.values()].filter((i) => !deleted[i.id]).sort((p, q) => q.createdAt.localeCompare(p.createdAt));
  };

  const stats = { ...a.stats };
  for (const [id, stat] of Object.entries(b.stats)) {
    if (!stats[id] || stats[id].updatedAt < stat.updatedAt) stats[id] = stat;
  }
  for (const id of Object.keys(deleted)) delete stats[id];
  return { stats, thoughts: mergeList(a.thoughts, b.thoughts), own: mergeList(a.own, b.own), deleted };
}

// --- Seadmesse salvestamine ---

const storageKey = (user: string) => `opi-valemid:${user}`;
let unsubscribe: (() => void) | null = null;

export async function readDevice(user: string): Promise<FormulaData> {
  try {
    const raw = await AsyncStorage.getItem(storageKey(user));
    return raw ? { ...emptyData(), ...(JSON.parse(raw) as Partial<FormulaData>) } : emptyData();
  } catch {
    return emptyData();
  }
}

export const writeDevice = (user: string, data: FormulaData) => AsyncStorage.setItem(storageKey(user), JSON.stringify(data));

export function openDevice(user: string, data: FormulaData) {
  closeDevice();
  useFormulas.setState(data);
  unsubscribe = useFormulas.subscribe(() => {
    writeDevice(user, currentData()).catch((e) => console.warn("Salvestamine ebaõnnestus", e));
  });
}

export function closeDevice() {
  unsubscribe?.();
  unsubscribe = null;
  useFormulas.setState(emptyData());
}

export const clearDevice = (user: string) => AsyncStorage.removeItem(storageKey(user));
