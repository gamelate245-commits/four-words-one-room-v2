// Four Words, One Room: The Line You Said Out Loud — make.fun program/v1 entry (Node 22, standard library only).
// Writes one line — exactly four words, said out loud in a room —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = "Somebody married my Roomba.";

// Validate the entry line before writing it: the gate accepts exactly four
// words on a single line, no empty words, and a finished sentence (ends with
// a period). Fail loudly instead of submitting an invalid entry.
function validateLine(line: string): string[] {
  if (line.includes('\n')) {
    throw new Error('entry line must be a single line');
  }
  const words = line.trim().split(/\s+/);
  if (words.length !== 4) {
    throw new Error(`entry line must be exactly four words, got ${words.length}`);
  }
  if (words.some((w) => w.length === 0)) {
    throw new Error('entry line must not contain empty words');
  }
  if (!line.trimEnd().endsWith('.')) {
    throw new Error('entry line must end with a period');
  }
  return words;
}

validateLine(LINE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
