// 2 A.M. bank text, one line, from the balance itself.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  "hi. it's me, your balance.",
  "the $89 'emergency' fondue set ships Thursday.",
  'we both know there was no emergency.',
];
const entry = parts.join(' ').trim();
if ([...entry].length > 179) throw new Error('too long');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), entry, 'utf8');
