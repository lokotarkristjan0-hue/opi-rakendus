// Olümpiaadinurk: vali aine ja liigu mööda arengurada alusvõtetest eriteemadeni.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { Linking, Pressable, StyleSheet, View } from "react-native";

import { OlympiadSheetLink } from "@/components/formulas/SheetLinks";
import { AppText, Button, Pill, ProgressRing, Screen, Sticker } from "@/components/ui";
import { levelColors } from "@/components/olympiad/levelColors";
import { trackById, tracks } from "@/features/olympiad/content";
import { nextStep, solvedInStep, solvedInTrack, useOlympiad } from "@/features/olympiad/progress";
import type { PathStep, StepLevel, TrackId } from "@/features/olympiad/types";
import { t } from "@/i18n";
import { colors, radius, space, stickerShadow } from "@/theme";

const LEVELS: StepLevel[] = [0, 1, 2, 3, 4];

export default function OlumpiaadScreen() {
  const attempts = useOlympiad((s) => s.attempts);
  const [trackId, setTrackId] = useState<TrackId>("matemaatika");
  const track = trackById(trackId);
  const total = solvedInTrack(track, attempts);
  const next = nextStep(track, attempts);
  const firstRegular = track.steps.find((s) => s.level === 1);

  return (
    <Screen eyebrow={t.olympiad.eyebrow} title={t.olympiad.title}>
      <AppText variant="body">{t.olympiad.intro}</AppText>

      <View style={styles.pills}>
        {tracks.map((x) => (
          <Pill key={x.id} label={`${x.emoji} ${x.title}`} selected={x.id === trackId} onPress={() => setTrackId(x.id)} />
        ))}
      </View>

      <OlympiadSheetLink sheet={trackId} />

      <Sticker color={colors.sunSoft} style={styles.summary} onPress={next ? () => openStep(next.id) : undefined}>
        <ProgressRing value={total.pct} size={72} stroke={8} color={colors.primary} />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="label">{next ? (total.done > 0 ? t.olympiad.continue : t.olympiad.start) : track.title}</AppText>
          <AppText variant="heading">{next ? next.title : t.olympiad.trackDone}</AppText>
          <AppText variant="small">{t.olympiad.solvedOf(total.done, total.total)}</AppText>
        </View>
        {next ? <Ionicons name="arrow-forward" size={22} color={colors.ink} /> : null}
      </Sticker>

      {total.done === 0 && firstRegular ? (
        <Sticker style={{ gap: space.md }}>
          <View style={{ gap: space.xs }}>
            <AppText variant="bodyBold">{t.olympiad.newcomer.title}</AppText>
            <AppText variant="body">{t.olympiad.newcomer.text}</AppText>
          </View>
          <Button small kind="secondary" icon="play-skip-forward-outline" title={t.olympiad.newcomer.skip} onPress={() => openStep(firstRegular.id)} />
        </Sticker>
      ) : null}

      <AppText variant="small">🎒 {t.olympiad.gradeNote}</AppText>

      {LEVELS.map((level) => {
        const steps = track.steps.filter((s) => s.level === level);
        if (steps.length === 0) return null;
        return (
          <View key={level} style={{ gap: space.md }}>
            <View style={styles.levelHead}>
              <View style={[styles.levelBadge, { backgroundColor: levelColors[level].main }]}>
                <AppText variant="bodyBold" color="#FFFFFF">
                  {level}
                </AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="heading">{t.olympiad.levels[level].title}</AppText>
                <AppText variant="small">{t.olympiad.levels[level].text}</AppText>
              </View>
            </View>
            <View style={styles.path}>
              <View style={[styles.rail, { backgroundColor: levelColors[level].main }]} />
              {steps.map((step) => (
                <StepRow key={step.id} step={step} done={solvedInStep(step, attempts)} isNext={step.id === next?.id} />
              ))}
            </View>
          </View>
        );
      })}

      <Sticker style={{ gap: space.md }}>
        <View style={{ gap: 2 }}>
          <AppText variant="heading">{t.olympiad.resources}</AppText>
          <AppText variant="small">{t.olympiad.resourcesHint}</AppText>
        </View>
        {track.resources.map((r) => (
          <Pressable key={r.url} accessibilityRole="link" onPress={() => Linking.openURL(r.url)} style={styles.resource}>
            <View style={{ flex: 1 }}>
              <AppText variant="bodyBold">{r.title}</AppText>
              <AppText variant="small">{r.by}</AppText>
              <AppText variant="small">{r.note}</AppText>
            </View>
            <Ionicons name="open-outline" size={18} color={colors.inkSoft} />
          </Pressable>
        ))}
      </Sticker>
    </Screen>
  );
}

const openStep = (id: string) => router.push({ pathname: "/olumpiaad/samm/[id]", params: { id } });

function StepRow({ step, done, isNext }: { step: PathStep; done: number; isNext: boolean }) {
  const color = levelColors[step.level];
  const complete = done === step.problems.length;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${step.title}, ${t.olympiad.solvedOf(done, step.problems.length)}`}
      onPress={() => openStep(step.id)}
      style={styles.step}
    >
      <View style={[styles.node, { backgroundColor: complete ? color.main : isNext ? color.soft : colors.surface }, isNext && { boxShadow: stickerShadow(3) }]}>
        {complete ? <Ionicons name="checkmark" size={24} color="#FFFFFF" /> : <AppText style={styles.emoji}>{step.emoji}</AppText>}
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <AppText variant="bodyBold">{step.title}</AppText>
        <View style={styles.dots}>
          {step.problems.map((p, i) => (
            <View key={p.id} style={[styles.dot, i < done && { backgroundColor: color.main, borderColor: color.main }]} />
          ))}
          <AppText variant="small" style={{ marginLeft: space.xs }}>
            {t.olympiad.grade(step.grade)}
          </AppText>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
    </Pressable>
  );
}

const NODE = 52;
const styles = StyleSheet.create({
  pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  summary: { flexDirection: "row", alignItems: "center", gap: space.lg },
  levelHead: { flexDirection: "row", alignItems: "center", gap: space.md, marginTop: space.sm },
  levelBadge: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  path: { gap: space.lg },
  rail: { position: "absolute", left: NODE / 2 - 2, top: NODE / 2, bottom: NODE / 2, width: 4 },
  step: { flexDirection: "row", alignItems: "center", gap: space.md },
  node: {
    width: NODE,
    height: NODE,
    borderRadius: NODE / 2,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 22, lineHeight: 28 },
  dots: { flexDirection: "row", alignItems: "center", gap: 6 },
  dot: { width: 18, height: 6, borderRadius: 3, backgroundColor: colors.line },
  resource: { flexDirection: "row", alignItems: "center", gap: space.md, paddingTop: space.md, borderTopWidth: 2, borderTopColor: colors.line },
});
