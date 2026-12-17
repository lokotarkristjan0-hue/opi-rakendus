// Õppematerjalide (failide) üleslaadimine, nimekiri, avamine ja kustutamine.
// Failid on privaatses pilvekaustas "materjalid/<kasutaja>/<teema>/...". Teised neid ei näe.
import * as DocumentPicker from "expo-document-picker";
import { useCallback, useEffect, useState } from "react";
import { Linking, Platform } from "react-native";

import { newId } from "@/data/id";
import type { Material } from "@/data/types";
import { flushSync } from "@/features/sync/sync";
import { supabase } from "@/lib/supabase";

const BUCKET = "materjalid";
export const MAX_FILE_MB = 10;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf", "text/plain", "text/markdown"];

type Row = { id: string; topic_id: string; name: string; path: string; mime: string; size: number; created_at: string };
const fromRow = (r: Row): Material => ({
  id: r.id,
  topicId: r.topic_id,
  name: r.name,
  path: r.path,
  mime: r.mime,
  size: r.size,
  createdAt: r.created_at,
});

export async function listMaterials(topicId: string): Promise<Material[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from("materials").select("*").eq("topic_id", topicId).order("created_at");
  if (error) throw error;
  return (data as Row[]).map(fromRow);
}

// Faili nimest eemaldame tähed, mis failiteedes segadust teevad.
const safeName = (name: string) => name.normalize("NFD").replace(/[^\w.\-]+/g, "_").slice(-80);

function guessMime(name: string, mime?: string | null) {
  if (mime && ALLOWED.includes(mime)) return mime;
  const ext = name.split(".").pop()?.toLowerCase();
  const map: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
    pdf: "application/pdf",
    txt: "text/plain",
    md: "text/markdown",
  };
  return (ext && map[ext]) || mime || "application/octet-stream";
}

// Avab failivalija ja laeb valitud failid üles. Tagastab veateate või null.
export async function pickAndUpload(topicId: string): Promise<string | null> {
  if (!supabase) return "Failide lisamiseks logi sisse.";
  const picked = await DocumentPicker.getDocumentAsync({
    type: ["image/*", "application/pdf", "text/plain", "text/markdown"],
    multiple: true,
    copyToCacheDirectory: true,
  });
  if (picked.canceled) return null;

  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;
  if (!userId) return "Logi uuesti sisse.";
  // Teema peab enne pilves olemas olema.
  await flushSync();

  for (const asset of picked.assets) {
    const mime = guessMime(asset.name, asset.mimeType);
    if (!ALLOWED.includes(mime)) return `„${asset.name}": seda failitüüpi ei saa lisada. Sobivad pildid, PDF ja tekst.`;
    const body = await (await fetch(asset.uri)).arrayBuffer();
    if (body.byteLength > MAX_FILE_MB * 1024 * 1024) return `„${asset.name}" on liiga suur (max ${MAX_FILE_MB} MB).`;

    const id = newId();
    const path = `${userId}/${topicId}/${id}-${safeName(asset.name)}`;
    const up = await supabase.storage.from(BUCKET).upload(path, body, { contentType: mime });
    if (up.error) return `„${asset.name}" üleslaadimine ebaõnnestus. Proovi uuesti.`;
    const { error } = await supabase
      .from("materials")
      .insert({ id, topic_id: topicId, name: asset.name, path, mime, size: body.byteLength });
    if (error) {
      await supabase.storage.from(BUCKET).remove([path]);
      return `„${asset.name}" salvestamine ebaõnnestus. Proovi uuesti.`;
    }
  }
  return null;
}

export async function deleteMaterial(m: Material) {
  if (!supabase) return;
  await supabase.storage.from(BUCKET).remove([m.path]);
  await supabase.from("materials").delete().eq("id", m.id);
}

// Avab faili (lühiajalise privaatse lingiga).
export async function openMaterial(m: Material) {
  if (!supabase) return;
  const { data } = await supabase.storage.from(BUCKET).createSignedUrl(m.path, 60 * 10);
  if (!data?.signedUrl) return;
  if (Platform.OS === "web") window.open(data.signedUrl, "_blank");
  else await Linking.openURL(data.signedUrl);
}

export function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

// Ühe teema failid koos laadimise olekuga.
export function useMaterials(topicId: string | undefined) {
  const [items, setItems] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!topicId) return;
    try {
      setItems(await listMaterials(topicId));
      setError(null);
    } catch {
      setError("Faile ei saanud laadida.");
    } finally {
      setLoading(false);
    }
  }, [topicId]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { items, loading, error, reload, setError };
}
