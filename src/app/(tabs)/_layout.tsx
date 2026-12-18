// Alumine menüü kolme põhiekraaniga.
import Ionicons from "@expo/vector-icons/Ionicons";
import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from "expo-router/ui";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText } from "@/components/ui";
import { t } from "@/i18n";
import { colors, fonts, radius, space, stickerShadow } from "@/theme";

type IconName = keyof typeof Ionicons.glyphMap;

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />
      <TabList asChild>
        <View style={StyleSheet.flatten([styles.bar, { bottom: Math.max(insets.bottom, space.md) }])}>
            <TabTrigger name="index" href="/" asChild>
              <TabButton icon="sunny" label={t.tabs.today} />
            </TabTrigger>
            <TabTrigger name="ained" href="/ained" asChild>
              <TabButton icon="library" label={t.tabs.subjects} />
            </TabTrigger>
            <TabTrigger name="tood" href="/tood" asChild>
              <TabButton icon="calendar" label={t.tabs.exams} />
            </TabTrigger>
            <TabTrigger name="grupid" href="/grupid" asChild>
              <TabButton icon="people" label={t.tabs.groups} />
            </TabTrigger>
        </View>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, "ref"> &
  Pick<ComponentProps<typeof Pressable>, "ref"> & { icon: IconName; label: string };

function TabButton({ icon, label, isFocused, ...props }: TabButtonProps) {
  return (
    // Kitsal ekraanil mahuvad neli nuppu ära, kui silti näitame ainult valitud nupul.
    <Pressable {...props} accessibilityLabel={label} style={[styles.tab, isFocused && styles.tabActive]}>
      <Ionicons name={isFocused ? icon : (`${icon}-outline` as IconName)} size={20} color={isFocused ? "#FFFFFF" : colors.ink} />
      {isFocused ? <AppText style={[styles.tabText, { color: "#FFFFFF" }]}>{label}</AppText> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    alignSelf: "center",
    flexDirection: "row",
    gap: space.xs,
    padding: 6,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    boxShadow: stickerShadow(4),
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: { fontFamily: fonts.bodyBold, fontSize: 14 },
});
