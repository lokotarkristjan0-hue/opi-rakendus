// „Kleebis": valge pind, tume kontuur ja kõva vari. Kogu rakenduse põhikaart.
import { Pressable, StyleSheet, View, type ViewProps, type ViewStyle } from "react-native";

import { colors, radius, space, stickerShadow } from "@/theme";

type Props = ViewProps & {
  color?: string; // taustavärv
  onPress?: () => void;
  padded?: boolean;
  shadow?: number;
};

export function Sticker({ color = colors.surface, onPress, padded = true, shadow = 4, style, children, ...rest }: Props) {
  const base: ViewStyle[] = [
    styles.base,
    { backgroundColor: color, boxShadow: stickerShadow(shadow) },
    padded ? styles.padded : {},
  ];
  if (!onPress) {
    return (
      <View style={[...base, style as ViewStyle]} {...rest}>
        {children}
      </View>
    );
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
        ...base,
        hovered && { transform: [{ translateX: -1 }, { translateY: -1 }], boxShadow: stickerShadow(shadow + 1) },
        pressed && { transform: [{ translateX: shadow }, { translateY: shadow }], boxShadow: stickerShadow(0) },
        style as ViewStyle,
      ]}
      {...rest}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: radius.lg,
  },
  padded: { padding: space.lg },
});
