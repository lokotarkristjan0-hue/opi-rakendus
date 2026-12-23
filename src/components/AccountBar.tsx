// Avalehe ülaosas: sünkroonimise olek ja väljalogimine, külalisel sisselogimine.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Alert, Platform, Pressable, StyleSheet, View } from "react-native";

import { AppText } from "./ui";
import { signOut, useSession } from "@/features/auth/session";
import { useSyncStatus } from "@/features/sync/sync";
import { t } from "@/i18n";
import { cloudEnabled } from "@/lib/supabase";
import { colors, radius, space } from "@/theme";

export function AccountBar() {
  const { session } = useSession();
  const status = useSyncStatus((s) => s.status);
  if (!cloudEnabled) return null;
  if (!session) {
    return (
      <View style={styles.row}>
        <AppText variant="small" style={{ flexShrink: 1 }}>
          {t.guest.browsing}
        </AppText>
        <Pressable onPress={() => router.push("/login")} style={styles.button} accessibilityRole="button">
          <Ionicons name="log-in-outline" size={16} color={colors.ink} />
          <AppText variant="small" color={colors.ink}>
            {t.auth.signIn}
          </AppText>
        </Pressable>
      </View>
    );
  }

  const confirmSignOut = () => {
    if (Platform.OS === "web") {
      if (window.confirm(t.auth.signOutConfirm)) signOut();
      return;
    }
    Alert.alert(t.auth.signOut, t.auth.signOutConfirm, [
      { text: t.common.cancel, style: "cancel" },
      { text: t.auth.signOut, onPress: () => signOut() },
    ]);
  };

  const icon = status === "error" ? "cloud-offline" : status === "saved" ? "cloud-done" : "cloud-upload";
  return (
    <View style={styles.row}>
      <View style={styles.status}>
        <Ionicons name={icon} size={16} color={status === "error" ? colors.coral : colors.inkSoft} />
        <AppText variant="small" numberOfLines={1} style={{ flexShrink: 1 }}>
          {t.auth.sync[status] || session.user.email}
        </AppText>
      </View>
      <Pressable onPress={confirmSignOut} style={styles.button} accessibilityLabel={t.auth.signOut}>
        <Ionicons name="log-out-outline" size={16} color={colors.ink} />
        <AppText variant="small" color={colors.ink}>
          {t.auth.signOut}
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.md },
  status: { flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 1 },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: space.md,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.line,
  },
});
