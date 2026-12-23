import type { OlympiadProblem, PathStep, Track, TrackId } from "../types";
import { fyysika } from "./fyysika";
import { keemia } from "./keemia";
import { matemaatika } from "./matemaatika";

export const tracks: Track[] = [matemaatika, fyysika, keemia];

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

export const findStep = (id: string) => steps.get(id);
export const findProblem = (id: string) => problems.get(id);
