import learnedAliases from "./learnedEducationAliases.json";

export function resolveEduAlias(text) {
  if (!text) return null;

  for (const key in learnedAliases.aliases) {
    if (text.includes(key)) {
      return learnedAliases.aliases[key];
    }
  }

  return null;
}
