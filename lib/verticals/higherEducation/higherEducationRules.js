import { extractEduEntity } from "./extractEduEntity";
import { matchScore } from "../../engine/matcherEngine";

export function matchHigherEducation(a, b) {
  const eduA = extractEduEntity(a);
  const eduB = extractEduEntity(b);

  if (eduA && eduB && eduA !== eduB) return 0;

  let score = matchScore(a, b);

  if (eduA && eduB && eduA === eduB) {
    score = Math.min(100, score * 1.25);
  }

  return score;
}
