// Üks valem: tähised, kasutuskohad, tuletus samm-sammult ja oma mõtted.
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { confirmDelete } from "@/components/confirm";
import { DemoCard } from "@/components/formulas/DemoPlayer";
import { ExampleCard } from "@/components/formulas/ExampleCard";
import { MathView } from "@/components/formulas/MathView";
import { RichText } from "@/components/formulas/RichText";
import { Thoughts } from "@/components/formulas/Thoughts";
import { AppText, Button, EmptyState, Screen, Sticker } from "@/components/ui";
import { findFormula } from "@/features/formulas/content";
import { olympiadHints, type OlympiadHint } from "@/features/formulas/content/olympiad";
import { sheetLook } from "@/features/formulas/look";
import { stageOf } from "@/features/formulas/stages";
import { useFormulas } from "@/features/formulas/store";
import type { DeriveStep, SheetTrack } from "@/features/formulas/types";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

export default function ValemScreen() {
  const { id, rada } = useLocalSearchParams<{ id: string; rada?: string }>();
  const track: SheetTrack = rada === "olump" ? "olump" : "tava";
  const place = findFormula(id);
  const mine = useFormulas((s) => s.own.find((o) => o.id === id));
  const deleteOwn = useFormulas((s) => s.deleteOwn);

  if (!place && !mine) {
    return (
      <Screen back>
        <EmptyState emoji="🤔" title={t.formulas.notFound} text={t.formulas.notFoundText} />
      </Screen>
    );
  }

  const sheet = place ? place.sheet : mine!.sheet;
  const look = sheetLook[sheet];
  const { name, tex, where } = place ? place.formula : mine!;
  const hint = olympiadHints[id];
  const eyebrow = place ? `${place.section.name} · ${t.formulas.stage(stageOf(place.formula, track))}` : t.formulas.tabs.omad;

  return (
    <Screen back eyebrow={eyebrow} title={name}>
      <Sticker color={look.soft} shadow={5}>
        <MathView tex={tex} label={name} size={23} center />
      </Sticker>

      {where ? (
        <View style={{ gap: space.xs }}>
          <AppText variant="label">{t.formulas.where}</AppText>
          <RichText text={where} />
        </View>
      ) : null}

      {place ? (
        <View style={{ gap: space.xs }}>
          <AppText variant="label">{t.formulas.use}</AppText>
          <RichText text={place.formula.use} />
        </View>
      ) : mine!.note ? (
        <View style={{ gap: space.xs }}>
          <AppText variant="label">{t.formulas.ownNote}</AppText>
          <RichText text={mine!.note} />
        </View>
      ) : null}

      {place ? <DemoCard key={`mang-${id}`} formulaId={id} color={look.main} /> : null}
      {place ? <ExampleCard key={`naide-${id}`} formulaId={id} /> : null}

      <Button
        title={t.formulas.practiceThis}
        icon="barbell"
        color={look.main}
        onPress={() => router.push({ pathname: "/valemid/harjuta/[leht]", params: { leht: sheet, valem: id, ...(track === "olump" ? { rada: track } : {}) } })}
      />

      {place?.formula.derive ? <Derivation key={id} steps={place.formula.derive} accent={look.main} /> : null}

      {hint ? <OlympiadHintCard key={`vihje-${id}`} hint={hint} /> : null}

      <View style={{ gap: space.sm, marginTop: space.md }}>
        <AppText variant="heading">{t.formulas.thoughts}</AppText>
        <Thoughts sheet={sheet} formulaId={id} />
      </View>

      {mine ? (
        <View style={styles.row}>
          <Button
            small
            kind="secondary"
            icon="create-outline"
            title={t.common.edit}
            onPress={() => router.push({ pathname: "/valemid/lisa/[leht]", params: { leht: sheet, id } })}
          />
          <Button
            small
            kind="ghost"
            icon="trash-outline"
            title={t.common.delete}
            onPress={() =>
              confirmDelete(() => {
                if (router.canGoBack()) router.back();
                else router.replace("/");
                deleteOwn(id);
              })
            }
          />
        </View>
      ) : null}
    </Screen>
  );
}

// Olümpiaadivihje on kinni, kuni õpilane selle ise avab.
function OlympiadHintCard({ hint }: { hint: OlympiadHint }) {
  const [open, setOpen] = useState(false);
  return (
    <Sticker shadow={2} style={{ gap: space.sm }}>
      <AppText variant="label">🏆 {t.formulas.olympiad.hint}</AppText>
      {open ? (
        <>
          <RichText text={hint.text} />
          <AppText variant="small">{t.formulas.olympiad.next}</AppText>
          <View style={styles.row}>
            {hint.to.map((to) => (
              <Button
                key={to}
                small
                kind="secondary"
                icon="arrow-forward"
                title={findFormula(to)?.formula.name ?? to}
                onPress={() => router.push({ pathname: "/valemid/valem/[id]", params: { id: to, rada: "olump" } })}
              />
            ))}
          </View>
        </>
      ) : (
        <>
          <AppText variant="small">{t.formulas.olympiad.hintText}</AppText>
          <View style={styles.row}>
            <Button small kind="ghost" icon="bulb" title={t.formulas.olympiad.showHint} onPress={() => setOpen(true)} />
          </View>
        </>
      )}
    </Sticker>
  );
}

// Tuletus avaneb samm-sammult, et õpilane saaks järgmise sammu enne ise läbi mõelda.
function Derivation({ steps, accent }: { steps: DeriveStep[]; accent: string }) {
  const [shown, setShown] = useState(0);
  return (
    <View style={{ gap: space.md, marginTop: space.md }}>
      <AppText variant="heading">{t.formulas.derivation}</AppText>
      <AppText variant="small">{t.formulas.derivationHint}</AppText>
      {steps.slice(0, shown).map(([text, tex], i) => (
        <View key={i} style={styles.step}>
          <View style={[styles.num, { backgroundColor: accent }]}>
            <AppText variant="bodyBold" color="#FFFFFF">
              {i + 1}
            </AppText>
          </View>
          <View style={{ flex: 1, gap: space.xs }}>
            <RichText text={text} />
            {tex ? <MathView tex={tex} label={text} size={18} /> : null}
          </View>
        </View>
      ))}
      {shown < steps.length ? (
        <View style={styles.row}>
          <Button
            small
            kind="secondary"
            icon="arrow-down"
            title={shown === 0 ? t.formulas.firstStep : t.formulas.nextStep(shown + 1, steps.length)}
            onPress={() => setShown(shown + 1)}
          />
          <Button small kind="ghost" title={t.formulas.allSteps} onPress={() => setShown(steps.length)} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: space.sm, flexWrap: "wrap" },
  step: { flexDirection: "row", gap: space.md },
  num: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
});
