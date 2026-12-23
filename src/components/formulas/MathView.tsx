// Valem eraldi real. Kui ei mahu ära, tehakse natuke väiksemaks ja vajadusel saab küljele kerida.
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { MathSvg } from "./MathSvg";
import { AppText } from "@/components/ui";
import { useMathEngine } from "@/features/formulas/mathLoader";
import { t } from "@/i18n";
import { colors } from "@/theme";

type Props = { tex: string; size?: number; color?: string; center?: boolean; label?: string };

const MIN_SCALE = 0.72;

// Ühel real võib olla mitu valemit (vahega \quad). Kitsal ekraanil lähevad need üksteise alla.
export function splitFormulas(tex: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < tex.length; i++) {
    if (tex.startsWith("\\{", i) || tex.startsWith("\\}", i)) {
      i += 1; // looksulg tekstina, mitte rühmitus
      continue;
    }
    if (tex[i] === "{" || tex.startsWith("\\begin", i) || tex.startsWith("\\left", i)) depth += tex.startsWith("\\leftrightarrow", i) ? 0 : 1;
    else if (tex[i] === "}" || tex.startsWith("\\end", i) || tex.startsWith("\\right", i)) depth -= tex.startsWith("\\rightarrow", i) ? 0 : 1;
    const gap = depth === 0 ? /^[,;]\s*\\q?quad(?![a-z])/.exec(tex.slice(i, i + 12)) : null;
    if (gap) {
      parts.push(tex.slice(start, i));
      start = i + gap[0].length;
      i = start - 1;
    }
  }
  parts.push(tex.slice(start));
  return parts.map((x) => x.trim()).filter(Boolean);
}

export function MathView({ tex, size = 19, color = colors.ink, center, label }: Props) {
  const { engine, failed } = useMathEngine();
  const [room, setRoom] = useState(0);

  if (failed) return <AppText variant="small">{tex}</AppText>;
  const images = engine ? splitFormulas(tex).map((x) => engine.renderMath(x, true)) : null;
  if (images?.some((x) => x.error)) {
    return (
      <AppText variant="small" color={colors.coral}>
        {t.formulas.texError}
      </AppText>
    );
  }

  return (
    <View
      style={[styles.row, center && { justifyContent: "center" }, !images && { minHeight: size * 2 }]}
      onLayout={(e) => setRoom(e.nativeEvent.layout.width)}
      accessible
      accessibilityRole="image"
      accessibilityLabel={label ?? tex}
    >
      {images?.map((image, i) => {
        const full = (image.width / 1000) * size;
        const scale = room > 0 && full > room ? Math.max(MIN_SCALE, room / full) : 1;
        const width = full * scale;
        const svg = <MathSvg key={i} xml={image.xml} width={width} height={(image.height / 1000) * size * scale} color={color} />;
        return room > 0 && width > room + 1 ? (
          <ScrollView key={i} horizontal style={{ width: room, flexGrow: 0 }}>
            {svg}
          </ScrollView>
        ) : (
          svg
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 26, rowGap: 6, paddingVertical: 4 },
});
