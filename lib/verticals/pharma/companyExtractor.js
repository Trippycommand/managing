import { normalize } from "../../core/normalize";
import { STOPWORDS, LOCATION_KEYWORDS } from "../../shared/constants";

export function buildCompanySet(buildings) {
  const companies = new Set();

  buildings.forEach(name => {
    const words = normalize(name).split(" ");

    for (let word of words) {
      if (
        word.length > 3 &&
        !STOPWORDS.has(word) &&
        !LOCATION_KEYWORDS.has(word)
      ) {
        companies.add(word);
        break; // first meaningful word = company anchor
      }
    }
  });

  return companies;
}
