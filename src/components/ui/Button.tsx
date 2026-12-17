import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { AppText } from "./AppText";
import { colors, fonts, radius, space, stickerShadow } from "@/theme";

type Kind = "primary" | "secondary" | "ghost" | "danger";

type Props = {
  title: string;
  onPress: () => void;
  kind?: Kind;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  small?: boolean;
  color?: string; // eraldi värv (nt hindamisnupud)
};

export function Button({ title, onPress, kind = "primary", icon, disabled, loading, small, color }: Props) {
  const bg =
    color ?? (kind === "primary" ? colors.primary : kind === "danger" ? colors.coral : kind === "ghost" ? "transparent" : colors.surface);
  const fg = kind === "secondary" || kind === "ghost" ? colors.ink : "#FFFFFF";
  const hasShadow = kind !== "ghost" && !disabled;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        small && styles.small,
        { backgroundColor: bg, opacity: disabled ? 0.45 : 1 },
        kind === "ghost" && styles.ghost,
        hasShadow && { boxShadow: stickerShadow(3) },
        pressed && hasShadow && { transform: [{ translateX: 3 }, { translateY: 3 }], boxShadow: stickerShadow(0) },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.row}>
          {icon ? <Ionicons name={icon} size={small ? 16 : 20} color={fg} /> : null}
          <AppText style={[styles.text, small && styles.smallText, { color: fg }]}>{title}</AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: space.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  small: { paddingVertical: 8, paddingHorizontal: space.md, borderRadius: radius.sm },
  ghost: { borderColor: "transparent" },
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  text: { fontFamily: fonts.bodyBold, fontSize: 16 },
  smallText: { fontSize: 14 },
});
