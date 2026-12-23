import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { confirmDelete } from "@/components/confirm";
import { SheetLink } from "@/components/formulas/SheetLinks";
import { SubjectOverview } from "@/components/overview/SubjectOverview";
import { AppText, Button, EmptyState, Input, Screen, Sticker } from "@/components/ui";
import { colorOf, mastery, useNow } from "@/data/selectors";
import { useStore } from "@/data/store";
import { sheetForSubject } from "@/features/formulas/content";
import { topicStars } from "@/features/progress/levels";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

export default function AineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const subject = useStore((s) => s.subjects.find((x) => x.id === id));
  const allTopics = useStore((s) => s.topics);
  const cards = useStore((s) => s.cards);
  const addTopic = useStore((s) => s.addTopic);
  const deleteSubject = useStore((s) => s.deleteSubject);
  const [name, setName] = useState("");
  const now = useNow();

  if (!subject) {
    return (
      <Screen back>
        <EmptyState emoji="🤔" title="Ainet ei leitud" text="See aine võib olla kustutatud." />
      </Screen>
    );
  }

  const color = colorOf(subject);
  const sheet = sheetForSubject(subject.name);
  const topics = allTopics.filter((x) => x.subjectId === subject.id);

  const add = () => {
    if (!name.trim()) return;
    const topicId = addTopic(subject.id, name);
    setName("");
    router.push({ pathname: "/teema/[id]", params: { id: topicId } });
  };

  return (
    <Screen back eyebrow={t.subject.eyebrow} title={subject.name}>
      <View style={[styles.stripe, { backgroundColor: color.main }]} />

      {sheet ? <SheetLink sheet={sheet} /> : null}

      <AppText variant="label">{t.subject.topics}</AppText>
      <View style={styles.addRow}>
        <View style={{ flex: 1 }}>
          <Input value={name} onChangeText={setName} placeholder={t.subject.newTopicPlaceholder} onSubmitEditing={add} />
        </View>
        <Button title={t.common.add} icon="add" onPress={add} disabled={!name.trim()} color={color.main} />
      </View>

      {topics.length === 0 ? (
        <EmptyState emoji="✏️" title={t.subject.empty} text={t.subject.emptyText} />
      ) : (
        <View style={{ gap: space.md }}>
          {topics.map((topic, index) => {
            const topicCards = cards.filter((c) => c.topicId === topic.id);
            const m = mastery(topicCards, now);
            const stars = topicStars(m, topicCards.length);
            return (
              <Sticker
                key={topic.id}
                onPress={() => router.push({ pathname: "/teema/[id]", params: { id: topic.id } })}
                style={styles.topic}
                shadow={3}
              >
                <View style={[styles.num, { backgroundColor: color.soft }]}>
                  <AppText variant="bodyBold">{index + 1}</AppText>
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <AppText variant="bodyBold" numberOfLines={1}>
                    {topic.name}
                  </AppText>
                  <AppText variant="small">
                    {t.subjects.cardsCount(topicCards.length)}
                    {m != null ? ` · ${m}% ${t.subject.mastery}` : ""}
                  </AppText>
                </View>
                <View style={styles.stars} accessibilityLabel={t.levels.stars(stars)}>
                  {[1, 2, 3].map((n) => (
                    <Ionicons
                      key={n}
                      name={n <= stars ? "star" : "star-outline"}
                      size={18}
                      color={n <= stars ? colors.sun : colors.inkFaint}
                    />
                  ))}
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
              </Sticker>
            );
          })}
        </View>
      )}

      {topics.some((tp) => cards.some((c) => c.topicId === tp.id)) ? (
        <Button
          kind="secondary"
          icon="albums-outline"
          title={t.facts.subjectLink}
          onPress={() => router.push({ pathname: "/faktid", params: { aine: subject.id } })}
        />
      ) : null}

      <View style={{ marginTop: space.lg }}>
        <SubjectOverview subject={subject} accent={color} now={now} />
      </View>

      <View style={{ marginTop: space.xl }}>
        <Button
          kind="ghost"
          icon="trash-outline"
          title={t.subject.deleteSubject}
          onPress={() =>
            confirmDelete(() => {
              deleteSubject(subject.id);
              router.back();
            })
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stripe: { height: 8, borderRadius: radius.pill, borderWidth: 2, borderColor: colors.ink },
  addRow: { flexDirection: "row", gap: space.sm, alignItems: "center" },
  topic: { flexDirection: "row", alignItems: "center", gap: space.md, paddingVertical: space.md },
  num: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  stars: { flexDirection: "row", gap: 1 },
});
