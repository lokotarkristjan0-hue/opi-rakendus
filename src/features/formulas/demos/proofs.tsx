// Piltlikud põhjendused: miks valem kehtib. Tükke liigutab õpilane ise.
import { G } from "react-native-svg";

import { Box, c, Dot, n, p, Poly, range, Seg, Txt } from "./kit";
import type { Demo, Point } from "./types";

const mix = (a: Point, b: Point, s: number): Point => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];

const pythagorasProof: Demo = {
  title: "Miks see kehtib?",
  tryThis: "Lükka kolmnurgad kokku. Suur ruut ja neli kolmnurka on samad, seega on ka tühi osa sama: c² = a² + b².",
  params: [p("s", "nihe", "kolmnurkade liigutamine", [0, 1, 0.01], 0), p("a", "a", "esimene kaatet", [1, 5, 0.5], 2.5), p("b", "b", "teine kaatet", [1, 5, 0.5], 4)],
  draw: ({ s, a, b }) => {
    const k = 176 / (a + b);
    const at = ([x, y]: Point): Point => [72 + x * k, 12 + y * k];
    const all = a + b;
    // Kolmnurgad 1 ja 3 ning 2 ja 4 moodustavad lõpus kaks ristkülikut a × b.
    const from: Point[][] = [
      [[0, 0], [a, 0], [0, b]],
      [[a, 0], [all, 0], [all, a]],
      [[all, a], [all, all], [b, all]],
      [[0, b], [0, all], [b, all]],
    ];
    const shift: Point[] = [[0, 0], [-a, b], [-b, -a], [0, 0]];
    return (
      <G>
        <Poly points={[[0, 0], [all, 0], [all, all], [0, all]].map((q) => at(q as Point))} closed fill={c.sunSoft} w={3} />
        {from.map((tri, i) => <Poly key={i} points={tri.map((q) => at([q[0] + shift[i][0] * s, q[1] + shift[i][1] * s]))} closed fill={[c.primary, c.sky, c.mint, c.coral][i]} />)}
        {s < 0.02 ? <Txt at={at([all / 2, all / 2])} size={18}>c²</Txt> : null}
        {s > 0.98 ? <Txt at={at([a + b / 2, b / 2])} size={18}>b²</Txt> : null}
        {s > 0.98 ? <Txt at={at([b + a / 2, b + a / 2])} size={18}>a²</Txt> : null}
      </G>
    );
  },
  result: ({ a, b }) => [`Tühi osa alguses: c² = ${n(a * a + b * b)}`, `Tühi osa lõpus: a² + b² = ${n(a * a)} + ${n(b * b)} = ${n(a * a + b * b)}`],
};

const circleArea: Demo = {
  title: "Miks πr²?",
  tryThis: "Ava ringi rõngad sirgeks. Neist saab kolmnurk, mille alus on 2πr ja kõrgus r.",
  params: [p("s", "ava", "rõngaste sirgeks tõmbamine", [0, 1, 0.01], 0.35), p("k", "n", "rõngaste arv", [4, 24, 1], 12)],
  draw: ({ s, k }) => {
    const R = 46;
    return (
      <G>
        {range(k).map((i) => {
          const r = (R * (i + 0.5)) / k;
          const y = 60 + (1 - s) * 40 + r * (0.4 + s * 1.6);
          const turn = Math.PI * (1 - s);
          const points = range(49).map((j): Point => {
            const u = (j / 24 - 1) * Math.PI * r; // kaugus rõnga alumisest punktist
            if (turn < 0.02) return [160 + u, y];
            const bend = (r * Math.PI) / turn;
            return [160 + bend * Math.sin(u / bend), y - (s < 1 ? bend * (1 - Math.cos(u / bend)) : 0) + r * (1 - s) * 0.6];
          });
          return <Poly key={i} points={points} color={i % 2 ? c.sky : c.primary} w={(R / k) * (0.9 + s * 1.1)} />;
        })}
        {s > 0.98 ? <Txt at={[160, 172]}>2πr</Txt> : null}
        {s > 0.98 ? <Txt at={[150, 48]}>r</Txt> : null}
      </G>
    );
  },
  result: () => ["Kolmnurga pindala = alus · kõrgus / 2", "S = 2πr · r / 2 = πr²"],
};

const stairs: Demo = {
  title: "Miks (n + 1) · n / 2?",
  tryThis: "Lükka teine trepp esimese peale. Kaks ühesugust treppi täidavad täpselt ristküliku.",
  params: [p("n", "n", "astmete arv", [1, 10, 1], 5), p("s", "nihe", "teise trepi liigutamine", [0, 1, 0.01], 0)],
  draw: ({ n: m, s }) => {
    const u = Math.min(16, 168 / m);
    const x0 = 160 - ((m + 1) * u) / 2 - (1 - s) * 60;
    const y0 = 185;
    return (
      <G>
        {range(m).flatMap((i) => range(i + 1).map((j) => <Box key={`a${i}-${j}`} x={x0 + i * u} y={y0 - (j + 1) * u} w={u} h={u} color={c.primarySoft} />))}
        {range(m).flatMap((i) =>
          range(m - i).map((j) => {
            const [x, y] = mix([x0 + (m + 2 + i) * u, y0 - (m - j) * u], [x0 + (i - 0) * u, y0 - (m + 1 - j) * u], s);
            return <Box key={`b${i}-${j}`} x={x} y={y} w={u} h={u} color={c.coral} opacity={0.8} />;
          }),
        )}
      </G>
    );
  },
  result: ({ n: m }) => [`1 + 2 + … + ${m} = ${m} · ${m + 1} / 2 = ${(m * (m + 1)) / 2}`, `Mõlemas trepis on ${(m * (m + 1)) / 2} ruutu.`],
};

const inverseSquare = (what: string): Demo => ({
  title: "Miks r²?",
  tryThis: "Suurenda kaugust. Samad kiired katavad kaks korda kaugemal neli korda suurema pinna, seega jääb igale ruudule neli korda vähem.",
  params: [p("r", "r", "kaugus", [1, 4, 1], 2)],
  draw: ({ r }) => {
    const S: Point = [18, 100];
    const plate = (k: number, on: boolean) => {
      const [x, h] = [18 + k * 66, k * 38];
      const cell = 38;
      const skew = 0.35;
      const at = (i: number, j: number): Point => [x + (i * cell - h / 2) * skew, 100 - h / 2 + j * cell - (i * cell - h / 2) * 0.25];
      return (
        <G key={k}>
          {range(k).flatMap((i) => range(k).map((j) => <Poly key={`${i}-${j}`} points={[at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]} closed fill={on ? c.sun : c.surface} opacity={on ? 1 / k : 0.2} w={on ? 2 : 1} color={on ? c.ink : c.line} />))}
        </G>
      );
    };
    const [x, h] = [18 + r * 66, r * 38];
    return (
      <G>
        {[-1, 1].map((k) => <Seg key={k} a={S} b={[x, 100 + (k * h) / 2]} color={c.coral} />)}
        {plate(r, true)}
        <Dot at={S} r={9} color={c.coral} />
        <Txt at={[60, 190]}>{`r = ${r}`}</Txt>
      </G>
    );
  },
  result: ({ r }) => [`Pind on ${r * r} korda suurem kui kaugusel 1`, `${what} on 1/${r}² = ${n(1 / (r * r))} algsest`],
});

export const proofDemos: Record<string, Demo> = {
  "mat.plan.pyth": pythagorasProof,
  "mat.plan.ring": circleArea,
  "mat.jada.aritm": stairs,
  "fys.gra.seadus": inverseSquare("Jõud"),
  "fys.ele.coulomb": inverseSquare("Jõud"),
};
