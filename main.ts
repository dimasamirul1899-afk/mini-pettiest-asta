import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I tipped $0. The app named my receipt 'thoughts_and_prayers.pdf'.";
if ([...entry].length < 1 || [...entry].length > 140 || /[\r\n]/.test(entry) || !entry.trim()) {
  throw new Error('Entry must be one nonblank line of 1-140 characters.');
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
