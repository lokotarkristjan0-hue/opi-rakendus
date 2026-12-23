// Olümpiaadinurga sisu kuju: rada (aine) → sammud (teemad) → ülesanded.
export type TrackId = "matemaatika" | "fyysika" | "keemia";

// Etapp 0 = sujuv algus neile, kes pole olümpiaadil käinud, 1 = kõige sagedasemad võtted ...
// 4 = rahvusvahelise taseme eriteemad.
export type StepLevel = 0 | 1 | 2 | 3 | 4;

// Klass, mille lõpuks on sammu eelteadmised koolis läbitud.
// „gümn” = gümnaasiumi keemia (klassi valib kool ise), „üle” = kooli õppekavast edasi.
// Alus ja allikad: docs/KLASSID.md.
export type Grade = 7 | 8 | 9 | 10 | 11 | 12 | "gümn" | "üle";

export type Answer =
  // Arv. `tol` on lubatud suhteline viga (vaikimisi 1%).
  | { kind: "arv"; value: number; unit?: string; tol?: number; show?: string }
  // Lühike tekst, nt keemiline valem. Lubatud kirjapildid on loetelus `accept`.
  | { kind: "tekst"; accept: string[]; show: string }
  | { kind: "valik"; options: string[]; correct: number }
  // Tõestus: vastust ei saa automaatselt kontrollida, õpilane võrdleb ise.
  | { kind: "toestus" };

export type OlympiadProblem = {
  id: string; // ära muuda: selle järgi salvestub õpilase edenemine
  title: string;
  text: string;
  answer: Answer;
  hints: string[]; // väikesest vihjest suuremaks
  solution: string;
  alt?: { title: string; text: string }; // teine lahendustee võrdlemiseks
  takeaway: string;
};

// Viide päris vooru ülesannetele (ainult number ja link, mitte tekst).
export type RoundRef = { round: string; which: string; url: string };

export type PathStep = {
  id: string;
  level: StepLevel;
  grade: Grade;
  needs: string; // mida peab enne oskama
  emoji: string;
  title: string;
  idea: string; // mis on põhiloogika
  when: string; // millest ära tunda, et see võte sobib
  frequency?: string; // kui sage teema on (ainult siis, kui on allikas)
  example: { q: string; a: string };
  problems: OlympiadProblem[];
};

export type Resource = { title: string; by: string; url: string; note: string };

export type Track = { id: TrackId; title: string; emoji: string; steps: PathStep[]; resources: Resource[] };
