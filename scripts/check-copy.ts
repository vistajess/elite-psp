#!/usr/bin/env tsx
/**
 * Pre-build copy linter.
 * Scans all MDX and TS config files under /content for phrases that could
 * imply sexual services or create legal exposure.
 *
 * Run: pnpm check-copy
 * Exits 1 if any violations are found.
 */

import fs from "fs";
import path from "path";

interface Rule {
  pattern: RegExp;
  reason: string;
  /** If true, the rule is suppressed when the line also contains explicit negation language. */
  negationOk?: boolean;
}

const DENYLIST: Rule[] = [
  { pattern: /\bfull[- ]?service\b/i, reason: "implies sexual services" },
  { pattern: /\bextra[s]?\b.{0,30}\b(available|offered|included)\b/i, reason: "implies undisclosed extras" },
  { pattern: /\banything goes\b/i, reason: "no-limits implication" },
  { pattern: /\bopen[- ]?minded\b/i, reason: "suggestive ambiguity" },
  { pattern: /\bgfe\b/i, reason: "GFE acronym — spell it out as 'girlfriend-experience social companionship'" },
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
  { pattern: /\betc\.?\s*$/im, reason: "'etc.' at end of line implies undisclosed services" },
];

const NEGATION_PHRASES =
  /don't offer|do not offer|not offer|never will|not offered|never offer|explicitly not|prohibited/i;

function scanFile(
  filePath: string
): { file: string; line: number; text: string; reason: string }[] {
  const content = fs.readFileSync(filePath, "utf-8");
  const lines = content.split("\n");
  const violations: { file: string; line: number; text: string; reason: string }[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const { pattern, reason, negationOk } of DENYLIST) {
      if (!pattern.test(line)) continue;

      if (negationOk) {
        // Skip if the line itself has negation language
        if (NEGATION_PHRASES.test(line)) continue;
        // Skip if a recent line (within 6 above) establishes a 'notOffered' context
        const recentContext = lines.slice(Math.max(0, i - 6), i).join(" ");
        if (/notOffered\s*:/.test(recentContext)) continue;
      }

      violations.push({
        file: path.relative(process.cwd(), filePath),
        line: i + 1,
        text: line.trim(),
        reason,
      });
    }
  }

  return violations;
}

function collectFiles(dir: string, exts: string[]): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

const contentDir = path.join(process.cwd(), "content");
const files = collectFiles(contentDir, [".ts", ".tsx", ".mdx", ".md"]);

let totalViolations = 0;

for (const file of files) {
  const violations = scanFile(file);
  for (const v of violations) {
    console.error(`\n  ✗ ${v.file}:${v.line}`);
    console.error(`    "${v.text}"`);
    console.error(`    Reason: ${v.reason}`);
    totalViolations++;
  }
}

if (totalViolations === 0) {
  console.log(
    `✓ check-copy: ${files.length} file(s) scanned — no violations found.`
  );
  process.exit(0);
} else {
  console.error(
    `\ncheck-copy: ${totalViolations} violation(s) found in ${files.length} file(s). Fix before building.`
  );
  process.exit(1);
}
