import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import { ExamCard } from "@/components/ExamCard";
import { AppText, Button, EmptyState, Input, Pill, Screen, Sticker } from "@/components/ui";
import { colorOf, useNow } from "@/data/selectors";
import { useStore } from "@/data/store";
import { requireAccount } from "@/features/account/gate";
import { DateTimeFields } from "@/components/form/DateTimeFields";
import { parseDateTime, toDateText } from "@/features/exams/parseDate";
import { addDays } from "@/features/progress/days";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

export default function ToodScreen() {
  const exams = useStore((s) => s.exams);
  const subjects = useStore((s) => s.subjects);
  const topics = useStore((s) => s.topics);
  const addExam = useStore((s) => s.addExam);
  const now = useNow();

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [dateText, setDateText] = useState("");
  const [timeText, setTimeText] = useState("08:00");
  const [topicIds, setTopicIds] = useState<string[]>([]);
  const [error, setError] = useState("");

  // Kui kasutaja midagi muudab, peida vana veateade.
  useEffect(() => setError(""), [title, subjectId, dateText, timeText]);

  const sorted = [...exams].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.filter((e) => new Date(e.date) >= now);
  const past = sorted.filter((e) => new Date(e.date) < now);
  const chosenSubject = subjects.find((s) => s.id === subjectId);
  const subjectTopics = topics.filter((x) => x.subjectId === subjectId);

  const reset = () => {
    setTitle("");
    setDateText("");
    setTimeText("08:00");
    setTopicIds([]);
    setError("");
    setOpen(false);
  };

  const save = () => {
    if (!title.trim()) return setError(t.exams.missingName);
    if (!subjectId) return setError(t.exams.missingSubject);
    if (!dateText.trim()) return setError(t.exams.missingDate);
    const date = parseDateTime(dateText, timeText);
    if (!date) return setError(t.exams.invalidDate);
    addExam({ title: title.trim(), subjectId, date: date.toISOString(), topicIds });
    reset();
  };

  const toggleTopic = (id: string) =>
    setTopicIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <Screen
      eyebrow={t.exams.eyebrow}
      title={t.exams.title}
      right={!open ? <Button title={t.exams.add} icon="add" small onPress={() => requireAccount("exam", () => setOpen(true))} /> : null}
    >
      {open ? (
        subjects.length === 0 ? (
          <EmptyState emoji="📚" title={t.exams.newTitle} text={t.exams.needSubject} />
        ) : (
          <Sticker style={{ gap: space.md }} color={colors.primarySoft}>
            <AppText variant="heading">{t.exams.newTitle}</AppText>
            <Input label={t.exams.name} value={title} onChangeText={setTitle} placeholder={t.exams.namePlaceholder} />
            <AppText variant="label">{t.exams.subject}</AppText>
            <View style={styles.pills}>
              {subjects.map((s) => (
                <Pill
                  key={s.id}
                  label={s.name}
                  selected={s.id === subjectId}
                  color={colorOf(s).main}
                  onPress={() => {
                    setSubjectId(s.id);
                    setTopicIds([]);
                  }}
                />
              ))}
            </View>
            <DateTimeFields date={dateText} time={timeText} onDate={setDateText} onTime={setTimeText} />
            <View style={styles.pills}>
              {(
                [
                  [t.exams.quick.tomorrow, 1],
                  [t.exams.quick.week, 7],
                  [t.exams.quick.twoWeeks, 14],
                ] as const
              ).map(([label, days]) => (
                <Pill key={label} label={label} onPress={() => setDateText(toDateText(addDays(new Date(), days)))} />
              ))}
            </View>
            {subjectTopics.length > 0 ? (
              <>
                <AppText variant="label">{t.exams.topics}</AppText>
                <View style={styles.pills}>
                  {subjectTopics.map((x) => (
                    <Pill
                      key={x.id}
                      label={x.name}
                      selected={topicIds.includes(x.id)}
                      color={colorOf(chosenSubject).main}
                      onPress={() => toggleTopic(x.id)}
                    />
                  ))}
                </View>
              </>
            ) : null}
            {error ? <AppText color={colors.coral}>{error}</AppText> : null}
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Button title={t.common.cancel} kind="secondary" onPress={reset} />
              </View>
              <View style={{ flex: 1 }}>
                <Button title={t.common.save} icon="checkmark" onPress={save} />
              </View>
            </View>
          </Sticker>
        )
      ) : null}

      {exams.length === 0 && !open ? (
        <EmptyState emoji="🗓️" title={t.exams.empty} text={t.exams.emptyText} />
      ) : null}

      {upcoming.map((exam) => (
        <ExamCard key={exam.id} exam={exam} now={now} />
      ))}

      {past.length > 0 ? (
        <>
          <AppText variant="label">{t.exams.past}</AppText>
          {past.map((exam) => (
            <View key={exam.id} style={{ opacity: 0.6 }}>
              <ExamCard exam={exam} now={now} />
            </View>
          ))}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  row: { flexDirection: "row", gap: space.sm },
});
