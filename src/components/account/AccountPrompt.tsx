// Teade „Salvestamiseks on vaja kontot". Avaneb, kui külaline tahab midagi oma lisada.
import { router } from "expo-router";
import { Modal, Pressable, StyleSheet, View } from "react-native";

import { AppText, Button, Sticker } from "@/components/ui";
import { dismissPrompt, keepPending, useAccountPrompt } from "@/features/account/gate";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

export function AccountPrompt() {
  const pending = useAccountPrompt((s) => s.pending);
  if (!pending) return null;

  const open = async (mode: "in" | "up") => {
    await keepPending();
    router.push({ pathname: "/login", params: { mode } });
  };

  return (
    <Modal transparent animationType="fade" onRequestClose={dismissPrompt}>
      <View style={styles.wrap}>
        <Pressable style={StyleSheet.absoluteFill} onPress={dismissPrompt} accessibilityLabel={t.guest.later} />
        <Sticker shadow={6} style={styles.card}>
          <AppText style={styles.emoji}>💾</AppText>
          <AppText variant="title" center>
            {t.guest.title}
          </AppText>
          <AppText variant="body" center>
            {t.guest.reasons[pending.reason]}
          </AppText>
          {pending.draft ? (
            <View style={styles.kept}>
              <AppText variant="small" color={colors.ink} center>
                {t.guest.draftKept}
              </AppText>
            </View>
          ) : null}
          <Button title={t.guest.create} icon="person-add" onPress={() => open("up")} />
          <Button title={t.guest.haveAccount} kind="secondary" onPress={() => open("in")} />
          <Button title={t.guest.later} kind="ghost" small onPress={dismissPrompt} />
        </Sticker>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: space.lg, backgroundColor: "rgba(30, 27, 46, 0.55)" },
  card: { width: "100%", maxWidth: 420, gap: space.md, padding: space.xl },
  emoji: { fontSize: 40, lineHeight: 48, textAlign: "center" },
  kept: { padding: space.md, borderRadius: 12, backgroundColor: colors.mintSoft },
});
