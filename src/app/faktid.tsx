// „Minu faktid": kõik õpilase faktikaardid ühes kohas, otsingu ja filtritega.
// Valitud faktid saab alla laadida PDF-failina.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";

import { AppText, Button, EmptyState, Input, Pill, Screen, Sticker } from "@/components/ui";
import { colorOf, useNow } from "@/data/selectors";
import { useStore } from "@/data/store";
import type { CardKind } from "@/data/types";
import { downloadPdf } from "@/features/facts/download";
import { groupFacts } from "@/features/facts/group";
import { factsHtml } from "@/features/facts/pdfHtml";
import { recallChance } from "@/features/review/scheduler";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

const KINDS: CardKind[] = ["fakt", "moiste", "valem", "sona"];

export default function FaktidScreen() {
  const params = useLocalSearchParams<{ aine?: string }>();
  const subjects = useStore((s) => s.subjects);
  const topics = useStore((s) => s.topics);
  const cards = useStore((s) => s.cards);
  const now = useNow();

  const [subjectId, setSubjectId] = useState<string | null>(params.aine ?? null);
  const [kind, setKind] = useState<CardKind | null>(null);
  const [query, setQuery] = useState("");
  const [hideAnswers, setHideAnswers] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const groups = groupFacts(subjects, topics, cards, { subjectId, kind, query });
  const total = groups.reduce((n, g) => n + g.count, 0);

  const download = async () => {
    setError("");
    setBusy(true);
    try {
      const html = factsHtml(groups, { hideAnswers, date: new Date() });
      const subjectName = subjects.find((s) => s.id === subjectId)?.name;
      const fileName = subjectName ? `${t.facts.fileName}-${subjectName}` : t.facts.fileName;
      await downloadPdf(html, fileName);
    } catch {
      setError(t.facts.error);
    } finally {
      setBusy(false);
    }
  };

  if (cards.length === 0) {
    return (
      <Screen back eyebrow={t.facts.eyebrow} title={t.facts.title}>
        <EmptyState emoji="🃏" title={t.facts.empty} text={t.facts.emptyText} />
      </Screen>
    );
  }

  return (
    <Screen back eyebrow={t.facts.eyebrow} title={t.facts.title}>
      <Input value={query} onChangeText={setQuery} placeholder={t.facts.search} returnKeyType="search" />

      <View style={styles.pills}>
        <Pill label={t.facts.allSubjects} selected={subjectId === null} onPress={() => setSubjectId(null)} />
        {subjects.map((s) => (
          <Pill
            key={s.id}
            label={s.name}
            selected={subjectId === s.id}
            color={colorOf(s).main}
            onPress={() => setSubjectId(subjectId === s.id ? null : s.id)}
          />
        ))}
      </View>
      <View style={styles.pills}>
        <Pill label={t.facts.allKinds} selected={kind === null} onPress={() => setKind(null)} color={colors.ink} />
        {KINDS.map((k) => (
          <Pill
            key={k}
            label={t.topic.kinds[k]}
            selected={kind === k}
            color={colors.ink}
            onPress={() => setKind(kind === k ? null : k)}
          />
        ))}
      </View>

      {/* PDF allalaadimine */}
      <Sticker color={colors.sunSoft} style={{ gap: space.md }}>
        <View style={styles.row}>
          <Ionicons name="document-text" size={22} color={colors.ink} />
          <AppText variant="bodyBold" style={{ flex: 1 }}>
            {t.facts.count(total)}
          </AppText>
        </View>
        <Pressable style={styles.row} onPress={() => setHideAnswers(!hideAnswers)} accessibilityRole="checkbox" accessibilityState={{ checked: hideAnswers }}>
          <Ionicons name={hideAnswers ? "checkbox" : "square-outline"} size={22} color={colors.ink} />
          <AppText>{t.facts.hideAnswers}</AppText>
        </Pressable>
        <Button
          title={busy ? t.facts.downloading : t.facts.download}
          icon="download-outline"
          onPress={download}
          loading={busy}
          disabled={total === 0}
        />
        {Platform.OS === "web" ? <AppText variant="small">{t.facts.webHint}</AppText> : null}
        {error ? <AppText variant="small" color={colors.coral}>{error}</AppText> : null}
      </Sticker>

      {total === 0 ? (
        <EmptyState emoji="🔍" title={t.facts.noMatch} text={t.facts.noMatchText} />
      ) : (
        groups.map((g) => {
          const color = colorOf(g.subject);
          return (
            <View key={g.subject.id} style={{ gap: space.md }}>
              <View style={styles.row}>
                <View style={[styles.dot, { backgroundColor: color.main }]} />
                <AppText variant="heading" style={{ flex: 1 }}>
                  {g.subject.name}
                </AppText>
                <AppText variant="small">{t.facts.count(g.count)}</AppText>
              </View>
              {g.topics.map((tg) => (
                <View key={tg.topic.id} style={{ gap: space.sm }}>
                  <Pressable
                    style={styles.row}
                    onPress={() => router.push({ pathname: "/teema/[id]", params: { id: tg.topic.id } })}
                  >
                    <AppText variant="label">{tg.topic.name}</AppText>
                    <Ionicons name="chevron-forward" size={14} color={colors.inkSoft} />
                  </Pressable>
                  {tg.cards.map((card) => {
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
                        <AppText variant="small" color={isNew ? colors.primary : pct >= 80 ? colors.mint : colors.coral}>
                          {isNew ? t.topic.newBadge : t.topic.recall(pct)}
                        </AppText>
                      </View>
                    );
                  })}
                </View>
              ))}
            </View>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  dot: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: colors.ink },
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
