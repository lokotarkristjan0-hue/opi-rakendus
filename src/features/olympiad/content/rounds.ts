// Viited päris olümpiaadivoorudele: milliste sammudega millised ülesanded kokku käivad.
// Siin on ainult pealkirjad, ülesannete numbrid ja lingid. Ülesannete tekste me ei kopeeri.
import type { RoundRef } from "../types";

const tk = "https://teaduskool.ut.ee/sites/default/files/";
const efo = "https://efo.fyysika.ee/yl/";

const docs = {
  fPk25: { round: "Piirkonnavoor 2025, gümnaasium", url: `${tk}2025-02/TK_EFO_piirkond_2025-Gymn%20Lahendused.pdf` },
  fLv17: { round: "Lõppvoor 2017, gümnaasium", url: `${tk}teaduskool/olympiaad/eesti/efo_2016_17_lv_gymn_lahendused.pdf` },
  fPk22: { round: "Piirkonnavoor 2022, põhikool", url: `${efo}piirkondPK/efo22v2pke.pdf` },
  fLv22: { round: "Lõppvoor 2022, põhikool", url: `${efo}loppvoorPK/efo22v3pke.pdf` },
  fPk07: { round: "Piirkonnavoor 2007, põhikool", url: `${efo}piirkondPK/efo07v2pkl.pdf` },
  mPk25: { round: "Piirkonnavoor 2025", url: `${tk}2025-01/TK_matemaatika_pk_%C3%BClesanded_2024_25.pdf` },
  mPk24: { round: "Piirkonnavoor 2024", url: "https://math.olympiaadid.ut.ee/arhiiv/piirk/pk2024.pdf" },
  mPk18: { round: "Piirkonnavoor 2018", url: "https://www.math.olympiaadid.ut.ee/arhiiv/piirk/pk2018/pk2018.pdf" },
  mLv25: { round: "Lõppvoor 2025", url: `${tk}2025-03/TK_EMO_LV_ylesanded_lahendused_204_25_1.pdf` },
  kPk26: { round: "Piirkonnavoor 2026, 8. klass", url: "https://www.eko.ut.ee/pdf/eko2/eko73v2k08yle.pdf" },
  kPk24: { round: "Piirkonnavoor 2024, 10. klass", url: `${tk}2024-02/PV-10_lahendused.pdf` },
  kLv24: { round: "Lõppvoor 2024, 11.–12. klass", url: `${tk}2024-03/EKO_LV_lahendused_11-12_klass_2023_24.pdf` },
  kLv26: { round: "Lõppvoor 2026, 11.–12. klass", url: `${tk}2026-03/TK_EKO_LV11_12klass_%C3%BClesanded_eesti_2025_26.pdf` },
};

const r = (doc: keyof typeof docs, which: string): RoundRef => ({ ...docs[doc], which });

export const rounds: Record<string, RoundRef[]> = {
  "f-algus-liikumine": [r("fPk07", "ül 1 ja 3"), r("fPk22", "ül 8")],
  "f-algus-joud": [r("fPk22", "ül 9"), r("fLv22", "ül 2")],
  "f-algus-soojus": [r("fPk07", "ül 2 ja 6"), r("fLv22", "ül 1 ja 4")],
  "f-algus-vool": [r("fPk07", "ül 9"), r("fPk22", "ül 3 ja 7"), r("fLv22", "ül 5")],
  "f-dynaamika": [r("fPk25", "ül 2 ja 3"), r("fLv17", "ül 1 ja 5")],
  "f-optika": [r("fPk25", "ül 1 ja 5"), r("fPk22", "ül 5 ja 6"), r("fLv17", "ül 3 ja 8")],
  "f-ahelad": [r("fLv17", "ül 6"), r("fLv22", "ül 8")],
  "f-kinemaatika": [r("fPk22", "ül 1"), r("fPk25", "ül 6 ja 7"), r("fLv17", "ül 4")],
  "f-staatika": [r("fPk07", "ül 8"), r("fLv22", "ül 6"), r("fLv17", "ül 9")],
  "f-hydro": [r("fPk22", "ül 9"), r("fLv17", "ül 11")],
  "f-katse": [r("fPk07", "katsed 11 ja 12"), r("fPk22", "E1 ja E2"), r("fPk25", "E1 ja E2")],
  "f-soojus": [r("fPk22", "ül 2"), r("fPk25", "ül 10"), r("fLv17", "ül 7")],
  "f-soojuslevi": [r("fPk22", "ül 10"), r("fPk25", "ül 4")],
  "f-elekter-magnet": [r("fPk25", "ül 8 ja 9"), r("fLv17", "ül 10")],

  "m-algus-arvud": [r("mPk24", "7. klass, I osa ül 2"), r("mPk25", "7. klass, II osa ül 2")],
  "m-algus-loogika": [r("mPk18", "9. klass, II osa ül 1")],
  "m-algus-vorrand": [r("mPk25", "7. klass, II osa ül 1"), r("mPk24", "8. klass, II osa ül 3")],
  "m-algus-nurgad": [r("mPk24", "8. klass, II osa ül 2"), r("mPk25", "8. klass, II osa ül 4")],
  "m-paarsus": [r("mLv25", "9. klass ül 5")],
  "m-induktsioon": [r("mLv25", "11. klass ül 4")],
  "m-algebra": [r("mPk25", "10. klass ül 3, 12. klass ül 1"), r("mLv25", "12. klass ül 1")],
  "m-jaguvus": [r("mPk25", "11. klass ül 3"), r("mLv25", "10. klass ül 1, 11. klass ül 1")],
  "m-loendamine": [r("mPk24", "12. klass ül 2"), r("mPk25", "11. klass ül 2")],
  "m-invariant": [r("mPk24", "12. klass ül 3"), r("mLv25", "9. klass ül 5")],
  "m-vorratused": [r("mPk18", "11. klass ül 4"), r("mLv25", "10. klass ül 2")],
  "m-mangud": [r("mPk25", "9. klass, II osa ül 4"), r("mLv25", "9. klass ül 4")],
  "m-graafid": [r("mPk25", "11. klass ül 6"), r("mLv25", "9. klass ül 5")],
  "m-geomeetria": [r("mPk24", "11. klass ül 5"), r("mLv25", "9. ja 10. klass ül 3")],
  "m-polynoomid": [r("mPk25", "10. klass ül 2"), r("mLv25", "11. klass ül 2")],
  "m-funktsionaal": [r("mLv25", "12. klass ül 2")],

  "k-algus-aine": [r("kPk26", "ül 1 ja 4")],
  "k-algus-lahused": [r("kPk26", "ül 3")],
  "k-algus-moolid": [r("kPk26", "ül 2")],
  "k-algus-tundmatu": [r("kPk26", "ül 5"), r("kPk24", "ül 3")],
  "k-stohhiomeetria": [r("kPk24", "ül 2 ja 5")],
  "k-redoks": [r("kPk24", "ül 1"), r("kLv24", "ül 3")],
  "k-tiitrimine": [r("kPk24", "ül 4")],
  "k-tuumad": [r("kPk24", "ül 6")],
  "k-tasakaal": [r("kLv26", "ül 3")],
  "k-termo": [r("kLv26", "ül 2 ja 4"), r("kLv24", "ül 6")],
  "k-orgaanika": [r("kLv24", "ül 2 ja 5"), r("kLv26", "ül 5 ja 6")],
  "k-lahustuvus": [r("kLv24", "ül 1")],
};
