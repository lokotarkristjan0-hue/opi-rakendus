// Teema failid: lisa, ava, kustuta. Valitud failid lähevad AI abilisele kaasa.
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { confirmDelete } from "@/components/confirm";
import { AppText, Button, Sticker } from "@/components/ui";
import type { Material } from "@/data/types";
import { deleteMaterial, formatSize, openMaterial, pickAndUpload } from "@/features/materials/api";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

type Props = {
  topicId: string;
  color: string;
  items: Material[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  setError: (e: string | null) => void;
};

const iconFor = (mime: string) =>
  mime.startsWith("image/") ? "image-outline" : mime === "application/pdf" ? "document-outline" : "reader-outline";

export function MaterialsSection({ topicId, color, items, loading, error, reload, setError }: Props) {
  const [busy, setBusy] = useState(false);

  const add = async () => {
    setBusy(true);
    setError(null);
    try {
      const e = await pickAndUpload(topicId);
      if (e) setError(e);
    } catch {
      setError("Faili lisamine ebaõnnestus.");
    }
    await reload();
    setBusy(false);
  };

  return (
    <Sticker style={{ gap: space.md }}>
      <View style={styles.row}>
        <Ionicons name="folder-open" size={18} color={colors.ink} />
        <AppText variant="heading">{t.materials.title}</AppText>
      </View>
      <AppText variant="small">{t.materials.hint}</AppText>

      {!loading && items.length === 0 ? <AppText variant="small">{t.materials.empty}</AppText> : null}
      {items.map((m) => (
        <View key={m.id} style={styles.file}>
          <Ionicons name={iconFor(m.mime)} size={22} color={colors.ink} />
          <Pressable style={{ flex: 1 }} onPress={() => openMaterial(m)} accessibilityRole="link">
            <AppText variant="bodyBold" numberOfLines={1}>
              {m.name}
            </AppText>
            <AppText variant="small">{formatSize(m.size)}</AppText>
          </Pressable>
          <Pressable
            onPress={() =>
              confirmDelete(async () => {
                await deleteMaterial(m);
                await reload();
              })
            }
            accessibilityLabel={t.common.delete}
          >
            <Ionicons name="trash-outline" size={18} color={colors.inkFaint} />
          </Pressable>
        </View>
      ))}

      {error ? (
        <AppText variant="small" color={colors.coral}>
          {error}
        </AppText>
      ) : null}
      <Button
        title={busy ? t.materials.uploading : t.materials.add}
        icon="cloud-upload"
        kind="secondary"
        onPress={add}
        loading={busy}
      />
    </Sticker>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  file: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.line,
    backgroundColor: colors.background,
  },
});
