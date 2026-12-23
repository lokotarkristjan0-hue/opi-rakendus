// Valemi tase: mis klassis seda õpitakse või kas see on olümpiaadi või ülikooli teema.
import { sheets } from "./content";
import { schoolGrades } from "./content/grades";
import type { Formula, SheetId, Stage, StageFilter } from "./types";

const FILTERS: StageFilter[] = ["põhi", "10", "11", "12", "gümn", "olümp", "ülik"];

export function stageOf(formula: Formula): Stage {
  if (formula.level === 1) return schoolGrades[formula.id] ?? "gümn";
  return formula.level === 2 ? "olümp" : "ülik";
}

export function filterOf(formula: Formula): StageFilter {
  const stage = stageOf(formula);
  if (typeof stage === "string") return stage;
  return stage <= 9 ? "põhi" : (String(stage) as StageFilter);
}

// Ainult need filtrid, mille all sellel valemilehel midagi on.
export function filtersFor(sheet: SheetId): StageFilter[] {
  const used = new Set(sheets[sheet].sections.flatMap((s) => s.formulas.map(filterOf)));
  return FILTERS.filter((x) => used.has(x));
}

export const isStageFilter = (x: unknown): x is StageFilter => FILTERS.includes(x as StageFilter);
