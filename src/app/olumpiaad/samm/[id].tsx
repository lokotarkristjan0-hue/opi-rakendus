// Arenguraja üks samm: põhiloogika, millal seda kasutada, näide ja ülesanded.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Linking, Pressable, StyleSheet, View } from "react-native";

import { levelColors } from "@/components/olympiad/levelColors";
import { AppText, Button, EmptyState, Screen, Sticker } from "@/components/ui";
import { findStep, roundsFor, type StepRef } from "@/features/olympiad/content";
import { useOlympiad, type Attempt } from "@/features/olympiad/progress";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

export default function SammScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const ref = findStep(id);
  if (!ref) {
    return (
      <Screen back title={t.olympiad.title}>
        <EmptyState emoji="🤔" title={t.olympiad.step.notFound} text="" />
      </Screen>
    );
  }
  return <Step key={id} {...ref} />;
}

const statusOf = (a: Attempt | undefined) => a?.status ?? "uus";
const statusIcon = {
  uus: { name: "ellipse-outline", color: colors.inkFaint },
  pooleli: { name: "create-outline", color: colors.primary },
  lahendatud: { name: "checkmark-circle", color: colors.mint },
  vaadatud: { name: "eye-outline", color: colors.inkSoft },
} as const;

function Step({ track, step, index }: StepRef) {
  const attempts = useOlympiad((s) => s.attempts);
  const [showExample, setShowExample] = useState(false);
  const color = levelColors[step.level];
  const rounds = roundsFor(step.id);
  const next = track.steps[index + 1];

  return (
    <Screen back eyebrow={`${track.title} · ${t.olympiad.levels[step.level].title}`} title={`${step.emoji} ${step.title}`}>
      <Sticker color={color.soft} style={{ gap: space.md }}>
        <View style={{ gap: space.xs }}>
          <AppText variant="label">{t.olympiad.step.idea}</AppText>
          <AppText variant="body">{step.idea}</AppText>
        </View>
        <View style={{ gap: space.xs }}>
          <AppText variant="label">{t.olympiad.step.when}</AppText>
          <AppText variant="body">{step.when}</AppText>
        </View>
        <View style={{ gap: space.xs }}>
          <AppText variant="label">{t.olympiad.step.needs}</AppText>
          <AppText variant="body">
            🎒 {t.olympiad.grade(step.grade)}: {step.needs}.
          </AppText>
        </View>
        {step.frequency ? <AppText variant="small">📊 {step.frequency}</AppText> : null}
      </Sticker>

      <Sticker style={{ gap: space.md }}>
        <AppText variant="label">{t.olympiad.step.example}</AppText>
        <AppText variant="bodyBold">{step.example.q}</AppText>
        {showExample ? (
          <AppText variant="body">{step.example.a}</AppText>
        ) : (
          <Button small kind="secondary" icon="eye-outline" title={t.olympiad.step.showExample} onPress={() => setShowExample(true)} />
        )}
      </Sticker>

      <AppText variant="heading">{t.olympiad.step.problems}</AppText>
      {step.problems.map((p, i) => {
        const status = statusOf(attempts[p.id]);
        return (
          <Sticker
            key={p.id}
            style={styles.problem}
            onPress={() => router.push({ pathname: "/olumpiaad/ylesanne/[id]", params: { id: p.id } })}
          >
            <Ionicons name={statusIcon[status].name} size={26} color={statusIcon[status].color} />
            <View style={{ flex: 1 }}>
              <AppText variant="bodyBold">{p.title}</AppText>
              <AppText variant="small">
                {t.olympiad.difficulty[i]} · {t.olympiad.status[status]}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
          </Sticker>
        );
      })}

      {rounds.length > 0 ? (
        <Sticker style={{ gap: space.md }}>
          <View style={{ gap: 2 }}>
            <AppText variant="heading">{t.olympiad.step.rounds}</AppText>
            <AppText variant="small">{t.olympiad.step.roundsHint}</AppText>
          </View>
          {rounds.map((r) => (
            <Pressable key={r.url} accessibilityRole="link" onPress={() => Linking.openURL(r.url)} style={styles.round}>
              <View style={{ flex: 1 }}>
                <AppText variant="bodyBold">{r.round}</AppText>
                <AppText variant="small">{r.which}</AppText>
              </View>
              <Ionicons name="open-outline" size={18} color={colors.inkSoft} />
            </Pressable>
          ))}
        </Sticker>
      ) : null}

      {next ? (
        <Button
          kind="secondary"
          icon="arrow-forward"
          title={`${t.olympiad.step.next}: ${next.title}`}
          onPress={() => router.replace({ pathname: "/olumpiaad/samm/[id]", params: { id: next.id } })}
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  problem: { flexDirection: "row", alignItems: "center", gap: space.md },
  round: { flexDirection: "row", alignItems: "center", gap: space.md, paddingTop: space.md, borderTopWidth: 2, borderTopColor: colors.line },
});
