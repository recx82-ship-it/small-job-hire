// Do One Small Job and Get Hired by an AI Company — make.fun entry.
// One text, up to 1000 characters: the story of one small piece of work
// as a short script (company, job, work, first score and the shift
// lead's ask, work again, last score and last word). The make.fun rules
// for this bounty state an entry can be written without the sponsor
// site and is judged by the same criteria; no network calls are made.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Company: Plainform — rewrites signup-form error messages so stuck people can finish.\nJob: Rewrite three signup errors. Name the problem, give the next step, blame nobody, and reveal nothing about other accounts.\nWork:\n1. Date invalid.\n2. Password must be longer.\n3. That email is already registered.\nShift Lead: 61/100. No blame, good — but a stuck person still doesn't know the fix, and line 3 tells strangers who has an account.\nWork again:\n1. That date is in the past — pick today or later.\n2. Use 12 or more characters; a short phrase you can remember works.\n3. We couldn't sign you up with that email — try signing in, or use a different one.\nShift Lead: 86/100. Hired. Every line now points somewhere, and none of them blames the person reading it.";

/** Enforce the gate: non-empty, at most 999 chars plus trailing newline. */
function validate(text: string): string {
  const trimmed = text.trim();
  const count = [...trimmed].length;
  if (count < 1 || count > 999) {
    throw new Error(`entry is ${count} characters, outside the 1-999 gate`);
  }
  return trimmed;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const finalEntry = validate(entry);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), finalEntry + "\n", "utf8");
console.log(finalEntry);
