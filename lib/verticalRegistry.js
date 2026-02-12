import * as pharma from "./verticals/pharma";
import * as higherEd from "./verticals/higherEducation";

const registry = {
  Pharma: pharma,
  "Higher Education": higherEd
};

export function getVertical(name) {
  return registry[name] || pharma;
}
