// AI abiline: kõik päringud käivad meie serveri (Supabase Edge Function "ai-abi") kaudu.
// Claude API võti on ainult serveris, mitte äpis.
import { FunctionsHttpError } from "@supabase/supabase-js";
import { useCallback, useEffect, useState } from "react";

import type { AiReview, PracticeTest } from "@/data/types";
import { flushSync } from "@/features/sync/sync";
import { supabase } from "@/lib/supabase";

export type Difficulty = "lihtne" | "keskmine" | "raske";
export type Basis = "faktid" | "ylesanded";

type Result<T> = { data: T; error: null } | { data: null; error: string };

async function call<T>(body: Record<string, unknown>): Promise<Result<T>> {
  if (!supabase) return { data: null, error: "AI kasutamiseks logi sisse." };
  await flushSync(); // server peab nägema uusimat konspekti
  const { data, error } = await supabase.functions.invoke("ai-abi", { body });
  if (error) {
    let message = "AI-ga ei saanud ühendust. Proovi uuesti.";
    if (error instanceof FunctionsHttpError) {
      try {
        const j = await error.context.json();
        if (j?.error) message = j.error;
      } catch {}
    }
    return { data: null, error: message };
  }
  return { data: data as T, error: null };
}

export async function aiReview(topicId: string, materialIds: string[]): Promise<Result<AiReview>> {
  const r = await call<{ ulevaade: AiReview }>({ action: "ulevaade", topicId, materialIds });
  return r.error !== null ? r : { data: r.data.ulevaade, error: null };
}

export async function aiTest(
  topicId: string,
  opts: { materialIds: string[]; count: number; difficulty: Difficulty; basis: Basis },
): Promise<Result<PracticeTest>> {
  const r = await call<{ test: PracticeTest }>({ action: "test", topicId, ...opts });
  return r.error !== null ? r : { data: r.data.test, error: null };
}

type Row = { id: string; topic_id: string; title: string; data: PracticeTest["data"]; created_at: string };
const fromRow = (r: Row): PracticeTest => ({
  id: r.id,
  topicId: r.topic_id,
  title: r.title,
  data: r.data,
  createdAt: r.created_at,
});

export async function getTest(id: string): Promise<PracticeTest | null> {
  if (!supabase) return null;
  const { data } = await supabase.from("practice_tests").select("*").eq("id", id).maybeSingle();
  return data ? fromRow(data as Row) : null;
}

export async function deleteTest(id: string) {
  await supabase?.from("practice_tests").delete().eq("id", id);
}

export function useTests(topicId: string | undefined) {
  const [items, setItems] = useState<PracticeTest[]>([]);
  const reload = useCallback(async () => {
    if (!supabase || !topicId) return;
    const { data } = await supabase
      .from("practice_tests")
      .select("*")
      .eq("topic_id", topicId)
      .order("created_at", { ascending: false })
      .limit(20);
    setItems(((data ?? []) as Row[]).map(fromRow));
  }, [topicId]);
  useEffect(() => {
    reload();
  }, [reload]);
  return { items, reload };
}
