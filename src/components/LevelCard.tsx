// Kasutaja tase (level) ja edenemine järgmise tasemeni.
import { StyleSheet, View } from "react-native";

import { AppText, Sticker } from "./ui";
import { levelInfo } from "@/features/progress/levels";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

export function levelName(level: number) {
  const names = t.levels.names;
  return names[Math.min(level, names.length) - 1];
}

export function LevelCard({ points }: { points: number }) {
  const info = levelInfo(points);
  return (
    <Sticker color={colors.skySoft} style={styles.card}>
      <View style={styles.badge}>
        <AppText variant="label" color="#FFFFFF" style={{ fontSize: 10 }}>
          LVL
        </AppText>
        <AppText variant="title" color="#FFFFFF" style={{ fontSize: 26, lineHeight: 28 }}>
          {info.level}
        </AppText>
      </View>
      <View style={{ flex: 1, gap: 6 }}>
        <View style={styles.row}>
          <AppText variant="heading">{levelName(info.level)}</AppText>
          <AppText variant="small" color={colors.ink}>
            {info.current} / {info.needed}
          </AppText>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${info.pct}%` }]} />
        </View>
        <AppText variant="small">{t.levels.toNext(info.toNext, info.level + 1)}</AppText>
      </View>
    </Sticker>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", gap: space.lg },
  badge: {
    width: 58,
    height: 58,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.sky,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-4deg" }],
  },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: space.sm },
  track: {
    height: 12,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  fill: { height: "100%", backgroundColor: colors.sky },
});
