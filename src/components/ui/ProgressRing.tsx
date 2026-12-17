// Ümmargune edenemise näidik (nt valmisoleku protsent).
import { StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { AppText } from "./AppText";
import { colors } from "@/theme";

type Props = {
  value: number | null; // 0..100
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
};

export function ProgressRing({ value, size = 96, stroke = 10, color = colors.primary, label }: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = value == null ? 0 : Math.max(0, Math.min(100, value));
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.line} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={c * (1 - pct / 100)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>
        <AppText variant={size >= 90 ? "heading" : "bodyBold"}>{value == null ? "–" : `${pct}%`}</AppText>
        {label ? <AppText variant="small">{label}</AppText> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ center: { alignItems: "center", justifyContent: "center" } });
