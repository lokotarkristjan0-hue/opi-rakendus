// Sünkroonimine: sisselogimisel laeb andmed pilvest, muudatused saadab pilve ~1,5 s pärast.
// Kui pilv on tühi ja seadmes on andmeid, laeb seadme andmed üles (esimene sisselogimine).
import { create } from "zustand";

import { fromRows, progressRow, TABLES, toRows, type Table } from "./mapping";
import { useStore, type State } from "@/data/store";
import { supabase } from "@/lib/supabase";

type Status = "off" | "loading" | "saving" | "saved" | "error";
export const useSyncStatus = create<{ status: Status }>(() => ({ status: "off" }));
const setStatus = (status: Status) => useSyncStatus.setState({ status });

type Snapshot = Record<Table, Map<string, string>>;
let last: Snapshot | null = null;
let lastProgress = "";
let unsubscribe: (() => void) | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;

const ORDER_UP: Table[] = ["subjects", "topics", "cards", "exams", "review_log", "snapshots"];
const ORDER_DOWN: Table[] = [...ORDER_UP].reverse();

function stateOf(): State {
  const { subjects, topics, cards, exams, progress, reviewLog, snapshots } = useStore.getState();
  return { subjects, topics, cards, exams, progress, reviewLog, snapshots };
}

function serialize(state: State): Snapshot {
  const rows = toRows(state);
  const out = {} as Snapshot;
  for (const t of TABLES) out[t] = new Map([...rows[t]].map(([k, v]) => [k, JSON.stringify(v)]));
  return out;
}

async function pull(): Promise<State> {
  const client = supabase!;
  const rows = {} as Record<Table, Record<string, unknown>[]>;
  for (const t of TABLES) {
    const { data, error } = await client.from(t).select("*").limit(10000);
    if (error) throw error;
    rows[t] = data ?? [];
  }
  const { data: progress, error } = await client.from("progress").select("*").maybeSingle();
  if (error) throw error;
  return fromRows(rows, progress);
}

async function push() {
  if (!supabase || !last) return;
  const state = stateOf();
  const rows = toRows(state);
  const next = serialize(state);
  setStatus("saving");
  try {
    // Uued ja muudetud read
    for (const t of ORDER_UP) {
      const changed = [...rows[t]].filter(([k]) => last![t].get(k) !== next[t].get(k)).map(([, v]) => v);
      if (changed.length === 0) continue;
      const onConflict = t === "snapshots" ? "user_id,subject_id,day" : "id";
      const { error } = await supabase.from(t).upsert(changed, { onConflict });
      if (error) throw error;
    }
    // Kustutatud read
    for (const t of ORDER_DOWN) {
      const removed = [...last[t].keys()].filter((k) => !next[t].has(k));
      if (removed.length === 0) continue;
      if (t === "snapshots") {
        for (const k of removed) {
          const [subjectId, day] = k.split("|");
          const { error } = await supabase.from(t).delete().eq("subject_id", subjectId).eq("day", day);
          if (error) throw error;
        }
      } else {
        const { error } = await supabase.from(t).delete().in("id", removed);
        if (error) throw error;
      }
    }
    const prog = JSON.stringify(progressRow(state));
    if (prog !== lastProgress) {
      const { error } = await supabase.from("progress").upsert(progressRow(state));
      if (error) throw error;
      lastProgress = prog;
    }
    last = next;
    setStatus("saved");
  } catch (e) {
    console.warn("Sünkroonimine ebaõnnestus", e);
    setStatus("error");
    // Proovime 10 sekundi pärast uuesti
    schedule(10_000);
  }
}

function schedule(ms = 1500) {
  if (timer) clearTimeout(timer);
  timer = setTimeout(push, ms);
}

export async function startSync() {
  if (!supabase || unsubscribe) return;
  setStatus("loading");
  try {
    const remote = await pull();
    const local = stateOf();
    const remoteEmpty = remote.subjects.length === 0 && remote.reviewLog.length === 0;
    const localHasData = local.subjects.length > 0;
    if (remoteEmpty && localHasData) {
      // Esimene sisselogimine: seadme andmed lähevad pilve.
      last = serialize({ ...local, subjects: [], topics: [], cards: [], exams: [], reviewLog: [], snapshots: [] });
      lastProgress = "";
      unsubscribe = useStore.subscribe(() => schedule());
      await push();
      return;
    }
    useStore.getState().replaceAll(remote);
    last = serialize(remote);
    lastProgress = JSON.stringify(progressRow(remote));
    unsubscribe = useStore.subscribe(() => schedule());
    setStatus("saved");
  } catch (e) {
    console.warn("Andmete laadimine ebaõnnestus", e);
    setStatus("error");
  }
}

export function stopSync() {
  unsubscribe?.();
  unsubscribe = null;
  if (timer) clearTimeout(timer);
  timer = null;
  last = null;
  lastProgress = "";
  setStatus("off");
}

// Saada ootel muudatused kohe pilve (nt enne AI päringut või faili lisamist,
// et server näeks uusimat konspekti ja teemat).
export async function flushSync() {
  if (!supabase || !last) return;
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  await push();
}
