import { StyleSheet, Text, type TextProps } from "react-native";

import { colors, fonts } from "@/theme";

type Variant = "hero" | "title" | "heading" | "body" | "bodyBold" | "small" | "label";

type Props = TextProps & { variant?: Variant; color?: string; center?: boolean };

export function AppText({ variant = "body", color, center, style, ...rest }: Props) {
  return (
    <Text
      style={[styles[variant], color ? { color } : null, center ? styles.center : null, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  hero: { fontFamily: fonts.display, fontSize: 40, lineHeight: 44, color: colors.ink, letterSpacing: -1 },
  title: { fontFamily: fonts.display, fontSize: 30, lineHeight: 34, color: colors.ink, letterSpacing: -0.6 },
  heading: { fontFamily: fonts.displayMedium, fontSize: 20, lineHeight: 26, color: colors.ink },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23, color: colors.ink },
  bodyBold: { fontFamily: fonts.bodyBold, fontSize: 16, lineHeight: 23, color: colors.ink },
  small: { fontFamily: fonts.body, fontSize: 14, lineHeight: 19, color: colors.inkSoft },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: colors.inkSoft,
  },
  center: { textAlign: "center" },
});
