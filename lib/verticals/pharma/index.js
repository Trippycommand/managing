import { pharmaMatch } from "./matcher";

export function match(a, b) {
  return pharmaMatch(a, b);
}

export function filter(text) {
  return true; // You can later add pharma detection if needed
}
