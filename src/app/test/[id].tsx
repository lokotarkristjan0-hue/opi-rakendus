// Harjutustest: üks küsimus korraga. Õpilane valib ise, kas vaatab vihjet või kohe vastust.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { confirmDelete } from "@/components/confirm";
import { AppText, Button, EmptyState, Input, Screen, Sticker } from "@/components/ui";
import { colorOf } from "@/data/selectors";
import { useStore } from "@/data/store";
import type { PracticeTest } from "@/data/types";
import { deleteTest, getTest } from "@/features/ai/api";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

type Answer = { ok: boolean; usedHint: boolean };

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export default function TestScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [test, setTest] = useState<PracticeTest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    getTest(id).then((x) => {
      if (!alive) return;
      setTest(x);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [id]);

  if (loading) {
    return (
      <Screen back title={t.test.title}>
        <AppText variant="small">{t.test.loading}</AppText>
      </Screen>
    );
  }
  if (!test || test.data.kysimused.length === 0) {
    return (
      <Screen back title={t.test.title}>
        <EmptyState emoji="🤔" title={t.test.notFound} text="" />
      </Screen>
    );
  }
  return <TestRunner key={test.id} test={test} />;
}

function TestRunner({ test }: { test: PracticeTest }) {
  const topic = useStore((s) => s.topics.find((x) => x.id === test.topicId));
  const subject = useStore((s) => s.subjects.find((x) => x.id === topic?.subjectId));
  const addCard = useStore((s) => s.addCard);
  const color = colorOf(subject);
  const questions = test.data.kysimused;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [savedCards, setSavedCards] = useState<Set<number>>(new Set());

  const q = questions[index];
  const finished = index >= questions.length;
  const answered = answers.length > index;

  const resetQuestion = () => {
    setShowHint(false);
    setRevealed(false);
    setPicked(null);
    setTyped("");
  };

  const record = (ok: boolean) => setAnswers((a) => [...a, { ok, usedHint: showHint }]);

  const pick = (option: string) => {
    if (revealed) return;
    setPicked(option);
    setRevealed(true);
    record(same(option, q.oige));
  };

  const next = () => {
    resetQuestion();
    setIndex((i) => i + 1);
  };

  const restart = () => {
    resetQuestion();
    setAnswers([]);
    setIndex(0);
  };

  const saveCard = () => {
    if (!topic || savedCards.has(index)) return;
    addCard(topic.id, "fakt", q.kysimus, q.oige);
    setSavedCards((s) => new Set(s).add(index));
  };

  const back = () => (router.canGoBack() ? router.back() : router.replace("/"));

  if (finished) {
    const ok = answers.filter((a) => a.ok).length;
    const hints = answers.filter((a) => a.usedHint).length;
    return (
      <Screen back eyebrow={test.title} title={t.test.doneTitle}>
        <Sticker color={color.soft} style={{ gap: space.sm, alignItems: "center" }}>
          <AppText style={{ fontSize: 48, lineHeight: 60 }}>{ok === questions.length ? "🏆" : ok >= questions.length / 2 ? "💪" : "🌱"}</AppText>
          <AppText variant="title" center>
            {t.test.score(ok, questions.length)}
          </AppText>
          <AppText variant="small" center>
            {t.test.hintsUsed(hints)}
          </AppText>
        </Sticker>
        {test.data.kokkuvote.length > 0 ? (
          <Sticker style={{ gap: space.sm }}>
            <AppText variant="heading">{t.test.takeaways}</AppText>
            {test.data.kokkuvote.map((x, i) => (
              <View key={i} style={styles.bullet}>
                <Ionicons name="star" size={16} color={colors.sun} style={{ marginTop: 3 }} />
                <AppText variant="body" style={{ flex: 1 }}>
                  {x}
                </AppText>
              </View>
            ))}
          </Sticker>
        ) : null}
        <Button title={t.test.retry} icon="refresh" onPress={restart} color={color.main} />
        <Button title={t.test.back} kind="secondary" onPress={back} />
        <Button
          kind="ghost"
          icon="trash-outline"
          title={t.test.delete}
          onPress={() =>
            confirmDelete(async () => {
              await deleteTest(test.id);
              back();
            })
          }
        />
      </Screen>
    );
  }

  const isChoice = q.tyyp === "valik" && q.valikud.length > 0;
  const lastAnswer = answered ? answers[index] : null;

  return (
    <Screen back eyebrow={`${test.title} · ${t.test.progress(index + 1, questions.length)}`} title={t.test.types[q.tyyp]}>
      <View style={styles.progress}>
        <View style={[styles.progressFill, { width: `${(index / questions.length) * 100}%`, backgroundColor: color.main }]} />
      </View>

      <Sticker style={{ gap: space.md }}>
        <AppText variant="heading">{q.kysimus}</AppText>

        {isChoice ? (
          <View style={{ gap: space.sm }}>
            {q.valikud.map((option, i) => {
              const isRight = revealed && same(option, q.oige);
              const isWrongPick = revealed && picked === option && !isRight;
              return (
                <Pressable
                  key={i}
                  onPress={() => pick(option)}
                  disabled={revealed}
                  style={[
                    styles.option,
                    isRight && { backgroundColor: colors.mintSoft, borderColor: colors.mint },
                    isWrongPick && { backgroundColor: colors.coralSoft, borderColor: colors.coral },
                  ]}
                >
                  <AppText variant="bodyBold">{String.fromCharCode(65 + i)}.</AppText>
                  <AppText variant="body" style={{ flex: 1 }}>
                    {option}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        ) : (
          <Input
            label={t.test.yourAnswer}
            value={typed}
            onChangeText={setTyped}
            placeholder={t.test.answerPlaceholder}
            multiline={q.tyyp === "ylesanne"}
            editable={!revealed}
          />
        )}

        {showHint ? (
          <View style={[styles.note, { backgroundColor: colors.sunSoft }]}>
            <AppText variant="label">💡 {t.test.hintLabel}</AppText>
            <AppText variant="body">{q.vihje}</AppText>
          </View>
        ) : null}

        {!revealed ? (
          <View style={styles.actions}>
            {!showHint ? (
              <View style={{ flex: 1 }}>
                <Button title={t.test.hint} icon="bulb-outline" kind="secondary" onPress={() => setShowHint(true)} />
              </View>
            ) : null}
            {!isChoice ? (
              <View style={{ flex: 1 }}>
                <Button title={t.test.answer} icon="eye-outline" onPress={() => setRevealed(true)} color={color.main} />
              </View>
            ) : null}
          </View>
        ) : null}

        {revealed ? (
          <View style={{ gap: space.md }}>
            {isChoice ? (
              <AppText variant="heading" color={lastAnswer?.ok ? colors.mint : colors.coral}>
                {lastAnswer?.ok ? t.test.correct : t.test.wrong}
              </AppText>
            ) : null}
            <View style={[styles.note, { backgroundColor: colors.mintSoft }]}>
              <AppText variant="label">{t.test.answerLabel}</AppText>
              <AppText variant="bodyBold">{q.oige}</AppText>
            </View>
            {q.selgitus ? (
              <View style={[styles.note, { backgroundColor: colors.background }]}>
                <AppText variant="label">{t.test.explanation}</AppText>
                <AppText variant="body">{q.selgitus}</AppText>
              </View>
            ) : null}

            {!isChoice && !answered ? (
              <View style={{ gap: space.sm }}>
                <AppText variant="label">{t.test.selfCheck}</AppText>
                <View style={styles.actions}>
                  <View style={{ flex: 1 }}>
                    <Button title={t.test.missed} onPress={() => record(false)} color={colors.coral} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Button title={t.test.gotIt} onPress={() => record(true)} color={colors.mint} />
                  </View>
                </View>
              </View>
            ) : null}

            {answered ? (
              <View style={{ gap: space.sm }}>
                <Button
                  small
                  kind={savedCards.has(index) ? "ghost" : "secondary"}
                  icon="add-circle-outline"
                  title={savedCards.has(index) ? t.test.cardSaved : t.test.saveCard}
                  onPress={saveCard}
                  disabled={savedCards.has(index) || !topic}
                />
                <Button
                  title={index + 1 === questions.length ? t.test.finish : t.test.next}
                  icon="arrow-forward"
                  onPress={next}
                  color={color.main}
                />
              </View>
            ) : null}
          </View>
        ) : null}
      </Sticker>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progress: { height: 10, borderRadius: radius.pill, backgroundColor: colors.line, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: radius.pill },
  option: {
    flexDirection: "row",
    gap: space.md,
    alignItems: "center",
    padding: space.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  note: { gap: space.xs, padding: space.md, borderRadius: radius.md, borderWidth: 2, borderColor: colors.ink },
  actions: { flexDirection: "row", gap: space.sm },
  bullet: { flexDirection: "row", gap: space.sm },
});
