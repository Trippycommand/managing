import { matchScore } from "../../engine/matcherEngine";
import {
  HIGHER_ED_INSTITUTIONS,
  HE_CONFIRMATION_KEYWORDS,
  HIGHER_EDU_EXCLUDE
} from "./higherEducation.constants";
import { resolveEduAlias } from "./eduAliasResolver";

/* ---------- HELPERS ---------- */
  
function normalize(text) {
  return String(text).toLowerCase();
}

function extractEduEntity(text) {
  if (!text) return null;

  let t = normalize(text);

  const learned = resolveEduAlias(t);
  if (learned) return learned;

  const patterns = [
    /\biit\s+[a-z]+\b/,
    /\biim\s+[a-z]+\b/,
    /\bnit\s+[a-z]+\b/,
    /\biiit\s+[a-z]+\b/,
    /\b[a-z\s]{3,} university\b/,
    /\b[a-z\s]{3,} institute\b/,
    /\b[a-z\s]{3,} college\b/
  ];

  for (const p of patterns) {
    const m = t.match(p);
    if (m) return m[0].trim();
  }

  return null;
}

function isHigherEducation(text) {
  if (!text) return false;

  const t = normalize(text);

  for (const x of HIGHER_EDU_EXCLUDE) {
    if (t.includes(x)) return false;
  }

  const hasInstitution =
    [...HIGHER_ED_INSTITUTIONS].some(k => t.includes(k));

  const hasEduContext =
    [...HE_CONFIRMATION_KEYWORDS].some(k => t.includes(k));

  return hasInstitution || hasEduContext;
}

/* ---------- MATCH ---------- */

export function match(a, b) {
  const eduA = extractEduEntity(a);
  const eduB = extractEduEntity(b);

  if (eduA && eduB && eduA !== eduB) return 0;

  let score = matchScore(a, b);

  if (eduA && eduB && eduA === eduB) {
    score = Math.min(100, score * 1.25);
  }

  return score;
}

export function filter(text) {
  return isHigherEducation(text);
}
