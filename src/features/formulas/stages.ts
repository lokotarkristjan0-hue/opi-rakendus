// Valemi tase ja see, millisel lehel valem on: tavalisel või olümpiaadi omal.
import { sheets } from "./content";
import { schoolGrades } from "./content/grades";
import { onlyOlympiad } from "./content/olympiad";
import type { Formula, SheetId, SheetTrack, Stage, StageFilter } from "./types";

const FILTERS: StageFilter[] = ["kool", "põhi", "10", "11", "12", "gümn", "ülik"];

export const inTrack = (formula: Formula, track: SheetTrack) =>
  track === "olump" ? formula.level === 2 : !onlyOlympiad.has(formula.id);

// Sama valem võib olla tavalisel lehel ülikooli ja olümpiaadi lehel olümpiaadi tase.
export function stageOf(formula: Formula, track: SheetTrack = "tava"): Stage {
  if (formula.level === 1) return schoolGrades[formula.id] ?? "gümn";
  return track === "olump" || onlyOlympiad.has(formula.id) ? "olümp" : "ülik";
}

export function matchesFilter(formula: Formula, filter: StageFilter): boolean {
  if (filter === "kool") return formula.level === 1;
  const stage = stageOf(formula);
  if (filter === "põhi") return typeof stage === "number" && stage <= 9;
  return String(stage) === filter;
}

export const formulasIn = (sheet: SheetId, track: SheetTrack): Formula[] =>
  sheets[sheet].sections.flatMap((s) => s.formulas).filter((x) => inTrack(x, track));

// Ainult need filtrid, mille all sellel valemilehel midagi on.
export function filtersFor(sheet: SheetId): StageFilter[] {
  const formulas = formulasIn(sheet, "tava");
  return FILTERS.filter((filter) => formulas.some((x) => matchesFilter(x, filter)));
}

export const isStageFilter = (x: unknown): x is StageFilter => FILTERS.includes(x as StageFilter);
