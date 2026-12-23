// Joonistamise põhiosad animatsioonide jaoks. Joonise suurus on alati W × H ühikut.
import type { ReactNode } from "react";
import { Circle, G, Line, Path, Rect, Text as SvgText } from "react-native-svg";

import type { Param, Point } from "./types";
import { colors, fonts } from "@/theme";

export const W = 320;
export const H = 200;
export const c = colors;
export const rad = Math.PI / 180;

// Arv eesti kujul umbes kolme tüvenumbriga.
/** `zero`: sellest väiksem arv on arvutusviga ja näidatakse nullina. */
export function n(x: number, digits = 3, zero = 1e-12): string {
  if (!Number.isFinite(x)) return "∞";
  const abs = Math.abs(x);
  if (abs <= zero) return "0";
  if (abs >= 1e6 || abs < 1e-3) {
    const [m, e] = x.toExponential(digits - 1).split("e");
    const up = String(Number(e)).replace(/[-0-9]/g, (d) => (d === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]));
    return `${Number(m)}·10${up}`.replace(".", ",").replace(/^-/, "−");
  }
  const text = abs >= 10 ** digits ? String(Math.round(x)) : String(Number(x.toPrecision(digits)));
  return text.replace(".", ",").replace("-", "−");
}

export const p = (
  id: string,
  sym: string,
  name: string,
  [min, max, step]: [number, number, number],
  start: number,
  unit?: string,
): Param => ({ id, sym, name, min, max, step, start, unit });

export const hidden = (id: string, [min, max, step]: [number, number, number], start: number): Param => ({
  id, sym: id, name: id, min, max, step, start, hidden: true,
});

export const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
export const polar = (from: Point, r: number, deg: number): Point => [from[0] + r * Math.cos(deg * rad), from[1] - r * Math.sin(deg * rad)];
export const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const range = (count: number) => Array.from({ length: Math.max(0, Math.round(count)) }, (_, i) => i);
// Juhuslik, aga alati samasugune arv 0…1.
export const noise = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
// Edasi-tagasi liikumine 0…1.
export const bounce = (x: number) => 1 - Math.abs((((x % 2) + 2) % 2) - 1);

type SegProps = { a: Point; b: Point; color?: string; w?: number; dash?: boolean };
export const Seg = ({ a, b, color = c.ink, w = 2, dash }: SegProps) => (
  <Line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? "5 5" : undefined} />
);

type TxtProps = { at: Point; children: string; color?: string; size?: number; anchor?: "start" | "middle" | "end" };
export const Txt = ({ at, children, color = c.ink, size = 13, anchor = "middle" }: TxtProps) => (
  <SvgText x={at[0]} y={at[1] + size * 0.35} fill={color} fontSize={size} fontFamily={fonts.bodyBold} textAnchor={anchor}>
    {children}
  </SvgText>
);

export function Arrow({ a, b, color = c.coral, w = 3, label }: SegProps & { label?: string }) {
  const len = dist(a, b);
  if (len < 3) return null;
  const u: Point = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const h = Math.min(9, len * 0.6);
  const base: Point = [b[0] - u[0] * h, b[1] - u[1] * h];
  const side = h * 0.55;
  return (
    <G>
      <Seg a={a} b={base} color={color} w={w} />
      <Path d={`M${b[0]} ${b[1]}L${base[0] - u[1] * side} ${base[1] + u[0] * side}L${base[0] + u[1] * side} ${base[1] - u[0] * side}Z`} fill={color} />
      {label ? <Txt at={[b[0] + u[0] * 11, b[1] + u[1] * 11]} color={color}>{label}</Txt> : null}
    </G>
  );
}

type DotProps = { at: Point; r?: number; color?: string; children?: string };
export const Dot = ({ at, r = 6, color = c.primary, children }: DotProps) => (
  <G>
    <Circle cx={at[0]} cy={at[1]} r={r} fill={color} stroke={c.ink} strokeWidth={r > 4 ? 2 : 0} />
    {children ? <Txt at={at} color="#FFFFFF" size={12}>{children}</Txt> : null}
  </G>
);

type BoxProps = { x: number; y: number; w: number; h: number; color?: string; line?: number; round?: number; opacity?: number };
export const Box = ({ x, y, w, h, color = c.primarySoft, line = 2, round = 0, opacity = 1 }: BoxProps) => (
  <Rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={round} fill={color} fillOpacity={opacity} stroke={line ? c.ink : "none"} strokeWidth={line} />
);

type PolyProps = { points: Point[]; color?: string; fill?: string; w?: number; closed?: boolean; dash?: boolean; opacity?: number };
export const Poly = ({ points, color = c.ink, fill = "none", w = 2, closed, dash, opacity = 1 }: PolyProps) =>
  points.length < 2 ? null : (
    <Path
      d={`M${points.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join("L")}${closed ? "Z" : ""}`}
      stroke={color}
      strokeWidth={w}
      strokeLinejoin="round"
      strokeDasharray={dash ? "5 5" : undefined}
      fill={fill}
      fillOpacity={opacity}
    />
  );

// Vedru kahe punkti vahel.
export function Spring({ a, b, coils = 9 }: { a: Point; b: Point; coils?: number }) {
  const len = dist(a, b) || 1;
  const u: Point = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const at = (s: number, side: number): Point => [a[0] + u[0] * len * s - u[1] * side, a[1] + u[1] * len * s + u[0] * side];
  const zig = range(coils * 2).map((i) => at(0.1 + (0.8 * (i + 0.5)) / (coils * 2), i % 2 ? 8 : -8));
  return <Poly points={[a, at(0.1, 0), ...zig, at(0.9, 0), b]} />;
}

// Teljestik: teisendab arvud joonise punktideks ja tagasi.
export function plot([x0, x1]: [number, number], [y0, y1]: [number, number], [l, top, r, bottom] = [0, 0, W, H]) {
  const sx = (r - l) / (x1 - x0);
  const sy = (bottom - top) / (y1 - y0);
  const at = (x: number, y: number): Point => [l + (x - x0) * sx, bottom - (y - y0) * sy];
  const clampY = (y: number) => Math.min(y1, Math.max(y0, y));
  return {
    at,
    back: ([px, py]: Point): Point => [x0 + (px - l) / sx, y0 + (bottom - py) / sy],
    axes: (grid = false): ReactNode => (
      <G>
        {grid
          ? range(Math.floor(x1) - Math.ceil(x0) + 1).map((i) => <Seg key={`x${i}`} a={at(Math.ceil(x0) + i, y0)} b={at(Math.ceil(x0) + i, y1)} color={c.line} w={1} />)
          : null}
        {grid
          ? range(Math.floor(y1) - Math.ceil(y0) + 1).map((i) => <Seg key={`y${i}`} a={at(x0, Math.ceil(y0) + i)} b={at(x1, Math.ceil(y0) + i)} color={c.line} w={1} />)
          : null}
        <Seg a={at(x0, clampY(0))} b={at(x1, clampY(0))} color={c.inkFaint} w={1.5} />
        {x0 <= 0 && x1 >= 0 ? <Seg a={at(0, y0)} b={at(0, y1)} color={c.inkFaint} w={1.5} /> : null}
      </G>
    ),
    // Joon ainult seal, kus see mahub pildile.
    curve: (f: (x: number) => number, color = c.primary, from = x0, to = x1, dash = false): ReactNode => {
      const parts: Point[][] = [[]];
      for (let i = 0; i <= 160; i++) {
        const x = from + ((to - from) * i) / 160;
        const y = f(x);
        if (Number.isFinite(y) && y >= y0 && y <= y1) parts[parts.length - 1].push(at(x, y));
        else if (parts[parts.length - 1].length) parts.push([]);
      }
      return parts.map((points, i) => <Poly key={i} points={points} color={color} w={3} dash={dash} />);
    },
  };
}

// Nähtava valguse värv lainepikkuse järgi (nm), ligikaudne.
export function lightColor(nm: number): string {
  const stops: [number, number[]][] = [
    [380, [110, 0, 160]], [440, [60, 0, 255]], [490, [0, 190, 255]], [510, [0, 210, 90]],
    [580, [255, 220, 0]], [645, [255, 40, 0]], [750, [140, 0, 0]],
  ];
  if (nm < 380 || nm > 750) return c.inkFaint;
  const i = Math.min(stops.length - 2, stops.findLastIndex(([x]) => x <= nm));
  const [[a, from], [b, to]] = [stops[i], stops[i + 1]];
  return `rgb(${from.map((x, k) => Math.round(x + ((to[k] - x) * (nm - a)) / (b - a))).join(",")})`;
}
