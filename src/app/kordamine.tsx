// Igapäevane kordamine: kaart, „näita vastust", siis hinda, kui hästi mäletasid.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { LevelCard } from "@/components/LevelCard";
import { AppText, Button, EmptyState, Screen, Sticker } from "@/components/ui";
import { colorOf, dueCards, SESSION_SIZE } from "@/data/selectors";
import { useStore } from "@/data/store";
import { levelInfo } from "@/features/progress/levels";
import { previewIntervals, Rating, type Grade } from "@/features/review/scheduler";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

const GRADES: { grade: Grade; label: string; color: string }[] = [
  { grade: Rating.Again, label: t.review.again, color: colors.coral },
  { grade: Rating.Hard, label: t.review.hard, color: "#E0A100" },
  { grade: Rating.Good, label: t.review.good, color: colors.mint },
  { grade: Rating.Easy, label: t.review.easy, color: colors.sky },
];

export default function KordamineScreen() {
  const cards = useStore((s) => s.cards);
  const topics = useStore((s) => s.topics);
  const subjects = useStore((s) => s.subjects);
  const answerCard = useStore((s) => s.answerCard);
  const points = useStore((s) => s.progress.points);
  // Tase sessiooni alguses, et lõpus näha, kas tuli uus tase.
  const [startLevel] = useState(() => levelInfo(useStore.getState().progress.points).level);

  // Sessiooni kaardid valitakse üks kord, kui ekraan avatakse.
  const [initial] = useState<string[]>(() =>
    dueCards(useStore.getState().cards).slice(0, SESSION_SIZE).map((c) => c.id),
  );
  const [queue, setQueue] = useState<string[]>(initial);
  const total = initial.length;
  const [retried, setRetried] = useState<Set<string>>(new Set());
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const [earned, setEarned] = useState(0);

  const close = () => (router.canGoBack() ? router.back() : router.replace("/"));

  const current = cards.find((c) => c.id === queue[0]);

  if (total === 0) {
    return (
      <Screen back title={t.review.title}>
        <EmptyState emoji="🌙" title={t.review.nothing} text={t.review.nothingText} />
        <Button title={t.review.backHome} onPress={close} />
      </Screen>
    );
  }

  if (!current) {
    return (
      <Screen>
        <View style={styles.doneWrap}>
          <AppText style={styles.bigEmoji}>🎉</AppText>
          <AppText variant="hero" center>
            {t.review.doneTitle}
          </AppText>
          <AppText variant="body" center>
            {t.review.doneText(done, earned)}
          </AppText>
          <Sticker color={colors.sunSoft} style={styles.pointsBox}>
            <Ionicons name="star" size={28} color={colors.sun} />
            <AppText variant="title">+{earned}</AppText>
          </Sticker>
          {levelInfo(points).level > startLevel ? (
            <AppText variant="heading" center color={colors.primary}>
              {t.levels.levelUp(levelInfo(points).level)}
            </AppText>
          ) : null}
          <View style={{ alignSelf: "stretch" }}>
            <LevelCard points={points} />
          </View>
          <Button title={t.review.backHome} icon="home" onPress={close} />
        </View>
      </Screen>
    );
  }

  const topic = topics.find((x) => x.id === current.topicId);
  const subject = subjects.find((x) => x.id === topic?.subjectId);
  const color = colorOf(subject);
  const intervals = previewIntervals(current.fsrs);
  const position = Math.min(done + 1, total);

  const answer = (grade: Grade) => {
    const pts = answerCard(current.id, grade);
    setEarned((e) => e + pts);
    setRevealed(false);
    const rest = queue.slice(1);
    // „Ei mäletanud" kaart tuleb sama sessiooni lõpus veel üks kord.
    if (grade === Rating.Again && !retried.has(current.id)) {
      setRetried(new Set(retried).add(current.id));
      setQueue([...rest, current.id]);
    } else {
      setDone((d) => d + 1);
      setQueue(rest);
    }
  };

  return (
    <Screen scroll={false}>
      <View style={styles.top}>
        <Pressable onPress={close} style={styles.close} accessibilityLabel="Sulge">
          <Ionicons name="close" size={22} color={colors.ink} />
        </Pressable>
        <View style={styles.track}>
          <View style={[styles.trackFill, { width: `${(done / total) * 100}%` }]} />
        </View>
        <AppText variant="bodyBold">{t.review.progress(position, total)}</AppText>
      </View>

      <View style={styles.center}>
        <Sticker color={revealed ? color.soft : colors.surface} shadow={6} style={styles.flashcard}>
          <AppText variant="label">
            {subject?.name ?? ""} · {topic?.name ?? ""}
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
              {t.review.tip}
            </AppText>
          )}
        </Sticker>
      </View>

      {revealed ? (
        <View style={styles.grades}>
          {GRADES.map((g) => (
            <View key={g.grade} style={styles.gradeCell}>
              <Button title={g.label} color={g.color} onPress={() => answer(g.grade)} small />
              <AppText variant="small" center>
                {intervals[g.grade]}
              </AppText>
            </View>
          ))}
        </View>
      ) : (
        <Button title={t.review.showAnswer} icon="eye" onPress={() => setRevealed(true)} />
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
  trackFill: { height: "100%", backgroundColor: colors.mint },
  center: { flex: 1, justifyContent: "center", paddingVertical: space.xl },
  flashcard: { minHeight: 280, justifyContent: "center", alignItems: "center", padding: space.xl },
  divider: { height: 4, width: 60, borderRadius: 2 },
  grades: { flexDirection: "row", gap: space.sm },
  gradeCell: { flex: 1, gap: space.xs },
  doneWrap: { alignItems: "center", gap: space.lg, paddingTop: space.xxl },
  bigEmoji: { fontSize: 72, lineHeight: 84 },
  pointsBox: { flexDirection: "row", alignItems: "center", gap: space.sm, paddingHorizontal: space.xl },
});
