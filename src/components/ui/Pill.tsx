import { Pressable, StyleSheet } from "react-native";

import { AppText } from "./AppText";
import { colors, fonts, radius, space } from "@/theme";

type Props = { label: string; selected?: boolean; onPress?: () => void; color?: string };

export function Pill({ label, selected, onPress, color = colors.primary }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={[styles.pill, selected ? { backgroundColor: color, borderColor: colors.ink } : null]}
    >
      <AppText style={[styles.text, { color: selected ? "#FFFFFF" : colors.ink }]}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderWidth: 2,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: space.md,
  },
  text: { fontFamily: fonts.bodyBold, fontSize: 14 },
});
