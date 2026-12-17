import { StyleSheet, View } from "react-native";

import { AppText } from "./AppText";
import { colors, radius, space } from "@/theme";

type Props = { emoji: string; title: string; text: string };

export function EmptyState({ emoji, title, text }: Props) {
  return (
    <View style={styles.box}>
      <AppText style={styles.emoji}>{emoji}</AppText>
      <AppText variant="heading" center>
        {title}
      </AppText>
      <AppText variant="small" center>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    gap: space.sm,
    padding: space.xl,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.inkFaint,
    borderRadius: radius.lg,
  },
  emoji: { fontSize: 40, lineHeight: 48 },
});
