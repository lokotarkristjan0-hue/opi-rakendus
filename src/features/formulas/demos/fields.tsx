// Soojus, elekter, magnetism, optika, aatomifüüsika ja keemia.
import { Circle, G } from "react-native-svg";

import { Arrow, bounce, Box, c, Dot, lightColor, n, noise, p, plot, Poly, polar, rad, range, Seg, Txt, W } from "./kit";
import type { Demo, Point, Values } from "./types";

const angleFromNormal = (from: Point, to: Point) => Math.atan2(Math.abs(to[0] - from[0]), from[1] - to[1]) / rad;

const gas = (unit: "kPa" | "atm"): Demo => ({
  tryThis: "Suru kolbi allapoole või soojenda gaasi. Osakesed põrkavad seintega sagedamini ja rõhk kasvab.",
  params: [p("V", "V", "ruumala", [5, 40, 1], 24, "dm³"), p("T", "T", "temperatuur", [100, 900, 10], 300, "K"), p("m", "n", "gaasi hulk", [0.2, 2, 0.1], 1, "mol")],
  handles: [{ label: "Kolb", at: ({ V }) => [110, 190 - V * 4], move: (_, [, y]) => ({ V: (190 - y) / 4 }) }],
  rate: ({ T }) => Math.sqrt(T / 300),
  draw: ({ V, T, m }, t) => {
    const h = V * 4;
    const pr = (m * 8.314 * T) / V;
    return (
      <G>
        <Box x={40} y={190 - h} w={140} h={h} color={T > 500 ? c.coralSoft : c.skySoft} line={0} />
        {range(m * 20).map((i) => (
          <Dot key={i} at={[46 + 128 * bounce(noise(i) * 2 + t * (0.3 + noise(i + 50) * 0.5)), 184 - (h - 12) * bounce(noise(i + 100) * 2 + t * (0.3 + noise(i + 150) * 0.5))]} r={3.5} color={c.primary} />
        ))}
        <Poly points={[[40, 15], [40, 190], [180, 190], [180, 15]]} w={3} />
        <Box x={41} y={182 - h} w={138} h={8} color={c.inkFaint} />
        <Box x={245} y={190 - Math.min(170, pr * 0.05)} w={28} h={Math.min(170, pr * 0.05)} color={c.coral} />
        <Txt at={[290, 180]}>p</Txt>
      </G>
    );
  },
  result: ({ V, T, m }) => {
    const kpa = (m * 8.314 * T) / V;
    return [`p = nRT / V = ${n(m)} · 8,314 · ${n(T)} / ${n(V)} = ${n(kpa)} kPa${unit === "atm" ? ` = ${n(kpa / 101.325)} atm` : ""}`, `pV = nRT = ${n(m * 8.314 * T)} J`];
  },
});

const coulomb = (field: boolean): Demo => ({
  tryThis: "Lohista laengut lähemale ja muuda märke. Samanimelised tõukuvad, erinimelised tõmbuvad.",
  params: [p("a", "q₁", "vasak laeng", [-5, 5, 0.5], 3, "μC"), p("b", "q₂", "parem laeng", [-5, 5, 0.5], -2, "μC"), p("r", "r", "kaugus", [0.2, 1, 0.01], 0.5, "m")],
  handles: [{ label: "r", at: ({ r }) => [60 + r * 210, 150], move: (_, [x]) => ({ r: (x - 60) / 210 }) }],
  draw: ({ a, b, r }) => {
    const X = 60 + r * 210;
    const F = (a * b * 9e-3) / (r * r);
    const len = Math.sign(F) * Math.min(75, Math.abs(F) * 90);
    const charge = (x: number, q: number) => <Dot at={[x, 100]} r={15} color={q > 0 ? c.coral : q < 0 ? c.sky : c.inkFaint}>{q > 0 ? "+" : q < 0 ? "−" : "0"}</Dot>;
    return (
      <G>
        <Seg a={[60, 150]} b={[X, 150]} dash />
        <Arrow a={[60, 60]} b={[60 - len, 60]} color={c.primary} />
        <Arrow a={[X, 60]} b={[X + len, 60]} color={c.primary} />
        {charge(60, a)}
        {charge(X, b)}
      </G>
    );
  },
  result: ({ a, b, r }) => {
    const F = (8.99e-3 * Math.abs(a * b)) / (r * r);
    return [
      `F = k|q₁q₂| / r² = ${n(F)} N, ${a * b > 0 ? "tõukuvad" : a * b < 0 ? "tõmbuvad" : "jõudu ei ole"}`,
      ...(field ? [`Laengu q₁ väli parema laengu kohal: E = k|q₁| / r² = ${n((8.99e3 * Math.abs(a)) / (r * r))} V/m`] : []),
    ];
  },
});

const loopPoint = (s: number): Point => {
  const d = (((s % 1) + 1) % 1) * 640;
  if (d < 200) return [60 + d, 50];
  if (d < 320) return [260, 50 + d - 200];
  if (d < 520) return [260 - (d - 320), 170];
  return [60, 170 - (d - 520)];
};
const circuit = (power: boolean): Demo => ({
  tryThis: power ? "Võrdle: kaks korda suurem pinge annab neli korda suurema võimsuse." : "Suurenda takistust. Laengud liiguvad aeglasemalt ja lamp jääb tuhmimaks.",
  params: [p("U", "U", "pinge", [1, 12, 0.5], 6, "V"), p("R", "R", "takistus", [1, 20, 0.5], 4, "Ω")],
  rate: ({ U, R }) => (U / R) * 0.12,
  draw: ({ U, R }, t) => {
    const P = (U * U) / R;
    return (
      <G>
        <Box x={60} y={50} w={200} h={120} color="none" line={3} />
        {range(16).map((i) => <Dot key={i} at={loopPoint(t + i / 16)} r={4} color={c.sky} />)}
        <Circle cx={160} cy={50} r={22 + Math.min(18, P * 0.6)} fill={c.sun} fillOpacity={Math.min(0.75, 0.08 + P / 30)} />
        <Circle cx={160} cy={50} r={18} fill={c.sunSoft} stroke={c.ink} strokeWidth={2} />
        <Txt at={[160, 50]}>R</Txt>
        <Box x={148} y={152} w={6} h={36} color={c.ink} line={0} />
        <Box x={164} y={160} w={8} h={20} color={c.ink} line={0} />
        <Txt at={[160, 138]}>{`U = ${n(U)} V`}</Txt>
      </G>
    );
  },
  result: ({ U, R }) => (power ? [`I = U / R = ${n(U / R)} A`, `P = UI = ${n(U)} · ${n(U / R)} = ${n((U * U) / R)} W`, `Ühe minutiga eraldub ${n(((U * U) / R) * 60)} J soojust`] : [`I = U / R = ${n(U)} / ${n(R)} = ${n(U / R)} A`]),
});

const materials = [["vask", 0.0175], ["alumiinium", 0.028], ["raud", 0.1]] as const;
const wire: Demo = {
  tryThis: "Lohista juht pikemaks, siis tee see jämedamaks. Pikk ja peenike juhe takistab kõige rohkem.",
  params: [p("l", "l", "juhi pikkus", [1, 100, 1], 50, "m"), p("S", "S", "ristlõike pindala", [0.5, 6, 0.1], 1.5, "mm²"), p("k", "aine", "0 vask, 1 alumiinium, 2 raud", [0, 2, 1], 0)],
  handles: [{ label: "l", at: ({ l }) => [30 + l * 2.5, 100], move: (_, [x]) => ({ l: (x - 30) / 2.5 }) }],
  draw: ({ l, S, k }) => {
    const d = Math.sqrt(S) * 16;
    return (
      <G>
        <Box x={25} y={100 - d / 2} w={l * 2.5 + 5} h={d} color={[c.coral, c.line, c.inkFaint][k]} round={d / 4} />
        <Txt at={[30 + l * 1.25, 160]}>{`${n(l)} m`}</Txt>
      </G>
    );
  },
  result: ({ l, S, k }) => [`${materials[k][0]}: ρ = ${n(materials[k][1])} Ω·mm²/m`, `R = ρ l / S = ${n((materials[k][1] * l) / S)} Ω`],
};

const capacitor: Demo = {
  tryThis: "Lähenda plaate. Mahtuvus kasvab ja sama pinge hoiab plaatidel rohkem laengut.",
  params: [p("S", "S", "plaadi pindala", [20, 200, 10], 100, "cm²"), p("d", "d", "plaatide vahe", [0.5, 5, 0.1], 2, "mm"), p("U", "U", "pinge", [1, 100, 1], 50, "V")],
  handles: [{ label: "d", at: ({ d }) => [160, 100 + d * 13], move: (_, [, y]) => ({ d: (y - 100) / 13 }) }],
  draw: ({ S, d, U }) => {
    const w = 60 + S * 0.9;
    const C = (0.0885 * S) / d;
    const count = Math.min(14, Math.max(1, Math.round((C * U) / 40)));
    const [top, low] = [100 - d * 13, 100 + d * 13];
    return (
      <G>
        <Box x={160 - w / 2} y={top - 8} w={w} h={8} color={c.coral} />
        <Box x={160 - w / 2} y={low} w={w} h={8} color={c.sky} />
        {range(count).map((i) => {
          const x = 160 - w / 2 + (w * (i + 0.5)) / count;
          return <G key={i}><Arrow a={[x, top + 2]} b={[x, low - 1]} color={c.inkFaint} w={1.5} /><Txt at={[x, top - 16]} color={c.coral}>+</Txt><Txt at={[x, low + 18]} color={c.sky}>−</Txt></G>;
        })}
      </G>
    );
  },
  result: ({ S, d, U }) => {
    const C = (8.854 * S * 1e-4) / (d * 1e-3);
    return [`C = ε₀S / d = ${n(C)} pF`, `q = CU = ${n((C * U) / 1000)} nC`, `E = U / d = ${n(U / d)} kV/m`];
  },
};

const rcPlot = plot([0, 10], [0, 1.1], [30, 15, 305, 180]);
const rc: Demo = {
  tryThis: "Aja τ = RC jooksul jõuab pinge 63 protsendini. Suurem takistus või mahtuvus teeb laadimise aeglasemaks.",
  params: [p("R", "R", "takistus", [0.5, 5, 0.5], 1, "kΩ"), p("C", "C", "mahtuvus", [100, 1000, 100], 1000, "μF")],
  rate: () => 1.5,
  draw: ({ R, C }, t) => {
    const tau = (R * C) / 1000;
    const f = (x: number) => 1 - Math.exp(-x / tau);
    const x = t % 10;
    return (
      <G>
        {rcPlot.axes()}
        <Seg a={rcPlot.at(0, 1)} b={rcPlot.at(10, 1)} color={c.inkFaint} dash />
        <Seg a={rcPlot.at(tau, 0)} b={rcPlot.at(tau, 0.632)} color={c.coral} dash />
        <Txt at={[rcPlot.at(tau, 0)[0], 191]} color={c.coral}>τ</Txt>
        {rcPlot.curve(f)}
        <Dot at={rcPlot.at(x, f(x))} color={c.sun} />
        <Txt at={[15, 30]}>U</Txt>
        <Txt at={[300, 191]} size={11}>10 s</Txt>
      </G>
    );
  },
  result: ({ R, C }) => [`τ = RC = ${n((R * C) / 1000)} s`, `Laetud 95% umbes 3τ = ${n((3 * R * C) / 1000)} s pärast`],
};

const cyclotron: Demo = {
  tryThis: "Suurenda kiirust. Ring läheb suuremaks, aga üks tiir võtab ikka sama aja.",
  params: [p("v", "v", "kiirus", [1, 5, 0.1], 3), p("B", "B", "magnetväli", [0.5, 2, 0.1], 1), p("m", "m", "mass", [0.5, 1.5, 0.1], 1)],
  rate: ({ B, m }) => B / m,
  draw: ({ v, B, m }, t) => {
    const r = Math.min(92, ((m * v) / B) * 14);
    const Q: Point = [160, 100];
    const P = polar(Q, r, t / rad);
    return (
      <G>
        {range(32).map((i) => <Txt key={i} at={[20 + (i % 8) * 40, 25 + Math.floor(i / 8) * 50]} color={c.line} size={18}>×</Txt>)}
        <Circle cx={160} cy={100} r={r} fill="none" stroke={c.inkFaint} strokeWidth={2} strokeDasharray="5 5" />
        <Arrow a={P} b={polar(P, 14 + v * 7, t / rad + 90)} color={c.primary} label="v" />
        <Arrow a={P} b={polar(P, Math.min(r, 8 + v * B * 5), t / rad + 180)} label="F" />
        <Dot at={P} r={9} color={c.coral}>+</Dot>
      </G>
    );
  },
  result: ({ v, B, m }) => [`r = mv / qB = ${n((m * v) / B)}  (q = 1, tinglikud ühikud)`, `T = 2πm / qB = ${n((2 * Math.PI * m) / B)}: kiirust siin ei ole`],
};

const rod: Demo = {
  tryThis: "Varras liigub magnetväljas ja selle otste vahele tekib pinge. Peata varras (v = 0): pinge kaob.",
  params: [p("B", "B", "magnetväli", [0.1, 2, 0.1], 1, "T"), p("l", "l", "varda pikkus", [0.2, 1, 0.05], 0.6, "m"), p("v", "v", "varda kiirus", [0, 5, 0.1], 2, "m/s")],
  rate: ({ v }) => v / 4,
  draw: ({ l, v }, t) => {
    const h = l * 130;
    const x = 80 + 200 * (t % 1);
    return (
      <G>
        {range(32).map((i) => <Txt key={i} at={[20 + (i % 8) * 40, 25 + Math.floor(i / 8) * 50]} color={c.line} size={18}>×</Txt>)}
        <Box x={50} y={100 - h / 2} w={x - 50} h={h} color={c.sunSoft} line={0} opacity={0.8} />
        <Poly points={[[300, 100 - h / 2], [50, 100 - h / 2], [50, 100 + h / 2], [300, 100 + h / 2]]} w={3} />
        <Seg a={[x, 100 - h / 2 - 8]} b={[x, 100 + h / 2 + 8]} color={c.coral} w={7} />
        <Arrow a={[x, 100]} b={[x + v * 10, 100]} color={c.primary} label="v" />
      </G>
    );
  },
  result: ({ B, l, v }) => [`Iga sekund kasvab voog B·l·v = ${n(B * l * v)} Wb võrra`, `E = Blv = ${n(B)} · ${n(l)} · ${n(v)} = ${n(B * l * v)} V`],
};

const transformer: Demo = {
  tryThis: "Keera teise mähise keerdude arv suuremaks kui esimesel. Pinge tõuseb, aga vool väheneb sama palju.",
  params: [p("a", "N₁", "esimese mähise keerud", [2, 14, 1], 12), p("b", "N₂", "teise mähise keerud", [2, 14, 1], 4), p("U", "U₁", "sisendpinge", [10, 230, 10], 230, "V")],
  draw: ({ a, b }) => {
    const coil = (x: number, count: number, color: string) => range(count).map((i) => <Seg key={`${x}${i}`} a={[x - 24, 100 + (i - (count - 1) / 2) * 9]} b={[x + 24, 103 + (i - (count - 1) / 2) * 9]} color={color} w={5} />);
    return (
      <G>
        <Box x={85} y={15} w={150} h={170} color={c.inkFaint} round={6} />
        <Box x={117} y={45} w={86} h={110} color={c.background} />
        {coil(101, a, c.coral)}
        {coil(219, b, c.sky)}
        <Txt at={[45, 100]} color={c.coral}>U₁</Txt>
        <Txt at={[278, 100]} color={c.sky}>U₂</Txt>
      </G>
    );
  },
  result: ({ a, b, U }) => [`U₂ = U₁ · N₂ / N₁ = ${n(U)} · ${b} / ${a} = ${n((U * b) / a)} V`, `Vool muutub vastupidi: I₂ = ${n(a / b)} · I₁`],
};

const snell: Demo = {
  tryThis: "Lohista valgusallikat. Vali n₁ = 1,5 ja n₂ = 1: suure nurga juures valgus enam välja ei pääse.",
  params: [p("a", "α", "langemisnurk", [0, 89, 1], 50, "°"), p("x", "n₁", "ülemise aine murdumisnäitaja", [1, 2.4, 0.05], 1), p("y", "n₂", "alumise aine murdumisnäitaja", [1, 2.4, 0.05], 1.5)],
  handles: [{ label: "α", at: ({ a }) => polar([160, 100], 88, 90 + a), move: (_, q) => ({ a: q[0] > 160 ? 0 : angleFromNormal([160, 100], q) }) }],
  draw: ({ a, x, y }) => {
    const Q: Point = [160, 100];
    const s = (x * Math.sin(a * rad)) / y;
    const total = s > 1;
    return (
      <G>
        <Box x={0} y={0} w={W} h={100} color={c.sky} line={0} opacity={(x - 1) * 0.4} />
        <Box x={0} y={100} w={W} h={100} color={c.sky} line={0} opacity={(y - 1) * 0.4} />
        <Seg a={[0, 100]} b={[W, 100]} />
        <Seg a={[160, 5]} b={[160, 195]} color={c.inkFaint} dash />
        <Seg a={polar(Q, 88, 90 + a)} b={Q} color={c.coral} w={4} />
        <Seg a={Q} b={polar(Q, 95, 90 - a)} color={c.coral} w={total ? 4 : 1} />
        {total ? null : <Seg a={Q} b={polar(Q, 95, 270 + Math.asin(s) / rad)} color={c.coral} w={4} />}
        <Txt at={[8, 88]} anchor="start">{`n₁ = ${n(x)}`}</Txt>
        <Txt at={[8, 114]} anchor="start">{`n₂ = ${n(y)}`}</Txt>
      </G>
    );
  },
  result: ({ a, x, y }) => {
    const s = (x * Math.sin(a * rad)) / y;
    return [`sin β = n₁ sin α / n₂ = ${n(s)}`, s > 1 ? "Suurem kui 1: täielik sisepeegeldus." : `β = ${n(Math.asin(s) / rad)}°`, ...(x > y ? [`Piirnurk: ${n(Math.asin(y / x) / rad)}°`] : [])];
  },
};

const lens: Demo = {
  tryThis: "Too ese läätsele lähemale kui f. Kujutis hüppab esemega samale poole ja läheb suuremaks: nii töötab luup.",
  params: [p("a", "a", "eseme kaugus", [10, 150, 1], 90, "cm"), p("f", "f", "fookuskaugus", [20, 60, 1], 40, "cm")],
  handles: [{ label: "a", at: ({ a }) => [165 - a, 100], move: (_, [x]) => ({ a: 165 - x }) }],
  draw: ({ a, f }) => {
    const [x, y, h] = [165, 100, 30];
    const top: Point = [x - a, y - h];
    const far = Math.abs(a - f) < 0.5;
    const k = far ? 1e4 : (a * f) / (a - f);
    const image: Point = [x + k, y + (h * k) / a];
    const beam = (hit: number) => {
      const slope = (image[1] - hit) / k;
      return (
        <G>
          <Poly points={[top, [x, hit], [x + 160, hit + slope * 160]]} color={c.coral} />
          {k < 0 ? <Seg a={[x, hit]} b={image} color={c.inkFaint} dash /> : null}
        </G>
      );
    };
    return (
      <G>
        <Seg a={[0, y]} b={[W, y]} color={c.inkFaint} />
        <Seg a={[x, 10]} b={[x, 190]} color={c.sky} w={6} />
        <Dot at={[x - f, y]} r={4} color={c.sun} />
        <Dot at={[x + f, y]} r={4} color={c.sun} />
        <Txt at={[x + f, y + 14]}>F</Txt>
        <Txt at={[x - f, y + 14]}>F</Txt>
        {beam(top[1])}
        {beam(y)}
        <Arrow a={[x - a, y]} b={top} color={c.primary} w={4} />
        {far ? null : <Arrow a={[image[0], y]} b={image} color={c.mint} w={4} />}
      </G>
    );
  },
  result: ({ a, f }) => {
    if (a === f) return ["Ese on fookuses: kiired väljuvad rööpselt, kujutist ei teki."];
    const k = (a * f) / (a - f);
    return [`1/k = 1/f − 1/a, seega k = ${n(k)} cm`, `Suurendus s = |k|/a = ${n(Math.abs(k) / a)}`, k > 0 ? "Tõeline ümberpööratud kujutis." : "Näiv päripidine kujutis (luup)."];
  },
};

const fringes: Demo = {
  tryThis: "Lähenda pilusid teineteisele. Triibud lähevad laiemaks. Punasel valgusel on triibud laiemad kui sinisel.",
  params: [p("l", "λ", "lainepikkus", [400, 700, 5], 550, "nm"), p("d", "d", "pilude vahe", [0.05, 0.5, 0.01], 0.15, "mm"), p("L", "L", "ekraani kaugus", [0.5, 3, 0.1], 2, "m")],
  draw: ({ l, d, L }) => {
    const gap = (l * 1e-3 * L) / d; // mm
    return (
      <G>
        <Box x={0} y={30} w={W} h={140} color={c.ink} line={0} />
        {range(160).map((i) => <Box key={i} x={i * 2} y={35} w={2.2} h={130} color={lightColor(l)} line={0} opacity={Math.cos((Math.PI * (i * 2 - 160)) / 5 / gap) ** 2} />)}
        <Seg a={[160, 182]} b={[160 + gap * 5, 182]} color={c.coral} w={3} />
        <Txt at={[160 + gap * 2.5, 193]} color={c.coral} size={11}>Δx</Txt>
        <Txt at={[160, 16]}>Ekraan</Txt>
      </G>
    );
  },
  result: ({ l, d, L }) => [`Δx = λL / d = ${n((l * 1e-3 * L) / d)} mm`],
};

const photon: Demo = {
  tryThis: "Liigu punasest siniseni. Lühema lainega valguses on igal footonil rohkem energiat.",
  params: [p("l", "λ", "lainepikkus", [380, 750, 5], 600, "nm")],
  rate: () => 1,
  draw: ({ l }, t) => {
    const E = 1239.8 / l;
    return (
      <G>
        <Poly points={range(121).map((i): Point => [i * 2, 100 - 35 * Math.sin((2 * Math.PI * (i * 2)) / (l * 0.13) - t * 6)])} color={lightColor(l)} w={5} />
        <Box x={275} y={185 - E * 45} w={26} h={E * 45} color={lightColor(l)} />
        <Txt at={[258, 175]}>E</Txt>
      </G>
    );
  },
  result: ({ l }) => [`E = hc / λ = ${n(1.98645e-16 / l, 3, 0)} J = ${n(1239.84 / l)} eV`, `Sagedus f = c / λ = ${n(2.998e17 / l)} Hz`],
};

const photoeffect: Demo = {
  tryThis: "Otsi piir, millest alates elektronid lendavad. Heledam valgus ei aita, vaja on lühemat lainet.",
  params: [p("l", "λ", "valguse lainepikkus", [200, 700, 5], 400, "nm"), p("A", "A", "väljumistöö", [1.8, 5, 0.1], 2.3, "eV")],
  rate: () => 1,
  draw: ({ l, A }, t) => {
    const extra = 1239.84 / l - A;
    const speed = Math.sqrt(Math.max(0, extra)) * 60;
    return (
      <G>
        <Box x={20} y={150} w={280} h={35} color={c.inkFaint} round={4} />
        {range(5).map((i) => {
          const s = (t * 0.7 + i / 5) % 1;
          const [x, y] = [20 + i * 12 + s * 110, 20 + s * 130];
          return <Seg key={i} a={[x - 9, y - 10]} b={[x, y]} color={lightColor(l)} w={4} />;
        })}
        {extra > 0
          ? range(5).map((i) => { const s = (t * 0.7 + i / 5) % 1; return <Dot key={i} at={[150 + i * 10 + s * speed * 0.9, 145 - s * speed * 1.4]} r={5} color={c.sky} />; })
          : range(6).map((i) => <Dot key={i} at={[60 + i * 40, 168]} r={5} color={c.sky} />)}
        <Txt at={[160, 194]} size={11}>metall</Txt>
      </G>
    );
  },
  result: ({ l, A }) => {
    const E = 1239.84 / l;
    return [`Footoni energia hf = ${n(E)} eV`, E > A ? `Elektroni energia hf − A = ${n(E - A)} eV` : "hf < A: elektronid ei pääse välja.", `Piirlainepikkus hc / A = ${n(1239.84 / A)} nm`];
  },
};

const bohr: Demo = {
  tryThis: "Vali üleminek 3 → 2: see on vesiniku punane joon. Ülemineku 2 → 1 kiirgus on juba ultraviolett.",
  params: [p("a", "n₂", "algtase", [2, 6, 1], 3), p("b", "n₁", "lõpptase", [1, 5, 1], 2)],
  rate: () => 0.6,
  draw: ({ a, b }, t) => {
    const y = (m: number) => 180 - 160 * (1 - 1 / (m * m));
    const nm = 1239.84 / (13.6 * (1 / (b * b) - 1 / (a * a)));
    const s = Math.min(1, (t % 1) * 1.6);
    return (
      <G>
        {range(6).map((i) => <G key={i}><Seg a={[50, y(i + 1)]} b={[200, y(i + 1)]} color={i + 1 === a || i + 1 === b ? c.ink : c.line} />{i < 3 ? <Txt at={[35, y(i + 1)]} size={11}>{`n = ${i + 1}`}</Txt> : null}</G>)}
        {a > b ? (
          <G>
            <Dot at={[125, y(a) + (y(b) - y(a)) * s]} r={6} color={c.sky} />
            {s === 1 ? <Poly points={range(31).map((i): Point => [205 + i * 3, (y(a) + y(b)) / 2 + 9 * Math.sin(i * 1.2 - t * 20)])} color={lightColor(nm)} w={3} /> : null}
          </G>
        ) : null}
      </G>
    );
  },
  result: ({ a, b }) => {
    if (a <= b) return ["Kiirgamiseks peab algtase olema kõrgem kui lõpptase."];
    const E = 13.6 * (1 / (b * b) - 1 / (a * a));
    const nm = 1239.84 / E;
    return [`E = 13,6 · (1/${b}² − 1/${a}²) = ${n(E)} eV`, `λ = ${n(nm)} nm (${nm < 380 ? "ultraviolett" : nm > 750 ? "infrapuna" : "nähtav valgus"})`];
  },
};

const lightClock: Demo = {
  tryThis: "Suurenda kiirust. Valgus peab liikuvas kellas käima pikema tee, nii et üks tiks kestab kauem.",
  params: [p("b", "v / c", "kella kiirus võrreldes valgusega", [0, 0.95, 0.01], 0.6)],
  rate: ({ b }) => Math.sqrt(1 - b * b),
  draw: ({ b }, t) => {
    const g = 1 / Math.sqrt(1 - b * b);
    const h = 90;
    const travel = 2 * h * b * g;
    const s = t % 1;
    const X = 30 + 20 + (((Math.floor(t) % 1) + s) * travel) % 250;
    const path = (u: number): Point => [50 + ((u * travel) % 250), 145 - h * bounce(u * 2)];
    return (
      <G>
        <Box x={X - 22} y={145} w={44} h={8} color={c.primary} />
        <Box x={X - 22} y={145 - h - 8} w={44} h={8} color={c.primary} />
        {travel <= 250 ? <Poly points={range(41).map((i) => path((s * i) / 40))} color={c.sun} w={3} /> : null}
        <Dot at={path(s)} r={6} color={c.sun} />
      </G>
    );
  },
  result: ({ b }) => [`γ = 1 / √(1 − v²/c²) = ${n(1 / Math.sqrt(1 - b * b))}`, `Kui kellas möödub 1 s, möödub meil ${n(1 / Math.sqrt(1 - b * b))} s`, `Kell ise on lühenenud ${n(100 * Math.sqrt(1 - b * b))} protsendini`],
};

const decay = (chem: boolean): Demo => ({
  tryThis: chem ? "Iga poolestusaja jooksul kaob pool alles olevast ainest, ükskõik kui palju seda alguses oli." : "Iga üksik tuum laguneb juhuslikult, aga iga poolestusaja järel on alles umbes pool.",
  params: [p("T", "T½", "poolestusaeg", [1, 6, 0.5], 2, "s")],
  rate: () => 1,
  draw: ({ T }, t) => {
    const x = t % 12;
    const q = plot([0, 12], [0, 1.05], [165, 15, 312, 180]);
    const left = 0.5 ** (x / T);
    return (
      <G>
        {range(100).map((i) => <Dot key={i} at={[16 + (i % 10) * 14, 32 + Math.floor(i / 10) * 14]} r={4} color={(i * 37 + 11) % 100 < left * 100 ? c.coral : c.line} />)}
        {q.axes()}
        {q.curve((u) => 0.5 ** (u / T))}
        <Dot at={q.at(x, left)} color={c.sun} />
        <Seg a={q.at(T, 0)} b={q.at(T, 0.5)} color={c.coral} dash />
        <Txt at={[q.at(T, 0)[0], 191]} color={c.coral} size={11}>T½</Txt>
      </G>
    );
  },
  result: ({ T }, t) => [`${chem ? "k" : "λ"} = ln 2 / T½ = ${n(Math.LN2 / T)} 1/s`, `t = ${n(t % 12, 2)} s: alles on ${n(100 * 0.5 ** ((t % 12) / T), 2)}%`],
});

const flask = (x: number, w: number, fill: number, color: string, opacity: number) => (
  <G>
    <Box x={x} y={180 - fill} w={w} h={fill} color={color} line={0} opacity={opacity} />
    <Poly points={[[x, 35], [x, 180], [x + w, 180], [x + w, 35]]} w={3} />
  </G>
);

const solution = (dilute: boolean): Demo => ({
  tryThis: dilute ? "Lisa vett. Osakesi jääb sama palju, aga need on hõredamalt ja värvus on heledam." : "Lisa ainet või vett. Värvus näitab, kui kontsentreeritud lahus on.",
  params: [p("m", "n", "aine hulk", [0.1, 2, 0.1], 1, "mol"), p("V", "V", "lahuse ruumala", [0.5, 4, 0.1], 1.5, "dm³")],
  handles: [{ label: "V", at: ({ V }) => [225, 180 - V * 34], move: (_, [, y]) => ({ V: (180 - y) / 34 }) }],
  draw: ({ m, V }) => (
    <G>
      {flask(95, 130, V * 34, c.primary, Math.min(0.9, 0.08 + (m / V) * 0.35))}
      {range(m * 20).map((i) => <Dot key={i} at={[102 + noise(i) * 115, 176 - noise(i + 60) * (V * 34 - 8)]} r={3} color={c.ink} />)}
    </G>
  ),
  result: ({ m, V }) => (dilute ? [`n = c · V = ${n(m / V)} · ${n(V)} = ${n(m)} mol`, `Lahjendades 4 dm³-ni: c₂ = ${n(m / 4)} mol/dm³`] : [`c = n / V = ${n(m)} / ${n(V)} = ${n(m / V)} mol/dm³`]),
});

const mixing: Demo = {
  tryThis: "Sega võrdsed massid, siis tee üks mass palju suuremaks. Tulemus on alati kahe algse protsendi vahel.",
  params: [p("a", "w₁", "esimese lahuse protsent", [0, 100, 5], 80, "%"), p("x", "m₁", "esimese lahuse mass", [10, 200, 10], 50, "g"), p("b", "w₂", "teise lahuse protsent", [0, 100, 5], 20, "%"), p("y", "m₂", "teise lahuse mass", [10, 200, 10], 100, "g")],
  draw: ({ a, x, b, y }) => {
    const w = (a * x + b * y) / (x + y);
    const color = (q: number) => 0.06 + q * 0.008;
    return (
      <G>
        {flask(15, 70, x * 0.65, c.coral, color(a))}
        {flask(115, 70, y * 0.65, c.coral, color(b))}
        {flask(225, 80, (x + y) * 0.33, c.coral, color(w))}
        <Txt at={[100, 110]} size={20}>+</Txt>
        <Txt at={[205, 110]} size={20}>=</Txt>
        <Txt at={[50, 20]}>{`${n(a)}%`}</Txt>
        <Txt at={[150, 20]}>{`${n(b)}%`}</Txt>
        <Txt at={[265, 20]}>{`${n(w)}%`}</Txt>
      </G>
    );
  },
  result: ({ a, x, b, y }) => [`w = (${n(a)} · ${n(x)} + ${n(b)} · ${n(y)}) / ${n(x + y)} = ${n((a * x + b * y) / (x + y))}%`],
};

const phColors = ["#E5383B", "#F3722C", "#F8961E", "#F9C74F", "#C6D84B", "#90BE6D", "#5FAF6B", "#43AA8B", "#3E9AA5", "#4D8FAC", "#4C78B8", "#5A5FC0", "#6A4C9C", "#5B3A8C", "#4A2B78"];
const acidity: Demo = {
  tryThis: "Liigu pH-ga ühe võrra. Vesinikioone on kümme korda rohkem või vähem.",
  params: [p("x", "pH", "lahuse pH", [0, 14, 0.1], 4)],
  handles: [{ label: "pH", at: ({ x }) => [20 + x * 20, 150], move: (_, [q]) => ({ x: (q - 20) / 20 }) }],
  draw: ({ x }) => (
    <G>
      {range(15).map((i) => <Box key={i} x={10 + i * 20} y={135} w={20} h={30} color={phColors[i]} line={0} />)}
      {range(8).map((i) => <Txt key={i} at={[20 + i * 40, 180]} size={11}>{String(i * 2)}</Txt>)}
      <Box x={110} y={15} w={100} h={95} color={phColors[Math.round(x)]} round={6} opacity={0.75} />
      <Txt at={[160, 62]} color={x > 7.5 ? "#FFFFFF" : c.ink} size={22}>{`pH ${n(x)}`}</Txt>
    </G>
  ),
  result: ({ x }) => [`[H⁺] = 10 astmes −pH = ${n(10 ** -x, 3, 0)} mol/dm³`, `[OH⁻] = ${n(10 ** (x - 14), 3, 0)} mol/dm³`, Math.abs(x - 7) < 0.05 ? "Neutraalne lahus." : x < 7 ? "Happeline lahus." : "Aluseline lahus."],
};

const reaction: Demo = {
  tryThis: "Lisa ainult vesinikku. Mingil hetkel vett juurde ei teki, sest hapnik sai otsa.",
  params: [p("h", "n(H₂)", "vesinikku", [0, 10, 1], 6, "mol"), p("o", "n(O₂)", "hapnikku", [0, 5, 1], 2, "mol")],
  draw: ({ h, o }) => {
    const x = Math.min(h / 2, o);
    const h2 = (i: number, at: Point) => <G key={`h${i}`}><Dot at={[at[0] - 5, at[1]]} r={5} color={c.skySoft} /><Dot at={[at[0] + 5, at[1]]} r={5} color={c.skySoft} /></G>;
    const o2 = (i: number, at: Point) => <G key={`o${i}`}><Dot at={[at[0] - 7, at[1]]} r={8} color={c.coral} /><Dot at={[at[0] + 7, at[1]]} r={8} color={c.coral} /></G>;
    const water = (i: number, at: Point) => <G key={`w${i}`}><Dot at={[at[0] - 8, at[1] + 6]} r={5} color={c.skySoft} /><Dot at={[at[0] + 8, at[1] + 6]} r={5} color={c.skySoft} /><Dot at={at} r={8} color={c.coral} /></G>;
    return (
      <G>
        <Txt at={[70, 14]}>Enne</Txt>
        <Txt at={[245, 14]}>Pärast</Txt>
        <Arrow a={[142, 100]} b={[170, 100]} color={c.ink} />
        {range(h).map((i) => h2(i, [30 + (i % 2) * 30, 40 + Math.floor(i / 2) * 32]))}
        {range(o).map((i) => o2(i, [110, 40 + i * 32]))}
        {range(2 * x).map((i) => water(i, [200 + (i % 2) * 34, 40 + Math.floor(i / 2) * 32]))}
        {range(h - 2 * x).map((i) => h2(i, [272, 40 + i * 16]))}
        {range(o - x).map((i) => o2(i, [300, 40 + i * 32]))}
      </G>
    );
  },
  result: ({ h, o }) => {
    const x = Math.min(h / 2, o);
    return ["2 H₂ + O₂ → 2 H₂O", `Vett tekib ${n(2 * x)} mol (${n(36 * x)} g)`, h / 2 === o ? "Mõlemad ained said täpselt otsa." : h / 2 < o ? `Vesinik sai otsa, hapnikku jääb üle ${n(o - x)} mol` : `Hapnik sai otsa, vesinikku jääb üle ${n(h - 2 * x)} mol`];
  },
};

const eqPlot = plot([0, 10], [0, 1.05], [30, 15, 305, 180]);
const equilibrium: Demo = {
  tryThis: "Muuda K väärtust. Kontsentratsioonid lakkavad muutumast, aga kumbki aine ei kao: see on tasakaal.",
  params: [p("K", "K", "tasakaalukonstant", [0.1, 10, 0.1], 3), p("a", "[A]₀", "A alguses", [0, 1, 0.05], 1, "mol/dm³")],
  rate: () => 1.5,
  draw: ({ K, a }, t) => {
    const end = 1 / (1 + K);
    const A = (x: number) => end + (a - end) * Math.exp(-x * 0.6);
    const x = t % 11;
    return (
      <G>
        {eqPlot.axes()}
        {eqPlot.curve(A, c.coral)}
        {eqPlot.curve((u) => 1 - A(u), c.sky)}
        <Dot at={eqPlot.at(Math.min(10, x), A(x))} color={c.coral} />
        <Dot at={eqPlot.at(Math.min(10, x), 1 - A(x))} color={c.sky} />
        <Txt at={[300, eqPlot.at(0, A(10))[1] - 10]} color={c.coral}>A</Txt>
        <Txt at={[300, eqPlot.at(0, 1 - A(10))[1] - 10]} color={c.sky}>B</Txt>
      </G>
    );
  },
  result: ({ K, a }) => [`A ⇌ B, kokku 1 mol/dm³`, `Tasakaalus [A] = ${n(1 / (1 + K))}, [B] = ${n(K / (1 + K))}, suhe on K = ${n(K)}`, a > 1 / (1 + K) + 1e-9 ? "Alguses on A-d liiga palju: kulgeb pärisuunas." : a < 1 / (1 + K) - 1e-9 ? "Alguses on B-d liiga palju: kulgeb vastassuunas." : "Süsteem on kohe tasakaalus."],
};

const absorption: Demo = {
  tryThis: "Tee lahus kaks korda kangemaks. Neelduvus kahekordistub, aga läbi pääsev valgus väheneb järsemalt.",
  params: [p("k", "c", "kontsentratsioon", [0, 1, 0.05], 0.4, "mmol/dm³"), p("l", "l", "küveti paksus", [0.5, 4, 0.1], 2, "cm"), p("e", "ε", "neeldumistegur", [0.1, 1.5, 0.1], 0.8, "dm³/(mmol·cm)")],
  draw: ({ k, l, e }) => {
    const A = e * k * l;
    const [x, w] = [110, l * 28];
    const after = 10 ** -A;
    return (
      <G>
        <Box x={0} y={88} w={x} h={24} color={c.coral} line={0} />
        {range(24).map((i) => <Box key={i} x={x + (w * i) / 24} y={88} w={w / 24 + 0.5} h={24} color={c.coral} line={0} opacity={10 ** ((-A * i) / 24)} />)}
        <Box x={x + w} y={88} w={W - x - w} h={24} color={c.coral} line={0} opacity={after} />
        <Box x={x} y={35} w={w} h={130} color={c.sky} opacity={0.08 + k * 0.4} />
        <Txt at={[50, 75]}>I₀</Txt>
        <Txt at={[290, 75]}>I</Txt>
      </G>
    );
  },
  result: ({ k, l, e }) => [`A = εcl = ${n(e)} · ${n(k)} · ${n(l)} = ${n(e * k * l)}`, `Läbi pääseb ${n(100 * 10 ** (-e * k * l))}% valgusest`],
};

const shells: Demo = {
  tryThis: "Suurenda aatomnumbrit. Kui väliskiht saab täis, algab uus kiht: siit tuleb perioodilisustabeli kuju.",
  params: [p("Z", "Z", "elektronide arv aatomis", [1, 20, 1], 11)],
  rate: () => 0.3,
  draw: ({ Z }, t) => {
    const Q: Point = [160, 100];
    return (
      <G>
        {fill(Z).map((count, i) => (
          <G key={i}>
            <Circle cx={160} cy={100} r={30 + i * 20} fill="none" stroke={c.inkFaint} strokeWidth={1.5} />
            {range(count).map((k) => <Dot key={k} at={polar(Q, 30 + i * 20, (360 * k) / count + (t * 90) / (i + 1))} r={4.5} color={c.sky} />)}
          </G>
        ))}
        <Dot at={Q} r={15} color={c.coral}>{`+${Z}`}</Dot>
      </G>
    );
  },
  result: ({ Z }) => [`${names[Z - 1]}: kihtides ${fill(Z).join(", ")} elektroni`, `Kihti mahub 2n²: 2, 8, 18, 32`],
};
const names = ["Vesinik", "Heelium", "Liitium", "Berüllium", "Boor", "Süsinik", "Lämmastik", "Hapnik", "Fluor", "Neoon", "Naatrium", "Magneesium", "Alumiinium", "Räni", "Fosfor", "Väävel", "Kloor", "Argoon", "Kaalium", "Kaltsium"];
const fill = (Z: number) => [Math.min(Z, 2), Math.min(Z - 2, 8), Math.min(Z - 10, 8), Z - 18].filter((x) => x > 0);

const rates: Demo = {
  tryThis: "Tõsta temperatuuri 10 kraadi. Kui γ on 2, läheb reaktsioon kaks korda kiiremaks.",
  params: [p("d", "ΔT", "temperatuuri tõus", [0, 50, 5], 20, "°C"), p("g", "γ", "temperatuuritegur", [2, 4, 0.1], 2)],
  rate: ({ d, g }) => 0.12 * Math.min(40, g ** (d / 10)),
  draw: ({ d, g }, t) => {
    const k = g ** (d / 10);
    return (
      <G>
        <Box x={20} y={30} w={170} h={150} color={d > 30 ? c.coralSoft : c.sunSoft} />
        {range(16).map((i) => <Dot key={i} at={[28 + 154 * bounce(noise(i) * 2 + t * (0.4 + noise(i + 9))), 38 + 134 * bounce(noise(i + 20) * 2 + t * (0.4 + noise(i + 30)))]} r={5} color={i % 2 ? c.sky : c.coral} />)}
        <Box x={250} y={180 - Math.min(160, k * 5)} w={28} h={Math.min(160, k * 5)} color={c.primary} />
        <Txt at={[297, 170]}>v</Txt>
      </G>
    );
  },
  result: ({ d, g }) => [`v₂ / v₁ = γ astmes ΔT/10 = ${n(g)} astmes ${n(d / 10)} = ${n(g ** (d / 10))}`, "Reaktsioon kulgeb nii mitu korda kiiremini."],
};

export const fieldDemos: Record<string, Demo> = {
  "fys.soo.ideaal": gas("kPa"),
  "fys.soo.mkt": { ...gas("kPa"), tryThis: "Soojenda gaasi. Temperatuur ongi osakeste keskmise liikumisenergia mõõt.", result: ({ T }: Values) => [`Osakese keskmine energia 3kT/2 = ${n(1.5 * 1.381e-23 * T, 3, 0)} J`, `Lämmastiku molekuli kiirus √(3RT/M) = ${n(Math.sqrt((3 * 8.314 * T) / 0.028))} m/s`] },
  "fys.ele.coulomb": coulomb(false),
  "fys.ele.vali": coulomb(true),
  "fys.ele.mahtuvus": capacitor,
  "fys.vool.ohm": circuit(false),
  "fys.vool.voimsus": circuit(true),
  "fys.vool.takistus": wire,
  "fys.vool.rc": rc,
  "fys.mag.lorentz": cyclotron,
  "fys.mag.tsyklo": cyclotron,
  "fys.mag.faraday": rod,
  "fys.vah.trafo": transformer,
  "fys.opt.snell": snell,
  "fys.opt.laats": lens,
  "fys.opt.young": fringes,
  "fys.rel.gamma": lightClock,
  "fys.kva.footon": photon,
  "fys.kva.foto": photoeffect,
  "fys.kva.bohr": bohr,
  "fys.tuum.lagun": decay(false),
  "kem.mool.stoh": reaction,
  "kem.lah.molk": solution(false),
  "kem.lah.lahj": solution(true),
  "kem.lah.segu": mixing,
  "kem.lah.olek": gas("atm"),
  "kem.tas.k": equilibrium,
  "kem.tas.lechat": equilibrium,
  "kem.hap.ph": acidity,
  "kem.kin.jark1": decay(true),
  "kem.kin.q10": rates,
  "kem.aat.foot": photon,
  "kem.aat.kvantarv": shells,
  "kem.ana.lb": absorption,
};
