import type { OlympiadProblem, PathStep, Track, TrackId } from "../types";
import { fyysika } from "./fyysika";
import { fyysikaLisa } from "./fyysikaLisa";
import { keemia } from "./keemia";
import { keemiaLisa } from "./keemiaLisa";
import { matemaatika } from "./matemaatika";
import { matemaatikaLisa } from "./matemaatikaLisa";
import { rounds } from "./rounds";

// Sammud on raja sees etapi järjekorras; sama etapi sees jääb alles failis olev järjekord.
const extend = (track: Track, extra: PathStep[]): Track => ({
  ...track,
  steps: [...track.steps, ...extra].sort((a, b) => a.level - b.level),
});

export const tracks: Track[] = [
  extend(matemaatika, matemaatikaLisa),
  extend(fyysika, fyysikaLisa),
  extend(keemia, keemiaLisa),
];

export const trackById = (id: TrackId): Track => tracks.find((x) => x.id === id) ?? tracks[0];

export type StepRef = { track: Track; step: PathStep; index: number };
export type ProblemRef = StepRef & { problem: OlympiadProblem; problemIndex: number };

const steps = new Map<string, StepRef>();
const problems = new Map<string, ProblemRef>();
for (const track of tracks) {
  track.steps.forEach((step, index) => {
    steps.set(step.id, { track, step, index });
    step.problems.forEach((problem, problemIndex) => problems.set(problem.id, { track, step, index, problem, problemIndex }));
  });
}

export const roundsFor = (stepId: string) => rounds[stepId] ?? [];
export const findStep = (id: string) => steps.get(id);
export const findProblem = (id: string) => problems.get(id);
