// Sisselogimise seis: kes on sisse logitud.
import { useExamChecks } from "@/features/exams/check";
import type { Session } from "@supabase/supabase-js";
import { create } from "zustand";

import { storeReady, useStore } from "@/data/store";
import { leaveFormulas } from "@/features/formulas/sync";
import { finishOlympiadSync, putAwayOlympiad } from "@/features/olympiad/cloud";
import { supabase } from "@/lib/supabase";

// Üks ühine seis kogu rakendusele, et ka väljaspool ekraane saaks küsida, kas õpilane on sisse logitud.
export const useAuth = create<{ session: Session | null; loading: boolean }>(() => ({
  session: null,
  loading: supabase !== null,
}));

if (supabase) {
  supabase.auth
    .getSession()
    .then(({ data }) => useAuth.setState({ session: data.session, loading: false }))
    .catch(() => useAuth.setState({ loading: false }));
  supabase.auth.onAuthStateChange((_event, session) => useAuth.setState({ session }));
}

export const useSession = () => useAuth();

// Külaline ei tohi näha eelmise kasutaja andmeid, kui too logiti välja mujal või sisselogimine aegus.
// Külalise enda punktid ja lahendused jäävad alles.
export async function startGuest() {
  await storeReady();
  if (useAuth.getState().session) return;
  if (useStore.getState().ownerId !== null) {
    useStore.getState().resetAll();
    useExamChecks.getState().clear();
  }
  await putAwayOlympiad();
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
