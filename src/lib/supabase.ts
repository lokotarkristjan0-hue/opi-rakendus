// Ühendus Supabase'iga (andmebaas + sisselogimine).
// URL ja publishable key on avalikud väärtused: andmeid kaitsevad andmebaasi turvareeglid (RLS).
// Kui neid pole seadistatud, töötab rakendus ainult seadmes, ilma kontota.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { Platform } from "react-native";

// Avalikud väärtused (mitte saladus). Soovi korral saab üle kirjutada .env failiga.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "https://avajeathvuxkvcwwyulp.supabase.co";
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY ?? "sb_publishable_Kn1dDinzSFj0dzbYMs3k3g_KAGfiHf5";

export const supabase: SupabaseClient | null =
  url && key
    ? createClient(url, key, {
        auth: {
          storage: AsyncStorage,
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: Platform.OS === "web",
        },
      })
    : null;

export const cloudEnabled = supabase !== null;
