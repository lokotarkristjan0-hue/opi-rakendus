// Kerge näidisülesanne: kõigepealt küsimus, lahendus avaneb nupust.
import { useState } from "react";
import { View } from "react-native";

import { MathView } from "./MathView";
import { RichText } from "./RichText";
import { AppText, Button, Sticker } from "@/components/ui";
import { examples } from "@/features/formulas/content/examples";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

export function ExampleCard({ formulaId }: { formulaId: string }) {
  const [open, setOpen] = useState(false);
  const example = examples[formulaId];
  if (!example) return null;
  return (
    <Sticker shadow={3} style={{ gap: space.sm }}>
      <AppText variant="label">{t.formulas.example.title}</AppText>
      <RichText text={example.q} />
      {open ? (
        <>
          {example.steps.map(([text, tex], i) => (
            <View key={i} style={{ gap: 2 }}>
              <RichText text={text} small />
              <MathView tex={tex} label={text} size={18} />
            </View>
          ))}
          <AppText variant="bodyBold" color={colors.mint}>
            {t.formulas.answerIs(example.answer)}
          </AppText>
        </>
      ) : (
        <View style={{ flexDirection: "row" }}>
          <Button small kind="secondary" icon="eye" title={t.formulas.example.show} onPress={() => setOpen(true)} />
        </View>
      )}
    </Sticker>
  );
}
