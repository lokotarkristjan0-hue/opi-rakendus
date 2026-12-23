// Kõik animatsioonid valemi tunnuse järgi. Neid on nendel valemitel, kus liikuv pilt aitab aru saada.
// Uue lisamiseks kirjuta Demo sobivasse faili ja pane see faili lõpus olevasse loendisse.
import { fieldDemos } from "./fields";
import { mathDemos } from "./math";
import { mechanicsDemos } from "./mechanics";
import { proofDemos } from "./proofs";
import type { Demo } from "./types";

const main: Record<string, Demo> = { ...mathDemos, ...mechanicsDemos, ...fieldDemos };

// Esimene on põhiline animatsioon, teine (kui on) näitab, miks valem kehtib.
export const demosFor = (id: string): Demo[] => [main[id], proofDemos[id]].filter((x) => x !== undefined);
export const DEMO_IDS = Object.keys(main);
