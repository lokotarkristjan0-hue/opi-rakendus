// AI abiline teema lehel: materjali ülevaade + soovitused ja harjutustestide loomine.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { AppText, Button, Pill, Sticker } from "@/components/ui";
import { useStore } from "@/data/store";
import type { AiReview, Material } from "@/data/types";
import { aiReview, aiTest, useTests, type Basis, type Difficulty } from "@/features/ai/api";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

type Props = { topicId: string; color: string; soft: string; materials: Material[] };

const COUNTS = [3, 5, 10];
const DIFFICULTIES: Difficulty[] = ["lihtne", "keskmine", "raske"];
const BASES: Basis[] = ["faktid", "ylesanded"];

export function AiHelperSection({ topicId, color, soft, materials }: Props) {
  const addCard = useStore((s) => s.addCard);
  // Vaikimisi on kõik failid valitud; siin hoiame neid, mille õpilane välja jättis.
  const [excluded, setExcluded] = useState<Set<string>>(new Set());
  const selectedIds = materials.filter((m) => !excluded.has(m.id)).map((m) => m.id);

  const [review, setReview] = useState<AiReview | null>(null);
  const [added, setAdded] = useState<Set<number>>(new Set());
  const [reviewing, setReviewing] = useState(false);

  const [basis, setBasis] = useState<Basis>("faktid");
  const [count, setCount] = useState(5);
  const [difficulty, setDifficulty] = useState<Difficulty>("keskmine");
  const [making, setMaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const tests = useTests(topicId);

  const toggle = (id: string) =>
    setExcluded((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const runReview = async () => {
    setReviewing(true);
    setError(null);
    const r = await aiReview(topicId, selectedIds);
    setReviewing(false);
    if (r.error !== null) return setError(r.error);
    setReview(r.data);
    setAdded(new Set());
  };

  const addFact = (i: number) => {
    if (!review || added.has(i)) return;
    const f = review.faktid[i];
    addCard(topicId, f.kind, f.front, f.back);
    setAdded((s) => new Set(s).add(i));
  };

  const makeTest = async () => {
    setMaking(true);
    setError(null);
    const r = await aiTest(topicId, { materialIds: selectedIds, count, difficulty, basis });
    setMaking(false);
    if (r.error !== null) return setError(r.error);
    tests.reload();
    router.push({ pathname: "/test/[id]", params: { id: r.data.id } });
  };

  const busy = reviewing || making;

  return (
    <Sticker color={soft} style={{ gap: space.md }}>
      <View style={styles.row}>
        <Ionicons name="sparkles" size={18} color={colors.ink} />
        <AppText variant="heading">{t.ai.title}</AppText>
      </View>
      <AppText variant="small">{t.ai.hint}</AppText>

      {materials.length > 0 ? (
        <View style={{ gap: space.sm }}>
          <AppText variant="label">{t.ai.useFiles}</AppText>
          <View style={styles.pills}>
            {materials.map((m) => (
              <Pill key={m.id} label={m.name} selected={!excluded.has(m.id)} onPress={() => toggle(m.id)} color={color} />
            ))}
          </View>
          {selectedIds.length === 0 ? <AppText variant="small">{t.ai.noFiles}</AppText> : null}
        </View>
      ) : null}

      {/* 1) Ülevaade ja soovitused */}
      <Button
        title={reviewing ? t.ai.reviewing : t.ai.review}
        icon="search"
        onPress={runReview}
        loading={reviewing}
        disabled={busy}
        color={color}
      />

      {review ? (
        <View style={styles.box}>
          <AppText variant="label">{t.ai.summary}</AppText>
          <AppText variant="body">{review.kokkuvote}</AppText>
          <Bullets title={t.ai.strengths} items={review.tugevused} icon="checkmark-circle" tint={colors.mint} />
          <Bullets title={t.ai.suggestions} items={review.soovitused} icon="bulb" tint={colors.sun} />
          <Bullets title={t.ai.missing} items={review.puudu} icon="alert-circle" tint={colors.coral} />

          {review.faktid.length > 0 ? (
            <View style={{ gap: space.sm }}>
              <AppText variant="label">{t.ai.facts}</AppText>
              <AppText variant="small">{t.ai.factsHint}</AppText>
              {review.faktid.map((f, i) => (
                <View key={i} style={styles.fact}>
                  <View style={{ flex: 1, gap: 2 }}>
                    <AppText variant="small">{t.topic.kinds[f.kind]}</AppText>
                    <AppText variant="bodyBold">{f.front}</AppText>
                    <AppText variant="small">{f.back}</AppText>
                  </View>
                  <Button
                    small
                    kind={added.has(i) ? "ghost" : "secondary"}
                    title={added.has(i) ? t.ai.added : t.ai.addFact}
                    onPress={() => addFact(i)}
                    disabled={added.has(i)}
                  />
                </View>
              ))}
              {added.size < review.faktid.length ? (
                <Button small kind="secondary" icon="add" title={t.ai.addAll} onPress={() => review.faktid.forEach((_, i) => addFact(i))} />
              ) : null}
            </View>
          ) : null}
        </View>
      ) : null}

      {/* 2) Harjutustest */}
      <View style={[styles.box, { gap: space.md }]}>
        <AppText variant="heading">{t.ai.testTitle}</AppText>
        <AppText variant="small">{t.ai.testHint}</AppText>
        <View style={styles.pills}>
          {BASES.map((b) => (
            <Pill key={b} label={t.ai.basis[b]} selected={basis === b} onPress={() => setBasis(b)} color={color} />
          ))}
        </View>
        <View style={styles.pills}>
          <AppText variant="label" style={{ alignSelf: "center" }}>
            {t.ai.count}
          </AppText>
          {COUNTS.map((n) => (
            <Pill key={n} label={String(n)} selected={count === n} onPress={() => setCount(n)} color={color} />
          ))}
        </View>
        <View style={styles.pills}>
          {DIFFICULTIES.map((d) => (
            <Pill key={d} label={t.ai.difficulty[d]} selected={difficulty === d} onPress={() => setDifficulty(d)} color={color} />
          ))}
        </View>
        <Button
          title={making ? t.ai.making : t.ai.makeTest}
          icon="flash"
          onPress={makeTest}
          loading={making}
          disabled={busy}
          color={color}
        />

        {tests.items.length > 0 ? (
          <View style={{ gap: space.sm }}>
            <AppText variant="label">{t.ai.pastTests}</AppText>
            {tests.items.map((x) => (
              <Sticker
                key={x.id}
                shadow={2}
                onPress={() => router.push({ pathname: "/test/[id]", params: { id: x.id } })}
                style={styles.testRow}
              >
                <Ionicons name="clipboard-outline" size={20} color={colors.ink} />
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyBold">{x.title}</AppText>
                  <AppText variant="small">
                    {t.ai.questions(x.data.kysimused.length)} · {new Date(x.createdAt).toLocaleDateString("et-EE")}
                  </AppText>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.inkFaint} />
              </Sticker>
            ))}
          </View>
        ) : null}
      </View>

      {error ? (
        <AppText variant="small" color={colors.coral}>
          {error}
        </AppText>
      ) : null}
      <AppText variant="small">{t.ai.aiNote}</AppText>
    </Sticker>
  );
}

function Bullets({
  title,
  items,
  icon,
  tint,
}: {
  title: string;
  items: string[];
  icon: "checkmark-circle" | "bulb" | "alert-circle";
  tint: string;
}) {
  if (items.length === 0) return null;
  return (
    <View style={{ gap: space.xs }}>
      <AppText variant="label">{title}</AppText>
      {items.map((x, i) => (
        <View key={i} style={styles.bullet}>
          <Ionicons name={icon} size={16} color={tint} style={{ marginTop: 3 }} />
          <AppText variant="body" style={{ flex: 1 }}>
            {x}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  box: {
    gap: space.sm,
    padding: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.ink,
  },
  bullet: { flexDirection: "row", gap: space.sm },
  fact: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.line,
  },
  testRow: { flexDirection: "row", alignItems: "center", gap: space.md, padding: space.md },
});
