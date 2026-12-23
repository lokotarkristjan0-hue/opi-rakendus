// Kõik rakenduse enda valemilehed.
// Sisu on eesti keeles; teiste keelte jaoks tuleb hiljem samasugune kaust (nt content-en).
import type { Formula, Section, Sheet, SheetId } from "../types";
import { chemistry } from "./chemistry";
import { math1 } from "./math1";
import { math2 } from "./math2";
import { physics1 } from "./physics1";
import { physics2 } from "./physics2";

// Allikatele ainult viitame, nende teksti me ei kopeeri.
export const sheets: Record<SheetId, Sheet> = {
  matemaatika: {
    id: "matemaatika",
    sections: [...math1, ...math2],
    sources: [
      { title: "Matemaatika õhtuõpik", note: "eesti keeles, gümnaasium", url: "https://opik.fyysika.ee/index.php/book/view/33" },
      { title: "OpenStax Calculus 3", note: "inglise keeles, vaba õpik", url: "https://openstax.org/books/calculus-volume-3/pages/index" },
      { title: "MIT 18.03 diferentsiaalvõrrandid", note: "inglise keeles, vaba kursus", url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/syllabus/syllabus/" },
    ],
  },
  fyysika: {
    id: "fyysika",
    sections: [...physics1, ...physics2],
    sources: [
      { title: "Kulgliikumise kinemaatika", note: "e-õpik, fyysika.ee", url: "https://opik.fyysika.ee/index.php/book/view/77" },
      { title: "Mehaanika: dünaamika ja perioodilised liikumised", note: "e-õpik, fyysika.ee", url: "https://opik.fyysika.ee/index.php/book/view/78" },
      { title: "Elektromagnetism gümnaasiumile", note: "e-õpik, fyysika.ee", url: "https://opik.fyysika.ee/index.php/book/view/61" },
      { title: "Mikro- ja megamaailma füüsika", note: "e-õpik, fyysika.ee", url: "https://opik.fyysika.ee/index.php/book/view/32" },
      { title: "Füüsika põhikursus", note: "ülikooli sissejuhatav kursus, fyysika.ee", url: "https://opik.fyysika.ee/index.php/book/view/62" },
      { title: "Optika põhikursus", note: "ülikool, fyysika.ee", url: "https://opik.fyysika.ee/index.php/book/view/90" },
      { title: "Analüütiline mehaanika", note: "ülikool, fyysika.ee", url: "https://opik.fyysika.ee/index.php/book/view/117" },
      { title: "OpenStax University Physics 1", note: "inglise keeles, vaba õpik", url: "https://openstax.org/books/university-physics-volume-1/pages/preface" },
    ],
  },
  keemia: {
    id: "keemia",
    sections: chemistry,
    sources: [
      { title: "Baasoskused keemiaolümpiaadiks", note: "Tartu Ülikooli teaduskool", url: "https://teaduskool.ut.ee/sites/default/files/2025-09/TK_EKO_Baasoskused_uuendatud_2025.pdf" },
      { title: "Keemiaolümpiaadiks ettevalmistav materjal", note: "Tartu Ülikooli teaduskool", url: "https://teaduskool.ut.ee/sites/default/files/2025-09/TK_EKO_Keemiaol%C3%BCmpiaadiks_ettevalmistav_materjal_2025.pdf" },
      { title: "OpenStax Chemistry 2e", note: "inglise keeles, vaba õpik", url: "https://openstax.org/books/chemistry-2e/pages/5-key-equations" },
    ],
  },
};

export const SHEET_IDS: SheetId[] = ["matemaatika", "fyysika", "keemia"];

export type FormulaPlace = { formula: Formula; section: Section; sheet: SheetId };

const byId = new Map<string, FormulaPlace>();
for (const sheet of SHEET_IDS) {
  for (const section of sheets[sheet].sections) {
    for (const formula of section.formulas) byId.set(formula.id, { formula, section, sheet });
  }
}

export const findFormula = (id: string) => byId.get(id);
export const formulaCount = (sheet: SheetId) => sheets[sheet].sections.reduce((n, s) => n + s.formulas.length, 0);
export const isSheetId = (x: unknown): x is SheetId => SHEET_IDS.includes(x as SheetId);

// Kas õpilase aine nimi vastab mõnele valemilehele, nt „Kõrgem matemaatika" või „Füüsika 11. klass".
export function sheetForSubject(name: string): SheetId | null {
  const n = name.toLowerCase();
  if (/matemaat|algebra|analüüs|geomeetria|trigonomeetria|statistika|\bmata\b|\bmath/.test(n)) return "matemaatika";
  if (/füüsika|fyysika|mehaanika|\bphysics/.test(n)) return "fyysika";
  if (/keemia|\bchemistry/.test(n)) return "keemia";
  return null;
}
