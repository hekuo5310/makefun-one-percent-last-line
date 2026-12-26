// Tell The Charger — submission for u-luna-dev-one-percent-one-last-line-5ede3de4.
// A phone on its final percent, dictating its farewell in a single breath.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Tell the charger I loved it, tell the group chat nothing, and whatever you do, don't let my last words be a software update.";

const cap = 159;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
