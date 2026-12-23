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
import { isSheetId, sheets } from "@/features/formulas/content";
import { DEMO_IDS } from "@/features/formulas/demos";
import { sheetLook } from "@/features/formulas/look";
import { isFormulaDue } from "@/features/formulas/practice";
import { useFormulas } from "@/features/formulas/store";
import { filtersFor, inTrack, matchesFilter, stageOf } from "@/features/formulas/stages";
import type { Formula, SheetId, SheetTrack, StageFilter } from "@/features/formulas/types";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

type Tab = "valemid" | "omad" | "motted";
const TABS: Tab[] = ["valemid", "omad", "motted"];

export default function ValemilehtScreen() {
  const { leht, rada } = useLocalSearchParams<{ leht: string; rada?: string }>();
  if (!isSheetId(leht)) {
    return (
      <Screen back>
        <EmptyState emoji="🤔" title={t.formulas.notFound} text={t.formulas.notFoundText} />
      </Screen>
    );
  }
  return rada === "olump" ? <OlympiadSheetView id={leht} /> : <SheetView id={leht} />;
}

// Olümpiaadi leht: ainult olümpiaadi valemid. Oma valemid ja kõik mõtted on tavalisel lehel.
function OlympiadSheetView({ id }: { id: SheetId }) {
  return (
    <Screen back eyebrow={t.formulas.names[id]} title={t.formulas.olympiad.sheet}>
      <AppText variant="body">{t.formulas.olympiad.intro}</AppText>
      <FormulaList id={id} track="olump" />
    </Screen>
  );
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
      {tab === "valemid" ? <FormulaList id={id} track="tava" /> : null}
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

function FormulaList({ id, track }: { id: SheetId; track: SheetTrack }) {
  const stats = useFormulas((s) => s.stats);
  const now = useNow();
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState<StageFilter>("kool");
  const [open, setOpen] = useState<string | null>(null);
  const look = sheetLook[id];

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  // Alguses on näha koolivalemid. Otsing leiab siis ka ülikooli valemid, aga mitte olümpiaadi omi.
  const inScope = (f: Formula, searching: boolean) =>
    inTrack(f, track) && (track === "olump" || (searching && stage === "kool") || matchesFilter(f, stage));
  const matches = (f: Formula, sectionName: string) => {
    const text = `${f.name} ${f.use} ${sectionName}`.toLowerCase();
    return inScope(f, words.length > 0) && words.every((w) => text.includes(w));
  };
  const sections = sheets[id].sections
    .map((s) => ({ ...s, formulas: s.formulas.filter((f) => matches(f, s.name)) }))
    .filter((s) => s.formulas.length > 0);
  const inSheet = sheets[id].sections.flatMap((s) => s.formulas).filter((f) => inScope(f, false));
  const learned = inSheet.filter((f) => stats[f.id]).length;
  const due = inSheet.filter((f) => isFormulaDue(stats[f.id], now)).length;

  const sources = sheets[id].sources.filter((s) => (track === "olump") === (s.olympiad ?? false));

  const practice = (jaotis?: string) =>
    router.push({
      pathname: "/valemid/harjuta/[leht]",
      params: { leht: id, ...(jaotis ? { jaotis } : {}), ...(track === "olump" ? { rada: track } : { tase: stage }) },
    });

  return (
    <>
      <Sticker color={look.soft} style={{ gap: space.md }}>
        <AppText variant="body">{t.formulas.progress(learned, inSheet.length, due)}</AppText>
        <Button title={t.formulas.practice} icon="barbell" color={look.main} onPress={() => practice()} />
      </Sticker>

      <Input value={query} onChangeText={setQuery} placeholder={t.formulas.search} accessibilityLabel={t.formulas.search} />
      {track === "tava" ? (
        <>
          <View style={styles.pills}>
            {filtersFor(id).map((x) => (
              <Pill key={x} label={t.formulas.stageFilters[x]} selected={stage === x} onPress={() => setStage(x)} color={look.main} />
            ))}
          </View>
          <AppText variant="small">{t.formulas.stageHint}</AppText>
        </>
      ) : null}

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
                    onPress={() => router.push({ pathname: "/valemid/valem/[id]", params: { id: f.id, ...(track === "olump" ? { rada: track } : {}) } })}
                    style={{ gap: space.xs, paddingVertical: space.md }}
                  >
                    <View style={styles.row}>
                      <AppText variant="bodyBold" style={{ flex: 1 }}>
                        {f.name}
                      </AppText>
                      {DEMO_IDS.includes(f.id) ? <Ionicons name="play-circle" size={18} color={look.main} accessibilityLabel={t.formulas.demo.has} /> : null}
                      {stats[f.id] ? <Ionicons name="checkmark-circle" size={18} color={colors.mint} accessibilityLabel={t.formulas.practiced} /> : null}
                      <AppText variant="small">{t.formulas.stage(stageOf(f, track))}</AppText>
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

      {sources.length > 0 ? (
        <View style={{ gap: space.sm, marginTop: space.lg }}>
          <AppText variant="label">{t.formulas.sources}</AppText>
          <AppText variant="small">{t.formulas.sourcesHint}</AppText>
          {sources.map((s) => (
            <Pressable key={s.url} onPress={() => Linking.openURL(s.url)} accessibilityRole="link" style={styles.source}>
              <Ionicons name="open-outline" size={16} color={look.main} />
              <AppText variant="bodyBold" color={look.main} style={{ flexShrink: 1 }}>
                {s.title}
              </AppText>
              <AppText variant="small">{s.note}</AppText>
            </Pressable>
          ))}
        </View>
      ) : null}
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
