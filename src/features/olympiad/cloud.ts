// Olümpiaadinurga pilveosa: edenemise sünk ja lahenduste jagamine õpiruumis.
// Tabelid ja turvareeglid: supabase/05_olumpiaad.sql.
import AsyncStorage from "@react-native-async-storage/async-storage";

import { t } from "@/i18n";
import { supabase } from "@/lib/supabase";
import { emptyAttempt, useOlympiad, type Attempt } from "./progress";

// ---------- Edenemise sünk ----------

let pushed: Record<string, string> = {}; // ülesanne → viimati pilve saadetud updatedAt
let unsubscribe: (() => void) | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let session = 0; // kaitseb selle eest, et aeglane laadimine lõpeb pärast väljalogimist

const isNewer = (a: string, b: string) => Date.parse(a || "1970-01-01") > Date.parse(b || "1970-01-01");

async function push() {
  if (!supabase) return;
  const { attempts } = useOlympiad.getState();
  const changed = Object.entries(attempts).filter(([id, a]) => pushed[id] !== a.updatedAt);
  if (changed.length === 0) return;
  const { error } = await supabase
    .from("olympiad_attempts")
    .upsert(changed.map(([id, a]) => ({ problem_id: id, data: a, updated_at: a.updatedAt })), { onConflict: "user_id,problem_id" });
  if (error) {
    // Andmed on seadmes alles; järgmine muudatus proovib uuesti.
    console.warn("Olümpiaadi edenemise salvestamine pilve ebaõnnestus", error.message);
    return;
  }
  for (const [id, a] of changed) pushed[id] = a.updatedAt;
}

const waitForStorage = () =>
  new Promise<void>((resolve) => {
    if (useOlympiad.persist.hasHydrated()) return resolve();
    const off = useOlympiad.persist.onFinishHydration(() => {
      off();
      resolve();
    });
  });

// Kasutaja lahendused, mida pilve ei saanud saata, ootavad seadmes tema järgmist sisselogimist.
// Nii ei näe neid külaline ega teine kasutaja.
const awayKey = (userId: string) => `opi-olumpiaad:${userId}`;

export async function putAwayOlympiad() {
  await waitForStorage();
  const { ownerId, attempts } = useOlympiad.getState();
  if (ownerId === null) return;
  if (Object.keys(attempts).length > 0) await AsyncStorage.setItem(awayKey(ownerId), JSON.stringify(attempts));
  useOlympiad.setState({ ownerId: null, attempts: {} });
}

async function takeBackOlympiad(userId: string) {
  const raw = await AsyncStorage.getItem(awayKey(userId));
  if (!raw) return;
  const attempts = { ...useOlympiad.getState().attempts };
  for (const [id, a] of Object.entries(JSON.parse(raw) as Record<string, Attempt>)) {
    if (!attempts[id] || isNewer(a.updatedAt, attempts[id].updatedAt)) attempts[id] = a;
  }
  useOlympiad.setState({ attempts });
  await AsyncStorage.removeItem(awayKey(userId));
}

export async function startOlympiadSync(userId: string) {
  if (!supabase || unsubscribe) return;
  const mine = ++session;
  await waitForStorage();
  if (mine !== session) return;
  // Kui seadet kasutas enne keegi teine, ei tohi tema lahendused uuele kasutajale paista.
  // Külalisena (omanik puudub) lahendatu läheb kontole kaasa.
  if (useOlympiad.getState().ownerId !== userId) {
    await putAwayOlympiad();
    if (mine !== session) return;
    useOlympiad.setState({ ownerId: userId });
  }
  await takeBackOlympiad(userId);
  if (mine !== session) return;

  const { data, error } = await supabase.from("olympiad_attempts").select("problem_id, data").limit(5000);
  if (mine !== session) return;
  if (error) {
    // Tabelit pole veel loodud või võrk puudub: töötame edasi ainult seadmes.
    console.warn("Olümpiaadi edenemist ei saanud pilvest laadida", error.message);
    return;
  }
  const remote = data as { problem_id: string; data: Attempt }[];
  const attempts = { ...useOlympiad.getState().attempts };
  pushed = {};
  for (const row of remote) {
    pushed[row.problem_id] = row.data.updatedAt;
    const local = attempts[row.problem_id];
    if (!local || isNewer(row.data.updatedAt, local.updatedAt)) attempts[row.problem_id] = { ...emptyAttempt, ...row.data };
  }
  useOlympiad.setState({ attempts });
  unsubscribe = useOlympiad.subscribe(() => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(push, 1500);
  });
  await push();
}

export function stopOlympiadSync() {
  session += 1;
  unsubscribe?.();
  unsubscribe = null;
  if (timer) clearTimeout(timer);
  timer = null;
  pushed = {};
}

// Enne väljalogimist: saada viimased muudatused ja puhasta seade.
// Kui pilv ei tööta, jäävad andmed seadmesse, et töö kaotsi ei läheks.
// Teine kasutaja neid ei näe, sest startOlympiadSync kontrollib omanikku.
export async function finishOlympiadSync() {
  if (!unsubscribe) return;
  await push();
  const { attempts } = useOlympiad.getState();
  const allSaved = Object.entries(attempts).every(([id, a]) => pushed[id] === a.updatedAt);
  stopOlympiadSync();
  if (allSaved) useOlympiad.setState({ ownerId: null, attempts: {} });
}

// ---------- Lahenduste võrdlemine õpiruumis ----------

export type SharedSolution = { userId: string; nickname: string; answer: string; body: string; createdAt: string };

function message(error: { code?: string }) {
  return error.code === "42P01" || error.code === "PGRST205" ? t.olympiad.room.setupNeeded : t.rooms.error;
}

function client() {
  if (!supabase) throw new Error(t.rooms.loginNeeded);
  return supabase;
}

// Teiste lahendused tulevad ainult siis, kui oled ise samas ruumis lahenduse jaganud (RLS reegel).
export async function listSolutions(roomId: string, problemId: string): Promise<SharedSolution[]> {
  const sb = client();
  const [s, m] = await Promise.all([
    sb
      .from("olympiad_solutions")
      .select("user_id, answer, body, created_at")
      .eq("room_id", roomId)
      .eq("problem_id", problemId)
      .order("created_at"),
    sb.from("room_members").select("user_id, nickname").eq("room_id", roomId),
  ]);
  const error = s.error ?? m.error;
  if (error) throw new Error(message(error));
  const names = new Map((m.data as { user_id: string; nickname: string }[]).map((x) => [x.user_id, x.nickname]));
  return (s.data as { user_id: string; answer: string; body: string; created_at: string }[]).map((x) => ({
    userId: x.user_id,
    nickname: names.get(x.user_id) ?? t.rooms.formerMember,
    answer: x.answer,
    body: x.body,
    createdAt: x.created_at,
  }));
}

export async function shareSolution(roomId: string, problemId: string, answer: string, body: string) {
  const { error } = await client()
    .from("olympiad_solutions")
    .upsert(
      { room_id: roomId, problem_id: problemId, answer: answer.trim().slice(0, 200), body: body.trim().slice(0, 8000) },
      { onConflict: "room_id,problem_id,user_id" },
    );
  if (error) throw new Error(message(error));
}

export async function unshareSolution(roomId: string, problemId: string, userId: string) {
  const { error } = await client()
    .from("olympiad_solutions")
    .delete()
    .eq("room_id", roomId)
    .eq("problem_id", problemId)
    .eq("user_id", userId);
  if (error) throw new Error(message(error));
}
