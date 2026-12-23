// Animatsioon, millega saab mängida: liugurid, lohistatavad punktid ja valem arvudega.
import { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, type GestureResponderEvent, Platform, StyleSheet, View, type ViewStyle } from "react-native";
import Svg from "react-native-svg";

import { Slider } from "./Slider";
import { AppText, Button, Pill, Sticker } from "@/components/ui";
import { demosFor } from "@/features/formulas/demos";
import { H, W } from "@/features/formulas/demos/kit";
import type { Demo, Param, Values } from "@/features/formulas/demos/types";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

const TOUCH = 44;
const webDrag = Platform.OS === "web" ? ({ touchAction: "none", userSelect: "none", cursor: "grab" } as unknown as ViewStyle) : null;

const startValues = (demo: Demo): Values => Object.fromEntries(demo.params.map((x) => [x.id, x.start]));

// Hoiab väärtuse lubatud vahemikus ja sammu peal.
export function snap(param: Param, x: number): number {
  if (!Number.isFinite(x)) return param.start;
  const stepped = param.min + Math.round((x - param.min) / param.step) * param.step;
  return Number(Math.min(param.max, Math.max(param.min, stepped)).toFixed(6));
}

export function DemoCard({ formulaId, color }: { formulaId: string; color: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const list = demosFor(formulaId);
  if (list.length === 0) return null;
  if (!open) {
    return (
      <Sticker color={colors.sunSoft} style={{ gap: space.sm }}>
        <AppText variant="heading">{t.formulas.demo.title}</AppText>
        <AppText variant="small">{t.formulas.demo.intro}</AppText>
        <View style={styles.row}>
          <Button small icon="play" title={t.formulas.demo.open} color={color} onPress={() => setOpen(true)} />
        </View>
      </Sticker>
    );
  }
  return (
    <View style={{ gap: space.md }}>
      <View style={styles.row}>
        <AppText variant="heading" style={{ flex: 1 }}>
          {t.formulas.demo.title}
        </AppText>
        <Button small kind="ghost" title={t.formulas.demo.close} onPress={() => setOpen(false)} />
      </View>
      {list.length > 1 ? (
        <View style={styles.row}>
          {list.map((x, i) => (
            <Pill key={i} label={x.title ?? t.formulas.demo.main} selected={i === index} onPress={() => setIndex(i)} color={color} />
          ))}
        </View>
      ) : null}
      <DemoPlayer key={index} demo={list[index]} color={color} />
    </View>
  );
}

function DemoPlayer({ demo, color }: { demo: Demo; color: string }) {
  const [values, setValues] = useState(() => startValues(demo));
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(demo.rate !== undefined);
  const [width, setWidth] = useState(0);
  const scale = width / W;

  // Kui seadmes on liikumine vähendatud, ei hakka animatsioon ise käima.
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled().then((less) => {
      if (alive && less) setPlaying(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!playing || !demo.rate) return;
    const rate = demo.rate(values);
    let last: number | null = null;
    let frame = requestAnimationFrame(function tick(now) {
      if (last !== null) {
        const passed = Math.min(0.1, (now - last) / 1000);
        setTime((x) => x + passed * rate);
      }
      last = now;
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, demo, values]);

  const change = (next: Values) =>
    setValues((old) => {
      const result = { ...old };
      for (const param of demo.params) if (param.id in next) result[param.id] = snap(param, next[param.id]);
      return result;
    });

  return (
    <View style={{ gap: space.md }}>
      <View style={styles.stage} onLayout={(e) => setWidth(e.nativeEvent.layout.width - 4)}>
        {width > 0 ? (
          <>
            <Svg width={width} height={H * scale} viewBox={`0 0 ${W} ${H}`}>
              {demo.draw(values, time)}
            </Svg>
            {demo.handles?.map((h) => {
              const [x, y] = h.at(values);
              return <DragPoint key={h.label} label={h.label} x={x * scale} y={y * scale} color={color} onDrag={(px, py) => change(h.move(values, [px / scale, py / scale]))} />;
            })}
          </>
        ) : null}
      </View>

      <Sticker color={colors.surface} shadow={2} style={{ gap: 2, paddingVertical: space.md }}>
        {demo.result(values, time).map((line, i) => (
          <AppText key={i} variant="bodyBold">
            {line}
          </AppText>
        ))}
      </Sticker>

      <AppText variant="body">💡 {demo.tryThis}</AppText>
      {demo.handles ? <AppText variant="small">{t.formulas.demo.drag}</AppText> : null}

      <View style={{ gap: space.sm }}>
        {demo.params
          .filter((x) => !x.hidden)
          .map((x) => (
            <Slider key={x.id} param={x} value={values[x.id]} color={color} onChange={(value) => change({ [x.id]: value })} />
          ))}
      </View>

      <View style={styles.row}>
        {demo.rate ? (
          <Button small kind="secondary" icon={playing ? "pause" : "play"} title={playing ? t.formulas.demo.pause : t.formulas.demo.play} onPress={() => setPlaying(!playing)} />
        ) : null}
        <Button
          small
          kind="ghost"
          icon="refresh"
          title={t.formulas.demo.reset}
          onPress={() => {
            setValues(startValues(demo));
            setTime(0);
          }}
        />
      </View>
    </View>
  );
}

type DragProps = { label: string; x: number; y: number; color: string; onDrag: (x: number, y: number) => void };

function DragPoint({ label, x, y, color, onDrag }: DragProps) {
  const start = useRef({ px: 0, py: 0, x: 0, y: 0 });
  const [held, setHeld] = useState(false);
  const grant = ({ nativeEvent: e }: GestureResponderEvent) => {
    start.current = { px: e.pageX, py: e.pageY, x, y };
    setHeld(true);
  };
  const move = ({ nativeEvent: e }: GestureResponderEvent) => {
    const s = start.current;
    onDrag(s.x + e.pageX - s.px, s.y + e.pageY - s.py);
  };
  return (
    <View
      style={[styles.touch, { left: x - TOUCH / 2, top: y - TOUCH / 2 }, webDrag]}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={grant}
      onResponderMove={move}
      onResponderRelease={() => setHeld(false)}
      onResponderTerminate={() => setHeld(false)}
      accessibilityLabel={t.formulas.demo.dragPoint(label)}
    >
      <View pointerEvents="none" style={[styles.point, { backgroundColor: color }, held && { transform: [{ scale: 1.25 }] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: space.sm, flexWrap: "wrap" },
  stage: { backgroundColor: colors.background, borderWidth: 2, borderColor: colors.ink, borderRadius: radius.md, overflow: "hidden" },
  touch: { position: "absolute", width: TOUCH, height: TOUCH, alignItems: "center", justifyContent: "center" },
  point: { width: 18, height: 18, borderRadius: 9, borderWidth: 3, borderColor: "#FFFFFF", boxShadow: `0px 0px 0px 2px ${colors.ink}` },
});
