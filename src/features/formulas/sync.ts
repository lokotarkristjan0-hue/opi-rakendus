// Valemite andmete sünkroonimine pilvega: üks rida kasutaja kohta tabelis formula_data.
// Kui tabelit veel pole (SQL fail 04_valemid.sql käivitamata), töötab kõik edasi ainult seadmes.
import { create } from "zustand";

import { clearDevice, closeDevice, currentData, emptyData, mergeData, openDevice, readDevice, useFormulas, writeDevice, type FormulaData } from "./store";
import { supabase } from "@/lib/supabase";

type Status = "device" | "saving" | "saved" | "error";
export const useFormulaSync = create<{ status: Status }>(() => ({ status: "device" }));
const setStatus = (status: Status) => useFormulaSync.setState({ status });

let user: string | null = null;
let unsubscribe: (() => void) | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let lastSaved = "";
let applying = false; // pilvest tulnud muudatus ei tohi uut salvestust käivitada

const tableMissing = (e: { code?: string }) => e.code === "42P01" || e.code === "PGRST205";

async function syncNow(): Promise<boolean> {
  if (!supabase || !user) return false;
  const me = user;
  if (timer) clearTimeout(timer);
  timer = null;
  setStatus("saving");
  const { data: row, error } = await supabase.from("formula_data").select("data").eq("user_id", me).maybeSingle();
  if (user !== me) return false;
  if (error) return fail(error);

  const remote: FormulaData = { ...emptyData(), ...((row?.data as Partial<FormulaData> | undefined) ?? {}) };
  const merged = mergeData(currentData(), remote);
  const text = JSON.stringify(merged);
  if (text !== JSON.stringify(currentData())) {
    applying = true;
    useFormulas.setState(merged);
    applying = false;
  }
  if (text !== JSON.stringify(remote)) {
    const { error: saveError } = await supabase
      .from("formula_data")
      .upsert({ user_id: me, data: merged, updated_at: new Date().toISOString() });
    if (user !== me) return false;
    if (saveError) return fail(saveError);
  }
  lastSaved = text;
  // Kui salvestamise ajal kirjutati juurde, on uus salvestus juba järjekorras.
  setStatus(timer ? "saving" : "saved");
  return true;
}

function fail(error: { code?: string; message: string }): false {
  if (tableMissing(error)) {
    setStatus("device");
    return false;
  }
  console.warn("Valemite sünkroonimine ebaõnnestus", error.message);
  setStatus("error");
  schedule(15_000);
  return false;
}

function schedule(ms = 1500) {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    syncNow().catch((e: Error) => fail(e));
  }, ms);
}

const GUEST = "kohalik"; // kontota kasutaja andmed seadmes

// Tagastab true, kui andmed on avatud (ja sisselogitud kasutajal pilvega ühendatud).
export async function startFormulas(userId: string | null): Promise<boolean> {
  stopFormulas();
  const key = userId ?? GUEST;
  user = userId;
  lastSaved = "";
  let local = await readDevice(key);
  if (userId) {
    // Külalisena harjutatu läheb kontole kaasa.
    const guest = await readDevice(GUEST);
    if (user !== userId) return false;
    local = mergeData(local, guest);
    await writeDevice(key, local);
    await clearDevice(GUEST);
  }
  if (user !== userId) return false;
  openDevice(key, local);
  if (!userId || !supabase) return true;
  unsubscribe = useFormulas.subscribe(() => {
    if (!applying) schedule();
  });
  await syncNow().catch((e: Error) => fail(e));
  return user === userId;
}

export function stopFormulas() {
  unsubscribe?.();
  unsubscribe = null;
  if (timer) clearTimeout(timer);
  timer = null;
  user = null;
  closeDevice();
  setStatus("device");
}

// Enne väljalogimist: salvesta pilve ja kustuta siis andmed sellest seadmest.
// Kui pilve ei saanud, jäävad need sama kasutaja jaoks seadmesse alles, et mõtted ei kaoks.
export async function leaveFormulas() {
  const me = user;
  if (!me) return;
  const saved = await syncNow().catch(() => false);
  const clean = saved && lastSaved === JSON.stringify(currentData());
  stopFormulas();
  if (clean) await clearDevice(me);
}
