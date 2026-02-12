import { LOCATION_ALIASES, STOPWORDS } from "../shared/constants";

export function normalize(text) {
  let t = String(text).toLowerCase();

  Object.entries(LOCATION_ALIASES).forEach(([k, v]) => {
    t = t.replace(new RegExp(`\\b${k}\\b`, "g"), v);
  });

  t = t.replace(/[^a-z0-9\s]/g, " ");

  return t
    .split(/\s+/)
    .filter(w => w && !STOPWORDS.has(w))
    .join(" ");
}
