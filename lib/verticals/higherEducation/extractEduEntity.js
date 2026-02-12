import { normalize } from "../../engine/matcherEngine";
import { resolveEduAlias } from "./eduAliasResolver";

export function extractEduEntity(text) {
  if (!text) return null;

  let t = normalize(text);

  // Fix joined words: IITBombay, AshokaUniversity
  t = t
    .replace(/([a-z])university\b/g, "$1 university")
    .replace(/([a-z])institute\b/g, "$1 institute")
    .replace(/([a-z])college\b/g, "$1 college");

  // Learned alias resolution (highest confidence)
  const learned = resolveEduAlias(t);
  if (learned) return learned;

  // 2 Generic patterns (fallback, universal)
  const patterns = [
    /\biit\s+[a-z]+\b/,
    /\biim\s+[a-z]+\b/,
    /\bnit\s+[a-z]+\b/,
    /\biiit\s+[a-z]+\b/,
    /\b[a-z\s]{3,} university\b/,
    /\b[a-z\s]{3,} institute of technology\b/,
    /\b[a-z\s]{3,} institute\b/,
    /\b[a-z\s]{3,} college\b/
  ];

  for (const p of patterns) {
    const m = t.match(p);
    if (m) return m[0].trim();
  }

  return null;
}
