import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Candidates weighed against the judge brief (one sentence, genuine
// out-of-office reply for New Year's Day, wink at the auto-reply moment,
// fresh angle over stock champagne jokes, tight wording, cap 280).
// A champagne/hangover draft was cut as stock; the winner turns the
// resolution itself into the joke: inbox zero achieved by delegating
// the inbox to Future Me, who immediately demands a raise.
const line =
  "Out of office for New Year's Day: my resolution is inbox zero, so I've left your email with Future Me, who is already asking for a raise.";

if (line.length > 280 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 280 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
