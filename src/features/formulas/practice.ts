// Valemite harjutamine: mida küsida, kuidas küsida ja kuidas vastust kontrollida.
import { findFormula, sheets } from "./content";
import type { FormulaStat, OwnFormula } from "./store";
import { inTrack, matchesFilter, stageOf } from "./stages";
import type { Calc, Formula, SheetId, SheetTrack, StageFilter } from "./types";

export const SESSION_LENGTH = 10;

export type PracticeMode = "segamini" | "arvuta" | "vali" | "meenuta";

type Base = { formulaId: string; name: string; tex: string };
export type Question =
  | (Base & { kind: "arvuta"; text: string; answer: number; unit: string })
  | (Base & { kind: "valiValem"; options: string[]; correct: number })
  | (Base & { kind: "valiNimi"; options: string[]; correct: number })
  | (Base & { kind: "meenuta" });

export type Scope = { sheet: SheetId; track: SheetTrack; sectionId?: string; formulaId?: string; stage?: StageFilter };

type Item = Base & { formula?: Formula };

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];
export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const isFormulaDue = (stat: FormulaStat | undefined, now: Date) =>
  stat !== undefined && new Date(stat.fsrs.due).getTime() <= now.getTime();

function itemsIn(scope: Scope, own: OwnFormula[]): Item[] {
  if (scope.formulaId) {
    const formula = findFormula(scope.formulaId)?.formula;
    if (formula) return [{ formulaId: formula.id, name: formula.name, tex: formula.tex, formula }];
    const mine = own.find((o) => o.id === scope.formulaId);
    return mine ? [{ formulaId: mine.id, name: mine.name, tex: mine.tex }] : [];
  }
  const builtIn = sheets[scope.sheet].sections
    .filter((s) => !scope.sectionId || s.id === scope.sectionId)
    .flatMap((s) => s.formulas)
    .filter((x) => inTrack(x, scope.track) && (!scope.stage || matchesFilter(x, scope.stage)))
    .map((formula) => ({ formulaId: formula.id, name: formula.name, tex: formula.tex, formula }));
  const mine =
    scope.sectionId || scope.track === "olump" || (scope.stage && scope.stage !== "kool")
      ? []
      : own.filter((o) => o.sheet === scope.sheet).map((o) => ({ formulaId: o.id, name: o.name, tex: o.tex }));
  return [...mine, ...builtIn];
}

// Järjekord: kõigepealt need, mille kordamise aeg on käes, siis uued, siis need, mis tulevad kordamisele varem.
export function buildSession(
  scope: Scope,
  mode: PracticeMode,
  own: OwnFormula[],
  stats: Record<string, FormulaStat>,
  now = new Date(),
): Question[] {
  let items = itemsIn(scope, own);
  if (mode === "arvuta") items = items.filter((x) => x.formula?.calc);

  if (scope.formulaId) {
    const item = items[0];
    if (!item) return [];
    if (mode !== "segamini") return [makeQuestion(item, mode)];
    const kinds: PracticeMode[] = item.formula ? ["vali", "meenuta"] : ["meenuta"];
    if (item.formula?.calc) kinds.push("arvuta", "arvuta");
    return kinds.map((k) => makeQuestion(item, k));
  }

  const rank = (x: Item) => {
    const stat = stats[x.formulaId];
    if (!stat) return 1;
    return isFormulaDue(stat, now) ? 0 : 2;
  };
  const dueAt = (x: Item) => stats[x.formulaId]?.fsrs.due ?? "";
  const chosen = items
    .map((x, i) => ({ x, i }))
    .sort((a, b) => rank(a.x) - rank(b.x) || dueAt(a.x).localeCompare(dueAt(b.x)) || a.i - b.i)
    .slice(0, SESSION_LENGTH)
    .map(({ x }) => x);

  return shuffle(chosen).map((x) => {
    if (mode !== "segamini") return makeQuestion(x, mode);
    // Uut valemit on lihtsam ära tunda kui peast kirjutada.
    if (!stats[x.formulaId]) return makeQuestion(x, x.formula?.calc && Math.random() < 0.4 ? "arvuta" : "vali");
    return makeQuestion(x, pick<PracticeMode>(x.formula?.calc ? ["arvuta", "arvuta", "vali", "meenuta"] : ["vali", "meenuta"]));
  });
}

function makeQuestion(item: Item, mode: Exclude<PracticeMode, "segamini">): Question;
function makeQuestion(item: Item, mode: PracticeMode): Question;
function makeQuestion(item: Item, mode: PracticeMode): Question {
  const base: Base = { formulaId: item.formulaId, name: item.name, tex: item.tex };
  if (mode === "arvuta" && item.formula?.calc) return { ...base, kind: "arvuta", ...makeCalc(item.formula.calc) };
  if (mode === "vali" && item.formula) {
    const wrong = distractors(item.formula);
    const options = shuffle([item.formula, ...wrong]);
    const correct = options.indexOf(item.formula);
    return Math.random() < 0.6
      ? { ...base, kind: "valiValem", options: options.map((o) => o.tex), correct }
      : { ...base, kind: "valiNimi", options: options.map((o) => o.name), correct };
  }
  return { ...base, kind: "meenuta" };
}

// Valed variandid samast jaotisest, et valik poleks liiga lihtne.
// Koolivalemi juures on ka valed variandid koolivalemid, mitte olümpiaadi või ülikooli omad.
function distractors(formula: Formula): Formula[] {
  const place = findFormula(formula.id)!;
  const isOlympiad = stageOf(formula) === "olümp";
  const sameLevel = (x: Formula) =>
    formula.level === 1 ? x.level === 1 : isOlympiad ? x.level <= 2 : inTrack(x, "tava");
  const differs = (x: Formula) => sameLevel(x) && x.tex !== formula.tex && x.name !== formula.name;
  const near = shuffle(place.section.formulas.filter(differs));
  if (near.length >= 3) return near.slice(0, 3);
  const far = shuffle(
    sheets[place.sheet].sections.filter((s) => s !== place.section).flatMap((s) => s.formulas).filter(differs),
  );
  return [...near, ...far].slice(0, 3);
}

export function makeCalc(calc: Calc): { text: string; answer: number; unit: string } {
  const values: Record<string, number> = {};
  for (const [name, [min, max, step]] of Object.entries(calc.v)) {
    const steps = Math.round((max - min) / step);
    values[name] = Number((min + Math.floor(Math.random() * (steps + 1)) * step).toFixed(6));
  }
  const text = calc.q.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]).replace(".", ",").replace("-", "−"));
  return { text, answer: calc.f(values), unit: calc.u };
}

// Loeb arvu eesti moodi: 3,5 · 12 000 · 3e8 · 3*10^8 · 2/3. Lõpus võib olla ühik.
export function parseNumber(input: string): number | null {
  const s = input.trim().replace(/−|–/g, "-").replace(/(\d)\s+(?=\d)/g, "$1").replace(/,/g, ".");
  const num = "[-+]?\\d*\\.?\\d+(?:e[-+]?\\d+)?";
  const power = new RegExp(`^(${num})\\s*[*·×x]\\s*10\\s*\\^?\\s*\\(?([-+]?\\d+)\\)?`, "i").exec(s);
  if (power) return Number(power[1]) * 10 ** Number(power[2]);
  const fraction = new RegExp(`^(${num})\\s*/\\s*(${num})`, "i").exec(s);
  if (fraction) return Number(fraction[2]) === 0 ? null : Number(fraction[1]) / Number(fraction[2]);
  const plain = new RegExp(`^${num}`, "i").exec(s);
  return plain ? Number(plain[0]) : null;
}

const nearInteger = (x: number) => Math.abs(x - Math.round(x)) < 1e-9;

// Ühikuta täisarv (nt „mitu jagajat") peab olema täpne, muidu lubame 2% ümardamisviga.
export function isCorrect(given: number, answer: number, unit: string): boolean {
  if (unit === "" && nearInteger(answer)) return Math.abs(given - answer) < 1e-6;
  if (Math.abs(answer) < 1e-12) return Math.abs(given) < 0.01;
  return Math.abs(given - answer) <= Math.abs(answer) * 0.02;
}

export function formatAnswer(x: number): string {
  if (nearInteger(x) && Math.abs(x) < 1e6) return String(Math.round(x)).replace("-", "−");
  const abs = Math.abs(x);
  if (abs >= 1e6 || abs < 1e-3) {
    const [m, e] = x.toExponential(3).split("e");
    return `${Number(m)} · 10^${Number(e)}`.replace(".", ",").replace(/^-/, "−");
  }
  return String(Number(x.toPrecision(4))).replace(".", ",").replace("-", "−");
}
