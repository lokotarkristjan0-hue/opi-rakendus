// Valemilehtede andmetüübid.
export type SheetId = "matemaatika" | "fyysika" | "keemia";

// 1 = kool (klass on failis content/grades.ts), 2 = süvaõpe ja olümpiaad, 3 = ülikool (bakalaureus)
export type FormulaLevel = 1 | 2 | 3;

// Klass, kus teemaga algust tehakse. "gümn" = gümnaasium, aga klass sõltub koolist.
export type FormulaGrade = 7 | 8 | 9 | 10 | 11 | 12 | "gümn";

// Valemi juures näidatav tase: klass või koolist edasi olümpiaad või ülikool.
export type Stage = FormulaGrade | "olümp" | "ülik";

// Filter valemilehel ja harjutamisel. "kool" = kõik koolivalemid, "põhi" = 7.–9. klass.
export type StageFilter = "kool" | "põhi" | "10" | "11" | "12" | "gümn" | "ülik";

// Tavaline valemileht ja olümpiaadi oma on eraldi.
export type SheetTrack = "tava" | "olump";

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

export type Source = { title: string; note: string; url: string; olympiad?: boolean };

export type Sheet = {
  id: SheetId;
  sections: Section[];
  sources: Source[];
};
