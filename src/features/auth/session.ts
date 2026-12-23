// Sisselogimise seis: kes on sisse logitud.
import { useExamChecks } from "@/features/exams/check";
import type { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

import { useStore } from "@/data/store";
import { leaveFormulas } from "@/features/formulas/sync";
import { finishOlympiadSync } from "@/features/olympiad/cloud";
import { supabase } from "@/lib/supabase";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(supabase !== null);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  return { session, loading };
}

export async function signIn(email: string, password: string) {
  if (!supabase) return "Pilv pole seadistatud.";
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  return error ? translateError(error.message) : null;
}

export async function signUp(email: string, password: string) {
  if (!supabase) return { error: "Pilv pole seadistatud.", needsConfirm: false };
  const redirect = typeof window !== "undefined" ? window.location.origin + window.location.pathname : undefined;
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: { emailRedirectTo: redirect },
  });
  if (error) return { error: translateError(error.message), needsConfirm: false };
  return { error: null, needsConfirm: !data.session };
}

export async function signOut() {
  await leaveFormulas();
  await finishOlympiadSync();
  await supabase?.auth.signOut();
  // Seadmesse ei jää eelmise kasutaja andmeid.
  useStore.getState().resetAll();
  useExamChecks.getState().clear();
}

function translateError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) return "Vale e-post või parool.";
  if (m.includes("email not confirmed")) return "Kinnita enne oma e-post (vaata postkasti).";
  if (m.includes("already registered")) return "Selle e-postiga konto on juba olemas. Logi sisse.";
  if (m.includes("password")) return "Parool peab olema vähemalt 6 märki.";
  if (m.includes("rate limit")) return "Liiga palju katseid. Proovi mõne minuti pärast uuesti.";
  return message;
}
