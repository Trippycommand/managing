import {
  PHARMA_KEYWORDS,
  HEALTHCARE_KEYWORDS,
  HOSPITALITY_KEYWORDS,
  EDUCATION_KEYWORDS,
  DATACENTER_KEYWORDS,
  CRE_KEYWORDS
} from "./verticalKeywords";

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function detectVertical(text) {
  
  if (score(EDUCATION_KEYWORDS) > 0) {
    return "EDUCATION";
  }
  const tokens = tokenize(text);

  const score = (set) => {
    let count = 0;
    for (let i = 0; i < tokens.length; i++) {
      if (set.has(tokens[i])) count++;
    }
    return count;
  };

  const scores = {
    PHARMA: score(PHARMA_KEYWORDS),
    HEALTHCARE: score(HEALTHCARE_KEYWORDS),
    HOSPITALITY: score(HOSPITALITY_KEYWORDS),
    EDUCATION: score(EDUCATION_KEYWORDS),
    DATACENTER: score(DATACENTER_KEYWORDS),
    CRE: score(CRE_KEYWORDS)
  };

  let detected = "UNKNOWN";
  let max = 0;

  for (const key in scores) {
    if (scores[key] > max) {
      max = scores[key];
      detected = key;
    }
  }

  return max === 0 ? "UNKNOWN" : detected;
}
