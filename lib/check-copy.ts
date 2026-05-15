interface Rule {
  pattern: RegExp;
  reason: string;
  negationOk?: boolean;
}

const DENYLIST: Rule[] = [
  { pattern: /\bfull[- ]?service\b/i, reason: "implies sexual services" },
  {
    pattern: /\bextra[s]?\b.{0,30}\b(available|offered|included)\b/i,
    reason: "implies undisclosed extras",
  },
  { pattern: /\banything goes\b/i, reason: "no-limits implication" },
  { pattern: /\bopen[- ]?minded\b/i, reason: "suggestive ambiguity" },
  {
    pattern: /\bgfe\b/i,
    reason: "GFE acronym — spell it out as 'girlfriend-experience social companionship'",
  },
  { pattern: /\bspecial\s+service\b/i, reason: "implies undisclosed services" },
  { pattern: /\bno\s+limit\b/i, reason: "no-limits implication" },
  {
    pattern: /\b(sexual|sex)\b/i,
    reason: "sexual reference — only allowed in explicit 'not offered' / negation context",
    negationOk: true,
  },
  { pattern: /\bescort\b/i, reason: "legally sensitive term" },
  { pattern: /\bprostitu/i, reason: "explicitly prohibited" },
  { pattern: /\bplus\s+more\b/i, reason: "implies undisclosed services" },
  { pattern: /\band\s+more\b/i, reason: "implies undisclosed services" },
  {
    pattern: /\betc\.?\s*$/im,
    reason: "'etc.' at end of line implies undisclosed services",
  },
];

const NEGATION_PHRASES =
  /don't offer|do not offer|not offer|never will|not offered|never offer|explicitly not|prohibited/i;

export interface CopyWarning {
  phrase: string;
  reason: string;
}

export function lintCopy(text: string): CopyWarning[] {
  const lines = text.split("\n");
  const warnings: CopyWarning[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const { pattern, reason, negationOk } of DENYLIST) {
      if (!pattern.test(line)) continue;
      if (negationOk) {
        if (NEGATION_PHRASES.test(line)) continue;
        const recentContext = lines.slice(Math.max(0, i - 6), i).join(" ");
        if (/notOffered\s*:/.test(recentContext)) continue;
      }
      warnings.push({ phrase: line.trim(), reason });
    }
  }

  return warnings;
}
