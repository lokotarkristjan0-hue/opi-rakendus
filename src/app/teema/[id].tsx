import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { AiHelperSection } from "@/components/ai/AiHelperSection";
import { confirmDelete } from "@/components/confirm";
import { MaterialsSection } from "@/components/materials/MaterialsSection";
import { AppText, Button, EmptyState, Input, Pill, Screen, Sticker } from "@/components/ui";
import { colorOf, useNow } from "@/data/selectors";
import { useStore } from "@/data/store";
import type { CardKind } from "@/data/types";
import { useMaterials } from "@/features/materials/api";
import { recallChance } from "@/features/review/scheduler";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

const KINDS: CardKind[] = ["fakt", "moiste", "valem", "sona"];

export default function TeemaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const topic = useStore((s) => s.topics.find((x) => x.id === id));
  const subject = useStore((s) => s.subjects.find((x) => x.id === topic?.subjectId));
  const allCards = useStore((s) => s.cards);
  const updateNotes = useStore((s) => s.updateNotes);
  const addCard = useStore((s) => s.addCard);
  const deleteCard = useStore((s) => s.deleteCard);
  const deleteTopic = useStore((s) => s.deleteTopic);
  const now = useNow();
  const materials = useMaterials(id);

  const [kind, setKind] = useState<CardKind>("fakt");
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");

  if (!topic) {
    return (
      <Screen back>
        <EmptyState emoji="🤔" title="Teemat ei leitud" text="See teema võib olla kustutatud." />
      </Screen>
    );
  }

  const color = colorOf(subject);
  const cards = allCards.filter((c) => c.topicId === topic.id);
  const canAdd = front.trim().length > 0 && back.trim().length > 0;

  const add = () => {
    if (!canAdd) return;
    addCard(topic.id, kind, front, back);
    setFront("");
    setBack("");
  };

  return (
    <Screen back eyebrow={subject ? `${t.topic.eyebrow} · ${subject.name}` : t.topic.eyebrow} title={topic.name}>
      {/* Konspekt */}
      <Sticker color={color.soft} style={{ gap: space.sm }}>
        <View style={styles.row}>
          <Ionicons name="document-text" size={18} color={colors.ink} />
          <AppText variant="label">{t.topic.notes}</AppText>
          <AppText variant="small" style={{ marginLeft: "auto" }}>
            {topic.notes ? `✓ ${t.topic.saved}` : ""}
          </AppText>
        </View>
        <Input
          multiline
          value={topic.notes}
          onChangeText={(text) => updateNotes(topic.id, text)}
          placeholder={t.topic.notesPlaceholder}
          style={styles.notes}
        />
      </Sticker>

      {/* Failid ja AI abiline */}
      <MaterialsSection topicId={topic.id} color={color.main} {...materials} />
      <AiHelperSection topicId={topic.id} color={color.main} soft={color.soft} materials={materials.items} />

      {/* Uus kaart */}
      <View style={{ gap: space.sm }}>
        <AppText variant="label">{t.topic.cards}</AppText>
        <AppText variant="small">{t.topic.cardsHint}</AppText>
      </View>
      <Sticker style={{ gap: space.md }}>
        <AppText variant="heading">{t.topic.newCard}</AppText>
        <View style={styles.pills}>
          {KINDS.map((k) => (
            <Pill key={k} label={t.topic.kinds[k]} selected={kind === k} onPress={() => setKind(k)} color={color.main} />
          ))}
        </View>
        <Input label={t.topic.front} value={front} onChangeText={setFront} placeholder={t.topic.frontPlaceholder} />
        <Input
          label={t.topic.back}
          value={back}
          onChangeText={setBack}
          placeholder={t.topic.backPlaceholder}
          onSubmitEditing={add}
        />
        <Button title={t.topic.addCard} icon="add-circle" onPress={add} disabled={!canAdd} color={color.main} />
      </Sticker>

      {/* Kaardid */}
      {cards.length === 0 ? (
        <EmptyState emoji="🃏" title={t.topic.noCards} text={t.topic.noCardsText} />
      ) : (
        <View style={{ gap: space.md }}>
          {[...cards].reverse().map((card) => {
            const isNew = card.fsrs.reps === 0;
            const pct = Math.round(recallChance(card, now) * 100);
            return (
              <View key={card.id} style={styles.card}>
                <View style={[styles.kind, { backgroundColor: color.soft }]}>
                  <AppText variant="label" color={colors.ink}>
                    {t.topic.kinds[card.kind]}
                  </AppText>
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <AppText variant="bodyBold">{card.front}</AppText>
                  <AppText variant="small">{card.back}</AppText>
                </View>
                <View style={{ alignItems: "flex-end", gap: space.xs }}>
                  <AppText variant="small" color={isNew ? colors.primary : pct >= 80 ? colors.mint : colors.coral}>
                    {isNew ? t.topic.newBadge : t.topic.recall(pct)}
                  </AppText>
                  <Pressable onPress={() => confirmDelete(() => deleteCard(card.id))} accessibilityLabel={t.common.delete}>
                    <Ionicons name="trash-outline" size={18} color={colors.inkFaint} />
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>
      )}

      <View style={{ marginTop: space.xl }}>
        <Button
          kind="ghost"
          icon="trash-outline"
          title={t.topic.deleteTopic}
          onPress={() =>
            confirmDelete(() => {
              deleteTopic(topic.id);
              router.back();
            })
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  notes: { minHeight: 200, borderColor: colors.ink },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  card: {
    flexDirection: "row",
    gap: space.md,
    alignItems: "flex-start",
    padding: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.line,
  },
  kind: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
});
