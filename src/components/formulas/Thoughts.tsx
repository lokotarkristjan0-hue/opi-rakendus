// Õpilase enda mõtted ja järeldused: kirjuta, muuda, kustuta.
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { router } from "expo-router";

import { RichText } from "./RichText";
import { confirmDelete } from "@/components/confirm";
import { AppText, Button, Input, Sticker } from "@/components/ui";
import { requireAccount, useIsGuest } from "@/features/account/gate";
import { findFormula } from "@/features/formulas/content";
import { useFormulas, type Thought } from "@/features/formulas/store";
import { useFormulaSync } from "@/features/formulas/sync";
import type { SheetId } from "@/features/formulas/types";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

type Props = {
  sheet: SheetId;
  formulaId: string | null; // null = üldine mõte
  all?: boolean; // näita kõiki selle valemilehe mõtteid, ka valemite juures olevaid
};

export function Thoughts({ sheet, formulaId, all }: Props) {
  const thoughts = useFormulas((s) => s.thoughts);
  const own = useFormulas((s) => s.own);
  const addThought = useFormulas((s) => s.addThought);
  const status = useFormulaSync((s) => s.status);
  const guest = useIsGuest();
  const [text, setText] = useState("");

  const list = thoughts.filter((x) => x.sheet === sheet && (all || x.formulaId === formulaId));
  const nameOf = (id: string | null) => (id ? (findFormula(id)?.formula.name ?? own.find((o) => o.id === id)?.name) : undefined);

  const save = () =>
    requireAccount(
      "thought",
      () => {
        addThought(sheet, formulaId, text);
        setText("");
      },
      { kind: "thought", sheet, formulaId, text },
    );

  return (
    <View style={{ gap: space.md }}>
      <Input
        value={text}
        onChangeText={setText}
        multiline
        accessibilityLabel={t.formulas.thoughts}
        placeholder={formulaId ? t.formulas.thoughtPlaceholder : t.formulas.thoughtPlaceholderGeneral}
        style={{ minHeight: 88 }}
      />
      <View style={styles.row}>
        <Button
          small
          icon="bulb"
          title={t.formulas.saveThought}
          disabled={!text.trim()}
          onPress={save}
        />
        <AppText variant="small" style={{ flex: 1 }}>
          {guest ? "" : t.formulas.syncStatus[status]}
        </AppText>
      </View>
      {list.map((x) => (
        <ThoughtCard key={x.id} thought={x} formulaName={all ? nameOf(x.formulaId) : undefined} />
      ))}
      {list.length === 0 ? <AppText variant="small">{t.formulas.noThoughts}</AppText> : null}
    </View>
  );
}

function ThoughtCard({ thought, formulaName }: { thought: Thought; formulaName?: string }) {
  const updateThought = useFormulas((s) => s.updateThought);
  const deleteThought = useFormulas((s) => s.deleteThought);
  const [draft, setDraft] = useState<string | null>(null);
  const date = thought.updatedAt.slice(0, 10).split("-").reverse().join(".");

  if (draft !== null) {
    return (
      <Sticker shadow={2} style={{ gap: space.sm }}>
        <Input value={draft} onChangeText={setDraft} multiline autoFocus accessibilityLabel={t.common.edit} />
        <View style={styles.row}>
          <Button
            small
            title={t.common.save}
            disabled={!draft.trim()}
            onPress={() => {
              updateThought(thought.id, draft);
              setDraft(null);
            }}
          />
          <Button small kind="ghost" title={t.common.cancel} onPress={() => setDraft(null)} />
        </View>
      </Sticker>
    );
  }
  return (
    <Sticker color={colors.sunSoft} shadow={2} style={{ gap: space.sm }}>
      <RichText text={thought.text} />
      <View style={styles.row}>
        <AppText variant="small" style={{ flex: 1 }}>
          {date}
        </AppText>
        <Button small kind="ghost" title={t.common.edit} onPress={() => setDraft(thought.text)} />
        <Button small kind="ghost" title={t.common.delete} onPress={() => confirmDelete(() => deleteThought(thought.id))} />
      </View>
      {formulaName && thought.formulaId ? (
        <Button
          small
          kind="secondary"
          icon="link"
          title={formulaName}
          onPress={() => router.push({ pathname: "/valemid/valem/[id]", params: { id: thought.formulaId! } })}
        />
      ) : null}
    </Sticker>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: "row", alignItems: "center", gap: space.sm, flexWrap: "wrap" } });
