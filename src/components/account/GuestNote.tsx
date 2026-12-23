// Väike märkus külalisele: edenemine on praegu ainult selles seadmes.
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import { AppText, Button } from "@/components/ui";
import { useIsGuest } from "@/features/account/gate";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

export function GuestNote() {
  if (!useIsGuest()) return null;
  return (
    <View style={styles.box}>
      <AppText variant="small" color={colors.ink} style={{ flex: 1 }}>
        {t.guest.deviceOnly}
      </AppText>
      <Button small kind="secondary" title={t.auth.signUp} onPress={() => router.push({ pathname: "/login", params: { mode: "up" } })} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
});
