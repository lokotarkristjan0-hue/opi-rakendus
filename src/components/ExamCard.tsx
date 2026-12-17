// Ühe kontrolltöö kaart: countdown, valmisoleku protsent ja plaan.
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, View } from "react-native";

import { confirmDelete } from "./confirm";
import { AppText, ProgressRing, Sticker } from "./ui";
import { colorOf } from "@/data/selectors";
import { useStore } from "@/data/store";
import type { Exam } from "@/data/types";
import { formatDateTime } from "@/features/exams/parseDate";
import { countdown, examCards, readiness } from "@/features/exams/readiness";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

type Props = { exam: Exam; now: Date; compact?: boolean };

export function ExamCard({ exam, now, compact }: Props) {
  const subject = useStore((s) => s.subjects.find((x) => x.id === exam.subjectId));
  const topics = useStore((s) => s.topics);
  const cards = useStore((s) => s.cards);
  const deleteExam = useStore((s) => s.deleteExam);

  const color = colorOf(subject);
  const subjectTopicIds = topics.filter((x) => x.subjectId === exam.subjectId).map((x) => x.id);
  const r = readiness(exam, examCards(exam, cards, subjectTopicIds), now);
  const cd = countdown(exam.date, now);
  const ringColor = r.percent == null ? colors.inkFaint : r.percent >= 80 ? colors.mint : r.percent >= 50 ? "#E0A100" : colors.coral;
  const urgent = !cd.past && cd.days < 3;

  return (
    <Sticker style={{ gap: space.md }}>
      <View style={styles.head}>
        <View style={[styles.dot, { backgroundColor: color.main }]} />
        <AppText variant="label" style={{ flex: 1 }}>
          {subject?.name ?? "?"}
        </AppText>
        {!compact ? (
          <Pressable onPress={() => confirmDelete(() => deleteExam(exam.id))} accessibilityLabel={t.common.delete}>
            <Ionicons name="trash-outline" size={18} color={colors.inkFaint} />
          </Pressable>
        ) : null}
      </View>
      <AppText variant="heading">{exam.title}</AppText>
      <AppText variant="small">{formatDateTime(exam.date)}</AppText>

      <View style={styles.body}>
        <ProgressRing value={r.percent} size={compact ? 76 : 96} color={ringColor} />
        <View style={{ flex: 1, gap: space.sm }}>
          {cd.past ? (
            <AppText variant="bodyBold">{t.exams.past}</AppText>
          ) : (
            <View style={styles.countdown}>
              {[
                [cd.days, t.exams.countdownDays],
                [cd.hours, t.exams.countdownHours],
                [cd.minutes, t.exams.countdownMinutes],
              ].map(([value, unit]) => (
                <View key={String(unit)} style={[styles.cdBox, urgent && { backgroundColor: colors.coralSoft }]}>
                  <AppText variant="heading">{value}</AppText>
                  <AppText variant="small">{unit}</AppText>
                </View>
              ))}
            </View>
          )}
          {r.percent == null ? (
            <AppText variant="small">{t.exams.readinessNoCards}</AppText>
          ) : (
            <View style={{ gap: 2 }}>
              <AppText variant="small" color={colors.ink}>
                {t.exams.readinessNow}: <AppText variant="bodyBold">~{r.percent}%</AppText>
              </AppText>
              {!cd.past ? (
                <AppText variant="small">
                  {t.exams.readinessAtExam}: ~{r.percentAtExam}%
                </AppText>
              ) : null}
            </View>
          )}
        </View>
      </View>

      {!cd.past && r.percent != null ? (
        <View style={styles.plan}>
          <Ionicons name="bulb" size={18} color={colors.ink} />
          <AppText variant="small" color={colors.ink} style={{ flex: 1 }}>
            {t.exams.plan(r.perDay, r.daysLeft)}
          </AppText>
        </View>
      ) : null}
      {!compact && r.percent != null ? (
        <AppText variant="small" color={colors.inkFaint}>
          {t.exams.cardsInExam(r.cardCount)} · {t.exams.estimate}
        </AppText>
      ) : null}
    </Sticker>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: "row", alignItems: "center", gap: space.sm },
  dot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: colors.ink },
  body: { flexDirection: "row", alignItems: "center", gap: space.lg },
  countdown: { flexDirection: "row", gap: space.sm },
  cdBox: {
    alignItems: "center",
    minWidth: 56,
    paddingVertical: 6,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.background,
  },
  plan: {
    flexDirection: "row",
    gap: space.sm,
    alignItems: "center",
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.sunSoft,
  },
});
