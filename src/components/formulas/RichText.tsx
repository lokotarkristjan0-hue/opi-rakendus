// Tekst, mille sees on $...$ vahel valemid. Iga sõna on eraldi tükk, et read murduksid ilusti.
import { StyleSheet, View } from "react-native";

import { MathSvg } from "./MathSvg";
import { AppText } from "@/components/ui";
import { useMathEngine } from "@/features/formulas/mathLoader";
import { colors } from "@/theme";

type Props = { text: string; small?: boolean; color?: string };

export function RichText({ text, small, color }: Props) {
  const { engine } = useMathEngine();
  const variant = small ? "small" : "body";
  const ink = color ?? (small ? colors.inkSoft : colors.ink);
  if (!/\$[^$\n]+\$/.test(text)) {
    return (
      <AppText variant={variant} color={ink}>
        {text}
      </AppText>
    );
  }
  const size = small ? 15 : 17;

  return (
    <View style={{ gap: 2 }}>
      {text.split("\n").map((line, l) => (
        <View key={l} style={styles.line}>
          {glue(line).map((group, g) => (
            <View key={g} style={styles.group}>
              {group.map((part, p) => {
                if (!part.math) {
                  return (
                    <AppText key={p} variant={variant} color={ink} style={styles.word}>
                      {part.text}
                    </AppText>
                  );
                }
                const image = engine?.renderMath(part.text, false);
                if (!image || image.error) {
                  return (
                    <AppText key={p} variant={variant} color={ink}>
                      {part.text}
                    </AppText>
                  );
                }
                return (
                  <MathSvg key={p} xml={image.xml} width={(image.width / 1000) * size} height={(image.height / 1000) * size} color={ink} />
                );
              })}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

type Part = { text: string; math: boolean };

// Rea tükid tühikute kohalt. Valem ja selle järel olev koma jäävad kokku.
function glue(line: string): Part[][] {
  const groups: Part[][] = [[]];
  const pieces = line.split(/(\$[^$]+\$)/);
  for (const piece of pieces) {
    if (/^\$[^$]+\$$/.test(piece)) {
      groups[groups.length - 1].push({ text: piece.slice(1, -1), math: true });
      continue;
    }
    piece.split(/(\s+)/).forEach((w) => {
      if (!w) return;
      if (/^\s+$/.test(w)) groups.push([]);
      else groups[groups.length - 1].push({ text: w, math: false });
    });
  }
  return groups.filter((g) => g.length > 0);
}

const styles = StyleSheet.create({
  line: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 5, rowGap: 3, minHeight: 20 },
  group: { flexDirection: "row", alignItems: "center", maxWidth: "100%" },
  word: { flexShrink: 1 },
});
