// Valemite harjutamine: arvutused, valikvastused ja peast meenutamine. Kordamise aja paneb paika FSRS.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { MathView } from "@/components/formulas/MathView";
import { RichText } from "@/components/formulas/RichText";
import { GuestNote } from "@/components/account/GuestNote";
import { AppText, Button, EmptyState, Input, Pill, Screen, Sticker } from "@/components/ui";
import { useStore } from "@/data/store";
import { findFormula, isSheetId } from "@/features/formulas/content";
import { sheetLook } from "@/features/formulas/look";
import { buildSession, formatAnswer, isCorrect, parseNumber, type PracticeMode, type Question, type Scope } from "@/features/formulas/practice";
import { isStageFilter } from "@/features/formulas/stages";
import { useFormulas } from "@/features/formulas/store";
import { pointsFor } from "@/features/progress/points";
import { Rating, type Grade } from "@/features/review/scheduler";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

const MODES: PracticeMode[] = ["segamini", "arvuta", "vali", "meenuta"];

const close = () => (router.canGoBack() ? router.back() : router.replace("/"));

export default function HarjutaScreen() {
  const p = useLocalSearchParams<{ leht: string; jaotis?: string; valem?: string; tase?: string; rada?: string }>();
  const [round, setRound] = useState(0);
  const [mode, setMode] = useState<PracticeMode | null>(p.valem ? "segamini" : null);

  if (!isSheetId(p.leht)) {
    return (
      <Screen back>
        <EmptyState emoji="🤔" title={t.formulas.notFound} text={t.formulas.notFoundText} />
      </Screen>
    );
  }
  const stage = isStageFilter(p.tase) ? p.tase : undefined;
  const scope: Scope = { sheet: p.leht, track: p.rada === "olump" ? "olump" : "tava", sectionId: p.jaotis, formulaId: p.valem, stage };

  if (!mode) {
    return (
      <Screen back eyebrow={t.formulas.names[p.leht]} title={t.formulas.practice}>
        <AppText variant="body">{t.formulas.modeIntro}</AppText>
        {MODES.map((m) => (
          <Sticker key={m} onPress={() => setMode(m)} shadow={3} style={{ gap: 2 }}>
            <AppText variant="heading">{t.formulas.modes[m].title}</AppText>
            <AppText variant="small">{t.formulas.modes[m].text}</AppText>
          </Sticker>
        ))}
      </Screen>
    );
  }
  return <Session key={round} scope={scope} mode={mode} onAgain={() => setRound(round + 1)} />;
}

function Session({ scope, mode, onAgain }: { scope: Scope; mode: PracticeMode; onAgain: () => void }) {
  const [questions] = useState(() => {
    const { own, stats } = useFormulas.getState();
    return buildSession(scope, mode, own, stats);
  });
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<{ name: string; id: string; ok: boolean }[]>([]);
  const [earned, setEarned] = useState(0);
  const grade = useFormulas((s) => s.grade);
  const addPractice = useStore((s) => s.addPractice);
  const look = sheetLook[scope.sheet];

  if (questions.length === 0) {
    return (
      <Screen back title={t.formulas.practice}>
        <EmptyState emoji="📐" title={t.formulas.noQuestions} text={t.formulas.noQuestionsText} />
      </Screen>
    );
  }

  const question = questions[index];
  if (!question) {
    const ok = results.filter((r) => r.ok).length;
    const missed = results.filter((r, i) => !r.ok && results.findIndex((x) => !x.ok && x.id === r.id) === i);
    return (
      <Screen>
        <View style={{ alignItems: "center", gap: space.md, paddingTop: space.xl }}>
          <AppText style={styles.emoji}>{ok === results.length ? "🏆" : "🎉"}</AppText>
          <AppText variant="hero" center>
            {t.formulas.score(ok, results.length)}
          </AppText>
          <AppText variant="heading" color={colors.primary}>
            {t.formulas.earned(earned)}
          </AppText>
        </View>
        {missed.length > 0 ? (
          <View style={{ gap: space.sm }}>
            <AppText variant="label">{t.formulas.missed}</AppText>
            {missed.map((r) => (
              <Sticker
                key={r.id}
                shadow={2}
                onPress={() => router.push({ pathname: "/valemid/valem/[id]", params: { id: r.id } })}
                style={styles.row}
              >
                <AppText variant="bodyBold" style={{ flex: 1 }}>
                  {r.name}
                </AppText>
                <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
              </Sticker>
            ))}
          </View>
        ) : null}
        <GuestNote />
        <Button title={t.formulas.again} icon="refresh" color={look.main} onPress={onAgain} />
        <Button title={t.formulas.finish} kind="secondary" onPress={close} />
      </Screen>
    );
  }

  const answered = (g: Grade) => {
    const points = pointsFor(g);
    grade(question.formulaId, g);
    addPractice(points);
    setEarned(earned + points);
    setResults([...results, { name: question.name, id: question.formulaId, ok: g !== Rating.Again }]);
  };

  return (
    <Screen>
      <View style={styles.top}>
        <Pressable onPress={close} style={styles.close} accessibilityLabel={t.formulas.close} accessibilityRole="button">
          <Ionicons name="close" size={22} color={colors.ink} />
        </Pressable>
        <View style={styles.track}>
          <View style={[styles.trackFill, { width: `${(index / questions.length) * 100}%` }]} />
        </View>
        <AppText variant="bodyBold">{t.review.progress(index + 1, questions.length)}</AppText>
      </View>
      <QuestionCard key={index} question={question} accent={look} onAnswered={answered} onNext={() => setIndex(index + 1)} />
    </Screen>
  );
}

type CardProps = {
  question: Question;
  accent: { main: string; soft: string };
  onAnswered: (g: Grade) => void;
  onNext: () => void;
};

function QuestionCard({ question: q, accent, onAnswered, onNext }: CardProps) {
  const [text, setText] = useState("");
  const [hint, setHint] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [state, setState] = useState<"kysib" | "naitab" | "oige" | "vale">("kysib");
  const [unreadable, setUnreadable] = useState(false);
  const finished = state === "oige" || state === "vale";

  const finish = (ok: boolean, g?: Grade) => {
    setState(ok ? "oige" : "vale");
    onAnswered(g ?? (ok ? (hint ? Rating.Hard : Rating.Good) : Rating.Again));
  };

  const check = () => {
    if (q.kind !== "arvuta" || finished) return;
    const value = parseNumber(text);
    if (value === null) return setUnreadable(true);
    finish(isCorrect(value, q.answer, q.unit));
  };

  return (
    <>
      <Sticker shadow={5} style={{ gap: space.md, padding: space.xl }}>
        <AppText variant="label">{t.formulas.kinds[q.kind]}</AppText>
        {q.kind === "arvuta" ? <AppText variant="heading">{q.text}</AppText> : null}
        {q.kind === "valiValem" || q.kind === "meenuta" ? <AppText variant="title">{q.name}</AppText> : null}
        {q.kind === "valiNimi" ? <MathView tex={q.tex} size={23} center label={t.formulas.kinds.valiNimi} /> : null}
        {q.kind === "meenuta" && state === "kysib" ? <AppText variant="small">{t.formulas.recallHint}</AppText> : null}
      </Sticker>

      {q.kind === "arvuta" ? (
        <>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Input
                value={text}
                onChangeText={(x) => {
                  setText(x);
                  setUnreadable(false);
                }}
                editable={!finished}
                onSubmitEditing={check}
                placeholder={t.formulas.answerPlaceholder}
                accessibilityLabel={t.formulas.answerPlaceholder}
                keyboardType="numbers-and-punctuation"
              />
            </View>
            {q.unit ? <AppText variant="bodyBold">{q.unit}</AppText> : null}
          </View>
          {unreadable ? <AppText color={colors.coral}>{t.formulas.unreadable}</AppText> : null}
          {hint && !finished ? (
            <Sticker color={colors.sunSoft} shadow={2}>
              <AppText variant="bodyBold">{q.name}</AppText>
              <MathView tex={q.tex} label={q.name} />
            </Sticker>
          ) : null}
          {!finished ? (
            <View style={styles.row}>
              <Button title={t.formulas.check} onPress={check} disabled={!text.trim()} color={accent.main} />
              {!hint ? <Button kind="ghost" icon="bulb" title={t.formulas.hint} onPress={() => setHint(true)} /> : null}
            </View>
          ) : null}
          {!finished ? (
            <Pressable onPress={() => finish(false)} accessibilityRole="button">
              <AppText variant="small" style={{ textDecorationLine: "underline" }}>
                {t.formulas.giveUp}
              </AppText>
            </Pressable>
          ) : null}
        </>
      ) : null}

      {q.kind === "valiValem" || q.kind === "valiNimi"
        ? q.options.map((o, i) => {
            const right = finished && i === q.correct;
            const wrong = finished && i === picked && i !== q.correct;
            return (
              <Sticker
                key={i}
                shadow={2}
                color={right ? colors.mintSoft : wrong ? colors.coralSoft : colors.surface}
                onPress={() => {
                  if (finished) return;
                  setPicked(i);
                  finish(i === q.correct);
                }}
                style={styles.row}
              >
                <View style={{ flex: 1 }}>
                  {q.kind === "valiValem" ? <MathView tex={o} size={17} /> : <AppText variant="bodyBold">{o}</AppText>}
                </View>
                {right ? <Ionicons name="checkmark-circle" size={22} color={colors.mint} /> : null}
                {wrong ? <Ionicons name="close-circle" size={22} color={colors.coral} /> : null}
              </Sticker>
            );
          })
        : null}

      {q.kind === "meenuta" && state === "kysib" ? (
        <Button title={t.formulas.showFormula} icon="eye" color={accent.main} onPress={() => setState("naitab")} />
      ) : null}
      {q.kind === "meenuta" && state !== "kysib" ? (
        <Sticker color={accent.soft}>
          <MathView tex={q.tex} size={23} center label={q.name} />
        </Sticker>
      ) : null}
      {q.kind === "meenuta" && state === "naitab" ? (
        <View style={styles.row}>
          <Button small title={t.review.again} color={colors.coral} onPress={() => finish(false)} />
          <Button small title={t.review.hard} color="#E0A100" onPress={() => finish(true, Rating.Hard)} />
          <Button small title={t.formulas.knew} color={colors.mint} onPress={() => finish(true, Rating.Good)} />
        </View>
      ) : null}

      {finished ? <Feedback question={q} ok={state === "oige"} onNext={onNext} accent={accent.main} /> : null}
    </>
  );
}

function Feedback({ question: q, ok, onNext, accent }: { question: Question; ok: boolean; onNext: () => void; accent: string }) {
  const place = findFormula(q.formulaId);
  const addThought = useFormulas((s) => s.addThought);
  const own = useFormulas((s) => s.own);
  const sheet = place?.sheet ?? own.find((o) => o.id === q.formulaId)?.sheet;
  const [note, setNote] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  return (
    <View style={{ gap: space.md }}>
      <Sticker color={ok ? colors.mintSoft : colors.coralSoft} shadow={3} style={{ gap: space.sm }}>
        <AppText variant="heading">{ok ? t.formulas.right : t.formulas.wrong}</AppText>
        {q.kind === "arvuta" ? (
          <>
            <AppText variant="bodyBold">{t.formulas.answerIs(`${formatAnswer(q.answer)} ${q.unit}`.trim())}</AppText>
            <AppText variant="small">{q.name}</AppText>
            <MathView tex={q.tex} label={q.name} />
          </>
        ) : null}
        {place ? <RichText small text={place.formula.where} /> : null}
        {place ? <RichText small text={place.formula.use} /> : null}
      </Sticker>

      {saved ? <AppText variant="small">{t.formulas.thoughtSaved}</AppText> : null}
      {!saved && note === null ? <View style={styles.row}><Pill label={t.formulas.addThought} onPress={() => setNote("")} /></View> : null}
      {!saved && note !== null && sheet ? (
        <View style={{ gap: space.sm }}>
          <Input value={note} onChangeText={setNote} multiline autoFocus placeholder={t.formulas.thoughtPlaceholder} style={{ minHeight: 80 }} />
          <Button
            small
            kind="secondary"
            title={t.formulas.saveThought}
            disabled={!note.trim()}
            onPress={() => {
              addThought(sheet, q.formulaId, note);
              setSaved(true);
            }}
          />
        </View>
      ) : null}

      <Button title={t.formulas.next} icon="arrow-forward" color={accent} onPress={onNext} />
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", gap: space.md },
  row: { flexDirection: "row", alignItems: "center", gap: space.sm, flexWrap: "wrap" },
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
  emoji: { fontSize: 64, lineHeight: 76 },
});
