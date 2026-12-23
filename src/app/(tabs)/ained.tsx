import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { SheetLinks } from "@/components/formulas/SheetLinks";
import { AppText, Button, EmptyState, Input, Pill, ProgressRing, Screen, Sticker } from "@/components/ui";
import { cardsOfTopics, colorOf, mastery, useNow } from "@/data/selectors";
import { useStore } from "@/data/store";
import { requireAccount } from "@/features/account/gate";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

export default function AinedScreen() {
  const subjects = useStore((s) => s.subjects);
  const topics = useStore((s) => s.topics);
  const cards = useStore((s) => s.cards);
  const addSubject = useStore((s) => s.addSubject);
  const [name, setName] = useState("");
  const now = useNow();

  const existing = new Set(subjects.map((s) => s.name.toLowerCase()));
  const suggestions = t.subjects.suggestions.filter((s) => !existing.has(s.toLowerCase()));

  const add = (value: string) => {
    if (!value.trim()) return;
    requireAccount(
      "subject",
      () => {
        addSubject(value);
        setName("");
      },
      { kind: "subject", name: value },
    );
  };

  return (
    <Screen eyebrow={t.subjects.eyebrow} title={t.subjects.title}>
      <View style={styles.addRow}>
        <View style={{ flex: 1 }}>
          <Input
            value={name}
            onChangeText={setName}
            placeholder={t.subjects.newPlaceholder}
            onSubmitEditing={() => add(name)}
            returnKeyType="done"
          />
        </View>
        <Button title={t.common.add} icon="add" onPress={() => add(name)} disabled={!name.trim()} />
      </View>

      {suggestions.length > 0 ? (
        <View style={styles.pills}>
          {suggestions.map((s) => (
            <Pill key={s} label={`+ ${s}`} onPress={() => add(s)} />
          ))}
        </View>
      ) : null}

      {cards.length > 0 ? (
        <Sticker color={colors.sunSoft} onPress={() => router.push("/faktid")} style={styles.factsLink}>
          <Ionicons name="albums" size={24} color={colors.ink} />
          <View style={{ flex: 1 }}>
            <AppText variant="bodyBold">{t.facts.open}</AppText>
            <AppText variant="small">{t.facts.openHint}</AppText>
          </View>
          <AppText variant="small">{t.facts.count(cards.length)}</AppText>
          <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
        </Sticker>
      ) : null}
      <SheetLinks />

      {subjects.length === 0 ? (
        <EmptyState emoji="📚" title={t.subjects.empty} text={t.subjects.emptyText} />
      ) : (
        <View style={styles.grid}>
          {subjects.map((subject) => {
            const color = colorOf(subject);
            const subjectTopics = topics.filter((x) => x.subjectId === subject.id);
            const subjectCards = cardsOfTopics(cards, subjectTopics);
            return (
              <Sticker
                key={subject.id}
                color={color.soft}
                onPress={() => router.push({ pathname: "/aine/[id]", params: { id: subject.id } })}
                style={styles.card}
              >
                <View style={styles.cardTop}>
                  <View style={[styles.badge, { backgroundColor: color.main }]}>
                    <AppText variant="heading" color="#FFFFFF">
                      {subject.name.charAt(0).toUpperCase()}
                    </AppText>
                  </View>
                  <ProgressRing value={mastery(subjectCards, now)} size={56} stroke={7} color={color.main} />
                </View>
                <AppText variant="heading" numberOfLines={1}>
                  {subject.name}
                </AppText>
                <View style={styles.meta}>
                  <AppText variant="small">{t.subjects.topicsCount(subjectTopics.length)}</AppText>
                  <AppText variant="small">·</AppText>
                  <AppText variant="small">{t.subjects.cardsCount(subjectCards.length)}</AppText>
                  <Ionicons name="chevron-forward" size={16} color={colors.inkSoft} style={{ marginLeft: "auto" }} />
                </View>
              </Sticker>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  addRow: { flexDirection: "row", gap: space.sm, alignItems: "center" },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: space.lg },
  card: { flexGrow: 1, flexBasis: 280, gap: space.sm },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  factsLink: { flexDirection: "row", alignItems: "center", gap: space.md },
  meta: { flexDirection: "row", gap: space.xs, alignItems: "center" },
});
