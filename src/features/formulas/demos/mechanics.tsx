// Mehaanika, võnkumiste, lainete ja vedelike animatsioonid.
import { Circle, G } from "react-native-svg";

import { Arrow, Box, c, Dot, H, n, p, plot, Poly, polar, rad, range, Seg, Spring, Txt, W } from "./kit";
import type { Demo, Point, Values } from "./types";

const g = 9.81;
const ground = (y: number) => <Seg a={[0, y]} b={[W, y]} w={3} />;
const angleOf = (from: Point, to: Point) => Math.atan2(from[1] - to[1], to[0] - from[0]) / rad;

const Car = ({ x, y, color = c.primary }: { x: number; y: number; color?: string }) => (
  <G>
    <Box x={x - 8} y={y - 28} w={20} h={12} color={c.skySoft} round={4} />
    <Box x={x - 18} y={y - 18} w={38} h={13} color={color} round={4} />
    <Dot at={[x - 9, y - 5]} r={5} color={c.ink} />
    <Dot at={[x + 11, y - 5]} r={5} color={c.ink} />
  </G>
);

const accel = (v: Values, t: number) => ({ time: t % 5, x: v.v * (t % 5) + (v.a * (t % 5) ** 2) / 2, speed: v.v + v.a * (t % 5) });
const uniform: Demo = {
  tryThis: "Täpid näitavad auto asukohta iga sekundi järel. Kiirendamisel vahed kasvavad. Mis juhtub, kui kiirendus on negatiivne?",
  params: [p("v", "v₀", "algkiirus", [0, 10, 1], 2, "m/s"), p("a", "a", "kiirendus", [-3, 3, 0.5], 2, "m/s²")],
  rate: () => 1,
  draw: (v, t) => {
    const at = (s: number) => v.v * s + (v.a * s * s) / 2;
    const all = range(51).map((i) => at(i / 10));
    const [lo, hi] = [Math.min(0, ...all), Math.max(10, ...all)];
    const X = (x: number) => 30 + ((x - lo) / (hi - lo)) * 255;
    const now = accel(v, t);
    return (
      <G>
        {ground(140)}
        {range(6).map((i) => <Dot key={i} at={[X(at(i)), 155]} r={4} color={i <= now.time ? c.coral : c.line} />)}
        <Txt at={[X(0), 175]}>0</Txt>
        <Car x={X(now.x)} y={140} />
        <Arrow a={[X(now.x), 95]} b={[X(now.x) + now.speed * 3, 95]} label="v" />
      </G>
    );
  },
  result: (v, t) => {
    const now = accel(v, t);
    return [`t = ${now.time.toFixed(1).replace(".", ",")} s`, `v = v₀ + at = ${n(now.speed)} m/s`, `x = v₀t + at²/2 = ${n(now.x)} m`];
  },
};

const braking: Demo = {
  tryThis: "Tee algkiirus kaks korda suuremaks. Pidurdusteekond kasvab neli korda.",
  params: [p("v", "v₀", "algkiirus", [5, 30, 1], 15, "m/s"), p("a", "a", "pidurdamise kiirendus", [3, 9, 0.5], 6, "m/s²")],
  rate: () => 1,
  draw: ({ v, a }, t) => {
    const time = Math.min(t % (v / a + 1.2), v / a);
    const X = (x: number) => 25 + x * 1.75;
    const x = v * time - (a * time * time) / 2;
    return (
      <G>
        {ground(130)}
        {range(4).map((i) => <G key={i}><Seg a={[X(i * 50), 130]} b={[X(i * 50), 138]} /><Txt at={[X(i * 50), 150]} size={11}>{`${i * 50} m`}</Txt></G>)}
        <Seg a={[X(0), 122]} b={[X((v * v) / (2 * a)), 122]} color={c.sun} w={6} />
        <Car x={X(x)} y={130} color={time < v / a ? c.coral : c.mint} />
        <Arrow a={[X(x), 85]} b={[X(x) + (v - a * time) * 3, 85]} label="v" />
      </G>
    );
  },
  result: ({ v, a }) => [`${n(v)} m/s = ${n(v * 3.6)} km/h`, `s = v₀² / 2a = ${n(v * v)} / ${n(2 * a)} = ${n((v * v) / (2 * a))} m`],
};

const S = 7;
const projectile = (result: Demo["result"], tryThis: string): Demo => ({
  tryThis,
  params: [p("v", "v₀", "algkiirus", [5, 20, 0.5], 16, "m/s"), p("a", "α", "viskenurk", [5, 85, 1], 60, "°")],
  handles: [{ label: "Kiirus ja nurk", at: ({ v, a }) => polar([16, 180], v * 4, a), move: (_, q) => ({ v: Math.hypot(q[0] - 16, 180 - q[1]) / 4, a: angleOf([16, 180], q) }) }],
  rate: () => 1,
  draw: ({ v, a }, t) => {
    const T = (2 * v * Math.sin(a * rad)) / g;
    const at = (s: number): Point => [16 + S * v * Math.cos(a * rad) * s, 180 - S * (v * Math.sin(a * rad) * s - (g * s * s) / 2)];
    const now = Math.min(t % (T + 0.7), T);
    const from = at(now);
    return (
      <G>
        {ground(180)}
        <Poly points={range(41).map((i) => at((T * i) / 40))} color={c.inkFaint} dash />
        <Poly points={range(41).map((i) => at((now * i) / 40))} color={c.primary} w={3} />
        <Arrow a={[16, 180]} b={polar([16, 180], v * 4, a)} color={c.coral} />
        <Seg a={from} b={[from[0], 180]} color={c.line} />
        <Dot at={from} r={7} color={c.sun} />
      </G>
    );
  },
  result,
});
const throwResult = ({ v, a }: Values) => [`L = v₀² sin 2α / g = ${n((v * v * Math.sin(2 * a * rad)) / g)} m`, `H = v₀² sin²α / 2g = ${n((v * Math.sin(a * rad)) ** 2 / (2 * g))} m`, `T = 2v₀ sin α / g = ${n((2 * v * Math.sin(a * rad)) / g)} s`];

const circular: Demo = {
  tryThis: "Kiirus on alati puutuja suunas, kiirendus keskpunkti poole. Tee raadius väiksemaks: kurvis tõmbab rohkem.",
  params: [p("r", "r", "raadius", [1, 5, 0.5], 4, "m"), p("v", "v", "kiirus", [1, 10, 0.5], 5, "m/s")],
  rate: ({ v, r }) => v / r,
  draw: ({ r, v }, t) => {
    const Q: Point = [160, 100];
    const deg = t / rad;
    const P = polar(Q, r * 14, deg);
    return (
      <G>
        <Circle cx={160} cy={100} r={r * 14} fill="none" stroke={c.inkFaint} strokeWidth={2} strokeDasharray="5 5" />
        <Seg a={Q} b={P} color={c.inkFaint} />
        <Dot at={Q} r={4} />
        <Arrow a={P} b={polar(P, v * 5, deg + 90)} color={c.primary} label="v" />
        <Arrow a={P} b={polar(P, Math.min(r * 14, 8 + ((v * v) / r) * 1.2), deg + 180)} color={c.coral} />
        <Dot at={P} r={8} color={c.sun} />
      </G>
    );
  },
  result: ({ r, v }) => [`ω = v / r = ${n(v / r)} rad/s`, `T = 2πr / v = ${n((2 * Math.PI * r) / v)} s`, `aₙ = v² / r = ${n((v * v) / r)} m/s²`],
};

const boat: Demo = {
  tryThis: "Leia suund, millega paat jõuab täpselt vastaskaldale, kuigi jõgi viib seda kõrvale.",
  params: [p("u", "u", "voolu kiirus", [0, 3, 0.1], 1.5, "m/s"), p("v", "v'", "paadi kiirus vee suhtes", [1, 4, 0.1], 3, "m/s"), p("a", "suund", "nurk vastuvoolu", [-45, 60, 1], 0, "°")],
  rate: () => 4,
  draw: ({ u, v, a }, t) => {
    const vx = u - v * Math.sin(a * rad);
    const vy = v * Math.cos(a * rad);
    const T = 40 / vy;
    const time = Math.min(t % (T + 4), T);
    const at = (s: number): Point => [120 + vx * s * 3.6, 180 - vy * s * 4];
    const P = at(time);
    return (
      <G>
        <Box x={0} y={20} w={W} h={160} color={c.skySoft} line={0} />
        {range(12).map((i) => { const x = ((i * 53 + t * u * 3.6) % 340) - 10; return <Seg key={i} a={[x, 34 + ((i * 37) % 135)]} b={[x + 12, 34 + ((i * 37) % 135)]} color={c.sky} />; })}
        <Seg a={[0, 20]} b={[W, 20]} w={3} />
        <Seg a={[0, 180]} b={[W, 180]} w={3} />
        <Dot at={[120, 20]} r={5} color={c.mint} />
        <Seg a={at(0)} b={P} color={c.inkFaint} dash />
        <Arrow a={P} b={[P[0] - v * Math.sin(a * rad) * 13, P[1] - vy * 13]} color={c.primary} label="v'" />
        <Arrow a={P} b={[P[0] + u * 13, P[1]]} color={c.sky} label="u" />
        <Dot at={P} r={8} color={c.coral} />
      </G>
    );
  },
  result: ({ u, v, a }) => {
    const vx = u - v * Math.sin(a * rad);
    const vy = v * Math.cos(a * rad);
    return [`Kiirus kalda suhtes: ${n(Math.hypot(vx, vy))} m/s`, `40 m laiuse jõe ületamine: ${n(40 / vy)} s`, `Triiv: ${n((vx * 40) / vy)} m`];
  },
};

const push = (friction: boolean): Demo => ({
  tryThis: friction ? "Suurenda jõudu tasapisi. Kast seisab paigal, kuni jõud ületab suurima hõõrdejõu." : "Tee mass kaks korda suuremaks. Sama jõu korral jääb kiirendus kaks korda väiksemaks.",
  params: [p("F", "F", "tõukav jõud", [0, 60, 1], 30, "N"), p("m", "m", "mass", [1, 10, 0.5], 5, "kg"), ...(friction ? [p("u", "μ", "hõõrdetegur", [0, 0.9, 0.05], 0.3)] : [])],
  rate: () => 1,
  draw: ({ F, m, u = 0 }, t) => {
    const max = u * m * g;
    const a = Math.max(0, F - max) / m;
    const time = a > 0 ? Math.min(t % (Math.sqrt(40 / a) + 0.8), Math.sqrt(40 / a)) : 0;
    const x = (friction ? 100 : 60) + (a * time * time * 9) / 2;
    const size = 26 + m * 3;
    return (
      <G>
        {ground(160)}
        <Box x={x - size / 2} y={160 - size} w={size} h={size} color={c.primarySoft} round={4} />
        <Txt at={[x, 160 - size / 2]}>{`${n(m)} kg`}</Txt>
        <Arrow a={[x + size / 2, 160 - size / 2]} b={[x + size / 2 + F, 160 - size / 2]} label="F" />
        {friction ? <Arrow a={[x - size / 2, 154]} b={[x - size / 2 - Math.min(F, max), 154]} color={c.sky} /> : null}
      </G>
    );
  },
  result: ({ F, m, u = 0 }) => {
    const max = u * m * g;
    if (!friction) return [`a = F / m = ${n(F)} / ${n(m)} = ${n(F / m)} m/s²`];
    return [`Suurim hõõrdejõud μmg = ${n(max)} N`, F <= max ? `Kast seisab, hõõrdejõud on ${n(F)} N.` : `Kast liigub: a = (F − μmg) / m = ${n((F - max) / m)} m/s²`];
  },
});

const incline: Demo = {
  tryThis: "Suurenda nurka, kuni klots hakkab libisema. See juhtub siis, kui tan α on suurem kui μ. Mass ei loe.",
  params: [p("a", "α", "kaldenurk", [0, 60, 1], 30, "°"), p("u", "μ", "hõõrdetegur", [0, 1, 0.05], 0.2)],
  rate: () => 1,
  draw: ({ a, u }, t) => {
    const acc = Math.max(0, g * (Math.sin(a * rad) - u * Math.cos(a * rad)));
    const T = acc > 0 ? Math.sqrt(5 / acc) : 0;
    const time = acc > 0 ? Math.min(t % (T + 0.8), T) : 0;
    const B: Point = [285, 185];
    const top = polar(B, 200, 180 - a);
    const down = (d: number, up: number): Point => [top[0] + d * Math.cos(a * rad) + up * Math.sin(a * rad), top[1] + d * Math.sin(a * rad) - up * Math.cos(a * rad)];
    const d = 30 + acc * time * time * 28;
    const C = down(d, 15);
    const mg = 45;
    return (
      <G>
        <Poly points={[B, top, [top[0], 185]]} closed fill={c.sunSoft} />
        <Poly points={[down(d - 18, 0), down(d + 18, 0), down(d + 18, 30), down(d - 18, 30)]} closed fill={c.primarySoft} />
        <Arrow a={C} b={[C[0], C[1] + mg]} label="mg" />
        <Arrow a={C} b={down(d, 15 + mg * Math.cos(a * rad))} color={c.mint} label="N" />
        <Arrow a={down(d - 18, 2)} b={down(d - 18 - Math.min(mg * Math.sin(a * rad), u * mg * Math.cos(a * rad)), 2)} color={c.sky} />
      </G>
    );
  },
  result: ({ a, u }) => [`tan α = ${n(Math.tan(a * rad))},  μ = ${n(u)}`, Math.tan(a * rad) <= u ? "Klots püsib paigal." : `a = g(sin α − μ cos α) = ${n(g * (Math.sin(a * rad) - u * Math.cos(a * rad)))} m/s²`],
};

const spring: Demo = {
  tryThis: "Lohista klotsi. Mida kaugemale tasakaalust, seda suurem jõud, ja see on alati suunatud tagasi.",
  params: [p("k", "k", "vedru jäikus", [10, 100, 5], 50, "N/m"), p("x", "x", "nihe tasakaalust", [-0.5, 0.5, 0.01], 0.3, "m")],
  handles: [{ label: "x", at: ({ x }) => [160 + x * 180, 100], move: (_, [px]) => ({ x: (px - 160) / 180 }) }],
  draw: ({ k, x }) => {
    const X = 160 + x * 180;
    return (
      <G>
        <Box x={8} y={50} w={12} h={90} color={c.inkFaint} />
        {ground(122)}
        <Spring a={[20, 100]} b={[X - 20, 100]} />
        <Box x={X - 20} y={80} w={40} h={40} color={c.primarySoft} round={4} />
        <Seg a={[160, 60]} b={[160, 135]} color={c.inkFaint} dash />
        <Txt at={[160, 148]} size={11}>tasakaal</Txt>
        <Arrow a={[X, 66]} b={[X - k * x * 1.8, 66]} label="F" />
      </G>
    );
  },
  result: ({ k, x }) => [`F = −kx = ${n(-k * x)} N`, `Vedru energia kx²/2 = ${n((k * x * x) / 2)} J`],
};

const trace = plot([0, 6], [-1, 1], [150, 30, 312, 170]);
const oscillator: Demo = {
  tryThis: "Muuda amplituudi. Periood jääb samaks! Seda muudavad ainult mass ja jäikus.",
  params: [p("A", "A", "amplituud", [0.1, 1, 0.05], 0.7, "m"), p("m", "m", "mass", [0.5, 5, 0.1], 1, "kg"), p("k", "k", "vedru jäikus", [2, 50, 1], 10, "N/m")],
  rate: ({ m, k }) => Math.sqrt(k / m) / (2 * Math.PI),
  draw: ({ A, m, k }, t) => {
    const f = Math.sqrt(k / m) / (2 * Math.PI);
    const y = A * Math.cos(2 * Math.PI * t);
    const size = 22 + m * 3;
    return (
      <G>
        <Seg a={[30, 10]} b={[110, 10]} w={5} />
        <Spring a={[70, 10]} b={[70, 100 - y * 60 - size / 2]} />
        <Box x={70 - size / 2} y={100 - y * 60 - size / 2} w={size} h={size} color={c.primarySoft} round={4} />
        {trace.axes()}
        {trace.curve((x) => A * 0.85 * Math.cos(2 * Math.PI * (t - x * f)), c.coral)}
        <Dot at={trace.at(0, y * 0.85)} r={5} color={c.coral} />
        <Txt at={[230, 188]} size={11}>viimased 6 sekundit</Txt>
      </G>
    );
  },
  result: ({ A, m, k }) => [`ω = √(k/m) = ${n(Math.sqrt(k / m))} rad/s`, `T = 2π/ω = ${n(2 * Math.PI * Math.sqrt(m / k))} s`, `Suurim kiirus Aω = ${n(A * Math.sqrt(k / m))} m/s`],
};

const pendulum = (energy: boolean): Demo => ({
  tryThis: energy ? "Vaata tulpi: üleval on kogu energia potentsiaalne, all kineetiline. Summa ei muutu." : "Muuda pikkust ja kohta. Kuul kiigub sama pendel palju aeglasemalt.",
  params: [p("l", "l", "niidi pikkus", [0.2, 2, 0.05], 1.2, "m"), energy ? p("a", "θ₀", "algnurk", [5, 45, 1], 40, "°") : p("g", "g", "raskuskiirendus (Kuul 1,6, Maal 9,8)", [1.6, 25, 0.1], 9.8, "m/s²")],
  rate: ({ l, g: gg = g }) => Math.sqrt(gg / l) / (2 * Math.PI),
  draw: ({ l, a = 20 }, t) => {
    const top: Point = [energy ? 120 : 160, 12];
    const angle = a * Math.cos(2 * Math.PI * t);
    const P = polar(top, l * 78, 270 + angle);
    const total = 1 - Math.cos(a * rad);
    const pot = (1 - Math.cos(angle * rad)) / total;
    return (
      <G>
        <Seg a={[top[0] - 40, 12]} b={[top[0] + 40, 12]} w={5} />
        <Seg a={top} b={polar(top, l * 78 + 10, 270)} color={c.line} dash />
        <Seg a={top} b={P} />
        <Dot at={P} r={11} color={c.sun} />
        {energy ? (
          <G>
            <Box x={245} y={170 - 130 * pot} w={24} h={130 * pot} color={c.sky} />
            <Box x={280} y={170 - 130 * (1 - pot)} w={24} h={130 * (1 - pot)} color={c.coral} />
            <Txt at={[257, 182]}>Eₚ</Txt>
            <Txt at={[292, 182]}>Eₖ</Txt>
          </G>
        ) : null}
      </G>
    );
  },
  result: ({ l, a, g: gg }) => {
    if (!energy) return [`T = 2π√(l/g) = ${n(2 * Math.PI * Math.sqrt(l / gg))} s`];
    const h = l * (1 - Math.cos(a * rad));
    return [`Suurim kõrgus h = ${n(h)} m`, `mgh = mv²/2, seega v = √(2gh) = ${n(Math.sqrt(2 * g * h))} m/s`];
  },
});

const after = ({ a, b, v, e }: Values) => [((a - e * b) * v) / (a + b), ((1 + e) * a * v) / (a + b)];
const collision: Demo = {
  tryThis: "Tee massid võrdseks ja k = 1: kuulid vahetavad kiirused. Kui k = 0, jäävad nad kokku.",
  params: [p("a", "m₁", "sinise kuuli mass", [1, 10, 0.5], 3, "kg"), p("b", "m₂", "punase kuuli mass", [1, 10, 0.5], 3, "kg"), p("v", "v₁", "sinise algkiirus", [1, 6, 0.5], 4, "m/s"), p("e", "k", "põrke elastsus (0 kleepuv, 1 elastne)", [0, 1, 0.1], 1)],
  rate: () => 1,
  draw: (v, t) => {
    const [ra, rb] = [8 + v.a * 1.6, 8 + v.b * 1.6];
    const hit = 110 / (v.v * 25);
    const s = (t % (hit + 1.8)) - hit;
    const [u1, u2] = after(v);
    const xa = 160 - ra + (s < 0 ? v.v : u1) * s * 25;
    const xb = 160 + rb + (s < 0 ? 0 : u2) * s * 25;
    return (
      <G>
        {ground(140)}
        <Dot at={[xa, 140 - ra]} r={ra} color={c.sky} />
        <Dot at={[xb, 140 - rb]} r={rb} color={c.coral} />
        <Arrow a={[xa, 85]} b={[xa + (s < 0 ? v.v : u1) * 9, 85]} color={c.sky} />
        <Arrow a={[xb, 85]} b={[xb + (s < 0 ? 0 : u2) * 9, 85]} color={c.coral} />
      </G>
    );
  },
  result: (v) => {
    const [u1, u2] = after(v);
    return [`Enne: p = ${n(v.a * v.v)} kg·m/s`, `Pärast: ${n(v.a)} · ${n(u1)} + ${n(v.b)} · ${n(u2)} = ${n(v.a * u1 + v.b * u2)} kg·m/s`, `Kineetiline energia: ${n((v.a * v.v ** 2) / 2)} J, pärast ${n((v.a * u1 ** 2 + v.b * u2 ** 2) / 2)} J`];
  },
};

const lever: Demo = {
  tryThis: "Lohista koormisi. Kerge koormis kaugel hoiab tasakaalus raske, mis on lähedal.",
  params: [p("a", "m₁", "vasak mass", [1, 10, 0.5], 6, "kg"), p("x", "l₁", "vasaku kaugus toest", [0.5, 4, 0.25], 1.5, "m"), p("b", "m₂", "parem mass", [1, 10, 0.5], 3, "kg"), p("y", "l₂", "parema kaugus toest", [0.5, 4, 0.25], 3, "m")],
  handles: [
    { label: "l₁", at: ({ x }) => [160 - x * 32, 178], move: (_, [q]) => ({ x: (160 - q) / 32 }) },
    { label: "l₂", at: ({ y }) => [160 + y * 32, 178], move: (_, [q]) => ({ y: (q - 160) / 32 }) },
  ],
  draw: ({ a, x, b, y }) => {
    const tilt = Math.max(-9, Math.min(9, (a * x - b * y) * 1.5));
    const Q: Point = [160, 110];
    const load = (d: number, m: number, color: string) => {
      const at = polar(Q, Math.abs(d) * 32, d > 0 ? tilt : 180 + tilt);
      const s = 14 + m * 2.4;
      return <Box x={at[0] - s / 2} y={at[1] - s - 2} w={s} h={s} color={color} round={3} />;
    };
    return (
      <G>
        <Poly points={[[160, 112], [142, 150], [178, 150]]} closed fill={c.sun} />
        {load(-x, a, c.sky)}
        {load(y, b, c.coral)}
        <Seg a={polar(Q, 152, tilt)} b={polar(Q, 152, 180 + tilt)} w={5} />
        <Seg a={[16, 178]} b={[304, 178]} color={c.line} w={3} />
      </G>
    );
  },
  result: ({ a, x, b, y }) => {
    const [l, r] = [a * g * x, b * g * y];
    return [`Vasak: M₁ = m₁g l₁ = ${n(l)} N·m`, `Parem: M₂ = m₂g l₂ = ${n(r)} N·m`, Math.abs(l - r) < 1e-6 ? "Momendid on võrdsed: tasakaal!" : l > r ? "Vasak pool vajub alla." : "Parem pool vajub alla."];
  },
};

const gravity: Demo = {
  tryThis: "Lohista planeeti kaks korda kaugemale. Jõud jääb neli korda väiksemaks.",
  params: [p("a", "m₁", "esimene mass", [1, 10, 1], 8), p("b", "m₂", "teine mass", [1, 10, 1], 3), p("r", "r", "kaugus", [2, 10, 0.1], 4)],
  handles: [{ label: "r", at: ({ r }) => [55 + r * 23, 145], move: (_, [x]) => ({ r: (x - 55) / 23 }) }],
  draw: ({ a, b, r }) => {
    const X = 55 + r * 23;
    const F = Math.min(90, (a * b * 14) / (r * r));
    return (
      <G>
        <Dot at={[55, 90]} r={10 + a * 1.8} color={c.sky} />
        <Dot at={[X, 90]} r={7 + b * 1.4} color={c.sun} />
        <Arrow a={[55, 40]} b={[55 + F, 40]} />
        <Arrow a={[X, 40]} b={[X - F, 40]} />
        <Seg a={[55, 145]} b={[X, 145]} dash />
        <Txt at={[(55 + X) / 2, 160]}>r</Txt>
      </G>
    );
  },
  result: ({ a, b, r }) => [`F on võrdeline suurusega m₁m₂ / r² = ${n(a * b)} / ${n(r * r)} = ${n((a * b) / (r * r))}`, "Mõlemale kehale mõjub sama suur jõud. Ühikud on siin tinglikud."],
};

// Orbiit arvutatakse väikeste sammudega Newtoni seadusest. Raadius 22 ühikut, ringorbiidi periood 4 s.
const orbitPath = (k: number, time: number) => {
  const R = 22;
  const GM = (4 * Math.PI ** 2 * R ** 3) / 16;
  let [x, y, vx, vy] = [R, 0, 0, k * Math.sqrt(GM / R)];
  const h = 0.01;
  const points: Point[] = [[x, y]];
  for (let s = 0; s < time; s += h) {
    const f = -GM / Math.hypot(x, y) ** 3;
    vx += f * x * h;
    vy += f * y * h;
    x += vx * h;
    y += vy * h;
    points.push([x, y]);
  }
  return points;
};
const orbitAxis = (k: number) => 1 / (2 - k * k);
const orbit = (result: Demo["result"]): Demo => ({
  tryThis: "Suurenda algkiirust. Ringist saab järjest pikem ellips ja alates 1,42-kordsest kiirusest keha enam tagasi ei tule.",
  params: [p("k", "v / v₁", "algkiirus võrreldes ringorbiidi kiirusega", [0.86, 1.5, 0.02], 1.16)],
  rate: () => 1.5,
  draw: ({ k }, t) => {
    const open = k * k >= 2;
    const T = open ? 14 : 4 * orbitAxis(k) ** 1.5;
    const all = orbitPath(k, Math.min(T, 60));
    const shown = Math.floor(((t % T) / Math.min(T, 60)) * (all.length - 1));
    const at = ([x, y]: Point): Point => [225 + x, 100 - y];
    const P = at(all[Math.min(shown, all.length - 1)]);
    return (
      <G>
        <Box x={0} y={0} w={W} h={H} color={c.ink} line={0} />
        <Poly points={all.filter((_, i) => i % 5 === 0).map(at)} color={c.inkFaint} w={1.5} />
        <Dot at={[225, 100]} r={11} color={c.sky} />
        <Dot at={P} r={5} color={c.sun} />
      </G>
    );
  },
  result,
});
const orbitKind = (k: number) => (k * k >= 2 ? "Keha lendab minema (teine kosmiline kiirus on ületatud)." : Math.abs(k - 1) < 1e-9 ? "Ringorbiit." : "Orbiit on ellips.");

const buoyancy: Demo = {
  tryThis: "Leia tihedus, mille juures klots hakkab vajuma. Võrdle seda vedeliku tihedusega.",
  params: [p("d", "ρ", "klotsi tihedus", [100, 1500, 25], 600, "kg/m³"), p("w", "ρᵥ", "vedeliku tihedus", [700, 1300, 25], 1000, "kg/m³")],
  rate: () => 1,
  draw: ({ d, w }, t) => {
    const part = Math.min(1, d / w);
    const y = d > w ? 125 : 70 - 60 * (1 - part) + Math.sin(t * 2.5) * 1.5;
    return (
      <G>
        <Box x={60} y={70} w={200} h={118} color={c.sky} line={0} opacity={0.35} />
        <Box x={130} y={y} w={60} h={60} color={c.sun} round={3} />
        <Poly points={[[60, 40], [60, 188], [260, 188], [260, 40]]} w={3} />
        <Seg a={[60, 70]} b={[260, 70]} color={c.sky} />
        <Arrow a={[205, y + 30]} b={[205, y + 30 + d * 0.028]} label="mg" />
        <Arrow a={[115, y + 30]} b={[115, y + 30 - part * w * 0.028]} color={c.primary} />
      </G>
    );
  },
  result: ({ d, w }) => {
    const part = Math.min(1, d / w);
    return [`Klots 10 × 10 × 10 cm, mg = ${n(d * 0.001 * g)} N`, `F = ρᵥ g V = ${n(w * g * 0.001 * part)} N`, d > w ? "Üleslükkejõud on liiga väike: klots vajub." : `Vee all on ${n(part * 100)}% klotsist.`];
  },
};

const pressure: Demo = {
  tryThis: "Lohista tuukrit sügavamale. Iga 10 meetrit vett lisab umbes ühe atmosfääri.",
  params: [p("h", "h", "sügavus", [0, 40, 0.5], 10, "m"), p("d", "ρ", "vedeliku tihedus", [800, 1300, 10], 1000, "kg/m³")],
  handles: [{ label: "h", at: ({ h }) => [160, 25 + h * 3.8], move: (_, [, y]) => ({ h: (y - 25) / 3.8 }) }],
  draw: ({ h, d }) => {
    const P: Point = [160, 25 + h * 3.8];
    const len = 6 + h * 0.6 * (d / 1000);
    return (
      <G>
        <Box x={0} y={25} w={W} h={175} color={c.sky} line={0} opacity={0.35} />
        <Seg a={[0, 25]} b={[W, 25]} color={c.sky} w={3} />
        {range(4).map((i) => <G key={i}><Seg a={[0, 63 + i * 38]} b={[8, 63 + i * 38]} /><Txt at={[12, 63 + i * 38]} size={11} anchor="start">{`${(i + 1) * 10} m`}</Txt></G>)}
        {range(8).map((i) => <Arrow key={i} a={polar(P, 20 + len, i * 45)} b={polar(P, 18, i * 45)} w={2} />)}
      </G>
    );
  },
  result: ({ h, d }) => [`ρgh = ${n((d * g * h) / 1000)} kPa`, `p = p₀ + ρgh = 101 + ${n((d * g * h) / 1000)} = ${n(101.3 + (d * g * h) / 1000)} kPa`],
};

const wave: Demo = {
  tryThis: "Jälgi punast punkti: see liigub ainult üles ja alla. Edasi liigub laine kuju, mitte vesi.",
  params: [p("l", "λ", "lainepikkus", [0.5, 4, 0.1], 2, "m"), p("f", "f", "sagedus", [0.2, 2, 0.1], 0.5, "Hz")],
  rate: ({ f }) => f,
  draw: ({ l }, t) => {
    const y = (x: number) => 100 - 45 * Math.sin(2 * Math.PI * (t - x / (l * 75)));
    return (
      <G>
        <Seg a={[0, 100]} b={[W, 100]} color={c.line} />
        <Poly points={range(161).map((i): Point => [i * 2, y(i * 2)])} color={c.sky} w={4} />
        <Dot at={[160, y(160)]} r={7} color={c.coral} />
        <Seg a={[10, 180]} b={[10 + l * 75, 180]} color={c.primary} w={3} />
        <Txt at={[10 + (l * 75) / 2, 168]} color={c.primary}>λ</Txt>
      </G>
    );
  },
  result: ({ l, f }) => [`v = λf = ${n(l)} · ${n(f)} = ${n(l * f)} m/s`, `Periood T = 1/f = ${n(1 / f)} s`],
};

const standing: Demo = {
  tryThis: "Suurenda n väärtust. Iga kord lisandub üks paigal seisev punkt ehk sõlm ja heli on kõrgem.",
  params: [p("n", "n", "mitmes omavõnkumine", [1, 6, 1], 2), p("v", "v", "laine kiirus keelel", [100, 500, 10], 300, "m/s"), p("L", "L", "keele pikkus", [0.3, 1, 0.05], 0.65, "m")],
  rate: () => 0.6,
  draw: ({ n: m, L }, t) => {
    const w = L * 290;
    const x0 = (W - w) / 2;
    const y = (x: number, k: number) => 100 - 60 * k * Math.sin((m * Math.PI * x) / w);
    const line = (k: number) => range(81).map((i): Point => [x0 + (w * i) / 80, y((w * i) / 80, k)]);
    return (
      <G>
        <Poly points={line(1)} color={c.line} />
        <Poly points={line(-1)} color={c.line} />
        <Poly points={line(Math.cos(2 * Math.PI * t))} color={c.primary} w={4} />
        {range(m + 1).map((i) => <Dot key={i} at={[x0 + (w * i) / m, 100]} r={5} color={c.coral} />)}
      </G>
    );
  },
  result: ({ n: m, v, L }) => [`f = n · v / 2L = ${m} · ${n(v)} / ${n(2 * L)} = ${n((m * v) / (2 * L))} Hz`, `Lainepikkus λ = 2L / n = ${n((2 * L) / m)} m`],
};

const doppler: Demo = {
  tryThis: "Suurenda allika kiirust. Ees surutakse lained kokku (kõrgem heli), taga venivad välja (madalam heli).",
  params: [p("k", "v / c", "allika kiirus võrreldes heliga", [0, 0.9, 0.05], 0.5), p("f", "f₀", "allika sagedus", [200, 1000, 20], 440, "Hz")],
  rate: () => 1,
  draw: ({ k }, t) => {
    const speed = 45;
    const T = 5;
    const time = t % T;
    const X = (s: number) => 160 + k * speed * (s - T / 2);
    return (
      <G>
        {range(13).map((i) => {
          const born = i * 0.4;
          return born < time ? <Circle key={i} cx={X(born)} cy={100} r={(time - born) * speed} fill="none" stroke={c.sky} strokeWidth={2} /> : null;
        })}
        <Dot at={[X(time), 100]} r={8} color={c.coral} />
      </G>
    );
  },
  result: ({ k, f }) => [`Ees: f = f₀ / (1 − v/c) = ${n(f / (1 - k))} Hz`, `Taga: f = f₀ / (1 + v/c) = ${n(f / (1 + k))} Hz`],
};

const beats: Demo = {
  tryThis: "Lähenda sagedusi teineteisele. Heli tugevus kõigub järjest aeglasemalt; nii häälestatakse pille.",
  params: [p("a", "f₁", "esimene sagedus", [10, 30, 0.5], 20, "Hz"), p("b", "f₂", "teine sagedus", [10, 30, 0.5], 22, "Hz")],
  draw: ({ a, b }) => {
    const q = plot([0, 1], [-2.2, 2.2]);
    const envelope = (x: number) => 2 * Math.abs(Math.cos(Math.PI * (a - b) * x));
    return (
      <G>
        <Poly points={range(641).map((i): Point => q.at(i / 640, Math.sin(2 * Math.PI * a * (i / 640)) + Math.sin((2 * Math.PI * b * i) / 640)))} color={c.sky} w={1.5} />
        {q.curve(envelope, c.coral)}
        {q.curve((x) => -envelope(x), c.coral)}
        <Txt at={[312, 190]} size={11} anchor="end">1 s</Txt>
      </G>
    );
  },
  result: ({ a, b }) => [`Tuiklemise sagedus |f₁ − f₂| = ${n(Math.abs(a - b))} Hz`],
};

const atwood: Demo = {
  tryThis: "Tee massid peaaegu võrdseks. Liikumine muutub nii aeglaseks, et g saab mõõta stopperiga.",
  params: [p("a", "m₁", "vasak mass", [1, 10, 0.5], 5, "kg"), p("b", "m₂", "parem mass", [1, 10, 0.5], 4, "kg")],
  rate: () => 1,
  draw: ({ a, b }, t) => {
    const acc = ((a - b) * g) / (a + b);
    const T = acc === 0 ? 1 : Math.sqrt(120 / (Math.abs(acc) * 60));
    const time = acc === 0 ? 0 : Math.min(t % (T + 0.8), T);
    const d = (acc * time * time * 60) / 2;
    const load = (x: number, y: number, m: number, color: string) => <Box x={x - 9 - m} y={y} w={18 + 2 * m} h={16 + m * 2} color={color} round={3} />;
    return (
      <G>
        <Seg a={[160, 0]} b={[160, 35]} w={4} />
        <Seg a={[130, 35]} b={[130, 95 + d]} />
        <Seg a={[190, 35]} b={[190, 95 - d]} />
        <Dot at={[160, 35]} r={30} color={c.sunSoft} />
        <Dot at={[160, 35]} r={4} />
        {load(130, 95 + d, a, c.sky)}
        {load(190, 95 - d, b, c.coral)}
      </G>
    );
  },
  result: ({ a, b }) => [`a = (m₁ − m₂) g / (m₁ + m₂) = ${n(((a - b) * g) / (a + b))} m/s²`, `Niidi pinge T = ${n((2 * a * b * g) / (a + b))} N`],
};

const work: Demo = {
  tryThis: "Pane nurk 90 kraadini. Jõud on alles, aga kelk ei liigu selle suunas ja töö on null.",
  params: [p("F", "F", "jõud", [10, 100, 5], 60, "N"), p("s", "s", "tee pikkus", [1, 10, 0.5], 6, "m"), p("a", "α", "nurk jõu ja liikumise vahel", [0, 90, 5], 30, "°")],
  handles: [{ label: "α", at: ({ F, a }) => polar([70, 140], 20 + F * 0.8, a), move: (_, q) => ({ a: angleOf([70, 140], q), F: (Math.hypot(q[0] - 70, q[1] - 140) - 20) / 0.8 }) }],
  draw: ({ F, s, a }) => {
    const len = 20 + F * 0.8;
    const tip = polar([70, 140], len, a);
    return (
      <G>
        {ground(160)}
        <Box x={35} y={130} w={35} h={28} color={c.primarySoft} round={4} />
        <Seg a={tip} b={[tip[0], 140]} color={c.inkFaint} dash />
        <Seg a={[70, 140]} b={[tip[0], 140]} color={c.mint} w={5} />
        <Arrow a={[70, 140]} b={tip} />
        <Arrow a={[35, 180]} b={[35 + s * 26, 180]} color={c.sky} label="s" />
      </G>
    );
  },
  result: ({ F, s, a }) => [`Jõu osa liikumise suunas: F cos α = ${n(F * Math.cos(a * rad))} N`, `A = F s cos α = ${n(F * s * Math.cos(a * rad))} J`],
};

const kinetic: Demo = {
  tryThis: "Kahekordista massi, siis kiirust. Kumb muudab energiat rohkem?",
  params: [p("m", "m", "mass", [1, 10, 0.5], 4, "kg"), p("v", "v", "kiirus", [0, 10, 0.5], 5, "m/s")],
  rate: ({ v }) => v,
  draw: ({ m, v }, t) => {
    const r = 9 + m * 1.6;
    const x = -20 + ((t * 28) % 280);
    const E = (m * v * v) / 2;
    return (
      <G>
        {ground(130)}
        <Dot at={[Math.min(x, 250), 130 - r]} r={r} color={c.sky} />
        <Box x={285} y={185 - E * 0.33} w={24} h={E * 0.33} color={c.coral} />
        <Txt at={[270, 178]}>Eₖ</Txt>
        <Seg a={[280, 186]} b={[314, 186]} />
      </G>
    );
  },
  result: ({ m, v }) => [`Eₖ = mv²/2 = ${n(m)} · ${n(v)}² / 2 = ${n((m * v * v) / 2)} J`],
};

const potential: Demo = {
  tryThis: "Lohista keha kõrgemale. Energia kasvab võrdeliselt kõrgusega.",
  params: [p("m", "m", "mass", [1, 10, 0.5], 4, "kg"), p("h", "h", "kõrgus", [0, 10, 0.5], 6, "m")],
  handles: [{ label: "h", at: ({ h }) => [130, 178 - h * 14], move: (_, [, y]) => ({ h: (178 - y) / 14 }) }],
  draw: ({ m, h }) => {
    const E = m * g * h;
    return (
      <G>
        {ground(185)}
        <Seg a={[60, 178]} b={[60, 178 - h * 14]} color={c.primary} dash />
        <Txt at={[45, 178 - h * 7]} color={c.primary}>h</Txt>
        <Box x={105} y={164 - h * 14} w={50} h={28} color={c.sun} round={4} />
        <Box x={250} y={185 - E * 0.16} w={26} h={E * 0.16} color={c.sky} />
        <Txt at={[295, 175]}>Eₚ</Txt>
      </G>
    );
  },
  result: ({ m, h }) => [`Eₚ = mgh = ${n(m)} · 9,81 · ${n(h)} = ${n(m * g * h)} J`, `Kukkudes jõuaks maapinnani kiirusega √(2gh) = ${n(Math.sqrt(2 * g * h))} m/s`],
};

const orbitSpeeds = orbit(({ k }) => [`Maa pinna lähedal on v₁ = 7,9 km/s, seega v = ${n(7.905 * k)} km/s`, `v₂ = √2 · v₁ = 11,2 km/s`, orbitKind(k)]);

export const mechanicsDemos: Record<string, Demo> = {
  "fys.kin.uhtlane": uniform,
  "fys.kin.ajata": braking,
  "fys.kin.vise": projectile(throwResult, "Lohista noole otsa. Milline nurk viib palli kõige kaugemale? Proovi ka nurki 30° ja 60°."),
  "fys.kin.traj": projectile(({ v, a }) => {
    const k = Math.tan(a * rad);
    const q = g / (2 * (v * Math.cos(a * rad)) ** 2);
    const y = 10 * k - 100 * q;
    return [`y = x · ${n(k)} − ${n(q)} · x²`, y > 0 ? `10 m kaugusel on kõrgus ${n(y)} m` : "10 m kaugusele pall ei lenda."];
  }, "Kujuta 10 m kaugusele aeda. Leia kiirus ja nurk, millega pall üle selle lendab."),
  "fys.kin.ring": circular,
  "fys.kin.suhteline": boat,
  "fys.dyn.newton2": push(false),
  "fys.dyn.hoore": push(true),
  "fys.dyn.kald": incline,
  "fys.dyn.hooke": spring,
  "fys.dyn.atwood": atwood,
  "fys.ene.too": work,
  "fys.ene.kinen": kinetic,
  "fys.ene.poten": potential,
  "fys.ene.jaavus": pendulum(true),
  "fys.ene.impulss": collision,
  "fys.ene.elast": collision,
  "fys.rot.moment": lever,
  "fys.gra.seadus": gravity,
  "fys.gra.kosmk": orbitSpeeds,
  "fys.gra.kepler3": orbit(({ k }) => (k * k >= 2 ? [orbitKind(k)] : [orbitKind(k), `Pikem pooltelg a = ${n(orbitAxis(k))} r`, `Periood T = a^1,5 = ${n(orbitAxis(k) ** 1.5)} ringorbiidi perioodi`])),
  "fys.gra.visviva": orbit(({ k }) => [orbitKind(k), `Energia ühikutes GMm/r: k²/2 − 1 = ${n((k * k) / 2 - 1)}`, k * k >= 2 ? "Energia pole negatiivne: orbiit ei ole suletud." : "Energia on negatiivne: keha on seotud."]),
  "fys.von.harm": oscillator,
  "fys.von.perioodid": pendulum(false),
  "fys.von.lainek": wave,
  "fys.von.seisev": standing,
  "fys.von.doppler": doppler,
  "fys.von.tuiklem": beats,
  "fys.ved.rohk": pressure,
  "fys.ved.arch": buoyancy,
};
