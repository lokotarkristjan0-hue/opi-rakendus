// Iga ekraani raam: taust, kerimine, äärised ja maksimaalne laius suurel ekraanil.
import { router } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppText } from "./AppText";
import { colors, maxContentWidth, space } from "@/theme";

type Props = {
  children: ReactNode;
  title?: string;
  eyebrow?: string;
  back?: boolean;
  right?: ReactNode;
  scroll?: boolean;
};

export function Screen({ children, title, eyebrow, back, right, scroll = true }: Props) {
  const header =
    title || back ? (
      <View style={styles.header}>
        {back ? (
          <Pressable
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
            style={styles.back}
            accessibilityLabel="Tagasi"
          >
            <Ionicons name="arrow-back" size={22} color={colors.ink} />
          </Pressable>
        ) : null}
        <View style={{ flex: 1 }}>
          {eyebrow ? <AppText variant="label">{eyebrow}</AppText> : null}
          {title ? <AppText variant="title">{title}</AppText> : null}
        </View>
        {right}
      </View>
    ) : null;

  const content = (
    <View style={styles.inner}>
      {header}
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.scroll, { flex: 1, paddingBottom: space.xl }]}>{content}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingHorizontal: space.lg, paddingTop: space.lg, paddingBottom: 120, alignItems: "center" },
  inner: { width: "100%", maxWidth: maxContentWidth, gap: space.lg, flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: space.md, marginBottom: space.xs },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
});
