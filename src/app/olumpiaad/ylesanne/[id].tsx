// Olümpiaadiülesanne: lahenda ise, võta vihjeid ja võrdle siis oma lahendust näidise ja kaaslastega.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, useWindowDimensions, View } from "react-native";

import { GuestNote } from "@/components/account/GuestNote";
import { levelColors } from "@/components/olympiad/levelColors";
import { RoomCompare } from "@/components/olympiad/RoomCompare";
import { AppText, Button, EmptyState, Input, Screen, Sticker } from "@/components/ui";
import { useIsGuest } from "@/features/account/gate";
import { answerText, checkAnswer, type CheckResult } from "@/features/olympiad/check";
import { findProblem, type ProblemRef } from "@/features/olympiad/content";
import { emptyAttempt, useOlympiad, type SelfCheck } from "@/features/olympiad/progress";
import { t } from "@/i18n";
import { cloudEnabled } from "@/lib/supabase";
import { colors, radius, space } from "@/theme";

const text = t.olympiad.problem;
const CRITERIA: (keyof SelfCheck)[] = ["idee", "pohjendus", "arvutus"];

export default function YlesanneScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const ref = findProblem(id);
  if (!ref) {
    return (
      <Screen back title={t.olympiad.title}>
        <EmptyState emoji="🤔" title={text.notFound} text="" />
      </Screen>
    );
  }
  return <Problem key={id} {...ref} />;
}

function Problem({ step, problem, problemIndex }: ProblemRef) {
  const attempt = useOlympiad((s) => s.attempts[problem.id]) ?? emptyAttempt;
  const update = useOlympiad((s) => s.update);
  const solve = useOlympiad((s) => s.solve);
  const [feedback, setFeedback] = useState<CheckResult | null>(null);
  const [earned, setEarned] = useState(0);
  const guest = useIsGuest();
  const wide = useWindowDimensions().width >= 720;

  const color = levelColors[step.level];
  const { answer } = problem;
  const isProof = answer.kind === "toestus";
  const isChoice = answer.kind === "valik";
  const solved = attempt.status === "lahendatud";
  const next = step.problems[problemIndex + 1];

  const save = (patch: Parameters<typeof update>[1]) => update(problem.id, patch);

  const check = (value: string) => {
    const result = checkAnswer(answer, value);
    setFeedback(result);
    if (result === "oige") {
      setEarned(solve(problem.id, step.level));
      save({ answer: value, revealed: true });
    } else if (result === "vale") {
      save({ answer: value, wrong: attempt.wrong + 1 });
    }
  };

  // Enne õiget vastust avatud lahendus jääb märkega „vaadatud”. Tõestuse puhul on võrdlemine osa lahendamisest.
  const reveal = () => save({ revealed: true, status: solved || isProof ? attempt.status : "vaadatud" });

  // Lahenduskäik jääb alles, et varasem töö kaotsi ei läheks.
  const again = () => {
    save({ revealed: false, answer: "", selfCheck: emptyAttempt.selfCheck });
    setFeedback(null);
    setEarned(0);
  };

  const canClaimProof = attempt.selfCheck.idee && attempt.selfCheck.pohjendus;

  return (
    <Screen back eyebrow={`${step.title} · ${t.olympiad.difficulty[problemIndex]}`} title={problem.title}>
      <Sticker color={color.soft}>
        <AppText variant="body" selectable>
          {problem.text}
        </AppText>
      </Sticker>

      {!attempt.revealed ? (
        <>
          <Input
            label={text.myWork}
            value={attempt.draft}
            onChangeText={(draft) => save({ draft })}
            placeholder={text.myWorkPlaceholder}
            multiline
            maxLength={8000}
          />
          <GuestNote />

          {isProof ? <AppText variant="small">{text.proof}</AppText> : null}

          {isChoice ? (
            <View style={{ gap: space.sm }}>
              <AppText variant="label">{text.answer}</AppText>
              {answer.options.map((option, i) => {
                const wrongPick = feedback === "vale" && attempt.answer === String(i);
                return (
                  <Pressable
                    key={option}
                    accessibilityRole="button"
                    onPress={() => check(String(i))}
                    style={[styles.option, wrongPick && { backgroundColor: colors.coralSoft, borderColor: colors.coral }]}
                  >
                    <AppText variant="bodyBold">{option}</AppText>
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          {!isProof && !isChoice ? (
            <View style={styles.answerRow}>
              <View style={{ flex: 1 }}>
                <Input
                  label={answer.kind === "arv" && answer.unit ? `${text.answer} (${answer.unit})` : text.answer}
                  value={attempt.answer}
                  onChangeText={(value) => {
                    save({ answer: value });
                    setFeedback(null);
                  }}
                  placeholder={text.answerPlaceholder}
                  autoCapitalize="none"
                  autoCorrect={false}
                  onSubmitEditing={() => check(attempt.answer)}
                  returnKeyType="done"
                />
              </View>
              <Button title={text.check} color={color.main} disabled={!attempt.answer.trim()} onPress={() => check(attempt.answer)} />
            </View>
          ) : null}

          {feedback === "vale" ? (
            <AppText variant="bodyBold" color={colors.coral}>
              {text.wrong}
            </AppText>
          ) : null}
          {feedback === "arusaamatu" ? <AppText variant="small">{text.unclear}</AppText> : null}

          {problem.hints.slice(0, attempt.hints).map((hint, i) => (
            <View key={i} style={[styles.note, { backgroundColor: colors.sunSoft }]}>
              <AppText variant="label">💡 {text.hint(i + 1, problem.hints.length)}</AppText>
              <AppText variant="body">{hint}</AppText>
            </View>
          ))}

          <View style={styles.actions}>
            {attempt.hints < problem.hints.length ? (
              <Button small kind="secondary" icon="bulb-outline" title={text.showHint} onPress={() => save({ hints: attempt.hints + 1 })} />
            ) : null}
            {isProof ? (
              <Button small icon="git-compare-outline" title={text.revealProof} onPress={reveal} />
            ) : (
              <Button small kind="ghost" icon="eye-outline" title={text.reveal} onPress={reveal} />
            )}
          </View>
          {!isProof && !solved && attempt.status !== "vaadatud" ? <AppText variant="small">{text.revealNote}</AppText> : null}
        </>
      ) : (
        <>
          {solved ? (
            <View style={[styles.note, { backgroundColor: colors.mintSoft }]}>
              <AppText variant="heading">
                {text.right} {earned > 0 ? text.points(earned) : ""}
              </AppText>
            </View>
          ) : null}

          <AppText variant="heading">{text.compare}</AppText>
          <View style={[styles.columns, wide && { flexDirection: "row" }]}>
            <Sticker style={[styles.column, wide && styles.columnWide]}>
              <AppText variant="label">{text.mine}</AppText>
              {attempt.draft.trim() ? (
                <AppText variant="body" selectable>
                  {attempt.draft}
                </AppText>
              ) : (
                <AppText variant="small">{text.mineEmpty}</AppText>
              )}
            </Sticker>
            <Sticker color={colors.mintSoft} style={[styles.column, wide && styles.columnWide]}>
              <AppText variant="label">{text.model}</AppText>
              {answerText(answer) ? (
                <AppText variant="bodyBold">
                  {text.answer}: {answerText(answer)}
                </AppText>
              ) : null}
              <AppText variant="body" selectable>
                {problem.solution}
              </AppText>
            </Sticker>
          </View>

          {problem.alt ? (
            <Sticker color={colors.skySoft} style={styles.column}>
              <AppText variant="label">
                {text.alt}: {problem.alt.title}
              </AppText>
              <AppText variant="body" selectable>
                {problem.alt.text}
              </AppText>
            </Sticker>
          ) : null}

          <Sticker style={{ gap: space.md }}>
            <AppText variant="heading">{text.selfCheck}</AppText>
            {CRITERIA.map((c) => {
              const on = attempt.selfCheck[c];
              return (
                <Pressable
                  key={c}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  onPress={() => save({ selfCheck: { ...attempt.selfCheck, [c]: !on } })}
                  style={styles.criterion}
                >
                  <Ionicons name={on ? "checkbox" : "square-outline"} size={24} color={on ? colors.mint : colors.inkSoft} />
                  <AppText variant="body" style={{ flex: 1 }}>
                    {text.criteria[c]}
                  </AppText>
                </Pressable>
              );
            })}
            {isProof && !solved ? (
              <View style={{ gap: space.xs }}>
                <Button
                  title={text.proofSolved}
                  icon="checkmark"
                  color={colors.mint}
                  disabled={!canClaimProof || !attempt.draft.trim()}
                  onPress={() => setEarned(solve(problem.id, step.level))}
                />
                <AppText variant="small">{text.proofHint}</AppText>
              </View>
            ) : null}
          </Sticker>

          <View style={[styles.note, { backgroundColor: colors.sunSoft }]}>
            <AppText variant="label">⭐ {text.takeaway}</AppText>
            <AppText variant="body">{problem.takeaway}</AppText>
          </View>

          {cloudEnabled && !guest ? <RoomCompare problemId={problem.id} answer={shownAnswer(answer, attempt.answer)} draft={attempt.draft} /> : null}

          {next ? (
            <Button
              title={text.next}
              icon="arrow-forward"
              color={color.main}
              onPress={() => router.replace({ pathname: "/olumpiaad/ylesanne/[id]", params: { id: next.id } })}
            />
          ) : (
            <Button
              title={text.backToStep}
              color={color.main}
              onPress={() =>
                router.canGoBack() ? router.back() : router.replace({ pathname: "/olumpiaad/samm/[id]", params: { id: step.id } })
              }
            />
          )}
          <Button kind="ghost" icon="refresh" title={text.again} onPress={again} />
        </>
      )}
    </Screen>
  );
}

// Valikvastuse puhul on salvestatud valiku number, kaaslastele näitame teksti.
function shownAnswer(answer: ProblemRef["problem"]["answer"], given: string) {
  return answer.kind === "valik" && given ? (answer.options[Number(given)] ?? "") : given;
}

const styles = StyleSheet.create({
  option: { padding: space.md, borderRadius: radius.md, borderWidth: 2, borderColor: colors.ink, backgroundColor: colors.surface },
  answerRow: { flexDirection: "row", alignItems: "flex-end", gap: space.sm },
  note: { gap: space.xs, padding: space.md, borderRadius: radius.md, borderWidth: 2, borderColor: colors.ink },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  columns: { gap: space.lg },
  column: { gap: space.sm },
  columnWide: { flex: 1 },
  criterion: { flexDirection: "row", alignItems: "center", gap: space.md },
});
