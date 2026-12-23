// Valmisoleku kiirtest ühe kontrolltöö jaoks: ~10 küsimust töö teemadest,
// siis arvatav tulemus protsentides ja hindena.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { AppText, Button, EmptyState, ProgressRing, Screen, Sticker } from "@/components/ui";
import { colorOf } from "@/data/selectors";
import { useStore } from "@/data/store";
import type { Id, StudyCard } from "@/data/types";
import { gradeFor, pickCheckCards, predictPercent, useExamChecks, type CheckValue } from "@/features/exams/check";
import { examCards } from "@/features/exams/readiness";
import { recallChance, Rating, type Grade } from "@/features/review/scheduler";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

// Testi vastus läheb ka FSRS kordamisse kirja.
const CHOICES: { value: CheckValue; grade: Grade; label: string; color: string }[] = [
  { value: 0, grade: Rating.Again, label: t.check.no, color: colors.coral },
  { value: 0.5, grade: Rating.Hard, label: t.check.partly, color: "#E0A100" },
  { value: 1, grade: Rating.Good, label: t.check.yes, color: colors.mint },
];

type Setup = { all: StudyCard[]; asked: StudyCard[]; chanceBefore: Record<Id, number> };

// Valib testi kaardid ja jätab meelde, kui hästi neid enne testi mäletati.
function prepare(examId: string): Setup | null {
  const s = useStore.getState();
  const exam = s.exams.find((e) => e.id === examId);
  if (!exam) return null;
  const subjectTopicIds = s.topics.filter((x) => x.subjectId === exam.subjectId).map((x) => x.id);
  const all = examCards(exam, s.cards, subjectTopicIds);
  const now = new Date();
  const chanceBefore = Object.fromEntries(all.map((c) => [c.id, recallChance(c, now)]));
  const examDate = new Date(Math.max(now.getTime(), new Date(exam.date).getTime()));
  return { all, asked: pickCheckCards(all, examDate), chanceBefore };
}

export default function ValmisScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const exam = useStore((s) => s.exams.find((e) => e.id === id));
  const subject = useStore((s) => s.subjects.find((x) => x.id === exam?.subjectId));
  const topics = useStore((s) => s.topics);
  const answerCard = useStore((s) => s.answerCard);
  const saveCheck = useExamChecks((s) => s.save);

  const [setup, setSetup] = useState<Setup | null>(() => prepare(id));
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<Record<Id, CheckValue>>({});

  const close = () => (router.canGoBack() ? router.back() : router.replace("/tood"));
  const color = colorOf(subject);

  if (!exam || !setup) {
    return (
      <Screen back title={t.check.title}>
        <EmptyState emoji="🤔" title={t.check.notFound} text="" />
      </Screen>
    );
  }

  if (setup.asked.length === 0) {
    return (
      <Screen back title={t.check.title}>
        <EmptyState emoji="📝" title={t.check.noCards} text={t.check.noCardsText} />
      </Screen>
    );
  }

  const total = setup.asked.length;

  // 1) Sissejuhatus
  if (!started) {
    return (
      <Screen back title={t.check.title}>
        <Sticker color={color.soft} style={{ gap: space.md }}>
          <AppText variant="label">{subject?.name ?? ""}</AppText>
          <AppText variant="heading">{exam.title}</AppText>
          <AppText>{t.check.intro(total)}</AppText>
          <AppText variant="small">{t.check.introNote}</AppText>
        </Sticker>
        <Button title={t.check.start} icon="play" onPress={() => setStarted(true)} />
      </Screen>
    );
  }

  // 3) Tulemus
  if (index >= total) {
    const percent = predictPercent(setup.all, answers, setup.chanceBefore);
    const known = setup.asked.filter((c) => answers[c.id] === 1).length;
    const weak = setup.asked.filter((c) => (answers[c.id] ?? 0) < 1);
    const ringColor = percent >= 75 ? colors.mint : percent >= 50 ? "#E0A100" : colors.coral;

    const retry = () => {
      setSetup(prepare(id));
      setAnswers({});
      setIndex(0);
      setRevealed(false);
    };

    return (
      <Screen back title={t.check.title}>
        <Sticker style={styles.result}>
          <AppText variant="label">{t.check.resultEyebrow}</AppText>
          <ProgressRing value={percent} size={140} stroke={14} color={ringColor} />
          <AppText variant="heading" center>
            {t.check.resultTitle(percent)}
          </AppText>
          <View style={[styles.gradeBox, { backgroundColor: ringColor }]}>
            <AppText variant="bodyBold" color="#FFFFFF">
              {t.check.grade(gradeFor(percent))}
            </AppText>
          </View>
          <AppText center>{t.check.verdict(percent)}</AppText>
          <AppText variant="small" center>
            {t.check.known(known, total)}
          </AppText>
        </Sticker>

        {weak.length > 0 ? (
          <>
            <AppText variant="label">{t.check.weakTitle}</AppText>
            {weak.map((c) => (
              <Sticker key={c.id} style={{ gap: space.xs }} shadow={2}>
                <AppText variant="bodyBold">{c.front}</AppText>
                <AppText variant="small" color={colors.inkSoft}>
                  {c.back}
                </AppText>
              </Sticker>
            ))}
          </>
        ) : null}

        <AppText variant="small" color={colors.inkFaint}>
          {t.check.estimate}
        </AppText>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Button title={t.check.retry} kind="secondary" icon="refresh" onPress={retry} />
          </View>
          <View style={{ flex: 1 }}>
            <Button title={t.check.done} icon="checkmark" onPress={close} />
          </View>
        </View>
      </Screen>
    );
  }

  // 2) Küsimused
  const current = setup.asked[index];
  const topic = topics.find((x) => x.id === current.topicId);

  const choose = (choice: (typeof CHOICES)[number]) => {
    answerCard(current.id, choice.grade);
    const next = { ...answers, [current.id]: choice.value };
    setAnswers(next);
    setRevealed(false);
    setIndex(index + 1);
    if (index + 1 >= total) {
      saveCheck(exam.id, {
        at: new Date().toISOString(),
        percent: predictPercent(setup.all, next, setup.chanceBefore),
        known: setup.asked.filter((c) => next[c.id] === 1).length,
        asked: total,
      });
    }
  };

  return (
    <Screen scroll={false}>
      <View style={styles.top}>
        <Pressable onPress={close} style={styles.close} accessibilityLabel={t.check.close}>
          <Ionicons name="close" size={22} color={colors.ink} />
        </Pressable>
        <View style={styles.track}>
          <View style={[styles.trackFill, { width: `${(index / total) * 100}%` }]} />
        </View>
        <AppText variant="bodyBold">
          {index + 1} / {total}
        </AppText>
      </View>

      <View style={styles.center}>
        <Sticker color={revealed ? color.soft : colors.surface} shadow={6} style={styles.flashcard}>
          <AppText variant="label">
            {exam.title} · {topic?.name ?? ""}
          </AppText>
          <AppText variant="title" center style={{ marginVertical: space.lg }}>
            {current.front}
          </AppText>
          {revealed ? (
            <>
              <View style={[styles.divider, { backgroundColor: color.main }]} />
              <AppText variant="heading" center style={{ marginTop: space.lg }}>
                {current.back}
              </AppText>
            </>
          ) : (
            <AppText variant="small" center>
              {t.check.tip}
            </AppText>
          )}
        </Sticker>
      </View>

      {revealed ? (
        <View style={styles.row}>
          {CHOICES.map((c) => (
            <View key={c.value} style={{ flex: 1 }}>
              <Button title={c.label} color={c.color} small onPress={() => choose(c)} />
            </View>
          ))}
        </View>
      ) : (
        <Button title={t.check.showAnswer} icon="eye" onPress={() => setRevealed(true)} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", gap: space.md },
  close: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  track: {
    flex: 1,
    height: 14,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  trackFill: { height: "100%", backgroundColor: colors.primary },
  center: { flex: 1, justifyContent: "center", paddingVertical: space.xl },
  flashcard: { minHeight: 280, justifyContent: "center", alignItems: "center", padding: space.xl },
  divider: { height: 4, width: 60, borderRadius: 2 },
  row: { flexDirection: "row", gap: space.sm },
  result: { alignItems: "center", gap: space.md, paddingVertical: space.xl },
  gradeBox: {
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.ink,
  },
});
