// Avaleht „Täna": seeria, punktid, tänane kordamine ja eesootavad tööd.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import { AccountBar } from "@/components/AccountBar";
import { ExamCard } from "@/components/ExamCard";
import { LevelCard } from "@/components/LevelCard";
import { AppText, Button, Screen, Sticker } from "@/components/ui";
import { dueCards, SESSION_SIZE, useNow } from "@/data/selectors";
import { reviewsTodayCount, useStore } from "@/data/store";
import { useIsGuest } from "@/features/account/gate";
import { currentStreak, lastWeek } from "@/features/progress/days";
import { DAILY_GOAL } from "@/features/progress/points";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

const WEEKDAYS = ["P", "E", "T", "K", "N", "R", "L"];

function greeting(now: Date) {
  const h = now.getHours();
  if (h < 11) return t.today.greetingMorning;
  if (h < 18) return t.today.greetingDay;
  return t.today.greetingEvening;
}

export default function TanaScreen() {
  const subjects = useStore((s) => s.subjects);
  const cards = useStore((s) => s.cards);
  const exams = useStore((s) => s.exams);
  const progress = useStore((s) => s.progress);
  const now = useNow();
  const guest = useIsGuest();

  const streak = currentStreak(progress.activeDays, now);
  const week = lastWeek(progress.activeDays, now);
  const doneToday = reviewsTodayCount(progress);
  const goalPct = Math.min(100, Math.round((doneToday / DAILY_GOAL) * 100));
  const due = dueCards(cards, now);
  const sessionCount = Math.min(due.length, SESSION_SIZE);
  const minutes = Math.max(1, Math.round((sessionCount * 15) / 60));
  const upcoming = [...exams]
    .filter((e) => new Date(e.date) >= now)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <Screen>
      <AccountBar />
      <View style={{ gap: space.xs }}>
        <AppText variant="hero">{greeting(now)}</AppText>
        <AppText variant="body" color={colors.inkSoft}>
          {t.today.subtitle}
        </AppText>
      </View>

      {/* Seeria ja punktid */}
      <View style={styles.statsRow}>
        <Sticker color={colors.coralSoft} style={styles.stat}>
          <View style={styles.statTop}>
            <AppText style={styles.statEmoji}>🔥</AppText>
            <AppText variant="title">{streak}</AppText>
          </View>
          <AppText variant="small" color={colors.ink}>
            {t.today.streak(streak)}
          </AppText>
          <View style={styles.week}>
            {week.map((d) => (
              <View key={d.key} style={styles.dayCol}>
                <View style={[styles.dayDot, d.active && styles.dayDotActive]} />
                <AppText variant="small" style={styles.dayLabel}>
                  {WEEKDAYS[d.date.getDay()]}
                </AppText>
              </View>
            ))}
          </View>
        </Sticker>
        <Sticker color={colors.sunSoft} style={styles.stat}>
          <View style={styles.statTop}>
            <AppText style={styles.statEmoji}>⭐</AppText>
            <AppText variant="title">{progress.points}</AppText>
          </View>
          <AppText variant="small" color={colors.ink}>
            {t.today.points}
          </AppText>
          <View style={{ gap: 6, marginTop: "auto" }}>
            <AppText variant="small" color={colors.ink}>
              {goalPct >= 100 ? t.today.goalDone : `${t.today.dailyGoal}: ${t.today.goalProgress(doneToday, DAILY_GOAL)}`}
            </AppText>
            <View style={styles.goalTrack}>
              <View style={[styles.goalFill, { width: `${goalPct}%` }]} />
            </View>
          </View>
        </Sticker>
      </View>

      {/* Tase */}
      <LevelCard points={progress.points} />

      {/* Tänane kordamine */}
      <Sticker color={colors.primary} shadow={6} style={styles.review}>
        <View style={styles.reviewTop}>
          <View style={{ flex: 1, gap: 4 }}>
            <AppText variant="label" color="#E4DDFF">
              {t.today.reviewTitle}
            </AppText>
            <AppText variant="title" color="#FFFFFF">
              {cards.length === 0
                ? t.today.welcomeTitle
                : sessionCount > 0
                  ? t.today.reviewDue(sessionCount)
                  : t.today.reviewNothing}
            </AppText>
            {sessionCount > 0 ? (
              <AppText variant="body" color="#E4DDFF">
                ⏱ {t.today.reviewMinutes(minutes)}
              </AppText>
            ) : null}
          </View>
          <View style={styles.reviewIcon}>
            <Ionicons name={sessionCount > 0 ? "flash" : "checkmark"} size={32} color={colors.ink} />
          </View>
        </View>
        {cards.length === 0 ? (
          <>
            <AppText variant="body" color="#FFFFFF">
              {t.today.welcomeText}
            </AppText>
            <Button
              title={subjects.length === 0 ? t.today.addFirstSubject : t.today.reviewNoCards}
              kind="secondary"
              icon="arrow-forward"
              onPress={() => router.push("/ained")}
            />
          </>
        ) : sessionCount > 0 ? (
          <Button title={t.today.startReview} kind="secondary" icon="play" onPress={() => router.push("/kordamine")} />
        ) : null}
      </Sticker>

      {guest ? (
        <View style={{ gap: space.md }}>
          <AppText variant="label">{t.guest.tryTitle}</AppText>
          <TryLink icon="calculator" color={colors.skySoft} title={t.guest.tryFormulas} text={t.guest.tryFormulasText} to="/ained" />
          <TryLink icon="trophy" color={colors.sunSoft} title={t.guest.tryOlympiad} text={t.guest.tryOlympiadText} to="/olumpiaad" />
        </View>
      ) : null}

      {/* Eesootavad tööd */}
      <View style={styles.sectionHead}>
        <AppText variant="label">{t.today.upcoming}</AppText>
        <Button title={t.exams.add} kind="ghost" small icon="add" onPress={() => router.push("/tood")} />
      </View>
      {upcoming.length === 0 ? (
        <AppText variant="small">{t.today.noExams}</AppText>
      ) : (
        upcoming.map((exam) => <ExamCard key={exam.id} exam={exam} now={now} compact />)
      )}
    </Screen>
  );
}

type TryLinkProps = { icon: "calculator" | "trophy"; color: string; title: string; text: string; to: "/ained" | "/olumpiaad" };

function TryLink({ icon, color, title, text, to }: TryLinkProps) {
  return (
    <Sticker color={color} shadow={3} style={styles.tryLink} onPress={() => router.navigate(to)}>
      <Ionicons name={icon} size={24} color={colors.ink} />
      <View style={{ flex: 1 }}>
        <AppText variant="bodyBold">{title}</AppText>
        <AppText variant="small">{text}</AppText>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
    </Sticker>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: "row", gap: space.lg },
  stat: { flex: 1, gap: 4, minHeight: 150 },
  statTop: { flexDirection: "row", alignItems: "center", gap: space.sm },
  statEmoji: { fontSize: 26, lineHeight: 32 },
  week: { flexDirection: "row", justifyContent: "space-between", marginTop: "auto" },
  dayCol: { alignItems: "center", gap: 2 },
  dayDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
  },
  dayDotActive: { backgroundColor: colors.coral },
  dayLabel: { fontSize: 11, lineHeight: 14 },
  goalTrack: {
    height: 12,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  goalFill: { height: "100%", backgroundColor: colors.sun },
  review: { gap: space.lg, padding: space.xl },
  reviewTop: { flexDirection: "row", gap: space.lg, alignItems: "flex-start" },
  reviewIcon: {
    width: 60,
    height: 60,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.sun,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-6deg" }],
  },
  tryLink: { flexDirection: "row", alignItems: "center", gap: space.md, paddingVertical: space.md },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});
