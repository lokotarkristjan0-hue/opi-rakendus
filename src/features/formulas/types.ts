// Valemilehtede andmetüübid.
export type SheetId = "matemaatika" | "fyysika" | "keemia";

// 1 = gümnaasium, 2 = süvaõpe ja olümpiaad, 3 = ülikool (bakalaureus)
export type FormulaLevel = 1 | 2 | 3;

// Tuletuse samm: selgitus ja soovi korral valem (LaTeX).
export type DeriveStep = [text: string, tex?: string];

// Arvutusülesanne juhuslike arvudega. Küsimuses olev {m} asendatakse arvuga.
export type Calc = {
  q: string;
  v: Record<string, [min: number, max: number, step: number]>;
  f: (v: Record<string, number>) => number;
  u: string; // vastuse ühik ("" kui ühikut pole)
};

export type Formula = {
  id: string;
  level: FormulaLevel;
  name: string;
  tex: string;
  where: string; // tähiste selgitus; $...$ vahel on valem
  use: string; // kus ja millal kasutada
  derive?: DeriveStep[];
  calc?: Calc;
};

export type Section = { id: string; name: string; formulas: Formula[] };

export type Source = { title: string; note: string; url: string };

export type Sheet = {
  id: SheetId;
  sections: Section[];
  sources: Source[];
};
