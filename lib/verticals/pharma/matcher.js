import { normalize } from "../../core/normalize";
import { sequenceRatio } from "../../core/sequenceRatio";
import { LOCATION_KEYWORDS, STOPWORDS } from "../../shared/constants";

/* =========================
   EXTRACT COMPANY USING B DATABASE SET
========================= */

function extractCompany(text, companySet) {
  const words = normalize(text).split(" ");

  // If companySet missing, skip dictionary match
  if (companySet && companySet.size > 0) {
    for (let word of words) {
      if (companySet.has(word)) {
        return word;
      }
    }
  }

  // Fallback: first meaningful word
  for (let word of words) {
    if (
      word.length > 4 &&
      !STOPWORDS.has(word) &&
      !LOCATION_KEYWORDS.has(word)
    ) {
      return word;
    }
  }

  return null;
}

/* =========================
   EXTRACT LOCATION
========================= */

function extractLocation(text) {
  const words = normalize(text).split(" ");
  return words.find(w => LOCATION_KEYWORDS.has(w)) || null;
}

/* =========================
   MAIN PHARMA MATCHER
========================= */

export function pharmaMatch(aText, bText, companySet = new Set())
{
  if (!aText || !bText) return 0;

  const aNorm = normalize(aText);
  const bNorm = normalize(bText);

  /* -------- COMPANY SCORE (0–60) -------- */

  const aCompany = extractCompany(aNorm, companySet);
  const bCompany = extractCompany(bNorm, companySet);

  let companyScore = 0;

if (aCompany && bCompany) {
  const companySim = sequenceRatio(aCompany, bCompany);

  if (companySim >= 0.8) {
    companyScore = 60;
  } else if (companySim >= 0.6) {
    companyScore = 40;
  } else {
    companyScore = -60; // HARD penalty
  }
}


  /* -------- LOCATION SCORE (0–20) -------- */

  const aLoc = extractLocation(aNorm);
  const bLoc = extractLocation(bNorm);

  let locationScore = 10; // neutral default

  if (aLoc && bLoc) {
    locationScore = aLoc === bLoc ? 20 : 5;
  }

  /* -------- PROJECT SIMILARITY (0–20) -------- */

  const projectSim = sequenceRatio(aNorm, bNorm);
  const projectScore = projectSim * 20;

  /* -------- FINAL SCORE -------- */

  const finalScore =
    companyScore +
    locationScore +
    projectScore;

  return Math.min(100, Math.round(finalScore * 100) / 100);
}
