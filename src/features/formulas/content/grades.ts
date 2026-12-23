// Mis klassis valemi teemaga koolis tavaliselt algust tehakse.
// Alus: fyysika.ee õpikute teemad, riiklik õppekava ja koolide ainekavad.
// Riiklik õppekava ei jaota gümnaasiumi teemasid klassidesse, seega on 10.–12. klass
// hinnang ühe kooli ainekava järgi; kus klassi ei saa öelda, on "gümn".
// Siin on kõik valemid, mille tase (level) on 1. Ülejäänud on olümpiaadi või ülikooli tasemel.
import type { FormulaGrade } from "../types";

// Jaotis → klass → valemite tunnused
const bySection: Record<string, Partial<Record<FormulaGrade, string>>> = {
  "mat.alg": {
    8: "ruut ruutvahe",
    9: "ruutvorrand viete astmed",
    10: "kuup kuupsumma juur",
    11: "logdef logreeglid logalus liitintress",
  },
  "mat.jada": { 11: "aritm geom geomlopmatu" },
  "mat.trig": { 10: "pohi tan sinsumma cossumma tansumma kahekordne poolnurk" },
  "mat.plan": {
    8: "piirdenurk nelinurgad",
    9: "pyth",
    10: "siinus koosinus pindala ring",
    12: "eukleides heron poolitaja",
  },
  "mat.ruum": { 9: "prisma pyramiid kera", 12: "tyvi" },
  "mat.anal": { 10: "kaugus sirge skalaar ringjoon" },
  "mat.komb": { 11: "valik binoom tnkorrutis binjaotus ootus normaal usaldus korr" },
  "mat.tul": { 11: "def aste elem korrutis ahel puutuja ekstreemum" },
  "mat.int": { 12: "tabel nl maht" },
  "mat.lin": { 10: "det" },

  "fys.kin": { 10: "kiirus uhtlane ajata vise ring suhteline" },
  "fys.dyn": { 8: "hoore", 10: "newton2 kald hooke" },
  "fys.ene": { 8: "too kinen poten", 10: "jaavus impulss" },
  "fys.rot": { 8: "moment" },
  "fys.gra": { 10: "seadus kosmk", 12: "kepler3" },
  "fys.von": { 10: "harm perioodid lainek" },
  "fys.ved": { 8: "rohk arch", 12: "pindpin" },
  "fys.soo": { 9: "soojus paisum", 11: "ideaal mkt esimene kasutegur" },
  "fys.ele": { 11: "coulomb vali potents mahtuvus" },
  "fys.vool": { 9: "ohm takistus jada voimsus" },
  "fys.mag": { 11: "lorentz valjad faraday" },
  "fys.vah": { 11: "efekt trafo" },
  "fys.opt": { 8: "laats", 11: "snell young vore" },
  "fys.rel": { 12: "energia" },
  "fys.kva": { 11: "footon", 12: "foto broglie bohr heis" },
  "fys.tuum": { 12: "lagun seose" },

  "kem.mool": { 9: "mool stoh elem", gümn: "saagis" },
  "kem.lah": { 8: "segu", gümn: "molk lahj olek" },
  "kem.term": { gümn: "sidemed" },
  "kem.tas": { gümn: "lechat" },
  "kem.kin": { gümn: "kiirus q10" },
  "kem.aat": { 8: "kvantarv" },
};

export const schoolGrades: Record<string, FormulaGrade> = {};
for (const [section, grades] of Object.entries(bySection)) {
  for (const [grade, ids] of Object.entries(grades)) {
    for (const id of ids.split(" ")) {
      schoolGrades[`${section}.${id}`] = grade === "gümn" ? "gümn" : (Number(grade) as FormulaGrade);
    }
  }
}
