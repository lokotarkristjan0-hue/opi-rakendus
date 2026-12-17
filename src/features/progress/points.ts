import { Rating, type Grade } from "@/features/review/scheduler";

// Punktid ühe vastuse eest. Ka „ei mäletanud" annab natuke, sest proovimine loeb.
export function pointsFor(grade: Grade): number {
  switch (grade) {
    case Rating.Again:
      return 2;
    case Rating.Hard:
      return 6;
    case Rating.Good:
      return 10;
    case Rating.Easy:
      return 12;
    default:
      return 0;
  }
}

export const DAILY_GOAL = 15; // ~5 minutit kordamist
