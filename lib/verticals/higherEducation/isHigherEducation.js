import {
    HIGHER_ED_INSTITUTIONS,
    HE_CONFIRMATION_KEYWORDS,
    HIGHER_EDU_EXCLUDE
  } from "./higherEducation.constants";
  
  
  function normalize(text) {
    return String(text).toLowerCase();
  }
  
  export function isHigherEducation(text) {
    if (!text) return false;
    const t = normalize(text);
  
    // ❌ HARD EXCLUSION FIRST
    for (const x of HIGHER_EDU_EXCLUDE) {
      if (t.includes(x)) return false;
    }
  
    // ✅ MUST HAVE EDUCATION ANCHOR
    const hasInstitution =
      [...HIGHER_ED_INSTITUTIONS].some(k => t.includes(k));
  
    const hasEduContext =
      [...HE_CONFIRMATION_KEYWORDS].some(k => t.includes(k));
  
    return hasInstitution || hasEduContext;
  }
  