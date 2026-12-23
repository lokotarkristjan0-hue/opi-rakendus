// Liugur ühe suuruse muutmiseks. Töötab hiire, sõrme, klaviatuuri ja ekraanilugejaga.
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRef, useState } from "react";
import { type GestureResponderEvent, Platform, Pressable, StyleSheet, View, type ViewProps, type ViewStyle } from "react-native";

import { AppText } from "@/components/ui";
import { n } from "@/features/formulas/demos/kit";
import type { Param } from "@/features/formulas/demos/types";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

type Props = { param: Param; value: number; color: string; onChange: (value: number) => void };

const KNOB = 26;
// Sõrmega saab lehte endiselt üles-alla kerida.
const webTouch = Platform.OS === "web" ? ({ touchAction: "pan-y", userSelect: "none", cursor: "pointer" } as unknown as ViewStyle) : null;

export function Slider({ param, value, color, onChange }: Props) {
  const [width, setWidth] = useState(0);
  const start = useRef({ x: 0, share: 0 });
  const share = (value - param.min) / (param.max - param.min);
  const room = Math.max(1, width - KNOB);
  const set = (s: number) => onChange(param.min + Math.min(1, Math.max(0, s)) * (param.max - param.min));
  const nudge = (k: number) => onChange(value + k * param.step);

  const grant = (e: GestureResponderEvent) => {
    const s = Math.min(1, Math.max(0, (e.nativeEvent.locationX - KNOB / 2) / room));
    start.current = { x: e.nativeEvent.pageX, share: s };
    set(s);
  };
  const move = (e: GestureResponderEvent) => set(start.current.share + (e.nativeEvent.pageX - start.current.x) / room);
  const keys =
    Platform.OS === "web"
      ? ({
          tabIndex: 0,
          onKeyDown: (e: { key: string; preventDefault: () => void }) => {
            const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
            if (!step) return;
            e.preventDefault();
            nudge(step);
          },
        } as unknown as ViewProps)
      : null;
  const shown = `${n(value)}${param.unit ? ` ${param.unit}` : ""}`;

  return (
    <View>
      <View style={styles.head}>
        <AppText variant="bodyBold" color={color}>
          {param.sym}
        </AppText>
        <AppText variant="small" style={{ flex: 1 }}>
          {param.name}
        </AppText>
        <AppText variant="bodyBold">{shown}</AppText>
      </View>
      <View style={styles.row}>
        <Pressable onPress={() => nudge(-1)} hitSlop={6} accessibilityRole="button" accessibilityLabel={t.formulas.demo.less(param.name)} style={styles.step}>
          <Ionicons name="remove" size={16} color={colors.ink} />
        </Pressable>
        <View
          {...keys}
          style={[styles.touch, webTouch]}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
          onStartShouldSetResponder={() => true}
          onMoveShouldSetResponder={() => true}
          onResponderTerminationRequest={() => false}
          onResponderGrant={grant}
          onResponderMove={move}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={`${param.sym}, ${param.name}`}
          accessibilityValue={{ min: param.min, max: param.max, now: value, text: shown }}
          accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
          onAccessibilityAction={(e) => nudge(e.nativeEvent.actionName === "increment" ? 1 : -1)}
        >
          <View pointerEvents="none" style={styles.track}>
            <View style={{ width: `${share * 100}%`, height: "100%", backgroundColor: color }} />
          </View>
          <View pointerEvents="none" style={[styles.knob, { left: share * room }]} />
        </View>
        <Pressable onPress={() => nudge(1)} hitSlop={6} accessibilityRole="button" accessibilityLabel={t.formulas.demo.more(param.name)} style={styles.step}>
          <Ionicons name="add" size={16} color={colors.ink} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: "row", alignItems: "center", gap: space.sm },
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  step: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: colors.ink, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  touch: { flex: 1, height: 40, justifyContent: "center" },
  track: { height: 10, borderRadius: radius.pill, borderWidth: 2, borderColor: colors.ink, backgroundColor: colors.surface, overflow: "hidden" },
  knob: { position: "absolute", width: KNOB, height: KNOB, borderRadius: KNOB / 2, borderWidth: 2, borderColor: colors.ink, backgroundColor: colors.sun },
});
