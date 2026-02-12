import {
  COMPANY_KEYWORDS,
  LOCATION_KEYWORDS
} from "../shared/constants";

import { normalize } from "../core/normalize";
import { tokens } from "../core/tokenUtils";
import { sequenceRatio } from "../core/sequenceRatio";

export function matchScore(aText, bText) {
  const aTokens = tokens(aText);
  const bTokens = tokens(bText);

  /* -------- COMPANY LOGIC -------- */

  const aCompany = [...aTokens].filter(x => COMPANY_KEYWORDS.has(x));
  const bCompany = [...bTokens].filter(x => COMPANY_KEYWORDS.has(x));

  if (
    aCompany.length &&
    bCompany.length &&
    !aCompany.some(x => bCompany.includes(x))
  ) {
    return 0;
  }

  const companyScore = aCompany.some(x => bCompany.includes(x)) ? 1 : 0.4;

  /* -------- LOCATION LOGIC -------- */

  const aLoc = [...aTokens].filter(x => LOCATION_KEYWORDS.has(x));
  const bLoc = [...bTokens].filter(x => LOCATION_KEYWORDS.has(x));

  let locationPenalty = 1;

  if (
    aLoc.length &&
    bLoc.length &&
    !aLoc.some(x => bLoc.includes(x))
  ) {
    locationPenalty = 0.4;
  }

  /* -------- TOKEN OVERLAP -------- */

  const overlap =
    [...aTokens].filter(x => bTokens.has(x)).length /
    (new Set([...aTokens, ...bTokens]).size || 1);

  /* -------- SEQUENCE SIMILARITY -------- */

  const seq = sequenceRatio(
    normalize(aText),
    normalize(bText)
  );

  /* -------- FINAL SCORE -------- */

  return (
    Math.round(
      (
        0.45 * companyScore +
        0.30 * seq +
        0.15 * overlap +
        0.10
      ) *
        locationPenalty *
        10000
    ) / 100
  );
}
