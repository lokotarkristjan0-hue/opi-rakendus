// Abifunktsioonid, et valemite kirjapanek oleks lühike ja loetav.
import type { Calc, DeriveStep, Formula, FormulaLevel, Section } from "../types";

// r`\frac{a}{b}` – LaTeX tekst, kus kaldkriipse ei pea kahekordistama.
export const r = String.raw;

type Extra = { d?: DeriveStep[]; c?: Calc };

export function f(
  id: string,
  level: FormulaLevel,
  name: string,
  tex: string,
  where: string,
  use: string,
  extra: Extra = {},
): Formula {
  return { id, level, name, tex, where, use, derive: extra.d, calc: extra.c };
}

// Valemi täielik tunnus on "eesliide.jaotis.valem", nt "mat.trig.pohi".
// Tunnuseid ei tohi hiljem muuta: nende järgi on salvestatud õpilase edenemine ja mõtted.
export function section(prefix: string, id: string, name: string, formulas: Formula[]): Section {
  return {
    id: `${prefix}.${id}`,
    name,
    formulas: formulas.map((x) => ({ ...x, id: `${prefix}.${id}.${x.id}` })),
  };
}
