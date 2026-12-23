// Ühe aine valemileht: valemid teemade kaupa, oma valemid ja oma mõtted.
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Linking from "expo-linking";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { MathView } from "@/components/formulas/MathView";
import { Thoughts } from "@/components/formulas/Thoughts";
import { AppText, Button, EmptyState, Input, Pill, Screen, Sticker } from "@/components/ui";
import { useNow } from "@/data/selectors";
import { formulaCount, isSheetId, sheets } from "@/features/formulas/content";
import { sheetLook } from "@/features/formulas/look";
import { isFormulaDue } from "@/features/formulas/practice";
import { useFormulas } from "@/features/formulas/store";
import { filterOf, filtersFor, stageOf } from "@/features/formulas/stages";
import type { Formula, SheetId, StageFilter } from "@/features/formulas/types";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

type Tab = "valemid" | "omad" | "motted";
const TABS: Tab[] = ["valemid", "omad", "motted"];

export default function ValemilehtScreen() {
  const { leht } = useLocalSearchParams<{ leht: string }>();
  if (!isSheetId(leht)) {
    return (
      <Screen back>
        <EmptyState emoji="🤔" title={t.formulas.notFound} text={t.formulas.notFoundText} />
      </Screen>
    );
  }
  return <SheetView id={leht} />;
}

function SheetView({ id }: { id: SheetId }) {
  const [tab, setTab] = useState<Tab>("valemid");
  const look = sheetLook[id];
  return (
    <Screen back eyebrow={t.formulas.sheet} title={t.formulas.names[id]}>
      <View style={styles.pills}>
        {TABS.map((x) => (
          <Pill key={x} label={t.formulas.tabs[x]} selected={tab === x} onPress={() => setTab(x)} color={look.main} />
        ))}
      </View>
      {tab === "valemid" ? <FormulaList id={id} /> : null}
      {tab === "omad" ? <OwnList id={id} /> : null}
      {tab === "motted" ? (
        <>
          <AppText variant="small">{t.formulas.thoughtsHint}</AppText>
          <Thoughts sheet={id} formulaId={null} all />
        </>
      ) : null}
    </Screen>
  );
}

function FormulaList({ id }: { id: SheetId }) {
  const stats = useFormulas((s) => s.stats);
  const now = useNow();
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState<StageFilter | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const look = sheetLook[id];

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (f: Formula, sectionName: string) => {
    const text = `${f.name} ${f.use} ${sectionName}`.toLowerCase();
    return (!stage || filterOf(f) === stage) && words.every((w) => text.includes(w));
  };
  const sections = sheets[id].sections
    .map((s) => ({ ...s, formulas: s.formulas.filter((f) => matches(f, s.name)) }))
    .filter((s) => s.formulas.length > 0);
  const inSheet = sheets[id].sections.flatMap((s) => s.formulas);
  const learned = inSheet.filter((f) => stats[f.id]).length;
  const due = inSheet.filter((f) => isFormulaDue(stats[f.id], now)).length;

  const practice = (jaotis?: string) =>
    router.push({
      pathname: "/valemid/harjuta/[leht]",
      params: { leht: id, ...(jaotis ? { jaotis } : {}), ...(stage ? { tase: stage } : {}) },
    });

  return (
    <>
      <Sticker color={look.soft} style={{ gap: space.md }}>
        <AppText variant="body">{t.formulas.progress(learned, formulaCount(id), due)}</AppText>
        <Button title={t.formulas.practice} icon="barbell" color={look.main} onPress={() => practice()} />
      </Sticker>

      <Input value={query} onChangeText={setQuery} placeholder={t.formulas.search} accessibilityLabel={t.formulas.search} />
      <View style={styles.pills}>
        <Pill label={t.formulas.allStages} selected={stage === null} onPress={() => setStage(null)} color={look.main} />
        {filtersFor(id).map((x) => (
          <Pill key={x} label={t.formulas.stageFilters[x]} selected={stage === x} onPress={() => setStage(x)} color={look.main} />
        ))}
      </View>

      <AppText variant="small">{t.formulas.stageHint}</AppText>

      {sections.length === 0 ? <EmptyState emoji="🔍" title={t.formulas.nothing} text={t.formulas.nothingText} /> : null}
      {sections.map((s) => {
        const isOpen = words.length > 0 || open === s.id;
        const done = s.formulas.filter((f) => stats[f.id]).length;
        return (
          <View key={s.id} style={{ gap: space.sm }}>
            <Pressable
              onPress={() => setOpen(isOpen ? null : s.id)}
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              style={styles.sectionHead}
            >
              <Ionicons name={isOpen ? "chevron-down" : "chevron-forward"} size={20} color={colors.ink} />
              <AppText variant="heading" style={{ flex: 1 }}>
                {s.name}
              </AppText>
              <AppText variant="small">{t.formulas.sectionCount(done, s.formulas.length)}</AppText>
            </Pressable>
            {isOpen ? (
              <View style={{ gap: space.md }}>
                {s.formulas.map((f) => (
                  <Sticker
                    key={f.id}
                    shadow={3}
                    onPress={() => router.push({ pathname: "/valemid/valem/[id]", params: { id: f.id } })}
                    style={{ gap: space.xs, paddingVertical: space.md }}
                  >
                    <View style={styles.row}>
                      <AppText variant="bodyBold" style={{ flex: 1 }}>
                        {f.name}
                      </AppText>
                      {stats[f.id] ? <Ionicons name="checkmark-circle" size={18} color={colors.mint} accessibilityLabel={t.formulas.practiced} /> : null}
                      <AppText variant="small">{t.formulas.stage(stageOf(f))}</AppText>
                    </View>
                    <MathView tex={f.tex} label={f.name} size={18} />
                  </Sticker>
                ))}
                <Button small kind="secondary" icon="barbell" title={t.formulas.practiceSection} onPress={() => practice(s.id)} />
              </View>
            ) : null}
          </View>
        );
      })}

      <View style={{ gap: space.sm, marginTop: space.lg }}>
        <AppText variant="label">{t.formulas.sources}</AppText>
        <AppText variant="small">{t.formulas.sourcesHint}</AppText>
        {sheets[id].sources.map((s) => (
          <Pressable key={s.url} onPress={() => Linking.openURL(s.url)} accessibilityRole="link" style={styles.source}>
            <Ionicons name="open-outline" size={16} color={look.main} />
            <AppText variant="bodyBold" color={look.main} style={{ flexShrink: 1 }}>
              {s.title}
            </AppText>
            <AppText variant="small">{s.note}</AppText>
          </Pressable>
        ))}
      </View>
    </>
  );
}

function OwnList({ id }: { id: SheetId }) {
  const all = useFormulas((s) => s.own);
  const own = all.filter((o) => o.sheet === id);
  return (
    <>
      <Button
        title={t.formulas.addOwn}
        icon="add"
        color={sheetLook[id].main}
        onPress={() => router.push({ pathname: "/valemid/lisa/[leht]", params: { leht: id } })}
      />
      {own.length === 0 ? <EmptyState emoji="🧪" title={t.formulas.noOwn} text={t.formulas.noOwnText} /> : null}
      {own.map((o) => (
        <Sticker
          key={o.id}
          shadow={3}
          onPress={() => router.push({ pathname: "/valemid/valem/[id]", params: { id: o.id } })}
          style={{ gap: space.xs }}
        >
          <AppText variant="bodyBold">{o.name}</AppText>
          <MathView tex={o.tex} label={o.name} size={18} />
        </Sticker>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  sectionHead: { flexDirection: "row", alignItems: "center", gap: space.sm, paddingVertical: space.sm },
  source: { flexDirection: "row", alignItems: "center", gap: space.sm, flexWrap: "wrap" },
});
