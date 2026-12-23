// Oma valemi lisamine ja muutmine. Valemit saab kirjutada tavalise tekstina, eelvaade tekib kohe.
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { MathView } from "@/components/formulas/MathView";
import { AppText, Button, EmptyState, Input, Pill, Screen, Sticker } from "@/components/ui";
import { requireAccount } from "@/features/account/gate";
import { isSheetId } from "@/features/formulas/content";
import { sheetLook } from "@/features/formulas/look";
import { useMathEngine } from "@/features/formulas/mathLoader";
import { toTex } from "@/features/formulas/simpleMath";
import { useFormulas } from "@/features/formulas/store";
import type { SheetId } from "@/features/formulas/types";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

const SNIPPETS: { label: string; text: string }[] = [
  { label: "x²", text: "^2" },
  { label: "xₙ", text: "_n" },
  { label: "√", text: "sqrt(" },
  { label: "a/b", text: "/" },
  { label: "·", text: " * " },
  { label: "±", text: " +- " },
  { label: "≤", text: " <= " },
  { label: "π", text: "pi" },
  { label: "α", text: "alpha" },
  { label: "Δ", text: "Delta" },
  { label: "λ", text: "lambda" },
  { label: "ω", text: "omega" },
];

export default function LisaValemScreen() {
  const { leht, id } = useLocalSearchParams<{ leht: string; id?: string }>();
  if (!isSheetId(leht)) {
    return (
      <Screen back>
        <EmptyState emoji="🤔" title={t.formulas.notFound} text={t.formulas.notFoundText} />
      </Screen>
    );
  }
  return <OwnForm key={id ?? "uus"} sheet={leht} id={id} />;
}

function OwnForm({ sheet, id }: { sheet: SheetId; id?: string }) {
  const [old] = useState(() => useFormulas.getState().own.find((o) => o.id === id));
  const saveOwn = useFormulas((s) => s.saveOwn);
  const { engine } = useMathEngine();
  const [name, setName] = useState(old?.name ?? "");
  const [source, setSource] = useState(old?.source ?? "");
  const [where, setWhere] = useState(old?.where ?? "");
  const [note, setNote] = useState(old?.note ?? "");

  const tex = toTex(source);
  const broken = Boolean(source.trim() && engine?.renderMath(tex, true).error);

  const save = () => {
    const data = { sheet, name: name.trim(), source: source.trim(), tex, where: where.trim(), note: note.trim() };
    requireAccount(
      "formula",
      () => {
        saveOwn(data, old?.id);
        leave();
      },
      { kind: "formula", data },
    );
  };

  const leave = () => {
    if (router.canGoBack()) router.back();
    else router.replace({ pathname: "/valemid/[leht]", params: { leht: sheet } });
  };

  return (
    <Screen back eyebrow={t.formulas.names[sheet]} title={old ? t.formulas.editOwn : t.formulas.addOwn}>
      <Input label={t.formulas.ownName} value={name} onChangeText={setName} placeholder={t.formulas.ownNamePlaceholder} />
      <Input
        label={t.formulas.ownTex}
        value={source}
        onChangeText={setSource}
        placeholder="nt v = sqrt(2*g*h)"
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
      />
      <View style={styles.pills}>
        {SNIPPETS.map((s) => (
          <Pill key={s.label} label={s.label} onPress={() => setSource((x) => x + s.text)} />
        ))}
      </View>
      <Sticker color={sheetLook[sheet].soft} shadow={3} style={{ minHeight: 76, justifyContent: "center" }}>
        {source.trim() ? (
          <MathView tex={tex} size={23} center label={source} />
        ) : (
          <AppText variant="small" center>
            {t.formulas.preview}
          </AppText>
        )}
      </Sticker>
      <AppText variant="small">{t.formulas.ownTexHint}</AppText>
      <Input label={t.formulas.where} value={where} onChangeText={setWhere} placeholder={t.formulas.ownWherePlaceholder} />
      <Input label={t.formulas.ownNote} value={note} onChangeText={setNote} multiline placeholder={t.formulas.ownNotePlaceholder} />
      {!name.trim() || !source.trim() ? (
        <AppText variant="small" color={colors.inkSoft}>
          {t.formulas.ownMissing}
        </AppText>
      ) : null}
      <Button title={t.common.save} icon="checkmark" onPress={save} disabled={!name.trim() || !source.trim() || broken} />
    </Screen>
  );
}

const styles = StyleSheet.create({ pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm } });
