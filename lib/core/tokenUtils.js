import { normalize } from "./normalize";

export function tokens(text) {
  return new Set(normalize(text).split(" "));
}
