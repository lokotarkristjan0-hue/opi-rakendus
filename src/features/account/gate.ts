// Külaline saab rakendust vaadata ilma kontota. Konto on vaja alles siis, kui ta tahab midagi oma salvestada.
// requireAccount() salvestab kohe, kui õpilane on sisse logitud. Kui ei ole, avab see teate (AccountPrompt)
// ja jätab pooleli jäänud asja meelde: pärast sisselogimist salvestub see ise.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

import { useStore } from "@/data/store";
import { useAuth } from "@/features/auth/session";
import { useFormulas, type OwnFormula } from "@/features/formulas/store";
import type { SheetId } from "@/features/formulas/types";
import { cloudEnabled } from "@/lib/supabase";

export type Reason = "subject" | "exam" | "room" | "thought" | "formula";

// Mida õpilane parajasti kirjutas. Peab olema tavaline tekst (JSON), sest konto kinnitamise link
// avab lehe uuesti ja mälust oleks see siis kadunud.
export type Draft =
  | { kind: "subject"; name: string }
  | { kind: "thought"; sheet: SheetId; formulaId: string | null; text: string }
  | { kind: "formula"; data: Pick<OwnFormula, "sheet" | "name" | "source" | "tex" | "where" | "note"> };

type Pending = { reason: Reason; draft: Draft | null; at: number };

const KEY = "opi-pooleli";
const MAX_AGE = 24 * 60 * 60 * 1000;

export const useAccountPrompt = create<{ pending: Pending | null }>(() => ({ pending: null }));
let pendingRun: (() => void) | null = null;

export const isGuest = () => cloudEnabled && !useAuth.getState().session;

export function useIsGuest() {
  const session = useAuth((s) => s.session);
  return cloudEnabled && !session;
}

export function requireAccount(reason: Reason, run: () => void, draft: Draft | null = null) {
  if (!isGuest()) return run();
  pendingRun = run;
  useAccountPrompt.setState({ pending: { reason, draft, at: Date.now() } });
}

// „Vaatan veel ringi": teade kinni, midagi ei jää ootele. Tekst jääb vormi alles.
export function dismissPrompt() {
  pendingRun = null;
  useAccountPrompt.setState({ pending: null });
  AsyncStorage.removeItem(KEY).catch(() => {});
}

// Õpilane läks kontot looma või sisse logima: jäta pooleli asi seadmesse meelde.
export async function keepPending() {
  const { pending } = useAccountPrompt.getState();
  useAccountPrompt.setState({ pending: null });
  if (pending) await AsyncStorage.setItem(KEY, JSON.stringify(pending)).catch(() => {});
}

// Kutsutakse pärast sisselogimist, kui selle osa andmed on pilvest käes.
export async function resumePending(part: "main" | "formulas") {
  const raw = await AsyncStorage.getItem(KEY).catch(() => null);
  if (!raw) return; // midagi pole ootel või teine brauseri vaheleht juba salvestas
  const pending = JSON.parse(raw) as Pending;
  const partOf = pending.reason === "thought" || pending.reason === "formula" ? "formulas" : "main";
  if (partOf !== part) return;
  await AsyncStorage.removeItem(KEY);
  const run = pendingRun;
  pendingRun = null;
  if (Date.now() - pending.at > MAX_AGE) return;
  if (pending.draft?.kind === "subject" && hasSubject(pending.draft.name)) return;
  if (run) run();
  else if (pending.draft) saveDraft(pending.draft);
}

const hasSubject = (name: string) =>
  useStore.getState().subjects.some((s) => s.name.toLowerCase() === name.trim().toLowerCase());

function saveDraft(draft: Draft) {
  if (draft.kind === "subject") useStore.getState().addSubject(draft.name);
  else if (draft.kind === "thought") useFormulas.getState().addThought(draft.sheet, draft.formulaId, draft.text);
  else useFormulas.getState().saveOwn(draft.data);
}
