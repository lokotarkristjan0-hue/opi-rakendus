import type { StepLevel } from "@/features/olympiad/types";
import { subjectColors } from "@/theme";

// Iga etapp oma värviga: kollane → roheline → sinine → violett → korall.
export const levelColors: Record<StepLevel, { main: string; soft: string }> = {
  0: subjectColors[4],
  1: subjectColors[2],
  2: subjectColors[3],
  3: subjectColors[0],
  4: subjectColors[1],
};
