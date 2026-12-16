// 2 A.M. Bank Text: One Liner — make.fun draft (prebuilt, not submitted).
// Writes the entry to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const lines = [
  "hi. it's me, your balance. the $89 'emergency' fondue set ships Thursday. we both know there was no emergency."
];
const entry = lines.join('\n').trim();

if ([...entry].length > 179) throw new Error('entry exceeds 179 chars');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
