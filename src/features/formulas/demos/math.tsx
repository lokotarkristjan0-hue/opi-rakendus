// Matemaatika animatsioonid.
import { Circle, G, Path } from "react-native-svg";

import { add, Arrow, Box, c, Dot, hidden, n, p, plot, Poly, polar, rad, range, Seg, Txt } from "./kit";
import type { Demo, Point, Values } from "./types";

const brackets = (x: number) => (x < 0 ? `(${n(x)})` : n(x));
const angleOf = (from: Point, to: Point) => (Math.atan2(from[1] - to[1], to[0] - from[0]) / rad + 360) % 360;

const square: Demo = {
  tryThis: "Lohista punkti või liugureid. Suure ruudu sees on alati kaks ristkülikut ab: just neist tuleb 2ab.",
  params: [p("a", "a", "esimene liidetav", [1, 6, 0.5], 4), p("b", "b", "teine liidetav", [1, 6, 0.5], 2)],
  handles: [{ label: "a", at: ({ a }) => [76 + a * 14, 16 + a * 14], move: (_, [x]) => ({ a: (x - 76) / 14 }) }],
  draw: ({ a, b }) => {
    const [x, y, s] = [76, 16, 14];
    return (
      <G>
        <Box x={x} y={y} w={a * s} h={a * s} color={c.primarySoft} />
        <Box x={x + a * s} y={y} w={b * s} h={a * s} color={c.sunSoft} />
        <Box x={x} y={y + a * s} w={a * s} h={b * s} color={c.sunSoft} />
        <Box x={x + a * s} y={y + a * s} w={b * s} h={b * s} color={c.mintSoft} />
        <Txt at={[x + (a * s) / 2, y + (a * s) / 2]}>a²</Txt>
        <Txt at={[x + (a + b / 2) * s, y + (a * s) / 2]}>ab</Txt>
        <Txt at={[x + (a * s) / 2, y + (a + b / 2) * s]}>ab</Txt>
        <Txt at={[x + (a + b / 2) * s, y + (a + b / 2) * s]}>b²</Txt>
      </G>
    );
  },
  result: ({ a, b }) => [`(a + b)² = ${n(a + b)}² = ${n((a + b) ** 2, 4)}`, `a² + 2ab + b² = ${n(a * a)} + ${n(2 * a * b)} + ${n(b * b)} = ${n((a + b) ** 2, 4)}`],
};

const parabola: Demo = {
  tryThis: "Muuda c-d, kuni parabool vaevu puudutab x-telge. Siis on diskriminant null ja lahendeid on üks.",
  params: [p("a", "a", "ruutliikme kordaja", [-3, 3, 0.5], 1), p("b", "b", "lineaarliikme kordaja", [-6, 6, 0.5], -1), p("c", "c", "vabaliige", [-6, 6, 0.5], -6)],
  draw: ({ a, b, c: c0 }) => {
    const g = plot([-8, 8], [-10, 10]);
    const d = b * b - 4 * a * c0;
    const roots = a !== 0 && d >= 0 ? [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)] : [];
    return (
      <G>
        {g.axes(true)}
        {g.curve((x) => a * x * x + b * x + c0)}
        {roots.filter((x) => Math.abs(x) <= 8).map((x, i) => <Dot key={i} at={g.at(x, 0)} color={c.coral} />)}
      </G>
    );
  },
  result: ({ a, b, c: c0 }) => {
    if (a === 0) return ["a = 0: see on sirge, mitte parabool."];
    const d = b * b - 4 * a * c0;
    const root = Math.sqrt(d);
    return [`D = b² − 4ac = ${n(d)}`, d < 0 ? "D < 0: reaalarvulisi lahendeid ei ole." : d === 0 ? `Üks lahend: x = ${n(-b / (2 * a))}` : `x₁ = ${n((-b - root) / (2 * a))},  x₂ = ${n((-b + root) / (2 * a))}`];
  },
};

const viete: Demo = {
  ...parabola,
  tryThis: "Vaata punaseid punkte: nende summa ja korrutise saab otse kordajatest, ilma võrrandit lahendamata.",
  result: (v) => (v.a === 0 || v.b * v.b < 4 * v.a * v.c ? ["Reaalarvulisi lahendeid ei ole."] : [...parabola.result(v, 0).slice(1), `x₁ + x₂ = −b/a = ${n(-v.b / v.a)}`, `x₁ · x₂ = c/a = ${n(v.c / v.a)}`]),
};

const logarithm: Demo = {
  tryThis: "Hoia alus 2 ja võta b = 2, 4, 8, 16. Logaritm kasvab iga kord ainult ühe võrra.",
  params: [p("a", "a", "alus", [1.5, 10, 0.5], 2), p("b", "b", "arv, millest logaritmi võtame", [0.25, 16, 0.25], 8)],
  handles: [{ label: "b", at: ({ a, b }) => logPlot.at(b, Math.log(b) / Math.log(a)), move: (_, q) => ({ b: logPlot.back(q)[0] }) }],
  draw: ({ a, b }) => {
    const y = Math.log(b) / Math.log(a);
    return (
      <G>
        {logPlot.axes(true)}
        {logPlot.curve((x) => Math.log(x) / Math.log(a), c.primary, 0.01)}
        <Seg a={logPlot.at(b, 0)} b={logPlot.at(b, y)} color={c.coral} dash />
        <Seg a={logPlot.at(0, y)} b={logPlot.at(b, y)} color={c.coral} dash />
      </G>
    );
  },
  result: ({ a, b }) => [`log b (alus ${n(a)}) = ${n(Math.log(b) / Math.log(a))}`, `Kontroll: ${n(a)} astmes ${n(Math.log(b) / Math.log(a))} = ${n(b)}`],
};
const logPlot = plot([-0.5, 16.5], [-3.5, 7]);

const bars = (values: number[], color = c.primary) => {
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const s = 165 / (max - min || 1);
  const w = 290 / values.length;
  const zero = 182 + min * s;
  return (
    <G>
      {values.map((x, i) => (
        <Box key={i} x={15 + i * w + w * 0.1} y={x >= 0 ? zero - x * s : zero} w={w * 0.8} h={Math.abs(x) * s} color={color} line={values.length > 20 ? 0 : 2} />
      ))}
      <Seg a={[10, zero]} b={[310, zero]} />
    </G>
  );
};

const interest: Demo = {
  tryThis: "Pane aastaid juurde. Alguses on kasv peaaegu ühtlane, hiljem hakkavad intressid teenima uusi intresse.",
  params: [p("p", "p", "kasv aastas", [1, 20, 1], 7, "%"), p("n", "n", "aastate arv", [1, 30, 1], 15)],
  draw: ({ p: rate, n: years }) => bars(range(years + 1).map((i) => 100 * (1 + rate / 100) ** i), c.mint),
  result: ({ p: rate, n: years }) => [`A₀ = 100 €`, `A = 100 · ${n(1 + rate / 100)} astmes ${years} = ${n(100 * (1 + rate / 100) ** years, 4)} €`, `Ilma liitintressita oleks ${n(100 + rate * years, 4)} €`],
};

const arithmetic: Demo = {
  tryThis: "Iga järgmine tulp on eelmisest d võrra kõrgem. Proovi ka negatiivset vahet.",
  params: [p("a", "a₁", "esimene liige", [1, 10, 1], 2), p("d", "d", "jada vahe", [-3, 5, 1], 3), p("n", "n", "liikmete arv", [2, 12, 1], 6)],
  draw: ({ a, d, n: count }) => bars(range(count).map((i) => a + d * i)),
  result: ({ a, d, n: count }) => {
    const last = a + d * (count - 1);
    return [`aₙ = ${a} + ${count - 1} · ${brackets(d)} = ${n(last)}`, `Sₙ = (${a} + ${brackets(last)}) / 2 · ${count} = ${n(((a + last) / 2) * count, 4)}`];
  },
};

const geometric: Demo = {
  tryThis: "Võrdle tegureid 0,9, 1 ja 1,1. Väike erinevus teeb mõne sammuga suure vahe.",
  params: [p("a", "a₁", "esimene liige", [1, 10, 1], 2), p("q", "q", "jada tegur", [0.3, 2, 0.1], 1.5), p("n", "n", "liikmete arv", [2, 12, 1], 8)],
  draw: ({ a, q, n: count }) => bars(range(count).map((i) => a * q ** i), c.coral),
  result: ({ a, q, n: count }) => [`aₙ = ${n(a * q ** (count - 1))}`, `Sₙ = ${n(q === 1 ? a * count : (a * (q ** count - 1)) / (q - 1))}`],
};

const infiniteSum: Demo = {
  tryThis: "Lisa liikmeid. Tükid jäävad järjest väiksemaks ja kogu riba saab peaaegu täis, aga üle ei lähe kunagi.",
  params: [p("q", "q", "jada tegur", [0.1, 0.9, 0.1], 0.5), p("n", "n", "mitu liiget liidame", [1, 25, 1], 4)],
  draw: ({ q, n: count }) => {
    const colorsList = [c.primary, c.coral, c.mint, c.sun, c.sky];
    return (
      <G>
        <Box x={15} y={70} w={290} h={60} color={c.surface} />
        {range(count).map((k) => (
          <Box key={k} x={15 + 290 * (1 - q ** k)} y={70} w={290 * (1 - q) * q ** k} h={60} color={colorsList[k % 5]} line={k < 8 ? 2 : 0} />
        ))}
        <Txt at={[15, 150]} anchor="start">0</Txt>
        <Txt at={[305, 150]} anchor="end">{`S = ${n(1 / (1 - q))}`}</Txt>
      </G>
    );
  },
  result: ({ q, n: count }) => [`a₁ = 1,  S = 1 / (1 − ${n(q)}) = ${n(1 / (1 - q))}`, `${count} liikme summa on ${n((1 - q ** count) / (1 - q), 5)}`],
};

const O: Point = [110, 100];
const unitCircle = (extra: "tan" | "double" | "none", result: Demo["result"], tryThis: string): Demo => ({
  tryThis,
  params: [p("x", "α", "nurk", [0, 360, 1], 35, "°")],
  handles: [{ label: "α", at: ({ x }) => polar(O, 78, x), move: (_, q) => ({ x: angleOf(O, q) }) }],
  draw: ({ x }) => {
    const P = polar(O, 78, x);
    const tan = Math.tan(x * rad);
    return (
      <G>
        <Seg a={[15, 100]} b={[205, 100]} color={c.inkFaint} w={1.5} />
        <Seg a={[110, 8]} b={[110, 192]} color={c.inkFaint} w={1.5} />
        <Circle cx={O[0]} cy={O[1]} r={78} fill="none" stroke={c.ink} strokeWidth={2} />
        <Seg a={O} b={P} w={3} />
        <Seg a={O} b={[P[0], 100]} color={c.sky} w={5} />
        <Seg a={[P[0], 100]} b={P} color={c.coral} w={5} />
        {extra === "tan" && Math.abs(tan) < 1.2 ? <Seg a={[188, 100]} b={[188, 100 - 78 * tan]} color={c.mint} w={5} /> : null}
        {extra === "double" ? (
          <G>
            <Seg a={O} b={polar(O, 78, 2 * x)} color={c.mint} w={3} />
            <Dot at={polar(O, 78, 2 * x)} color={c.mint} />
          </G>
        ) : null}
        <Txt at={[222, 60]} color={c.sky} anchor="start">{`cos ${n(Math.cos(x * rad))}`}</Txt>
        <Txt at={[222, 82]} color={c.coral} anchor="start">{`sin ${n(Math.sin(x * rad))}`}</Txt>
        {extra === "tan" ? <Txt at={[222, 104]} color={c.mint} anchor="start">{`tan ${Math.abs(tan) > 1e6 ? "puudub" : n(tan)}`}</Txt> : null}
        {extra === "double" ? <Txt at={[222, 104]} color={c.mint} anchor="start">{`2α = ${2 * x}°`}</Txt> : null}
      </G>
    );
  },
  result,
});

const pythagoras: Demo = {
  tryThis: "Vali kaatetid 3 ja 4, siis 6 ja 2,5. Kahe väiksema ruudu pindala annab alati kokku suure ruudu.",
  params: [p("a", "a", "esimene kaatet", [1, 6, 0.5], 3), p("b", "b", "teine kaatet", [1, 6, 0.5], 4)],
  draw: ({ a, b }) => {
    const s = Math.min(186 / (2 * a + b), 300 / (a + 2 * b));
    const x = 160 - ((a - 0) * s) / 2;
    const y = 193 - a * s;
    const A: Point = [x + a * s, y];
    const B: Point = [x, y - b * s];
    const out: Point = [b * s, -a * s];
    return (
      <G>
        <Box x={x} y={y} w={a * s} h={a * s} color={c.skySoft} />
        <Box x={x - b * s} y={y - b * s} w={b * s} h={b * s} color={c.mintSoft} />
        <Poly points={[A, B, add(B, out), add(A, out)]} fill={c.sunSoft} closed />
        <Poly points={[[x, y], A, B]} fill={c.primary} closed />
        <Txt at={[x + (a * s) / 2, y + (a * s) / 2]}>a²</Txt>
        <Txt at={[x - (b * s) / 2, y - (b * s) / 2]}>b²</Txt>
        <Txt at={[(A[0] + B[0] + out[0]) / 2, (A[1] + B[1] + out[1]) / 2]}>c²</Txt>
      </G>
    );
  },
  result: ({ a, b }) => [`a² + b² = ${n(a * a)} + ${n(b * b)} = ${n(a * a + b * b)}`, `c = √${n(a * a + b * b)} = ${n(Math.hypot(a, b))}`],
};

// Kolmnurk, mille tippe saab lohistada. 20 ühikut joonisel = 1.
const sides = (v: Values) => {
  const [A, B, C]: Point[] = [[v.ax, v.ay], [v.bx, v.by], [v.cx, v.cy]];
  const len = (q: Point, w: Point) => Math.hypot(q[0] - w[0], q[1] - w[1]) / 20;
  const [a, b, d] = [len(B, C), len(A, C), len(A, B)];
  const angle = (opp: number, s: number, t: number) => Math.acos(Math.min(1, Math.max(-1, (s * s + t * t - opp * opp) / (2 * s * t)))) / rad;
  return { A, B, C, a, b, c: d, alpha: angle(a, b, d), beta: angle(b, a, d), gamma: angle(d, a, b) };
};
const triangle = (tryThis: string, result: (s: ReturnType<typeof sides>) => string[]): Demo => ({
  tryThis,
  params: [
    hidden("ax", [20, 300, 5], 60), hidden("ay", [20, 180, 5], 165), hidden("bx", [20, 300, 5], 260), hidden("by", [20, 180, 5], 165),
    hidden("cx", [20, 300, 5], 200), hidden("cy", [20, 180, 5], 45),
  ],
  handles: (["a", "b", "c"] as const).map((k) => ({
    label: k.toUpperCase(),
    at: (v) => [v[`${k}x`], v[`${k}y`]],
    move: (_, [x, y]) => ({ [`${k}x`]: x, [`${k}y`]: y }),
  })),
  draw: (v) => {
    const { A, B, C } = sides(v);
    const mid: Point = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const between = (q: Point, w: Point): Point => {
      const m: Point = [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2];
      const d = Math.hypot(m[0] - mid[0], m[1] - mid[1]) || 1;
      return [m[0] + ((m[0] - mid[0]) / d) * 11, m[1] + ((m[1] - mid[1]) / d) * 11];
    };
    return (
      <G>
        <Poly points={[A, B, C]} closed fill={c.primarySoft} w={3} />
        <Txt at={between(B, C)} color={c.coral}>a</Txt>
        <Txt at={between(A, C)} color={c.sky}>b</Txt>
        <Txt at={between(A, B)} color={c.mint}>c</Txt>
      </G>
    );
  },
  result: (v) => {
    const s = sides(v);
    return area(s) > 0.05 ? result(s) : ["Punktid on ühel sirgel, kolmnurka ei ole."];
  },
});
const angles = (s: ReturnType<typeof sides>) => `α = ${n(s.alpha)}°,  β = ${n(s.beta)}°,  γ = ${n(s.gamma)}°`;
const area = (s: ReturnType<typeof sides>) => (s.a * s.b * Math.sin(s.gamma * rad)) / 2;

const inscribed: Demo = {
  tryThis: "Lohista punkti mööda kaart. Piirdenurk jääb samaks ja on alati pool kesknurgast.",
  params: [p("k", "kesknurk", "kaare suurus", [40, 300, 5], 110, "°"), { ...p("s", "koht", "punkti asukoht kaarel", [8, 92, 1], 35, "%"), hidden: true }],
  handles: [
    {
      label: "Punkt ringjoonel",
      at: ({ k, s }) => polar([160, 100], 88, 270 + k / 2 + (s / 100) * (360 - k)),
      move: ({ k }, q) => ({ s: ((((angleOf([160, 100], q) - 270 - k / 2 + 720) % 360) / (360 - k)) * 100) }),
    },
  ],
  draw: ({ k, s }) => {
    const Q: Point = [160, 100];
    const [A, B] = [polar(Q, 88, 270 - k / 2), polar(Q, 88, 270 + k / 2)];
    const C = polar(Q, 88, 270 + k / 2 + (s / 100) * (360 - k));
    return (
      <G>
        <Circle cx={160} cy={100} r={88} fill={c.surface} stroke={c.ink} strokeWidth={2} />
        <Poly points={range(41).map((i) => polar(Q, 88, 270 - k / 2 + (k * i) / 40))} color={c.sun} w={6} />
        <Poly points={[A, Q, B]} color={c.sky} w={3} />
        <Poly points={[A, C, B]} color={c.coral} w={3} />
        <Dot at={Q} r={4} />
        <Txt at={polar(Q, 24, k > 180 ? 90 : 270)} color={c.sky}>{`${k}°`}</Txt>
      </G>
    );
  },
  result: ({ k }) => [`Kesknurk = ${k}°`, `Piirdenurk = ${k}° / 2 = ${n(k / 2)}°`],
};

const sector: Demo = {
  tryThis: "Keri nurk 360 kraadini. Kaarest saab ümbermõõt ja sektorist terve ring.",
  params: [p("r", "r", "raadius", [1, 5, 0.5], 4), p("f", "φ", "kesknurk", [10, 360, 5], 60, "°")],
  handles: [{ label: "φ", at: ({ r, f }) => polar([160, 100], r * 18, f), move: (_, q) => ({ f: angleOf([160, 100], q) || 360, r: Math.hypot(q[0] - 160, q[1] - 100) / 18 }) }],
  draw: ({ r, f }) => {
    const Q: Point = [160, 100];
    const arc = range(61).map((i) => polar(Q, r * 18, (f * i) / 60));
    return (
      <G>
        <Circle cx={160} cy={100} r={r * 18} fill={c.surface} stroke={c.inkFaint} strokeWidth={2} />
        <Poly points={[Q, ...arc]} closed fill={c.primarySoft} />
        <Poly points={arc} color={c.coral} w={5} />
      </G>
    );
  },
  result: ({ r, f }) => [`φ = ${n(f * rad)} rad`, `Kaar l = rφ = ${n(r * f * rad)}`, `Sektori pindala = r²φ/2 = ${n((r * r * f * rad) / 2)}`],
};

const grid = plot([-8, 8], [-5, 5]);
const pt = (x: string, y: string, label: string, sx: number, sy: number) => ({
  params: [hidden(x, [-7.5, 7.5, 0.5], sx), hidden(y, [-4.5, 4.5, 0.5], sy)],
  handle: { label, at: (v: Values) => grid.at(v[x], v[y]), move: (_: Values, q: Point) => ({ [x]: grid.back(q)[0], [y]: grid.back(q)[1] }) },
});
const [P1, P2] = [pt("x1", "y1", "A", -4, -2), pt("x2", "y2", "B", 3, 2)];
const twoPoints = (kind: "line" | "distance"): Demo => ({
  tryThis: kind === "line" ? "Lohista punkte. Tõus k näitab, mitu ühikut läheb sirge üles, kui liigud ühe ühiku paremale." : "Lohista punkte. Kaugus on täisnurkse kolmnurga hüpotenuus, nii et valem on Pythagorase teoreem.",
  params: [...P1.params, ...P2.params],
  handles: [P1.handle, P2.handle],
  draw: ({ x1, y1, x2, y2 }) => (
    <G>
      {grid.axes(true)}
      {kind === "line" && x1 !== x2 ? grid.curve((x) => y1 + ((y2 - y1) / (x2 - x1)) * (x - x1)) : <Seg a={grid.at(x1, y1)} b={grid.at(x2, y2)} color={c.primary} w={3} />}
      <Seg a={grid.at(x1, y1)} b={grid.at(x2, y1)} color={c.sky} dash />
      <Seg a={grid.at(x2, y1)} b={grid.at(x2, y2)} color={c.coral} dash />
    </G>
  ),
  result: ({ x1, y1, x2, y2 }) => [
    `A(${n(x1)}; ${n(y1)}),  B(${n(x2)}; ${n(y2)})`,
    kind === "distance"
      ? `d = √(${n(x2 - x1)}² + ${n(y2 - y1)}²) = ${n(Math.hypot(x2 - x1, y2 - y1))}`.replace(/−([\d,]+)²/g, "(−$1)²")
      : x1 === x2 ? "Püstsirge: tõusu ei ole." : `k = ${n(y2 - y1)} / ${n(x2 - x1)} = ${n((y2 - y1) / (x2 - x1))}`,
  ],
});

const [V1, V2] = [pt("x1", "y1", "a", 5, 1), pt("x2", "y2", "b", 2, 4)];
const dotProduct: Demo = {
  tryThis: "Pööra üks vektor teisega risti. Skalaarkorrutis on siis täpselt null.",
  params: [...V1.params, ...V2.params],
  handles: [V1.handle, V2.handle],
  draw: ({ x1, y1, x2, y2 }) => {
    const k = (x1 * x2 + y1 * y2) / (x1 * x1 + y1 * y1 || 1);
    return (
      <G>
        {grid.axes(true)}
        <Seg a={grid.at(x2, y2)} b={grid.at(k * x1, k * y1)} color={c.inkFaint} dash />
        <Seg a={grid.at(0, 0)} b={grid.at(k * x1, k * y1)} color={c.sun} w={8} />
        <Arrow a={grid.at(0, 0)} b={grid.at(x1, y1)} color={c.primary} />
        <Arrow a={grid.at(0, 0)} b={grid.at(x2, y2)} color={c.coral} />
      </G>
    );
  },
  result: ({ x1, y1, x2, y2 }) => {
    const d = x1 * x2 + y1 * y2;
    const cos = d / (Math.hypot(x1, y1) * Math.hypot(x2, y2));
    return [`a = (${n(x1)}; ${n(y1)}),  b = (${n(x2)}; ${n(y2)})`, `a · b = ${n(x1 * x2)} + ${n(y1 * y2)} = ${n(d)}`.replace("+ −", "− "), Number.isFinite(cos) ? `Nurk φ = ${n(Math.acos(Math.min(1, Math.max(-1, cos))) / rad)}°` : "Nullvektoril nurka ei ole."];
  },
};

const K = pt("a", "b", "Keskpunkt", 1, 1);
const circleEq: Demo = {
  tryThis: "Lohista keskpunkti ja vaata märke võrrandis: kui a on positiivne, on sulgudes miinus.",
  params: [...K.params, p("r", "r", "raadius", [0.5, 4.5, 0.5], 3)],
  handles: [K.handle],
  draw: ({ a, b, r }) => (
    <G>
      {grid.axes(true)}
      <Circle cx={grid.at(a, b)[0]} cy={grid.at(a, b)[1]} r={r * 20} fill={c.primarySoft} fillOpacity={0.6} stroke={c.primary} strokeWidth={3} />
      <Seg a={grid.at(a, b)} b={grid.at(a + r, b)} color={c.coral} w={3} />
    </G>
  ),
  result: ({ a, b, r }) => {
    const part = (s: string, x: number) => (x === 0 ? `${s}²` : `(${s} ${x > 0 ? "−" : "+"} ${n(Math.abs(x))})²`);
    return [`${part("x", a)} + ${part("y", b)} = ${n(r * r)}`];
  },
};

const quarter = (x: number) => (x * x) / 4;
const dPlot = plot([-4.2, 4.2], [-1, 5]);
const derivative: Demo = {
  tryThis: "Vähenda h-d. Lõikaja pöördub ja muutub puutujaks, selle tõus ongi tuletis.",
  params: [p("x", "x", "koht", [-3, 1, 0.1], 1), p("h", "h", "samm paremale", [0.01, 3, 0.01], 2)],
  handles: [{ label: "x + h", at: ({ x, h }) => dPlot.at(x + h, quarter(x + h)), move: ({ x }, q) => ({ h: dPlot.back(q)[0] - x }) }],
  draw: ({ x, h }) => {
    const k = (quarter(x + h) - quarter(x)) / h;
    return (
      <G>
        {dPlot.axes(true)}
        {dPlot.curve(quarter)}
        {dPlot.curve((u) => quarter(x) + k * (u - x), c.coral)}
        <Dot at={dPlot.at(x, quarter(x))} />
      </G>
    );
  },
  result: ({ x, h }) => [`f(x) = x²/4,  x = ${n(x)}`, `(f(x + h) − f(x)) / h = ${n((quarter(x + h) - quarter(x)) / h, 4)}`, `Tuletis f'(x) = x/2 = ${n(x / 2, 4)}`],
};

const cubic = (x: number) => (x ** 3 - 12 * x) / 8;
const cubicSlope = (x: number) => (3 * x * x - 12) / 8;
const cPlot = plot([-4.8, 4.8], [-3, 3]);
const tangent = (extreme: boolean): Demo => ({
  tryThis: extreme ? "Otsi kohad, kus puutuja on rõhtne. Seal on tuletis null ja funktsioonil maksimum või miinimum." : "Lohista punkti mööda joont. Puutuja läheb kaasa ja selle tõus on tuletis.",
  params: [p("x", "x₀", "puutepunkti koht", [-4, 4, 0.1], -3)],
  handles: [{ label: "x₀", at: ({ x }) => cPlot.at(x, cubic(x)), move: (_, q) => ({ x: cPlot.back(q)[0] }) }],
  draw: ({ x }) => (
    <G>
      {cPlot.axes(true)}
      {cPlot.curve(cubic)}
      {cPlot.curve((u) => cubic(x) + cubicSlope(x) * (u - x), c.coral)}
    </G>
  ),
  result: ({ x }) => {
    const k = cubicSlope(x);
    if (extreme) return [`f'(x₀) = ${n(k)}`, Math.abs(k) < 1e-9 ? (x < 0 ? "Rõhtne puutuja ja f'' < 0: maksimum." : "Rõhtne puutuja ja f'' > 0: miinimum.") : k > 0 ? "f' > 0: funktsioon kasvab." : "f' < 0: funktsioon kahaneb."];
    const free = cubic(x) - k * x;
    return [`f(x₀) = ${n(cubic(x))},  f'(x₀) = ${n(k)}`, `Puutuja: y = ${n(k)}x ${free < 0 ? "−" : "+"} ${n(Math.abs(free))}`];
  },
});

const iPlot = plot([-0.3, 4.3], [-0.3, 4.3], [20, 5, 300, 195]);
const integral: Demo = {
  tryThis: "Suurenda ribade arvu. Ristkülikute summa läheneb täpsele pindalale.",
  params: [p("a", "a", "alumine raja", [0, 4, 0.1], 1), p("b", "b", "ülemine raja", [0, 4, 0.1], 3.5), p("n", "n", "ribade arv", [1, 40, 1], 5)],
  handles: [
    { label: "a", at: ({ a }) => iPlot.at(a, 0), move: ({ b }, q) => ({ a: Math.min(b, iPlot.back(q)[0]) }) },
    { label: "b", at: ({ b }) => iPlot.at(b, 0), move: ({ a }, q) => ({ b: Math.max(a, iPlot.back(q)[0]) }) },
  ],
  draw: ({ a, b, n: count }) => {
    const w = (b - a) / count;
    return (
      <G>
        {iPlot.axes()}
        {range(count).map((i) => {
          const x = Math.min(a, b) + Math.abs(w) * i;
          const [px, py] = iPlot.at(x, quarter(x + Math.abs(w) / 2));
          return <Box key={i} x={px} y={py} w={iPlot.at(x + Math.abs(w), 0)[0] - px} h={iPlot.at(0, 0)[1] - py} line={1} />;
        })}
        {iPlot.curve(quarter)}
      </G>
    );
  },
  result: ({ a, b, n: count }) => {
    const w = (b - a) / count;
    return [`f(x) = x²/4,  F(x) = x³/12`, `F(b) − F(a) = ${n(b ** 3 / 12)} − ${n(a ** 3 / 12)} = ${n((b ** 3 - a ** 3) / 12, 4)}`, `Ribade summa: ${n(range(count).reduce((s, i) => s + quarter(a + w * (i + 0.5)) * w, 0), 4)}`];
  },
};

const choose = (m: number, k: number) => range(k).reduce((s, i) => (s * (m - i)) / (i + 1), 1);
const binomial: Demo = {
  tryThis: "Suurenda katsete arvu. Tulbad võtavad kellukese kuju, mis on normaaljaotus.",
  params: [p("n", "n", "katsete arv", [1, 30, 1], 10), p("p", "p", "õnnestumise tõenäosus ühel katsel", [0.05, 0.95, 0.05], 0.5)],
  draw: ({ n: m, p: q }) => bars(range(m + 1).map((k) => choose(m, k) * q ** k * (1 - q) ** (m - k)), c.sky),
  result: ({ n: m, p: q }) => {
    const top = Math.min(m, Math.floor((m + 1) * q));
    return [`Keskmine EX = np = ${n(m * q)}`, `Hajuvus DX = np(1 − p) = ${n(m * q * (1 - q))}`, `P(X = ${top}) = ${n(choose(m, top) * q ** top * (1 - q) ** (m - top))}`];
  },
};

const nPlot = plot([-6, 6], [-0.05, 0.85]);
const normal: Demo = {
  tryThis: "Vähenda σ väärtust. Kelluke läheb kitsamaks ja kõrgemaks, sest pindala jääb alati üheks.",
  params: [p("m", "μ", "keskväärtus", [-3, 3, 0.5], 0), p("s", "σ", "standardhälve", [0.5, 2.5, 0.1], 1)],
  draw: ({ m, s }) => {
    const f = (x: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
    return (
      <G>
        <Poly points={[nPlot.at(m - s, 0), ...range(41).map((i) => nPlot.at(m - s + (2 * s * i) / 40, f(m - s + (2 * s * i) / 40))), nPlot.at(m + s, 0)]} closed fill={c.sunSoft} w={1} />
        {nPlot.axes()}
        {nPlot.curve(f)}
        <Txt at={add(nPlot.at(m, 0), [0, -14])}>68%</Txt>
      </G>
    );
  },
  result: ({ m, s }) => [`68% väärtustest on vahemikus ${n(m - s)} … ${n(m + s)}`, `95% väärtustest on vahemikus ${n(m - 1.96 * s)} … ${n(m + 1.96 * s)}`],
};

const semicircle = (tryThis: string, result: Demo["result"], names: [string, string, string]): Demo => ({
  tryThis,
  params: [p("a", names[0], "vasak lõik", [1, 8, 0.5], 6), p("b", names[1], "parem lõik", [1, 8, 0.5], 3)],
  handles: [{ label: "Kõrguse aluspunkt", at: ({ a }) => [20 + a * 17, 180], move: ({ a, b }, [x]) => { const u = Math.min(a + b - 1, Math.max(1, Math.round((x - 20) / 8.5) / 2)); return { a: u, b: a + b - u }; } }],
  draw: ({ a, b }) => {
    const [l, s] = [20, 17];
    const R = ((a + b) * s) / 2;
    const D: Point = [l + a * s, 180];
    const T: Point = [D[0], 180 - Math.sqrt(a * b) * s];
    return (
      <G>
        <Path d={`M${l} 180A${R} ${R} 0 0 1 ${l + 2 * R} 180`} fill={c.surface} stroke={c.inkFaint} strokeWidth={2} />
        <Poly points={[[l, 180], [l + 2 * R, 180], T]} closed fill={c.primarySoft} />
        <Seg a={[l, 180]} b={D} color={c.sky} w={5} />
        <Seg a={D} b={[l + 2 * R, 180]} color={c.mint} w={5} />
        <Seg a={D} b={T} color={c.coral} w={4} />
        <Seg a={[l + R, 180]} b={[l + R, 180 - R]} color={c.inkFaint} dash />
        <Txt at={[l + (a * s) / 2, 192]} color={c.sky}>{names[0]}</Txt>
        <Txt at={[D[0] + (b * s) / 2, 192]} color={c.mint}>{names[1]}</Txt>
        <Txt at={[T[0] + (a > b ? 12 : -12), 180 - (Math.sqrt(a * b) * s) / 2]} color={c.coral}>{names[2]}</Txt>
      </G>
    );
  },
  result,
});

const sPlot = plot([-8, 8], [-2.5, 2.5]);
const taylorSin = (terms: number) => (x: number) => {
  let term = x;
  let sum = x;
  for (let k = 1; k < terms; k++) {
    term *= (-x * x) / (2 * k * (2 * k + 1));
    sum += term;
  }
  return sum;
};
const series = (kind: "taylor" | "fourier"): Demo => ({
  tryThis: kind === "taylor" ? "Lisa liikmeid ükshaaval. Iga uus liige hoiab joont siinuse lähedal veidi kaugemal nullist." : "Lisa siinuseid. Kõverast joonest saab peaaegu nurgeline laine.",
  params: [p("n", "n", kind === "taylor" ? "liikmete arv" : "siinuste arv", [1, kind === "taylor" ? 10 : 20, 1], 2)],
  draw: ({ n: count }) => (
    <G>
      {sPlot.axes()}
      {sPlot.curve(kind === "taylor" ? Math.sin : (x) => Math.sign(Math.sin(x)), c.inkFaint, -8, 8, true)}
      {sPlot.curve(kind === "taylor" ? taylorSin(count) : (x) => (4 / Math.PI) * range(count).reduce((s, i) => s + Math.sin((2 * i + 1) * x) / (2 * i + 1), 0), c.coral)}
    </G>
  ),
  result: ({ n: count }) =>
    kind === "taylor"
      ? [`sin x ≈ ${["x", "x³/3!", "x⁵/5!", "x⁷/7!"].slice(0, count).reduce((s, q, i) => (i ? `${s} ${i % 2 ? "−" : "+"} ${q}` : q), "")}${count > 4 ? " + …" : ""}`, `Kohal x = 3: ${n(taylorSin(count)(3), 4)}, täpselt ${n(Math.sin(3), 4)}`]
      : [`Suurim kasutatud sagedus on ${2 * count - 1} korda põhisagedus.`],
});

const sin2 = (x: number) => n(Math.sin(x * rad) ** 2);
const cos2 = (x: number) => n(Math.cos(x * rad) ** 2);

export const mathDemos: Record<string, Demo> = {
  "mat.alg.ruut": square,
  "mat.alg.ruutvorrand": parabola,
  "mat.alg.viete": viete,
  "mat.alg.logdef": logarithm,
  "mat.alg.liitintress": interest,
  "mat.jada.aritm": arithmetic,
  "mat.jada.geom": geometric,
  "mat.jada.geomlopmatu": infiniteSum,
  "mat.trig.pohi": unitCircle("none", ({ x }) => [`sin²α + cos²α = ${sin2(x)} + ${cos2(x)} = 1`], "Lohista punkti. Siinus ja koosinus on täisnurkse kolmnurga kaatetid, hüpotenuus on alati 1."),
  "mat.trig.tan": unitCircle("tan", ({ x }) => (x % 180 === 90 ? ["cos α = 0, tangensit ei ole."] : [`tan α = sin α / cos α = ${n(Math.tan(x * rad))}`]), "Vaata, mis juhtub tangensiga (roheline), kui nurk läheneb 90 kraadile."),
  "mat.trig.kahekordne": unitCircle("double", ({ x }) => [`2 sin α cos α = ${n(2 * Math.sin(x * rad) * Math.cos(x * rad))} = sin 2α`, `cos²α − sin²α = ${n(Math.cos(2 * x * rad))} = cos 2α`], "Roheline punkt on kahekordse nurga juures. Millal on sin 2α kõige suurem?"),
  "mat.komp.euler": unitCircle("none", ({ x }) => [`e^(iφ) = cos φ + i sin φ`, `φ = ${n(x * rad)} rad: ${n(Math.cos(x * rad))} ${Math.sin(x * rad) < 0 ? "−" : "+"} ${n(Math.abs(Math.sin(x * rad)))}i`], "Lohista punkt 180 kraadini. Saad kuulsa võrduse: e astmes iπ on −1."),
  "mat.plan.pyth": pythagoras,
  "mat.plan.siinus": triangle("Lohista tippe. Kõik kolm suhet jäävad omavahel võrdseks, ükskõik kui viltune kolmnurk on.", (s) => [angles(s), `a/sin α = ${n(s.a / Math.sin(s.alpha * rad))}`, `b/sin β = ${n(s.b / Math.sin(s.beta * rad))}`, `c/sin γ = ${n(s.c / Math.sin(s.gamma * rad))}`]),
  "mat.plan.koosinus": triangle("Tee nurk C täisnurgaks. Viimane liige kaob ja jääb järele Pythagorase teoreem.", (s) => [`a = ${n(s.a)},  b = ${n(s.b)},  γ = ${n(s.gamma)}°`, `a² + b² − 2ab cos γ = ${n(s.a ** 2 + s.b ** 2 - 2 * s.a * s.b * Math.cos(s.gamma * rad))}`, `c² = ${n(s.c ** 2)}`]),
  "mat.plan.pindala": triangle("Liiguta tippu C rööpselt küljega c. Kõrgus ei muutu ja pindala jääb samaks.", (s) => [`a = ${n(s.a)},  b = ${n(s.b)},  γ = ${n(s.gamma)}°`, `S = ½ab sin γ = ${n(area(s))}`]),
  "mat.plan.heron": triangle("Lohista tippe. Pindala saab ainult külgedest, nurki pole vaja teada.", (s) => { const h = (s.a + s.b + s.c) / 2; return [`a = ${n(s.a)},  b = ${n(s.b)},  c = ${n(s.c)}`, `p = (a + b + c) / 2 = ${n(h)}`, `S = √(p(p−a)(p−b)(p−c)) = ${n(area(s))}`]; }),
  "mat.plan.eukleides": semicircle("Lohista punkti. Punane kõrgus on kõige pikem siis, kui lõigud on võrdsed.", ({ a, b }) => [`h² = f · g = ${n(a)} · ${n(b)} = ${n(a * b)},  h = ${n(Math.sqrt(a * b))}`, `Vasak kaatet: √(f · c) = ${n(Math.sqrt(a * (a + b)))}`], ["f", "g", "h"]),
  "mat.vorr.amgm": semicircle("Raadius (katkendjoon) on aritmeetiline ja punane lõik geomeetriline keskmine. Millal on need võrdsed?", ({ a, b }) => [`Aritmeetiline: (a + b) / 2 = ${n((a + b) / 2)}`, `Geomeetriline: √(ab) = ${n(Math.sqrt(a * b))}`], ["a", "b", "√ab"]),
  "mat.plan.piirdenurk": inscribed,
  "mat.plan.ring": sector,
  "mat.anal.sirge": twoPoints("line"),
  "mat.anal.kaugus": twoPoints("distance"),
  "mat.anal.skalaar": dotProduct,
  "mat.anal.ringjoon": circleEq,
  "mat.tul.def": derivative,
  "mat.tul.puutuja": tangent(false),
  "mat.tul.ekstreemum": tangent(true),
  "mat.int.nl": integral,
  "mat.komb.binjaotus": binomial,
  "mat.komb.normaal": normal,
  "mat.read.taylor": series("taylor"),
  "mat.read.fourier": series("fourier"),
};
